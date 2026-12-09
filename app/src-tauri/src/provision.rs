//! First-run provisioning. Every step either downloads a pinned, verified
//! artifact into the app data folder or runs one of upstream's own commands.
//! Nothing here edits upstream files.

use std::io::{Read, Write};
use std::path::{Path, PathBuf};
use std::time::Duration;

use serde::Serialize;
use sha2::{Digest, Sha256};
use tauri::{AppHandle, Manager};

use crate::proc::{base_cmd, log_line, no_line, output_with_timeout, prepend_path, progress, run_logged};
use crate::settings;

/// The upstream release this app build was tested against.
pub const PINNED_TAG: &str = "career-ops-v1.41.0";
const REPO_URL: &str = "https://github.com/career-ops-hq/career-ops";

/// Managed Node runtime (current LTS). Upstream needs ^22.13.0 || >=23.4.0.
pub const NODE_VERSION: &str = "v26.15.0";

struct NodeDist {
    archive: &'static str,
    sha256: &'static str,
}

/// SHA-256 values from https://nodejs.org/dist/v26.15.0/SHASUMS256.txt
fn node_dist() -> Option<NodeDist> {
    #[cfg(all(target_os = "macos", target_arch = "aarch64"))]
    return Some(NodeDist { archive: "node-v26.15.0-darwin-arm64.tar.gz", sha256: "6de622de10ad1bd66a25d6d5d9cef09aafc9b9985a79e83dfa0d52f0c93be406" });
    #[cfg(all(target_os = "macos", target_arch = "x86_64"))]
    return Some(NodeDist { archive: "node-v26.15.0-darwin-x64.tar.gz", sha256: "4cb7bb2d4757f21159359588d340a77df31c6055af4948e0891de910474f7f06" });
    #[cfg(all(windows, target_arch = "x86_64"))]
    return Some(NodeDist { archive: "node-v26.15.0-win-x64.zip", sha256: "879421a4c4fc4c77a55c8e12ac1e1dadb3c4d4a52292d89d86a853468ba97f53" });
    #[cfg(all(windows, target_arch = "aarch64"))]
    return Some(NodeDist { archive: "node-v26.15.0-win-arm64.zip", sha256: "bc314197252db356d936f0e3d9c5e6f7fe3440769d1e34360994dae99cbdf32b" });
    #[allow(unreachable_code)]
    None
}

// ---------- paths ----------

fn app_data(app: &AppHandle) -> Result<PathBuf, String> {
    app.path().app_data_dir().map_err(|e| e.to_string())
}

pub fn engine_dir(app: &AppHandle) -> Result<PathBuf, String> {
    if let Ok(p) = std::env::var("CAREER_DESK_ENGINE_DIR") {
        return Ok(PathBuf::from(p));
    }
    Ok(app_data(app)?.join("engine"))
}

fn managed_node(app: &AppHandle) -> Option<PathBuf> {
    let dist = node_dist()?;
    let folder = dist.archive.trim_end_matches(".tar.gz").trim_end_matches(".zip");
    let root = app_data(app).ok()?.join("runtime").join(folder);
    #[cfg(windows)]
    let bin = root.join("node.exe");
    #[cfg(not(windows))]
    let bin = root.join("bin").join("node");
    bin.is_file().then_some(bin)
}

/// The Node binary every engine process runs with: `CAREER_DESK_NODE` for
/// development, otherwise the managed runtime. A system Node is never used,
/// so every install runs the same tested version.
pub fn node_path(app: &AppHandle) -> Option<PathBuf> {
    let node = std::env::var("CAREER_DESK_NODE").ok().map(PathBuf::from).or_else(|| managed_node(app))?;
    if let Some(dir) = node.parent() {
        prepend_path(dir);
    }
    Some(node)
}

