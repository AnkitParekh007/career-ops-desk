//! App settings, stored as JSON in the app config folder.

use std::path::PathBuf;

use serde::{Deserialize, Serialize};
use tauri::{AppHandle, Manager};

#[derive(Serialize, Deserialize, Default, Clone)]
pub struct Settings {
    /// The user's career-ops data root (CV, tracker, reports). Kept outside
    /// the engine checkout so engine updates never touch it.
    pub data_dir: Option<PathBuf>,
    /// Set when the user finishes the setup wizard.
    #[serde(default)]
    pub setup_complete: bool,
    /// Use a Chrome-family browser already on this computer for PDFs instead
    /// of downloading Playwright's Chromium. Written to the data root's .env
    /// as upstream's own CAREER_OPS_BROWSER_AUTODETECT=1.
    #[serde(default)]
    pub use_system_browser: bool,
}

fn file(app: &AppHandle) -> Result<PathBuf, String> {
    Ok(app.path().app_config_dir().map_err(|e| e.to_string())?.join("settings.json"))
}

pub fn load(app: &AppHandle) -> Settings {
    file(app)
        .ok()
        .and_then(|f| std::fs::read_to_string(f).ok())
        .and_then(|s| serde_json::from_str(&s).ok())
        .unwrap_or_default()
}

pub fn save(app: &AppHandle, s: &Settings) -> Result<(), String> {
    let f = file(app)?;
    if let Some(dir) = f.parent() {
        std::fs::create_dir_all(dir).map_err(|e| e.to_string())?;
    }
    let tmp = f.with_extension("json.tmp");
    std::fs::write(&tmp, serde_json::to_vec_pretty(s).map_err(|e| e.to_string())?).map_err(|e| e.to_string())?;
    std::fs::rename(tmp, f).map_err(|e| e.to_string())
}

pub fn default_data_dir(app: &AppHandle) -> Result<PathBuf, String> {
    app.path()
        .document_dir()
        .map(|d| d.join("career-ops desk"))
        .map_err(|e| e.to_string())
}
