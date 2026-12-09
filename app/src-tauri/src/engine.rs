//! Engine supervisor: runs upstream's unmodified web UI
//! (`web/server.mjs start`) on a free loopback port and shows it.

use std::io::{BufRead, BufReader, Write};
use std::net::{SocketAddr, TcpListener, TcpStream};
use std::path::Path;
use std::process::{Child, Stdio};
use std::sync::Mutex;
use std::time::{Duration, Instant};

use serde::Serialize;
use tauri::{AppHandle, Emitter, Manager, State};

use crate::proc::{log_line, no_line, pipe_lines, progress};
use crate::provision::{self, engine_dir, engine_ready, node_cmd, node_path};
use crate::settings;

const READY_TIMEOUT: Duration = Duration::from_secs(120);

#[derive(Default)]
pub struct EngineState {
    child: Mutex<Option<Child>>,
    busy: Mutex<bool>,
    /// http://127.0.0.1:<port>/ while the server runs.
    pub server_url: Mutex<Option<tauri::Url>>,
    /// The app's own setup page, for the "Setup & Health" menu item.
    pub home_url: Mutex<Option<tauri::Url>>,
}

// ---------- background tasks ----------

#[derive(Clone, Serialize)]
struct TaskDone {
    task: String,
    ok: bool,
    error: Option<String>,
}

/// Runs a long provisioning step off the main thread; the page follows it
/// through `progress`/`log` events and a final `task-done`.
#[tauri::command]
pub fn run_task(app: AppHandle, task: String) -> Result<(), String> {
    let job: fn(&AppHandle) -> Result<(), String> = match task.as_str() {
        "node" => provision::install_node,
        "git" => provision::install_git,
        "engine" => provision::install_engine,
        "chromium" => provision::install_chromium,
        _ => return Err(format!("Unknown task {task}")),
    };
    std::thread::spawn(move || {
        let result = job(&app);
        if let Err(e) = &result {
            log_line(&app, &format!("ERROR: {e}"));
        }
        let _ = app.emit("task-done", TaskDone { task, ok: result.is_ok(), error: result.err() });
    });
    Ok(())
}

#[tauri::command]
pub async fn set_data_dir(app: AppHandle, path: String) -> Result<(), String> {
    provision::set_data_dir(&app, path.into())
}

#[tauri::command]
pub async fn use_system_browser(app: AppHandle, on: bool) -> Result<(), String> {
    provision::use_system_browser(&app, on)
}

#[tauri::command]
pub async fn choose_cli(app: AppHandle, id: String) -> Result<(), String> {
    provision::choose_cli(&app, &id)
}

#[tauri::command]
pub async fn run_doctor(app: AppHandle) -> Result<serde_json::Value, String> {
    provision::doctor(&app)
}

#[tauri::command]
pub async fn finish_setup(app: AppHandle) -> Result<(), String> {
    let mut s = settings::load(&app);
    if s.data_dir.is_none() {
        return Err("Choose a folder for your files first.".into());
    }
    s.setup_complete = true;
    settings::save(&app, &s)
}

#[tauri::command]
pub fn open_logs(app: AppHandle) -> Result<(), String> {
    use tauri_plugin_opener::OpenerExt;
    let dir = app.path().app_log_dir().map_err(|e| e.to_string())?;
    std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    app.opener().open_path(dir.display().to_string(), None::<&str>).map_err(|e| e.to_string())
}

// ---------- server ----------

fn free_port() -> Result<u16, String> {
    let l = TcpListener::bind("127.0.0.1:0").map_err(|e| e.to_string())?;
    Ok(l.local_addr().map_err(|e| e.to_string())?.port())
}

fn http_status(port: u16) -> Option<u16> {
    let addr: SocketAddr = format!("127.0.0.1:{port}").parse().ok()?;
    let mut s = TcpStream::connect_timeout(&addr, Duration::from_millis(500)).ok()?;
    s.set_read_timeout(Some(Duration::from_secs(30))).ok()?;
    s.write_all(format!("GET / HTTP/1.0\r\nHost: 127.0.0.1:{port}\r\n\r\n").as_bytes()).ok()?;
    let mut line = String::new();
    BufReader::new(s).read_line(&mut line).ok()?;
    line.split_whitespace().nth(1)?.parse().ok()
}

/// Tiny watchdog that runs upstream's server as its child and tears the whole
/// process group down when its stdin closes. Our end of that pipe closes when
/// this app exits for any reason (quit, crash, SIGKILL), so the server can
/// never outlive the app. Upstream code is untouched.
const WATCHDOG_JS: &str = r#"
const { spawn } = require("node:child_process");
const child = spawn(process.execPath, process.argv.slice(1), { stdio: ["ignore", "inherit", "inherit"] });
let stopping = false;
function stop() {
  if (stopping) return; stopping = true;
  if (process.platform === "win32") { try { child.kill(); } catch {} }
  else { try { process.kill(-process.pid, "SIGTERM"); } catch { try { child.kill("SIGTERM"); } catch {} } }
  setTimeout(() => process.exit(0), 3000).unref();
}
process.stdin.on("end", stop);
process.stdin.on("close", stop);
process.stdin.resume();
process.on("SIGTERM", stop);
child.on("exit", (code) => process.exit(stopping ? 0 : (code ?? 1)));
"#;