/// npm's JS entry next to a node binary. Running `node npm-cli.js` avoids the
/// Windows `npm.cmd` shim, which can't be spawned without a shell.
pub fn npm_cli(node: &Path) -> Result<PathBuf, String> {
    let real = std::fs::canonicalize(node).unwrap_or_else(|_| node.to_path_buf());
    let mut candidates = Vec::new();
    for n in [node, real.as_path()] {
        if let Some(bin) = n.parent() {
            candidates.push(bin.join("node_modules/npm/bin/npm-cli.js")); // Windows layout
            if let Some(prefix) = bin.parent() {
                candidates.push(prefix.join("lib/node_modules/npm/bin/npm-cli.js")); // Unix layout
            }
        }
    }
    candidates.into_iter().find(|p| p.is_file()).ok_or_else(|| format!("npm was not found next to {}.", node.display()))
}

/// A `node` command with the environment every engine process gets.
pub fn node_cmd(app: &AppHandle, node: &Path) -> Result<std::process::Command, String> {
    let mut c = base_cmd(node);
    // PLAYWRIGHT_BROWSERS_PATH is deliberately left unset: Playwright's
    // Chromium goes to its usual per-user cache, exactly as for a CLI install.
    // Setting it would also turn off upstream's rule that third-party pages
    // open in the installed, auto-updated Google Chrome (lib/browser-launch.mjs).
    c.env("PLAYWRIGHT_SKIP_BROWSER_GC", "1");
    if let Some(dir) = settings::load(app).data_dir {
        c.env("CAREER_OPS_ROOT", dir);
    }
    Ok(c)
}

// ---------- status ----------

#[derive(Serialize, Default)]
pub struct Item {
    ok: bool,
    detail: String,
}

#[derive(Serialize)]
pub struct Status {
    tag: &'static str,
    node_version: &'static str,
    setup_complete: bool,
    node: Item,
    git: Item,
    engine: Item,
    chromium: Item,
    /// A Chrome-family browser already installed, if any (name).
    system_browser: Option<&'static str>,
    use_system_browser: bool,
    data_dir: Option<String>,
    default_data_dir: String,
    platform: &'static str,
}

pub fn engine_ready(dir: &Path) -> bool {
    dir.join(".git").exists()
        && dir.join("node_modules").exists()
        && dir.join("web/node_modules").exists()
        && dir.join("web/.next/BUILD_ID").exists()
}

fn git_item() -> Item {
    let Ok(git) = which::which("git") else {
        return Item { ok: false, detail: "Not installed".into() };
    };
    // On macOS /usr/bin/git is a stub until the Command Line Tools are
    // installed; running it would pop up Apple's installer unasked.
    #[cfg(target_os = "macos")]
    if git == Path::new("/usr/bin/git") {
        let clt = base_cmd("xcode-select").arg("-p").output().map(|o| o.status.success()).unwrap_or(false);
        if !clt {
            return Item { ok: false, detail: "Needs Apple's Command Line Tools".into() };
        }
    }
    let mut cmd = base_cmd(&git);
    cmd.arg("--version");
    match output_with_timeout(cmd, Duration::from_secs(10)) {
        Some((true, out)) => Item { ok: true, detail: out.trim().to_string() },
        _ => Item { ok: false, detail: format!("Found at {} but it did not run", git.display()) },
    }
}

/// Upstream's CANDIDATES list in lib/browser-launch.mjs, in the same order,
/// so the browser named here is the one CAREER_OPS_BROWSER_AUTODETECT picks.
fn system_browsers() -> Vec<(&'static str, &'static str)> {
    #[cfg(target_os = "macos")]
    return vec![
        ("Brave", "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser"),
        ("Google Chrome", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"),
        ("Microsoft Edge", "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"),
        ("Chromium", "/Applications/Chromium.app/Contents/MacOS/Chromium"),
    ];
    #[cfg(windows)]
    return vec![
        ("Brave", "C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe"),
        ("Brave", "C:\\Program Files (x86)\\BraveSoftware\\Brave-Browser\\Application\\brave.exe"),
        ("Google Chrome", "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"),
        ("Google Chrome", "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe"),
        ("Microsoft Edge", "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"),
    ];
    #[cfg(not(any(target_os = "macos", windows)))]
    return vec![];
}

pub fn system_browser() -> Option<&'static str> {
    system_browsers().into_iter().find(|(_, p)| Path::new(p).is_file()).map(|(n, _)| n)
}

