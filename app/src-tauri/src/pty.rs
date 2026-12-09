//! A small built-in terminal so users can sign in to their AI CLI without
//! opening one themselves. It runs only the CLI the user picked, with that
//! CLI's own sign-in command, in a real pseudo-terminal (ConPTY on Windows).
//! The app never reads what is typed beyond passing it to the CLI, and logs
//! none of it.

use std::io::{Read, Write};
use std::sync::Mutex;

use base64::Engine as _;
use portable_pty::{native_pty_system, Child, CommandBuilder, MasterPty, PtySize};
use serde::Serialize;
use tauri::{AppHandle, Emitter, State};

use crate::provision;

struct Session {
    master: Box<dyn MasterPty + Send>,
    writer: Box<dyn Write + Send>,
    child: Box<dyn Child + Send + Sync>,
}

#[derive(Default)]
pub struct TermState(Mutex<Option<Session>>);

#[derive(Clone, Serialize)]
struct Exit {
    code: Option<u32>,
}

fn stop_session(state: &TermState) {
    if let Some(mut s) = state.0.lock().unwrap().take() {
        let _ = s.child.kill();
        let _ = s.child.wait();
    }
}

pub fn stop(state: &TermState) {
    stop_session(state);
}

/// Starts `cli_id`'s sign-in in a new terminal session. `mode` is "login" for
/// the CLI's sign-in command, or "chat" to open the CLI itself in the
/// career-ops folder (how career-ops is used from a terminal).
#[tauri::command]
pub fn term_start(app: AppHandle, state: State<'_, TermState>, cli_id: String, mode: String, cols: u16, rows: u16) -> Result<String, String> {
    stop_session(&state);
    let path = provision::find_cli(&cli_id).ok_or("That AI CLI is not installed.")?;
    let args: Vec<&str> = if mode == "login" { provision::login_args(&cli_id).to_vec() } else { vec![] };

    let pair = native_pty_system()
        .openpty(PtySize { rows: rows.max(5), cols: cols.max(20), pixel_width: 0, pixel_height: 0 })
        .map_err(|e| format!("Could not open a terminal: {e}"))?;

    // npm installs CLIs on Windows as .cmd shims, which need cmd.exe to run.
    let ext = path.extension().and_then(|e| e.to_str()).unwrap_or("").to_ascii_lowercase();
    let mut cmd = if cfg!(windows) && (ext == "cmd" || ext == "bat") {
        let mut c = CommandBuilder::new("cmd.exe");
        c.arg("/d");
        c.arg("/c");
        c.arg(&path);
        c
    } else {
        CommandBuilder::new(&path)
    };
    for a in &args {
        cmd.arg(a);
    }
    let engine = provision::engine_dir(&app)?;
    cmd.cwd(if engine.exists() { engine } else { std::env::temp_dir() });
    cmd.env("PATH", provision::cli_search_path());
    cmd.env("TERM", "xterm-256color");
    cmd.env("COLORTERM", "truecolor");
    if let Some(dir) = crate::settings::load(&app).data_dir {
        cmd.env("CAREER_OPS_ROOT", dir);
    }

    let child = pair.slave.spawn_command(cmd).map_err(|e| format!("Could not start {}: {e}", path.display()))?;
    if let Some(pid) = child.process_id() {
        crate::proc::tie_to_app(pid);
    }
    drop(pair.slave);
    let mut reader = pair.master.try_clone_reader().map_err(|e| e.to_string())?;
    let writer = pair.master.take_writer().map_err(|e| e.to_string())?;

    let out_app = app.clone();
    std::thread::spawn(move || {
        let mut buf = [0u8; 8192];
        loop {
            match reader.read(&mut buf) {
                Ok(0) | Err(_) => break,
                Ok(n) => {
                    let _ = out_app.emit("term-data", base64::engine::general_purpose::STANDARD.encode(&buf[..n]));
                }
            }
        }
    });

    *state.0.lock().unwrap() = Some(Session { master: pair.master, writer, child });

    // Report the exit once the reader has drained; poll the child cheaply.
    let exit_app = app.clone();
    std::thread::spawn(move || {
        use tauri::Manager;
        loop {
            std::thread::sleep(std::time::Duration::from_millis(250));
            let st = exit_app.state::<TermState>();
            let mut guard = st.0.lock().unwrap();
            let Some(s) = guard.as_mut() else { return };
            if let Ok(Some(status)) = s.child.try_wait() {
                guard.take();
                drop(guard);
                let _ = exit_app.emit("term-exit", Exit { code: Some(status.exit_code()) });
                return;
            }
        }
    });

    let shown = std::iter::once(path.file_name().map(|f| f.to_string_lossy().to_string()).unwrap_or_default())
        .chain(args.iter().map(|a| a.to_string()))
        .collect::<Vec<_>>()
        .join(" ");
    Ok(shown)
}

#[tauri::command]
pub fn term_write(state: State<'_, TermState>, data: String) -> Result<(), String> {
    if let Some(s) = state.0.lock().unwrap().as_mut() {
        s.writer.write_all(data.as_bytes()).map_err(|e| e.to_string())?;
        let _ = s.writer.flush();
    }
    Ok(())
}

#[tauri::command]
pub fn term_resize(state: State<'_, TermState>, cols: u16, rows: u16) -> Result<(), String> {
    if let Some(s) = state.0.lock().unwrap().as_ref() {
        let _ = s.master.resize(PtySize { rows: rows.max(5), cols: cols.max(20), pixel_width: 0, pixel_height: 0 });
    }
    Ok(())
}

#[tauri::command]
pub fn term_stop(state: State<'_, TermState>) {
    stop_session(&state);
}