fn spawn_server(app: &AppHandle, node: &Path, dir: &Path, port: u16) -> Result<Child, String> {
    let web = dir.join("web");
    let mut cmd = node_cmd(app, node)?;
    cmd.arg("-e")
        .arg(WATCHDOG_JS)
        .arg(web.join("server.mjs"))
        .args(["start", "-p", &port.to_string()])
        .current_dir(&web)
        .env("PORT", port.to_string())
        .env("HOSTNAME", "127.0.0.1")
        .stdin(Stdio::piped()) // held open by `Child`; closes when we exit
        .stdout(Stdio::piped())
        .stderr(Stdio::piped());
    #[cfg(unix)]
    {
        use std::os::unix::process::CommandExt;
        cmd.process_group(0); // so shutdown can signal next's children too
    }
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        const CREATE_NEW_PROCESS_GROUP: u32 = 0x0000_0200;
        const CREATE_NO_WINDOW: u32 = 0x0800_0000;
        cmd.creation_flags(CREATE_NEW_PROCESS_GROUP | CREATE_NO_WINDOW);
    }
    log_line(app, &format!("$ node web/server.mjs start -p {port}"));
    let mut child = cmd.spawn().map_err(|e| format!("Could not start the web server: {e}"))?;
    // Right after spawn, before the watchdog has started server.mjs, so the
    // server and Next.js inherit the job too.
    crate::proc::tie_to_app(child.id());
    pipe_lines(app.clone(), child.stdout.take().unwrap(), no_line);
    pipe_lines(app.clone(), child.stderr.take().unwrap(), no_line);
    Ok(child)
}

fn show(app: &AppHandle, url: &tauri::Url) -> Result<(), String> {
    let window = app.get_webview_window("main").ok_or("main window missing")?;
    window.navigate(url.clone()).map_err(|e| e.to_string())
}

fn boot(app: &AppHandle) -> Result<(), String> {
    let state = app.state::<EngineState>();
    if let Some(url) = state.server_url.lock().unwrap().clone() {
        let running = state.child.lock().unwrap().as_mut().map(|c| matches!(c.try_wait(), Ok(None))).unwrap_or(false);
        if running {
            return show(app, &url);
        }
    }
    let node = node_path(app).ok_or("Node.js is not installed. Open Setup to install it.")?;
    let dir = engine_dir(app)?;
    if !engine_ready(&dir) {
        return Err("career-ops is not installed. Open Setup to install it.".into());
    }
    if settings::load(app).data_dir.is_none() {
        return Err("No folder is set for your files. Open Setup to choose one.".into());
    }

    progress(app, "server", None, "Starting career-ops…");
    let port = free_port()?;
    let child = spawn_server(app, &node, &dir, port)?;
    *state.child.lock().unwrap() = Some(child);

    let started = Instant::now();
    loop {
        if let Some(c) = state.child.lock().unwrap().as_mut() {
            if let Ok(Some(status)) = c.try_wait() {
                return Err(format!("The web server exited before it was ready ({status}). See Details."));
            }
        }
        if matches!(http_status(port), Some(code) if code < 500) {
            break;
        }
        if started.elapsed() > READY_TIMEOUT {
            return Err("The web server did not become ready within 2 minutes.".into());
        }
        std::thread::sleep(Duration::from_millis(400));
    }
    let url: tauri::Url = format!("http://127.0.0.1:{port}/").parse().map_err(|e| format!("{e}"))?;
    *state.server_url.lock().unwrap() = Some(url.clone());
    show(app, &url)
}

/// Starts (or returns to) career-ops. Errors arrive as an `engine-error` event.
#[tauri::command]
pub fn open_career_ops(app: AppHandle, state: State<'_, EngineState>) -> Result<(), String> {
    {
        let mut busy = state.busy.lock().unwrap();
        if *busy {
            return Ok(());
        }
        *busy = true;
    }
    std::thread::spawn(move || {
        if let Err(e) = boot(&app) {
            log_line(&app, &format!("ERROR: {e}"));
            let _ = app.emit("engine-error", e);
            stop(&app);
        }
        *app.state::<EngineState>().busy.lock().unwrap() = false;
    });
    Ok(())
}

/// Stops the web server and everything it spawned.
pub fn stop(app: &AppHandle) {
    let state = app.state::<EngineState>();
    *state.server_url.lock().unwrap() = None;
    let Some(mut child) = state.child.lock().unwrap().take() else { return };
    if let Ok(Some(_)) = child.try_wait() {
        return;
    }
    #[cfg(unix)]
    {
        let pgid = child.id() as i32;
        unsafe { libc::kill(-pgid, libc::SIGTERM) };
        let deadline = Instant::now() + Duration::from_secs(5);
        while Instant::now() < deadline {
            if let Ok(Some(_)) = child.try_wait() {
                return;
            }
            std::thread::sleep(Duration::from_millis(100));
        }
        unsafe { libc::kill(-pgid, libc::SIGKILL) };
        let _ = child.wait();
    }
    #[cfg(windows)]
    {
        let _ = crate::proc::base_cmd("taskkill")
            .args(["/PID", &child.id().to_string(), "/T", "/F"])
            .stdout(Stdio::null())
            .stderr(Stdio::null())
            .status();
        let _ = child.wait();
    }
}