/// Sets or removes one KEY=value line in a .env file, keeping every other line.
fn set_env_line(file: &Path, key: &str, value: Option<&str>) -> Result<(), String> {
    let old = std::fs::read_to_string(file).unwrap_or_default();
    let mut lines: Vec<String> = old
        .lines()
        .filter(|l| {
            let t = l.trim_start().trim_start_matches("export ").trim_start();
            !(t.starts_with(key) && t[key.len()..].trim_start().starts_with('='))
        })
        .map(str::to_string)
        .collect();
    if let Some(v) = value {
        lines.push(format!("{key}={v}"));
    }
    let mut out = lines.join("\n");
    if !out.is_empty() {
        out.push('\n');
    }
    let tmp = file.with_extension("env.tmp");
    std::fs::write(&tmp, out).map_err(|e| e.to_string())?;
    std::fs::rename(&tmp, file).map_err(|e| e.to_string())
}

/// Writes the browser choice into the data root's .env, where upstream reads it.
fn apply_browser_choice(app: &AppHandle) -> Result<(), String> {
    let s = settings::load(app);
    let Some(dir) = s.data_dir else { return Ok(()) };
    set_env_line(&dir.join(".env"), "CAREER_OPS_BROWSER_AUTODETECT", s.use_system_browser.then_some("1"))
}

pub fn use_system_browser(app: &AppHandle, on: bool) -> Result<(), String> {
    if on && system_browser().is_none() {
        return Err("No Chrome, Edge or Brave was found on this computer.".into());
    }
    let mut s = settings::load(app);
    s.use_system_browser = on;
    settings::save(app, &s)?;
    apply_browser_choice(app)
}

fn chromium_item(app: &AppHandle, node: Option<&Path>, engine: &Path) -> Item {
    if settings::load(app).use_system_browser {
        if let Some(name) = system_browser() {
            return Item { ok: true, detail: format!("Using {name}, already on this computer") };
        }
    }
    let Some(node) = node else { return Item { ok: false, detail: "Needs Node.js first".into() } };
    if !engine.join("node_modules/playwright").exists() {
        return Item { ok: false, detail: "Needs career-ops first".into() };
    }
    let Ok(mut cmd) = node_cmd(app, node) else { return Item::default() };
    cmd.current_dir(engine).args([
        "-e",
        "const p=require('playwright').chromium.executablePath();process.stdout.write((require('fs').existsSync(p)?'ok ':'missing ')+p)",
    ]);
    match output_with_timeout(cmd, Duration::from_secs(20)) {
        Some((true, out)) if out.starts_with("ok ") => Item { ok: true, detail: "Installed".into() },
        _ => Item { ok: false, detail: "Not installed (about 280 MB)".into() },
    }
}

#[tauri::command]
pub fn get_status(app: AppHandle) -> Result<Status, String> {
    let s = settings::load(&app);
    let engine = engine_dir(&app)?;
    let node = node_path(&app);
    let node_item = match &node {
        Some(p) => {
            let mut cmd = base_cmd(p);
            cmd.arg("--version");
            match output_with_timeout(cmd, Duration::from_secs(10)) {
                Some((true, v)) => Item { ok: true, detail: format!("{} (managed by career-ops desk)", v.trim()) },
                _ => Item { ok: false, detail: "Installed but did not run".into() },
            }
        }
        None => Item { ok: false, detail: format!("Not installed (Node {NODE_VERSION}, about 50 MB)") },
    };
    let engine_item = if engine_ready(&engine) {
        Item { ok: true, detail: PINNED_TAG.into() }
    } else if engine.join(".git").exists() {
        Item { ok: false, detail: "Downloaded, not yet installed".into() }
    } else {
        Item { ok: false, detail: format!("Not downloaded ({PINNED_TAG})") }
    };
    Ok(Status {
        tag: PINNED_TAG,
        node_version: NODE_VERSION,
        setup_complete: s.setup_complete,
        chromium: chromium_item(&app, node.as_deref(), &engine),
        system_browser: system_browser(),
        use_system_browser: s.use_system_browser,
        node: node_item,
        git: git_item(),
        engine: engine_item,
        data_dir: s.data_dir.map(|p| p.display().to_string()),
        default_data_dir: settings::default_data_dir(&app)?.display().to_string(),
        platform: std::env::consts::OS,
    })
}

