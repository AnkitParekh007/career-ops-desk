<!-- Draft only. Target: new Discussion in career-ops-hq/career-ops, category "Proposals". Nothing is posted until approved. -->

# Title
Desktop app (Tauri) that wraps the local core unchanged: working prototype, asking where it should live

# Body
Hi @santifer,

In #1522 you said a desktop app is "real direction but bigger than an issue" and belongs in Discussions, so I'm raising it here. I've built a working prototype and would like your routing call (core, plugin or separate project) before I open any PR.

**What it is**

A small Tauri 2 app (Rust + one HTML page) for people who don't use a terminal. It changes no career-ops feature. It doesn't fork or patch the core, and it doesn't add a data format. It only installs and runs the existing local core:

- **Setup screen.** Installs a private copy of Node, clones career-ops at a pinned release tag (installing git if it's missing), runs `npm ci`, and installs the Playwright Chromium. It then runs `doctor.mjs` and shows the results as a checklist.
- **Your files.** You pick a data folder. The app sets `CAREER_OPS_ROOT` so the User Layer stays outside the engine, as `DATA_CONTRACT.md` describes. Updates through `update-system.mjs` are the next milestone; they're not built yet.
- **AI CLI.** It finds Claude Code, Codex, Gemini, Kimi, OpenCode, Copilot and Qwen CLIs. For Claude Code and Codex it shows whether you're signed in by running the CLI's own status command. "Sign in" opens that CLI's own login inside a built-in terminal (ConPTY on Windows). The app never touches credentials.
- **Main window.** Once setup is done, it starts the existing `web/` app on localhost and shows it in the window. Nothing is hosted, so it stays local-first in the sense of #904.
- **PDFs.** If Chrome, Edge or Brave is already installed, the app can turn on your existing `CAREER_OPS_BROWSER_AUTODETECT` setting instead of downloading Chromium.
- **Cleanup.** Quitting stops the server and any child processes. On Windows a crash does too, because a Job Object with kill-on-close ties them to the app.

**Status**

- **macOS (Apple silicon):** tested end to end:
  - setup
  - doctor
  - web UI
  - sign-in status
  - PDF generation with the system Chrome
- **Windows x64:** built in CI. The NSIS installer is 3.3 MB and installs per user with no admin rights. A smoke test installs it silently, launches it, kills it and checks nothing is left running. A full interactive Windows run is still to do.
- **Installers:** DMG and NSIS from one GitHub Actions workflow. Signing is supported but not set up yet.

Screenshots: _(attach the 3–4 JPGs from docs/status/)_

**How it relates to #1029**

Right now the app only uses interfaces that already exist: `doctor.mjs --json`, the `web/` server and environment variables. Even so, I hit the problem that RFC describes, because a GUI has to work out progress and errors from human-readable output. I'm happy to feed what I learned into that contract.

**Questions**

1. **Where should it live?** As `desktop/` in this repo, as a plugin, or as a separate repo listed somewhere?
2. **The name.** I've been calling it "career-ops desk" with the orange brand colours. Per TRADEMARK.md that needs your permission. If you'd rather not, I'll rename it, e.g. "Desk for career-ops".
3. **Next step.** If this fits, would you prefer a small first PR (setup screen only) or the whole shell?

The code is at https://github.com/AnkitParekh007/career-ops-desk _(private right now; I can make it public or add you)_. I'll add an MIT licence to match career-ops. I built it with help from Claude Code and have reviewed and tested it myself.

Thanks for career-ops!
