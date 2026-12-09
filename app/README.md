# career-ops desk

A desktop app for [career-ops](https://github.com/career-ops-hq/career-ops). It is not affiliated with the career-ops project.

> **Name and brand:** career-ops' [TRADEMARK.md](https://github.com/career-ops-hq/career-ops/blob/main/TRADEMARK.md) requires written permission for a product name that includes "career-ops" and for using its visual identity commercially. Get that permission (hi@santifer.io, subject "Trademark request") before publishing builds under this name. The colours are career-ops' own design tokens (`web/src/app/globals.css`, brand `#dd7627`); the icon is this app's own, not the career-ops logo.

The app installs everything career-ops needs, then shows career-ops' own web UI (`web/`) in a native window. It never edits upstream files: every step either downloads a pinned, verified artifact or runs one of upstream's own commands.

## First run: the setup wizard

| Step | What it does |
|---|---|
| Install → Node.js | Downloads Node v26.15.0 from nodejs.org into the app data folder and checks it against the SHA-256 hard-coded in `provision.rs`. A system Node is never used. |
| Install → git | Detects git. If it's missing, macOS opens Apple's Command Line Tools installer and Windows opens git-scm.com. On macOS the `/usr/bin/git` stub is never run before the tools are installed, because that would pop the installer up unasked. |
| Install → career-ops | Runs `git clone --branch career-ops-v1.41.0`, then `npm install` (upstream ships no root lockfile), `npm --prefix web ci` and `npm --prefix web run build`. |
| Install → PDF browser | Runs `playwright install chromium` into Playwright's usual per-user cache, with a progress bar. If Brave, Chrome, Edge or Chromium is installed, **Use <browser>** skips the ~280 MB download by writing upstream's own `CAREER_OPS_BROWSER_AUTODETECT=1` to the data folder's `.env`. **Download instead** removes the line again. |
| Your files | Sets the career-ops data root (default `~/Documents/career-ops desk`). It creates the folders from upstream's data-root recipe and writes upstream's git-ignored `.career-ops-data` marker, so AI CLI sessions in the checkout use the same folder. |
| AI assistant | Detects the 12 CLIs in upstream's registry, using the same search folders as `web/src/lib/clis.ts`. The choice is saved with upstream's `node remember-cli.mjs <id>`. Claude Code and Codex show **Signed in / Not signed in** from their own status commands (`claude auth status`, `codex login status`; only the result is used, the output is never logged). **Sign in…** runs the CLI's own sign-in (`claude auth login`, `codex login`, or the CLI itself for the others) in a built-in terminal (xterm.js + a real PTY, ConPTY on Windows). |
| Health check | Runs upstream's `node doctor.mjs --json` and shows the result as a checklist. |

Later launches go straight to career-ops. **career-ops desk → Setup & Health…** (⌘,) reopens the wizard, View → Reload reloads, and Help → Show Logs Folder opens the logs.

## Runtime behaviour

- **Server:** `node web/server.mjs start -p <random port>` on `127.0.0.1`. It runs under a small Node watchdog that kills its process group when the app's stdin pipe closes, so it can't outlive the app (verified with `kill -9` on macOS).
- **Windows cleanup:** the server and the sign-in terminal are put in a Job Object with `KILL_ON_JOB_CLOSE`, so Windows ends them and everything they started when the app exits, crashes included. Links the app opens in a browser are not in the job.
- **PDF helper:** career-ops starts its own detached PDF process (`generate-pdf.mjs --pdf-server`), which exits after 30 idle minutes by design. On macOS it can outlive the app until then; that is upstream behaviour.
- **Every engine process gets these variables:**
  - `CAREER_OPS_ROOT`: the chosen data folder.
  - `PLAYWRIGHT_SKIP_BROWSER_GC=1`
  - `PLAYWRIGHT_BROWSERS_PATH` is deliberately **not** set. Setting it would switch off upstream's rule that job sites open in the installed, auto-updated Google Chrome (`lib/browser-launch.mjs`).
  - `PATH`, with the managed Node first.
- **Window security:** links that leave the app's own pages or the loopback server open in the default browser, and `target=_blank` too. Only the local setup page has Tauri IPC (`core`, `dialog:allow-open`, `opener:default`); the career-ops page gets none.
- **Logs:** `~/Library/Logs/app.careerdesk.desktop/engine.log`
- **Disk use after setup:** about 1.6 GB. Node is 222 MB, the engine and node_modules 796 MB, and Chromium plus its headless shell plus ffmpeg 586 MB (about 1 GB if you use an installed browser instead).
- **Development overrides:**
  - `CAREER_DESK_ENGINE_DIR`: use a different checkout.
  - `CAREER_DESK_NODE`: use a specific Node binary.

## Build

```bash
npm install
```

```bash
CI=true npx tauri build --bundles dmg
```

`CI=true` skips the Finder window styling, which otherwise waits for an Automation permission prompt. Run `npx tauri dev` for development. Requirements: Rust (stable), Node 22.13+.

**Installers for both platforms:** `.github/workflows/desktop-build.yml` builds the macOS `.dmg` (Apple silicon and Intel) and the Windows `.exe` installer (NSIS, per-user, no admin rights) on GitHub's runners. Run it from the Actions tab or push a `desk-v*` tag. Signing is optional: add the Apple and Windows certificate secrets listed at the top of the workflow and the same run produces signed (and, on macOS, notarized) installers. Without them the installers are unsigned, so macOS Gatekeeper and Windows SmartScreen warn on first open.

`ui/vendor/xterm/` holds @xterm/xterm 5.5.0 and @xterm/addon-fit 0.10.0 (MIT), copied from `node_modules` so the app needs no network for its own UI.