// ---------- installers ----------

fn hex(bytes: &[u8]) -> String {
    bytes.iter().map(|b| format!("{b:02x}")).collect()
}

pub fn install_node(app: &AppHandle) -> Result<(), String> {
    if managed_node(app).is_some() {
        return Ok(());
    }
    let dist = node_dist().ok_or("This platform has no managed Node build.")?;
    let runtime = app_data(app)?.join("runtime");
    std::fs::create_dir_all(&runtime).map_err(|e| e.to_string())?;
    let url = format!("https://nodejs.org/dist/{NODE_VERSION}/{}", dist.archive);
    log_line(app, &format!("Downloading {url}"));
    progress(app, "node", Some(0.0), "Downloading Node.js…");

    let mut resp = ureq::get(&url).call().map_err(|e| format!("Download failed: {e}"))?;
    let total: Option<u64> = resp
        .headers()
        .get("content-length")
        .and_then(|v| v.to_str().ok())
        .and_then(|v| v.parse().ok());
    let archive = runtime.join(format!("{}.part", dist.archive));
    let mut file = std::fs::File::create(&archive).map_err(|e| e.to_string())?;
    let mut reader = resp.body_mut().with_config().limit(200 * 1024 * 1024).reader();
    let mut hasher = Sha256::new();
    let (mut done, mut last_pct, mut buf) = (0u64, -1i32, vec![0u8; 64 * 1024]);
    loop {
        let n = reader.read(&mut buf).map_err(|e| format!("Download failed: {e}"))?;
        if n == 0 {
            break;
        }
        hasher.update(&buf[..n]);
        file.write_all(&buf[..n]).map_err(|e| e.to_string())?;
        done += n as u64;
        if let Some(t) = total {
            let pct = (done * 100 / t.max(1)) as i32;
            if pct != last_pct {
                last_pct = pct;
                progress(app, "node", Some(pct as f32), format!("Downloading Node.js… {} of {} MB", done / 1_048_576, t / 1_048_576));
            }
        }
    }
    drop(file);
    let got = hex(&hasher.finalize());
    if got != dist.sha256 {
        let _ = std::fs::remove_file(&archive);
        return Err(format!("The Node.js download did not match its published checksum (got {got}). Nothing was installed."));
    }
    log_line(app, "Checksum verified.");
    progress(app, "node", None, "Unpacking…");
    // `tar` ships with macOS and with Windows 10+ (bsdtar, which reads .zip too).
    let mut cmd = base_cmd("tar");
    cmd.arg(if cfg!(windows) { "-xf" } else { "-xzf" }).arg(&archive).arg("-C").arg(&runtime);
    let result = run_logged(app, cmd, "tar (unpack Node.js)", no_line);
    let _ = std::fs::remove_file(&archive);
    result?;
    managed_node(app).ok_or_else(|| "Node.js unpacked, but its binary is missing.".to_string())?;
    Ok(())
}

