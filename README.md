<div align="center">

<img src="app/icon-source.svg" width="96" alt="career-ops desk icon">

# career-ops desk

**A desktop app for [career-ops](https://github.com/career-ops-hq/career-ops). Install it, click through setup, and use career-ops without opening a terminal.**

[![desktop-build](https://github.com/AnkitParekh007/career-ops-desk/actions/workflows/desktop-build.yml/badge.svg)](https://github.com/AnkitParekh007/career-ops-desk/actions/workflows/desktop-build.yml)
![Tauri 2](https://img.shields.io/badge/Tauri-2.13-dd7627)
![Rust](https://img.shields.io/badge/Rust-stable-dd7627)
![macOS | Windows](https://img.shields.io/badge/macOS%20%7C%20Windows-supported-dd7627)
![License: MIT](https://img.shields.io/badge/license-MIT-dd7627)

**[Website & docs](https://ankitparekh007.github.io/career-ops-desk/)** · [Download](https://ankitparekh007.github.io/career-ops-desk/download/) · [Quick start](https://ankitparekh007.github.io/career-ops-desk/docs/)

<img src="docs/images/main.jpg" width="860" alt="career-ops running inside the career-ops desk window">

</div>

> [!NOTE]
> This is an independent project, not an official career-ops product. The name and brand colours are pending permission from the career-ops maintainer under their [TRADEMARK.md](https://github.com/career-ops-hq/career-ops/blob/main/TRADEMARK.md). The proposal is in [career-ops Discussion #8919](https://github.com/career-ops-hq/career-ops/discussions/8919).

---

## Contents

- [Why](#why)
- [What it does](#what-it-does)
- [Screenshots](#screenshots)
- [Architecture](#architecture)
  - [System overview](#system-overview)
  - [First run](#first-run)
  - [Every launch](#every-launch)
  - [Process lifecycle and cleanup](#process-lifecycle-and-cleanup)
  - [Where things live on disk](#where-things-live-on-disk)
  - [Security model](#security-model)
- [Repository layout](#repository-layout)
- [Rust ↔ UI commands](#rust--ui-commands)
- [Building](#building)
- [CI and releases](#ci-and-releases)
- [Status and roadmap](#status-and-roadmap)
- [Design rules](#design-rules)
- [License](#license)

## Why

career-ops is a local-first, AI-assisted job search system. To run it today you need to:
- clone a repo;
- install Node, git and Playwright;
- edit config files;
- run CLI commands.

That shuts out most of the people it's meant for.

career-ops desk is a small native shell that does all of that for you. **It changes no career-ops feature.** It installs the existing local core, runs career-ops' own commands, and shows career-ops' own web UI (`web/`) in a window.

## What it does

| | |
|---|---|
| **One-click setup** | Downloads a private Node.js (checksum-verified), clones career-ops at a pinned release, installs dependencies and builds the web UI. |
| **Your files, your folder** | You choose where your CV, tracker, reports and PDFs live (default `~/Documents/career-ops desk`). Updates never touch that folder. |
| **AI assistant picker** | Detects the AI CLIs career-ops supports (Claude Code, Codex, Gemini, Kimi, OpenCode, Copilot, Qwen and more). For Claude Code and Codex it shows **Signed in / Not signed in**. |
| **Sign in without a terminal** | **Sign in…** runs the CLI's own login in a built-in terminal (xterm.js on a real PTY, ConPTY on Windows). The app never sees your credentials. |
| **PDFs without a 280 MB download** | If Chrome, Edge or Brave is installed, use it for PDFs instead of downloading Playwright's Chromium. |
| **Health check** | Shows career-ops' own `doctor.mjs --json` as a readable checklist. |
| **Clean shutdown** | Quitting stops the local server and everything it started. On Windows a crash does too, via a Job Object. |
| **Installers** | macOS `.dmg` (Apple silicon and Intel) and a Windows `.exe` (per-user, no admin rights), built by GitHub Actions. |

## Screenshots

| Install | AI assistant | Sign-in terminal |
|---|---|---|
| <img src="docs/images/setup-install.jpg" alt="Install step"> | <img src="docs/images/setup-ai.jpg" alt="AI assistant step"> | <img src="docs/images/signin-terminal.jpg" alt="Built-in sign-in terminal"> |

## Architecture

The app has three parts:

1. **A single HTML page** (`app/ui/index.html`) for setup.
2. **A Rust core** (Tauri 2) that installs and supervises processes.
3. **career-ops itself**, unmodified, running as a local Node server whose UI the window shows once setup is done.

### System overview

```mermaid
flowchart LR
    classDef brand fill:#dd7627,stroke:#a8561a,color:#2a1d12
    classDef soft fill:#fbe9da,stroke:#dd7627,color:#2a1d12
    classDef ext fill:#f7f6f3,stroke:#b9b4aa,color:#2a1d12,stroke-dasharray:4 3

    subgraph APP["career-ops desk (Tauri 2)"]
        direction TB
        UI["Setup UI<br/>app/ui/index.html<br/><i>vanilla JS + xterm.js</i>"]:::soft
        subgraph CORE["Rust core (app/src-tauri/src)"]
            direction TB
            LIB["lib.rs<br/>window, menu, navigation guard"]:::brand
            PROV["provision.rs<br/>install & detect"]:::brand
            ENG["engine.rs<br/>start / stop server"]:::brand
            PTY["pty.rs<br/>sign-in terminal"]:::brand
            PROC["proc.rs<br/>spawn, logs, PATH,<br/>Windows Job Object"]:::brand
            SET["settings.rs<br/>settings.json"]:::brand
        end
        UI <-- "Tauri IPC<br/>invoke() + events" --> CORE
    end

    subgraph ENGINE["career-ops engine (unmodified, pinned tag)"]
        direction TB
        WD["Node watchdog"]:::soft
        WEB["web/server.mjs<br/>Next.js UI on 127.0.0.1:random"]:::soft
        DOC["doctor.mjs · remember-cli.mjs<br/>generate-pdf.mjs …"]:::soft
        WD --> WEB
    end

    NODE["Managed Node.js<br/>(SHA-256 verified)"]:::ext
    CLIS["AI CLIs<br/>claude · codex · gemini …"]:::ext
    BROWSER["Playwright Chromium<br/>or system Chrome / Edge / Brave"]:::ext
    DATA[("Your data folder<br/>CAREER_OPS_ROOT")]:::ext

    PROV -- "download / git clone / npm" --> ENGINE
    PROV --> NODE
    ENG -- "spawn" --> WD
    PTY -- "PTY / ConPTY" --> CLIS
    LIB -- "WebView shows" --> WEB
    ENGINE -- "reads & writes" --> DATA
    ENGINE -- "runs" --> CLIS
    ENGINE -- "PDFs" --> BROWSER
    NODE -. "runs" .-> ENGINE
```

### First run

The setup page walks through five steps. Each step either downloads a pinned, verified artifact or runs one of career-ops' own commands.

```mermaid
sequenceDiagram
    autonumber
    actor U as You
    participant UI as Setup UI
    participant R as Rust core
    participant N as nodejs.org
    participant G as GitHub (career-ops)
    participant E as career-ops engine

    U->>UI: Install everything
    UI->>R: run_task("node")
    R->>N: download Node v26.15.0
    R->>R: verify SHA-256, unpack to app data
    UI->>R: run_task("engine")
    R->>G: git clone --branch career-ops-v1.41.0
    R->>E: npm install · npm --prefix web ci · web build
    UI->>R: run_task("chromium") or use_system_browser(true)
    R-->>UI: progress events (log lines, % bars)

    U->>UI: Choose data folder
    UI->>R: set_data_dir(path)
    R->>R: create folders, write .career-ops-data marker

    U->>UI: Pick AI assistant
    UI->>R: detect_clis()
    R-->>UI: installed CLIs + signed-in status
    opt Not signed in
        U->>UI: Sign in…
        UI->>R: term_start(cli, "login")
        R-->>UI: term-data (base64 PTY output)
        U->>UI: keystrokes
        UI->>R: term_write
    end
    UI->>R: choose_cli(id)
    R->>E: node remember-cli.mjs <id>

    UI->>R: run_doctor()
    R->>E: node doctor.mjs --json
    E-->>UI: checklist
    U->>UI: Open career-ops
    UI->>R: finish_setup()
```

### Every launch

```mermaid
flowchart TD
    classDef brand fill:#dd7627,stroke:#a8561a,color:#2a1d12
    classDef soft fill:#fbe9da,stroke:#dd7627,color:#2a1d12

    A([App starts]) --> B{setup_complete<br/>in settings.json?}
    B -- no --> S[Show setup wizard]:::soft
    B -- yes --> C{Node, engine and<br/>data folder present?}
    C -- no --> S
    C -- yes --> D[Pick a free loopback port]
    D --> E["Spawn Node watchdog →<br/>web/server.mjs start -p PORT"]:::brand
    E --> F{HTTP < 500 within 2 min?}
    F -- "server exited / timeout" --> X[Show error + logs,<br/>offer Setup]:::soft
    F -- yes --> G["Navigate window to<br/>http://127.0.0.1:PORT/"]:::brand
    G --> H([career-ops web UI])
    S -. "Setup & Health… (⌘,)" .- H
```

### Process lifecycle and cleanup

No process should outlive the app. There are two layers of protection:

```mermaid
flowchart LR
    classDef brand fill:#dd7627,stroke:#a8561a,color:#2a1d12
    classDef soft fill:#fbe9da,stroke:#dd7627,color:#2a1d12

    APP["career-ops desk"]:::brand -- "stdin pipe" --> WD["Node watchdog<br/>(own process group)"]:::soft
    WD --> SRV["web/server.mjs<br/>+ Next.js workers"]:::soft
    APP -- "PTY" --> CLI["AI CLI sign-in"]:::soft

    subgraph Q["Normal quit"]
        Q1["RunEvent::Exit → engine::stop()<br/>SIGTERM group → 5 s → SIGKILL<br/>(Windows: taskkill /T /F)"]
    end
    subgraph C["Crash / kill -9"]
        C1["stdin closes → watchdog kills its group (macOS)"]
        C2["Job Object KILL_ON_JOB_CLOSE<br/>ends server + terminal (Windows)"]
    end
    APP -.-> Q
    APP -.-> C
```

One exception comes from career-ops itself: its PDF helper (`generate-pdf.mjs --pdf-server`) runs detached and exits after 30 idle minutes by design.

### Where things live on disk

```mermaid
flowchart TB
    classDef box fill:#f7f6f3,stroke:#dd7627,color:#2a1d12

    subgraph AD["App data: macOS ~/Library/Application Support/app.careerdesk.desktop · Windows %APPDATA%\app.careerdesk.desktop"]
        N1["runtime/ (managed Node.js, ~222 MB)"]:::box
        N2["engine/ (career-ops checkout + node_modules, ~800 MB)"]:::box
        N3["settings.json (data folder, setup_complete, browser choice)"]:::box
    end
    subgraph DD["Your data folder (default ~/Documents/career-ops desk)"]
        D1["cv.md · config/ · data/ · reports/ · output/ …"]:::box
        D2[".env (CAREER_OPS_CLI, optional CAREER_OPS_BROWSER_AUTODETECT)"]:::box
    end
    subgraph PW["Playwright cache (per user)"]
        P1["Chromium + headless shell (~586 MB, optional)"]:::box
    end
    LOG["Logs: ~/Library/Logs/app.careerdesk.desktop/engine.log"]:::box
```

Every engine process gets `CAREER_OPS_ROOT` (your data folder), `PLAYWRIGHT_SKIP_BROWSER_GC=1`, and a `PATH` with the managed Node first. `PLAYWRIGHT_BROWSERS_PATH` is deliberately **not** set, so career-ops keeps its rule of opening job sites in your installed, auto-updated Chrome.

### Security model

- **IPC is limited to the setup page.** Only the bundled `index.html` can call Rust commands (`core`, `dialog:allow-open`, `opener:default`). The career-ops page served from localhost gets **no** Tauri access.
- **Navigation guard.** Any link that leaves the app's own pages or the loopback server opens in your default browser, including `target=_blank` and `window.open`.
- **No credentials.** Sign-in is the CLI's own flow in a terminal. Status checks use only the exit code and the parsed result, and their output is never logged.
- **Pinned, verified downloads.** Node's archive is checked against a hard-coded SHA-256, and career-ops is cloned at a fixed tag.
- **Nothing hosted.** The server listens on `127.0.0.1` only.

## Repository layout

```text
.
├── app/                          # the desktop app
│   ├── ui/
│   │   ├── index.html            # setup wizard (vanilla JS, career-ops design tokens)
│   │   └── vendor/xterm/         # xterm.js 5.5.0 + fit addon (MIT), bundled for offline use
│   ├── src-tauri/
│   │   ├── src/
│   │   │   ├── main.rs           # entry point
│   │   │   ├── lib.rs            # window, menu, navigation guard, command registry, exit hook
│   │   │   ├── provision.rs      # Node / git / engine / Chromium install, CLI detection, doctor
│   │   │   ├── engine.rs         # Tauri commands, server boot + watchdog, stop()
│   │   │   ├── pty.rs            # sign-in terminal over portable-pty (ConPTY on Windows)
│   │   │   ├── proc.rs           # process spawning, log streaming, PATH fix, Job Object
│   │   │   └── settings.rs       # settings.json (data folder, flags)
│   │   ├── capabilities/         # Tauri permission set for the setup page
│   │   ├── icons/                # generated from app/icon-source.svg
│   │   ├── Cargo.toml
│   │   └── tauri.conf.json       # bundle config: dmg + nsis, per-user install
│   ├── icon-source.svg
│   ├── package.json              # Tauri CLI + xterm dev deps
│   └── README.md                 # detailed technical notes for the app
├── .github/workflows/
│   └── desktop-build.yml         # macOS + Windows installers, smoke test, optional signing
│   └── pages.yml                 # builds site/ and deploys it to GitHub Pages
├── site/                         # website + docs: Next.js (React), static export to GitHub Pages
│   ├── app/                      # one folder per page; docs/ has its own layout
│   ├── components/               # Header, Footer, DocsShell, Toc, Mermaid, motion effects
│   └── lib/site.js               # URLs, docs nav, per-page SEO metadata
├── docs/
│   ├── images/                   # screenshots used here
│   ├── research/                 # original research + implementation plan
│   └── status/LEAN-CHECKPOINT.md # current state, test evidence, blockers, next task
└── LICENSE                       # MIT
```

About 1,900 lines in total: Rust ~1,390 and the UI page ~530.

## Rust ↔ UI commands

| Command | Module | Purpose |
|---|---|---|
| `get_status` | provision | Node / git / engine / browser state for the Install step |
| `detect_clis` | provision | Installed AI CLIs, versions and signed-in status |
| `run_task(task)` | engine | Runs one install task: `node`, `git`, `engine` or `chromium` |
| `set_data_dir(path)` | engine | Sets and prepares the data folder |
| `use_system_browser(on)` | engine | Toggles `CAREER_OPS_BROWSER_AUTODETECT` in the data folder's `.env` |
| `choose_cli(id)` | engine | Saves the AI CLI via `remember-cli.mjs` |
| `run_doctor` | engine | Returns `doctor.mjs --json` |
| `finish_setup` / `open_career_ops` | engine | Marks setup done, boots the server and shows it |
| `open_logs` | engine | Opens the logs folder |
| `term_start` / `term_write` / `term_resize` / `term_stop` | pty | Built-in sign-in terminal |

**Events (Rust → UI):** `progress`, `log`, `task-done`, `engine-error`, `term-data` (base64) and `term-exit`.

## Building

You need **Rust (stable)** and **Node 22.13+**.

```bash
cd app
npm install
npx tauri dev
```

To build a release locally on macOS:

```bash
cd app
CI=true npx tauri build --bundles dmg
```

`CI=true` skips the Finder styling step, which otherwise waits on an Automation permission prompt. The output goes to `app/src-tauri/target/release/bundle/`.

**Development overrides:** `CAREER_DESK_ENGINE_DIR` uses a different career-ops checkout, and `CAREER_DESK_NODE` uses a specific Node binary.

## CI and releases

```mermaid
flowchart LR
    classDef brand fill:#dd7627,stroke:#a8561a,color:#2a1d12
    classDef soft fill:#fbe9da,stroke:#dd7627,color:#2a1d12

    T["Actions tab → Run workflow<br/>(platforms: all / windows / macos)<br/>or push tag desk-v*"]:::soft --> P["plan job<br/>builds the matrix"]:::brand
    P --> M1["macOS arm64<br/>app + dmg"]:::soft
    P --> M2["macOS x64<br/>app + dmg"]:::soft
    P --> W["Windows x64<br/>NSIS .exe"]:::soft
    W --> S["Smoke test<br/>silent install → launch 25 s →<br/>kill → no leftovers"]:::brand
    M1 --> A[("Artifacts")]
    M2 --> A
    S --> A
```

- **Choosing platforms:** macOS runners cost 10× the minutes on private repos, so the `platforms` input lets you build only what you need.
- **Signing (optional):**
  - macOS: add `APPLE_CERTIFICATE`, `APPLE_CERTIFICATE_PASSWORD` and `APPLE_SIGNING_IDENTITY`. For notarisation, also add `APPLE_ID`, `APPLE_PASSWORD` and `APPLE_TEAM_ID`.
  - Windows: add `WINDOWS_CERTIFICATE` and `WINDOWS_CERTIFICATE_PASSWORD`.
  - With none of these set, builds succeed but are unsigned, so Gatekeeper and SmartScreen warn on first open.

## Status and roadmap

| Milestone | State |
|---|---|
| M0: Tauri shell shows career-ops' web UI | ✅ done |
| M1: setup wizard (Node, git, engine, Chromium, data folder, AI CLI, doctor) | ✅ done |
| M2: sign-in terminal, signed-in status, system-browser PDFs, Windows Job Object, installers | ✅ done (macOS tested end to end) |
| Windows | ✅ builds in CI and passes the install-and-launch smoke test · ⏳ full interactive run |
| M3: in-app updates via career-ops' `update-system.mjs` | ⏳ next |
| Code signing | ⏳ needs certificates |
| Name and brand permission, and where the app should live | ⏳ [Discussion #8919](https://github.com/career-ops-hq/career-ops/discussions/8919) |

For details and test evidence, see [`docs/status/LEAN-CHECKPOINT.md`](docs/status/LEAN-CHECKPOINT.md). For the research and the full plan, see [`docs/research/plan.md`](docs/research/plan.md).

## Design rules

1. **Never change career-ops.** No patches and no new data formats. The app runs career-ops' own commands and respects its [User / System layer contract](https://github.com/career-ops-hq/career-ops/blob/main/DATA_CONTRACT.md).
2. **Use career-ops' own switches.** For example `CAREER_OPS_ROOT`, `CAREER_OPS_BROWSER_AUTODETECT`, `remember-cli.mjs` and `doctor.mjs --json`.
3. **Stay local.** Nothing is hosted, and the server listens on loopback only.
4. **Leave nothing behind.** Every process the app starts stops when the app stops.
5. **Use career-ops' look.** Its design tokens, with brand orange `#dd7627` and dark text on orange for AA contrast. There's no other accent colour.

## License

[MIT](LICENSE) © 2026 Ankit Parekh.

career-ops is MIT-licensed by its authors, and its name and brand belong to its maintainer. xterm.js is MIT-licensed by its authors (see [`app/ui/vendor/xterm/LICENSE`](app/ui/vendor/xterm/LICENSE)).
