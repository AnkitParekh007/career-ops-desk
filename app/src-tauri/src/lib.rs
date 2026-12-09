mod engine;
mod proc;
mod provision;
mod pty;
mod settings;

use tauri::menu::{Menu, MenuItem, PredefinedMenuItem, Submenu};
use tauri::webview::{NewWindowResponse, PageLoadEvent, WebviewWindowBuilder};
use tauri::{AppHandle, Manager, Url, WebviewUrl};
use tauri_plugin_opener::OpenerExt;

/// Pages that may load inside the window: the app's own pages and the
/// loopback career-ops server. Everything else opens in the default browser.
fn is_internal(url: &Url) -> bool {
    match url.scheme() {
        "tauri" | "about" | "data" | "blob" => true,
        "http" | "https" => matches!(url.host_str(), Some("tauri.localhost") | Some("127.0.0.1") | Some("localhost")),
        _ => false,
    }
}

fn open_external(app: &AppHandle, url: &Url) {
    if matches!(url.scheme(), "http" | "https" | "mailto") {
        let _ = app.opener().open_url(url.as_str(), None::<&str>);
    }
}

fn open_setup(app: &AppHandle) {
    let state = app.state::<engine::EngineState>();
    let home = state.home_url.lock().unwrap().clone();
    if let (Some(mut url), Some(w)) = (home, app.get_webview_window("main")) {
        url.set_query(Some("view=setup"));
        let _ = w.navigate(url);
    }
}

fn build_menu(app: &AppHandle) -> tauri::Result<Menu<tauri::Wry>> {
    let setup = MenuItem::with_id(app, "setup", "Setup && Health…", true, Some("CmdOrCtrl+,"))?;
    let reload = MenuItem::with_id(app, "reload", "Reload", true, Some("CmdOrCtrl+R"))?;
    let logs = MenuItem::with_id(app, "logs", "Show Logs Folder", true, None::<&str>)?;
    let menu = Menu::default(app)?;
    #[cfg(target_os = "macos")]
    {
        // Insert into the app menu (first submenu), after "About".
        if let Some(app_menu) = menu.items()?.first().and_then(|i| i.as_submenu().cloned()) {
            app_menu.insert(&PredefinedMenuItem::separator(app)?, 1)?;
            app_menu.insert(&setup, 2)?;
        }
        if let Some(view) = menu.items()?.iter().find_map(|i| i.as_submenu().filter(|s| s.text().ok().as_deref() == Some("View")).cloned()) {
            view.prepend(&reload)?;
        }
        let help = Submenu::with_items(app, "Help", true, &[&logs])?;
        menu.append(&help)?;
        return Ok(menu);
    }
    #[cfg(not(target_os = "macos"))]
    {
        let _ = menu;
        let quit = PredefinedMenuItem::quit(app, None)?;
        let file = Submenu::with_items(app, "career-ops desk", true, &[&setup, &reload, &logs, &PredefinedMenuItem::separator(app)?, &quit])?;
        Menu::with_items(app, &[&file])
    }
}

pub fn run() {
    #[cfg(target_os = "macos")]
    proc::fix_path();

    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init())
        .manage(engine::EngineState::default())
        .manage(pty::TermState::default())
        .invoke_handler(tauri::generate_handler![
            provision::get_status,
            provision::detect_clis,
            engine::run_task,
            engine::set_data_dir,
            engine::choose_cli,
            engine::use_system_browser,
            engine::run_doctor,
            engine::finish_setup,
            engine::open_career_ops,
            engine::open_logs,
            pty::term_start,
            pty::term_write,
            pty::term_resize,
            pty::term_stop,
        ])
        .menu(build_menu)
        .on_menu_event(|app, event| match event.id().as_ref() {
            "setup" => open_setup(app),
            "reload" => {
                if let Some(w) = app.get_webview_window("main") {
                    let _ = w.eval("location.reload()");
                }
            }
            "logs" => {
                let _ = engine::open_logs(app.clone());
            }
            _ => {}
        })
        .setup(|app| {
            let nav_app = app.handle().clone();
            let popup_app = app.handle().clone();
            let builder = WebviewWindowBuilder::new(app, "main", WebviewUrl::App("index.html".into()))
                .title("career-ops desk")
                .inner_size(1280.0, 840.0)
                .min_inner_size(900.0, 600.0)
                // Stay hidden until the first page has loaded, so a cold
                // WebView2 start never shows an empty white window.
                .visible(false)
                .on_page_load(|w, payload| {
                    if payload.event() == PageLoadEvent::Finished {
                        let _ = w.show();
                    }
                })
                .on_navigation(move |url| {
                    if is_internal(url) {
                        true
                    } else {
                        open_external(&nav_app, url);
                        false
                    }
                })
                .on_new_window(move |url, _features| {
                    // target=_blank and window.open: show outside the app.
                    open_external(&popup_app, &url);
                    NewWindowResponse::Deny
                });
            // Test builds only (cargo feature "e2e"): expose DevTools so CI can
            // click through the setup wizard. Keeps wry's default arguments.
            #[cfg(all(windows, feature = "e2e"))]
            let builder = builder.additional_browser_args(
                "--remote-debugging-port=9222 --disable-features=msWebOOUI,msPdfOOUI,msSmartScreenProtection",
            );
            let window = builder.build()?;
            // Fallback: never leave the window hidden if the load event is missed.
            let fallback = window.clone();
            std::thread::spawn(move || {
                std::thread::sleep(std::time::Duration::from_secs(5));
                let _ = fallback.show();
            });
            *app.state::<engine::EngineState>().home_url.lock().unwrap() = window.url().ok();
            Ok(())
        })
        .build(tauri::generate_context!())
        .expect("error while building career-ops desk")
        .run(|app, event| {
            if let tauri::RunEvent::Exit = event {
                engine::stop(app);
                pty::stop(&app.state::<pty::TermState>());
            }
        });
}