pub fn install_git(app: &AppHandle) -> Result<(), String> {
    #[cfg(target_os = "macos")]
    {
        // Opens Apple's own installer dialog; the user confirms there.
        let _ = app;
        base_cmd("xcode-select").arg("--install").spawn().map_err(|e| e.to_string())?;
        Ok(())
    }
    #[cfg(not(target_os = "macos"))]
    {
        use tauri_plugin_opener::OpenerExt;
        app.opener()
            .open_url("https://git-scm.com/downloads/win", None::<&str>)
            .map_err(|e| e.to_string())
    }
}

fn write_marker(app: &AppHandle, engine: &Path) -> Result<(), String> {
    // `.career-ops-data` is upstream's own, git-ignored way to point a
    // checkout at a separate data root, so AI CLI sessions in the checkout
    // read the same folder as the app.
    if let (Some(data), true) = (settings::load(app).data_dir, engine.join(".git").exists()) {
        std::fs::write(engine.join(".career-ops-data"), format!("{}\n", data.display())).map_err(|e| e.to_string())?;
    }
    Ok(())
}

pub fn install_engine(app: &AppHandle) -> Result<(), String> {
    let node = node_path(app).ok_or("Install Node.js first.")?;
    let npm = npm_cli(&node)?;
    let dir = engine_dir(app)?;

    if !dir.join(".git").exists() {
        progress(app, "engine", None, format!("Downloading career-ops {PINNED_TAG}…"));
        let git = which::which("git").map_err(|_| "Install git first.".to_string())?;
        if let Some(parent) = dir.parent() {
            std::fs::create_dir_all(parent).map_err(|e| e.to_string())?;
        }
        let mut cmd = base_cmd(git);
        cmd.args(["clone", "--depth", "1", "--branch", PINNED_TAG, REPO_URL]).arg(&dir);
        run_logged(app, cmd, &format!("git clone --branch {PINNED_TAG}"), no_line)?;
    }
    write_marker(app, &dir)?;

    let npm_cmd = |args: &[&str]| -> Result<std::process::Command, String> {
        let mut c = node_cmd(app, &node)?;
        c.arg(&npm).args(args).current_dir(&dir);
        // Chromium gets its own step with progress and verification.
        c.env("PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD", "1");
        Ok(c)
    };
    if !dir.join("node_modules").exists() {
        progress(app, "engine", None, "Installing career-ops dependencies…");
        // Upstream ships no root lockfile and documents `npm install`.
        let sub = if dir.join("package-lock.json").exists() { "ci" } else { "install" };
        run_logged(app, npm_cmd(&[sub, "--no-audit", "--no-fund"])?, &format!("npm {sub}"), no_line)?;
    }
    if !dir.join("web/node_modules").exists() {
        progress(app, "engine", None, "Installing web UI dependencies…");
        run_logged(app, npm_cmd(&["--prefix", "web", "ci", "--no-audit", "--no-fund"])?, "npm --prefix web ci", no_line)?;
    }
    if !dir.join("web/.next/BUILD_ID").exists() {
        progress(app, "engine", None, "Building the web UI (about a minute)…");
        run_logged(app, npm_cmd(&["--prefix", "web", "run", "build"])?, "npm --prefix web run build", no_line)?;
    }
    Ok(())
}

pub fn install_chromium(app: &AppHandle) -> Result<(), String> {
    let node = node_path(app).ok_or("Install Node.js first.")?;
    let dir = engine_dir(app)?;
    let mut cmd = node_cmd(app, &node)?;
    cmd.arg(dir.join("node_modules/playwright/cli.js")).args(["install", "chromium"]).current_dir(&dir);
    progress(app, "chromium", Some(0.0), "Downloading the PDF browser…");
    // Playwright prints lines like "|■■■■      |  40% of 150.2 MiB".
    run_logged(app, cmd, "playwright install chromium", |app, line| {
        if let Some(i) = line.find("% of") {
            let num: String = line[..i].chars().rev().take_while(|c| c.is_ascii_digit()).collect::<Vec<_>>().into_iter().rev().collect();
            if let Ok(pct) = num.parse::<f32>() {
                progress(app, "chromium", Some(pct), line.trim().trim_matches('|').trim().to_string());
            }
        } else if line.starts_with("Downloading") {
            progress(app, "chromium", Some(0.0), line.to_string());
        }
    })
}

