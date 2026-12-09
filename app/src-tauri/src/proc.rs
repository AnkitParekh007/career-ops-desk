//! Process helpers shared by provisioning and the engine supervisor.

use std::fs::OpenOptions;
use std::io::{BufRead, BufReader, Read, Write};
use std::path::Path;
use std::process::{Command, Stdio};
use std::time::{Duration, Instant};

use serde::Serialize;
use tauri::{AppHandle, Emitter, Manager};

/// A command with no console window on Windows and stdin closed.
pub fn base_cmd(program: impl AsRef<std::ffi::OsStr>) -> Command {
    let mut cmd = Command::new(program);
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        const CREATE_NO_WINDOW: u32 = 0x0800_0000;
        cmd.creation_flags(CREATE_NO_WINDOW);
    }
    cmd.stdin(Stdio::null());
    cmd
}

/// Appends a line to the on-screen log and to engine.log.
pub fn log_line(app: &AppHandle, line: &str) {
    let _ = app.emit("log", line.to_string());
    if let Ok(dir) = app.path().app_log_dir() {
        let _ = std::fs::create_dir_all(&dir);
        if let Ok(mut f) = OpenOptions::new().create(true).append(true).open(dir.join("engine.log")) {
            let _ = writeln!(f, "{line}");
        }
    }
}

#[derive(Clone, Serialize)]
pub struct Progress<'a> {
    pub task: &'a str,
    /// 0–100, or None for indeterminate.
    pub pct: Option<f32>,
    pub message: String,
}

pub fn progress(app: &AppHandle, task: &str, pct: Option<f32>, message: impl Into<String>) {
    let _ = app.emit("progress", Progress { task, pct, message: message.into() });
}

pub fn pipe_lines<R, F>(app: AppHandle, reader: R, on_line: F) -> std::thread::JoinHandle<()>
where
    R: Read + Send + 'static,
    F: Fn(&AppHandle, &str) + Send + 'static,
{
    std::thread::spawn(move || {
        // Split on \r as well as \n so progress bars that redraw in place arrive line by line.
        let mut buf = Vec::new();
        let mut reader = BufReader::new(reader);
        loop {
            buf.clear();
            match reader.read_until(b'\n', &mut buf) {
                Ok(0) | Err(_) => break,
                Ok(_) => {
                    for part in String::from_utf8_lossy(&buf).split('\r') {
                        let line = part.trim_end_matches('\n');
                        if !line.trim().is_empty() {
                            log_line(&app, line);
                            on_line(&app, line);
                        }
                    }
                }
            }
        }
    })
}

/// Runs a command to completion, streaming its output to the log.
pub fn run_logged<F>(app: &AppHandle, mut cmd: Command, what: &str, on_line: F) -> Result<(), String>
where
    F: Fn(&AppHandle, &str) + Send + Clone + 'static,
{
    log_line(app, &format!("$ {what}"));
    let mut child = cmd
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .map_err(|e| format!("Could not start `{what}`: {e}"))?;
    let a = pipe_lines(app.clone(), child.stdout.take().unwrap(), on_line.clone());
    let b = pipe_lines(app.clone(), child.stderr.take().unwrap(), on_line);
    let status = child.wait().map_err(|e| e.to_string())?;
    let _ = (a.join(), b.join());
    if status.success() {
        Ok(())
    } else {
        Err(format!("`{what}` failed ({status}). Open “Details” for the full log."))
    }
}

pub fn no_line(_: &AppHandle, _: &str) {}

/// Runs a command and returns (success, stdout), killing it after `timeout`.
/// Used for probes like `<cli> --version`, which must never hang the wizard.
pub fn output_with_timeout(mut cmd: Command, timeout: Duration) -> Option<(bool, String)> {
    let mut child = cmd.stdout(Stdio::piped()).stderr(Stdio::null()).spawn().ok()?;
    let mut stdout = child.stdout.take()?;
    let reader = std::thread::spawn(move || {
        let mut s = String::new();
        let _ = stdout.read_to_string(&mut s);
        s
    });
    let deadline = Instant::now() + timeout;
    loop {
        match child.try_wait() {
            Ok(Some(status)) => return Some((status.success(), reader.join().unwrap_or_default())),
            Ok(None) if Instant::now() < deadline => std::thread::sleep(Duration::from_millis(50)),
            _ => {
                let _ = child.kill();
                let _ = child.wait();
                return None;
            }
        }
    }
}