// ---------- data folder ----------

pub fn set_data_dir(app: &AppHandle, path: PathBuf) -> Result<(), String> {
    if !path.is_absolute() {
        return Err("Choose a full folder path.".into());
    }
    let engine = engine_dir(app)?;
    if path.starts_with(&engine) {
        return Err("Choose a folder outside the app's career-ops copy, so updates never touch your files.".into());
    }
    // The folders upstream's data-root recipe creates (docs/BACKUP_STRATEGIES.md).
    for sub in ["config", "modes", "batch"] {
        std::fs::create_dir_all(path.join(sub)).map_err(|e| format!("Could not create {}: {e}", path.display()))?;
    }
    let mut s = settings::load(app);
    s.data_dir = Some(path);
    settings::save(app, &s)?;
    write_marker(app, &engine)?;
    apply_browser_choice(app)
}

// ---------- AI CLIs ----------

/// Mirrors upstream's registry in web/src/lib/clis.ts (KNOWN + searchDirs).
const CLIS: &[(&str, &str, &str, &str)] = &[
    ("claude", "Claude Code", "claude", "https://claude.ai/code"),
    ("codex", "Codex", "codex", "https://github.com/openai/codex"),
    ("gemini", "Gemini CLI", "gemini", "https://github.com/google-gemini/gemini-cli"),
    ("kimi", "Kimi Code CLI", "kimi", "https://www.kimi.com/code/docs/en/"),
    ("opencode", "OpenCode", "opencode", "https://opencode.ai"),
    ("pi", "Pi", "pi", "https://github.com/earendil-works/pi"),
    ("copilot", "GitHub Copilot CLI", "copilot", "https://docs.github.com/en/copilot/github-copilot-in-the-cli"),
    ("qwen", "Qwen CLI", "qwen", "https://qwen.ai/qwencode"),
    ("antigravity", "Antigravity CLI", "agy", "https://antigravity.google"),
    ("grok", "Grok Build CLI", "grok", "https://docs.x.ai/build/overview"),
    ("hermes", "Hermes Agent", "hermes", "https://github.com/NousResearch/hermes-agent"),
    ("omp", "Oh My Pi", "omp", "https://github.com/can1357/oh-my-pi"),
];

pub fn cli_search_path() -> std::ffi::OsString {
    let home = std::env::var_os(if cfg!(windows) { "USERPROFILE" } else { "HOME" }).map(PathBuf::from).unwrap_or_default();
    let mut dirs: Vec<PathBuf> = std::env::split_paths(&std::env::var_os("PATH").unwrap_or_default()).collect();
    for rel in [".local/bin", ".grok/bin", ".npm-global/bin", ".bun/bin", ".deno/bin", ".kimi-code/bin", ".opencode/bin"] {
        dirs.push(home.join(rel));
    }
    dirs.extend(["/opt/homebrew/bin", "/usr/local/bin", "/usr/bin"].map(PathBuf::from));
    #[cfg(windows)]
    {
        let local = std::env::var_os("LOCALAPPDATA").map(PathBuf::from).unwrap_or_else(|| home.join("AppData/Local"));
        let roaming = std::env::var_os("APPDATA").map(PathBuf::from).unwrap_or_else(|| home.join("AppData/Roaming"));
        dirs.extend([local.join("agy/bin"), local.join("grok/bin"), local.join("Microsoft/WindowsApps"), roaming.join("npm")]);
    }
    std::env::join_paths(dirs).unwrap_or_default()
}

#[derive(Serialize)]
pub struct Cli {
    id: &'static str,
    name: &'static str,
    url: &'static str,
    path: Option<String>,
    version: Option<String>,
    /// Some(true/false) where the CLI has a status command; None = can't tell.
    signed_in: Option<bool>,
}

/// How to sign in to each CLI, and how to ask whether it is signed in.
/// CLIs without a dedicated login command sign in on their first run.
pub fn login_args(id: &str) -> &'static [&'static str] {
    match id {
        "claude" => &["auth", "login"],
        "codex" => &["login"],
        _ => &[],
    }
}

fn status_args(id: &str) -> Option<&'static [&'static str]> {
    match id {
        "claude" => Some(&["auth", "status"]),
        "codex" => Some(&["login", "status"]),
        _ => None,
    }
}

/// Exit status only; the output (which can hold an account email) is never logged.
fn signed_in(id: &str, path: &Path) -> Option<bool> {
    let args = status_args(id)?;
    let mut cmd = base_cmd(path);
    cmd.args(args);
    let (ok, out) = output_with_timeout(cmd, Duration::from_secs(10))?;
    let compact: String = out.chars().filter(|c| !c.is_whitespace()).collect();
    Some(ok && !compact.contains("\"loggedIn\":false") && !out.to_lowercase().contains("not logged in"))
}

/// Full path of an installed CLI, searched the way upstream searches.
pub fn find_cli(id: &str) -> Option<PathBuf> {
    let bin = CLIS.iter().find(|c| c.0 == id)?.2;
    which::which_in(bin, Some(cli_search_path()), std::env::temp_dir()).ok()
}

#[tauri::command]
pub async fn detect_clis() -> Vec<Cli> {
    let search = cli_search_path();
    let handles: Vec<_> = CLIS
        .iter()
        .map(|&(id, name, bin, url)| {
            let search = search.clone();
            std::thread::spawn(move || {
                let cwd = std::env::temp_dir();
                let path = which::which_in(bin, Some(&search), cwd).ok();
                let version = path.as_ref().and_then(|p| {
                    let mut cmd = base_cmd(p);
                    cmd.arg("--version");
                    output_with_timeout(cmd, Duration::from_secs(8))
                        .filter(|(ok, _)| *ok)
                        .and_then(|(_, out)| out.lines().find(|l| !l.trim().is_empty()).map(|l| l.trim().chars().take(60).collect()))
                });
                let signed_in = path.as_ref().filter(|_| version.is_some()).and_then(|p| signed_in(id, p));
                Cli { id, name, url, path: path.map(|p| p.display().to_string()), version, signed_in }
            })
        })
        .collect();
    handles.into_iter().filter_map(|h| h.join().ok()).collect()
}

/// Records the user's CLI with upstream's own `remember-cli.mjs`.
pub fn choose_cli(app: &AppHandle, id: &str) -> Result<(), String> {
    if !CLIS.iter().any(|c| c.0 == id) {
        return Err("Unknown CLI".into());
    }
    let node = node_path(app).ok_or("Install Node.js first.")?;
    let dir = engine_dir(app)?;
    let mut cmd = node_cmd(app, &node)?;
    cmd.arg("remember-cli.mjs").arg(id).current_dir(&dir);
    run_logged(app, cmd, &format!("node remember-cli.mjs {id}"), no_line)
}

// ---------- health check ----------

/// Upstream's `node doctor.mjs --json`, returned as-is for the checklist.
pub fn doctor(app: &AppHandle) -> Result<serde_json::Value, String> {
    let node = node_path(app).ok_or("Install Node.js first.")?;
    let dir = engine_dir(app)?;
    let mut cmd = node_cmd(app, &node)?;
    cmd.args(["doctor.mjs", "--json"]).current_dir(&dir);
    log_line(app, "$ node doctor.mjs --json");
    let (_, out) = output_with_timeout(cmd, Duration::from_secs(60)).ok_or("The health check timed out.")?;
    let start = out.find('{').ok_or("The health check returned no result.")?;
    serde_json::from_str(&out[start..]).map_err(|e| format!("Could not read the health check: {e}"))
}