/// Puts `dir` first on this process's PATH, so every child (upstream scripts
/// that call `node`/`npx`, and the web server) uses the managed runtime.
pub fn prepend_path(dir: &Path) {
    let current = std::env::var_os("PATH").unwrap_or_default();
    let mut parts: Vec<_> = std::env::split_paths(&current).filter(|p| p != dir).collect();
    parts.insert(0, dir.to_path_buf());
    if let Ok(joined) = std::env::join_paths(parts) {
        std::env::set_var("PATH", joined);
    }
}

/// GUI apps launched from Finder/Dock get a minimal PATH. Merge in the login
/// shell's PATH so Homebrew/nvm/volta installs of git and AI CLIs are found.
#[cfg(target_os = "macos")]
pub fn fix_path() {
    let shell = std::env::var("SHELL").unwrap_or_else(|_| "/bin/zsh".into());
    let mut cmd = Command::new(shell);
    cmd.args(["-ilc", "printf '__CD_PATH__%s__CD_PATH__' \"$PATH\""]).stdin(Stdio::null());
    if let Some((_, out)) = output_with_timeout(cmd, Duration::from_secs(5)) {
        if let Some(path) = out.split("__CD_PATH__").nth(1) {
            let current = std::env::var("PATH").unwrap_or_default();
            let merged = if current.is_empty() { path.to_string() } else { format!("{path}:{current}") };
            std::env::set_var("PATH", merged);
        }
    }
}

/// Windows: puts a process in a Job Object that the app holds open with
/// KILL_ON_JOB_CLOSE, so Windows ends it, and everything it starts, when the
/// app exits for any reason, crashes included. Processes it starts inherit the
/// job. Only the engine server and the sign-in terminal are added, so a browser
/// the app opens for a link is not tied to it. Unix uses process groups and the
/// stdin watchdog instead (see engine.rs).
#[cfg(windows)]
pub fn tie_to_app(pid: u32) {
    use std::sync::OnceLock;
    use windows_sys::Win32::Foundation::CloseHandle;
    use windows_sys::Win32::System::JobObjects::{
        AssignProcessToJobObject, CreateJobObjectW, JobObjectExtendedLimitInformation, SetInformationJobObject,
        JOBOBJECT_EXTENDED_LIMIT_INFORMATION, JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE,
    };
    use windows_sys::Win32::System::Threading::{OpenProcess, PROCESS_SET_QUOTA, PROCESS_TERMINATE};

    // The handle is stored as usize so the static is Send + Sync. It is never
    // closed: the OS closes it when the app process ends, which fires the kill.
    static JOB: OnceLock<usize> = OnceLock::new();
    let job = *JOB.get_or_init(|| unsafe {
        let job = CreateJobObjectW(std::ptr::null(), std::ptr::null());
        if job.is_null() {
            return 0;
        }
        let mut info: JOBOBJECT_EXTENDED_LIMIT_INFORMATION = std::mem::zeroed();
        info.BasicLimitInformation.LimitFlags = JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE;
        SetInformationJobObject(
            job,
            JobObjectExtendedLimitInformation,
            &info as *const _ as *const core::ffi::c_void,
            std::mem::size_of::<JOBOBJECT_EXTENDED_LIMIT_INFORMATION>() as u32,
        );
        job as usize
    });
    if job == 0 {
        return;
    }
    unsafe {
        let h = OpenProcess(PROCESS_SET_QUOTA | PROCESS_TERMINATE, 0, pid);
        if !h.is_null() {
            AssignProcessToJobObject(job as _, h);
            CloseHandle(h);
        }
    }
}

#[cfg(not(windows))]
pub fn tie_to_app(_pid: u32) {}
