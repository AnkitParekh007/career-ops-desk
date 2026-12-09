# Tauri v2 Desktop App Wrapping a Node.js CLI: Architecture, Process Management, Packaging, Signing, Distribution and Updates (Windows and macOS)

Research date: 2026-12-09. About 22 tool calls, mostly official docs (v2.tauri.app, code.claude.com, playwright.dev, nodejs.org, learn.microsoft.com). Items marked [VERIFY] may be out of date or come from only one source.

## Q1. Tauri v2 current version, plugin ecosystem, and capabilities/ACL for running external commands

### Takeaway
Tauri 2.x is stable. The newest release I found is 2.12.0, dated Sep 26 2026. Running external programs goes through `tauri-plugin-shell`. It denies everything by default. You allow each command in `src-tauri/capabilities/*.json` by listing its name, cmd or sidecar flag, and an argument allow-list with regex validators. Opening URLs and files has moved to the opener plugin.

### Cited Findings
- The newest release found is tauri@2.12.0, dated Sep 26 2026, with an "Announcing Tauri 2.12" blog post. Some ecosystem crates show later patch releases, such as 2.11.4 on Jun 30 2026. I did not check GitHub releases directly. [VERIFY] — [Tauri release 2.12.0](https://v2.tauri.app/release/tauri/v2.12.0/); [Tauri blog](https://v2.tauri.app/ja/blog/)
- The shell and updater plugins currently require Rust 1.94 or later. — [Shell plugin](https://v2.tauri.app/plugin/shell/); [Updater plugin](https://v2.tauri.app/plugin/updater/)
- Setup: run `npm run tauri add shell`, or use the crate `tauri-plugin-shell` with `.plugin(tauri_plugin_shell::init())` and the JS package `@tauri-apps/plugin-shell`. The same `tauri add <name>` pattern installs `updater`, `process`, `fs`, `dialog`, `opener`, `store` and `log`. — [Shell plugin](https://v2.tauri.app/plugin/shell/); [Updater plugin](https://v2.tauri.app/plugin/updater/)
- Shell permission identifiers come in allow and deny pairs: `shell:allow-execute` (run to completion), `shell:allow-spawn` (long-running, streamed), `shell:allow-kill`, `shell:allow-stdin-write` and `shell:allow-open`. The default set grants only `allow-open`, for http(s), tel and mailto links. — [Shell plugin](https://v2.tauri.app/plugin/shell/)
- Scoped command example. `name` is the identifier the frontend passes to `Command.create(name, args)`. `cmd` is the executable. `args` is a list of fixed strings and `{ "validator": "<regex>" }` objects, or `true` to allow any arguments, or `false` to allow none. `sidecar` is a boolean. The capability object also sets `"windows": ["main"]`.
  ```json
  { "identifier": "main-capability", "windows": ["main"], "permissions": [
    { "identifier": "shell:allow-execute",
      "allow": [{ "name": "exec-sh", "cmd": "sh", "args": ["-c", {"validator": "\\S+"}], "sidecar": false }] } ] }
  ```
  — [Shell plugin](https://v2.tauri.app/plugin/shell/)
- Calling `spawn()` needs a `shell:allow-spawn` entry. An entry under `shell:allow-execute` alone is not enough. — [Sidecar docs](https://v2.tauri.app/develop/sidecar/)
- The `shell.open` API now lives in the Opener plugin (`tauri-plugin-opener`), and the docs recommend that plugin instead. — [Shell plugin](https://v2.tauri.app/plugin/shell/)
- Updater commands are also blocked until you add `"updater:default"` to a capability. — [Updater plugin](https://v2.tauri.app/plugin/updater/)
- Rust API: `app.shell().command("echo").args([...]).output().await`, and for sidecars `app.shell().sidecar("my-sidecar")?.spawn()`, which returns `(rx, child)`. — [Shell plugin](https://v2.tauri.app/plugin/shell/); [Sidecar docs](https://v2.tauri.app/develop/sidecar/)

### Inferences
- Capabilities only restrict calls that come from the webview through JS IPC. Rust code that uses `std::process::Command`, `tokio::process` or portable-pty directly is not limited by the shell ACL. For a CLI wrapper, the usual safer design keeps process spawning in Rust behind narrow `#[tauri::command]`s, such as `start_job(kind, params)`, rather than exposing a general `Command.create` to the frontend. This also keeps Windows quoting and PATH handling in one place.
- Allowing `cmd: "sh"` or `cmd: "cmd"` with `-c` is effectively arbitrary code execution from the webview. Avoid it, or limit it with strict validators.

### Gaps
- I did not fetch the individual docs pages for the fs, dialog, store or log plugins. Their names (`tauri-plugin-fs`, `-dialog`, `-store`, `-log`, `-process`, `-opener`) match the `@tauri-apps/plugin-*` pattern, but I did not check their permission details.
- I did not check the shell plugin's stdout/stderr event and encoding options on the docs page. The page did not cover them. The JS API emits `command.stdout.on('data')`, `command.stderr.on('data')` and `command.on('close')`, but that is from training knowledge. [VERIFY]

## Q2. Node.js runtime options: bundled sidecar, system Node, or single-binary compile (pkg / Node SEA / bun), plus Playwright browsers

### Takeaway
Tauri's official Node-sidecar guide compiles the JS with `@yao-pkg/pkg` into a binary named with a target-triple suffix. The guide also names a second option: embedding the Node runtime and shipping the JS as resources. Node SEA is still "Active development", and its asset VFS is read-only. Playwright needs a separate browser download of about 280 MB for Chromium. Do it on first run with `PLAYWRIGHT_BROWSERS_PATH` pointed at an app-data folder, or use the user's installed Chrome or Edge through `channel`.

### Cited Findings
- The official guide "Node.js as a sidecar" uses `@yao-pkg/pkg` (`pkg index.js --output my-sidecar`) and says any JS-to-binary tool works. Its alternative is to embed the Node runtime and ship the JS as resources, which leaves the code readable and usually makes the app larger. The guide's example is a short-lived process with args in and stdout out. It mentions localhost servers, stdin/stdout and local sockets as options for long-lived processes. — [Tauri Node sidecar guide](https://v2.tauri.app/learn/sidecar-nodejs/)
- Errors in that guide: its package.json script says `pkg index.ts` although the file is `index.js`, and `rename.js` does not create `src-tauri/binaries`. — [Tauri Node sidecar guide](https://v2.tauri.app/learn/sidecar-nodejs/)
- Sidecar naming: `bundle.externalBin: ["binaries/my-sidecar"]` requires files such as `src-tauri/binaries/my-sidecar-aarch64-apple-darwin` and `my-sidecar-x86_64-pc-windows-msvc.exe`. Get the host triple with `rustc --print host-tuple` (Rust 1.84+). JS calls `Command.sidecar('binaries/my-sidecar', args)`. Rust calls `.sidecar("my-sidecar")` with the filename only. — [Sidecar docs](https://v2.tauri.app/develop/sidecar/)
- Node SEA is at Stability 1.1, "Active development", in the current docs. Its asset virtual file system is Stability 1.0, "Early development", and read-only. The blob must be built with the same Node binary version it is injected into. Cross-platform builds need `useCodeCache` and `useSnapshot` set to false. Newer Node versions add a `--build-sea` flag that takes a JSON config, replacing the postject workflow. The docs say to sign the result on macOS, and optionally on Windows. — [Node SEA docs v26/v28](https://nodejs.org/download/release/latest/docs/api/single-executable-applications.html)
- Playwright browser install: `npx playwright install chromium`, plus the flags `--only-shell` (headless shell only) and `--no-shell`. The default cache is `%USERPROFILE%\AppData\Local\ms-playwright` on Windows and `~/Library/Caches/ms-playwright` on macOS. `PLAYWRIGHT_BROWSERS_PATH` sets both the install and lookup location, and `=0` installs into `node_modules/playwright-core/.local-browsers` (hermetic). Chromium is about 281 MB on disk. — [Playwright browsers](https://playwright.dev/docs/browsers)
- With `channel: 'chrome'` or `'msedge'`, Playwright uses the branded browser installed on the system and does not download Chromium. `PLAYWRIGHT_BROWSERS_PATH` has no effect on those channels. — [Playwright browsers](https://playwright.dev/docs/browsers)
- Playwright garbage-collects browser versions no client uses. Opt out with `PLAYWRIGHT_SKIP_BROWSER_GC=1` or `--no-remove`. — [Playwright browsers](https://playwright.dev/docs/browsers)
- Browsers can be installed programmatically by running Playwright's own CLI (`<node> <playwright-core>/cli.js install chromium`), which is how the playwright-rs wrapper does it. — [playwright-rs driver.rs](https://docs.rs/crate/playwright-rs/0.11.0/source/src/server/driver.rs)

### Inferences
- For an npm-dependency repo that uses Playwright, the lowest-risk option is usually to bundle an official Node binary as a sidecar, for example `node-<triple>` in `externalBin`. Ship the app's JS and `node_modules` as Tauri `bundle.resources`, and launch with `node <resourceDir>/cli/index.js`. pkg, SEA and bun compile all have trouble with native addons and with Playwright, which resolves its driver files and browser paths on disk. A read-only VFS also breaks code that writes next to itself. Cost: roughly 40–60 MB per arch for the Node binary, and the JS source is readable. [VERIFY the size]
- Requiring a system Node is the smallest option. It brings back the PATH problems in Q4 and version drift, and it makes first-run onboarding harder.
- On first run, set `PLAYWRIGHT_BROWSERS_PATH` to the app data dir (Tauri `app_data_dir()`) for both the install step and every launch, then run the bundled Node with Playwright's CLI `install chromium` and show progress in the UI. Downloading the browser keeps it out of the installer, which avoids roughly 280 MB per platform and the signing and notarization of a nested Chromium. Offering "use installed Chrome/Edge" (`channel`) as a fallback avoids the download completely.
- If you use bun `--compile` or SEA, also note that every embedded or extracted executable has to be signed for notarization on macOS (see Q6).

### Gaps
- I found no authoritative source on `bun build --compile` compatibility with Playwright, or on current `@yao-pkg/pkg` support for Node 24 and later. The search returned nothing on either.
- I found no published Tauri reference app that ships Playwright and downloads browsers on first run.

## Q3. Spawning and streaming long-running and interactive child processes (incl. Claude Code); PTY options

### Takeaway
Non-interactive agent runs: spawn `claude -p ... --output-format stream-json --verbose --include-partial-messages`, which writes NDJSON to stdout. Parse it in Rust and send it to the webview with Tauri events or Channels. Embedding a real interactive TUI needs a PTY. The usual stack is `portable-pty` (ConPTY on Windows) or the `tauri-plugin-pty` wrapper, with xterm.js in the webview.

### Cited Findings
- Headless Claude Code: `-p/--print`, `--output-format text|json|stream-json`, `--verbose`, `--include-partial-messages` for token deltas (`stream_event` with `text_delta`), `--resume <session_id>` or `--continue`, `--allowedTools`, `--permission-mode auto|dontAsk|acceptEdits`, `--permission-prompts none` (v2.1.259+), and `--json-schema`. `--output-format json` returns `session_id` and `total_cost_usd`. — [Claude Code headless docs](https://code.claude.com/docs/en/headless)
- `--bare` skips hooks, CLAUDE.md, auto-discovered MCP servers and similar. It "never reads OAuth credentials or the system keychain", so it needs `ANTHROPIC_API_KEY` or an `apiKeyHelper`. Without `--bare`, `-p` runs project hooks and MCP servers without a workspace-trust prompt. The docs say `--bare` will become the default for `-p` in the future. — [Claude Code headless docs](https://code.claude.com/docs/en/headless)
- Since v2.1.302, `claude -p` starts in Manual permission mode when nothing sets a mode, so calls that need approval are denied unless something approves them. — [Claude Code headless docs](https://code.claude.com/docs/en/headless)
- Process control: SIGTERM exits with code 143 and leaves the turn unfinished. Send SIGINT, or use the Agent SDK's `interrupt()`, to end the turn cleanly. Find each `result` message by its `type`, because more turns can follow a result. — [Claude Code headless docs](https://code.claude.com/docs/en/headless)
- The Agent SDK (TypeScript and Python) is the documented programmatic alternative, with tool-approval callbacks (`canUseTool`). — [Claude Code headless docs](https://code.claude.com/docs/en/headless)
- `tauri-plugin-pty` (crate, with the npm package `tauri-pty`) exposes spawn, write, read, resize, kill and exitstatus and pairs with xterm.js. Version 0.2.x targets Tauri 2. Its docs.rs builds include `x86_64-pc-windows-msvc`. — [docs.rs tauri-plugin-pty 0.2.1](https://docs.rs/crate/tauri-plugin-pty/0.2.1); [lib.rs](https://lib.rs/crates/tauri-plugin-pty)
- A Tauri v2 terminal project (cosmos-terminal) lists its stack as xterm.js 6 with WebGL and portable-pty, using ConPTY on Windows. — [cosmos-terminal (ecosyste.ms)](https://awesome.ecosyste.ms/projects/github.com%2Fcosmosone%2Fcosmos-terminal)

### Inferences
- Recommended split: (a) structured jobs, meaning the existing Node CLI and `claude -p` stream-json, use plain pipes via `tokio::process` or shell-plugin `spawn()`, parse NDJSON line by line in Rust, and forward through `tauri::ipc::Channel` for ordered high-throughput streams. (b) An optional "raw terminal" tab uses portable-pty with xterm.js for interactive `claude` or other TUIs. Interactive TUIs check isatty and draw differently or refuse to run without a PTY. [VERIFY against tauri::ipc::Channel docs]
- Kill the whole process tree on app exit. On Windows, use a Job Object or `taskkill /T`. On Unix, use a process group. Otherwise Node grandchildren such as Playwright's Chromium outlive the app.
- Consider calling the Agent SDK from the bundled Node sidecar instead of shelling out to `claude`. That gives typed messages and permission callbacks, but the app then has to supply auth itself, and bare-mode-like behavior needs an API key.

### Gaps
- I did not verify which portable-pty version `tauri-plugin-pty` 0.2.x uses, or its ConPTY behavior on Windows arm64.

## Q4. PATH and environment problems: macOS GUI launch and Windows PATHEXT / .cmd shims

### Takeaway
Apps launched from Finder or the Dock do not get the shell's PATH, so `node`, `npm` and `claude` installed via Homebrew or nvm are "not found". Call `fix_path_env::fix()` (tauri-apps/fix-path-env-rs) early in `main`, and also probe known install dirs. On Windows, Node rejects spawning `.cmd` or `.bat` directly with EINVAL since the April 2024 security fix, and Rust's `Command` does not apply PATHEXT. Resolve the full path and launch shims through `cmd /c` with careful quoting, or call the underlying `node.exe script.js` directly.

### Cited Findings
- fix-path-env-rs, from the tauri-apps org, fixes PATH for GUI apps on macOS and Linux. Call `fix_path_env::fix()` as early as possible in `main`. It had 9 open issues on its listing. — [fix-path-env-rs (ecosyste.ms)](https://awesome.ecosyste.ms/projects/github.com%2Ftauri-apps%2Ffix-path-env-rs)
- Prior art bug: opcode (formerly Claudia) on macOS fails with `env: node: No such file or directory` when launched from Finder, though it works from a terminal. Setting `LSEnvironment` in Info.plist did not help. Proposed fixes were prepending `/opt/homebrew/bin` and `/usr/local/bin`, or pasting the PATH into settings, and the thread did not confirm either as complete. nvm users also hit `command not found: npm`. — [opcode issue #58](https://github.com/winfunc/opcode/issues/58)
- Node's CVE-2024-27980 fix: `child_process.spawn` now throws EINVAL when given a `.bat` or `.cmd` file, because cmd.exe's argument parsing cannot be escaped safely. The workaround is `{ shell: true }` with sanitized input. `spawnSync('npm.cmd', ['-v'])` breaks on Node 20.12.2. — [Node.js April 2024 security release](https://nodejs.org/en/blog/vulnerability/april-2024-security-releases-2); [nodejs/node#52554](https://github.com/nodejs/node/issues/52554)

### Inferences
- macOS: use fix-path-env, or run `$SHELL -ilc 'printf %s "$PATH"'` once with a timeout and cache the result. Then add fallbacks: `/opt/homebrew/bin`, `/usr/local/bin`, `~/.local/bin` (Claude Code's native installer location [VERIFY]), `~/.nvm/versions/node/*/bin`, `~/.volta/bin` and `~/.bun/bin`. Show the resolved path in a "Doctor" settings screen and let the user override it.
- Windows: resolve executables with the `which` crate, which honors PATHEXT. If the result is a `.cmd` shim, as with npm-installed `claude.cmd` and `npm.cmd`, either run it as `cmd.exe /d /s /c "<quoted>"`, with the same injection concerns as Node's CVE, or parse the shim and run `node.exe <path-to-cli.js>` directly. Never pass webview-supplied strings through cmd.exe unvalidated. Also set `CREATE_NO_WINDOW` (0x08000000) via `std::os::windows::process::CommandExt::creation_flags` so console windows don't flash. [VERIFY]
- Bundling your own Node sidecar (Q2) avoids most of this for your own CLI. You still need detection for third-party CLIs such as `claude` and `git`.

### Gaps
- I did not check whether fix-path-env-rs is still actively maintained in 2026, or how it handles fish and nushell.

## Q5. Bundling: .app/.dmg (universal vs per-arch), .msi/NSIS, WebView2, GitHub Actions matrix

### Takeaway
Build macOS per-arch (`aarch64-apple-darwin`, `x86_64-apple-darwin`) or `--target universal-apple-darwin`. Sidecars then need a `-universal-apple-darwin` binary made with `lipo`. On Windows, choose NSIS (`-setup.exe`, per-user by default, can be cross-built) or MSI (WiX v3, Windows-only). The WebView2 install mode controls installer size and whether an internet connection is needed. Use `tauri-apps/tauri-action@v1` with a matrix.

### Cited Findings
- MSI uses WiX v3 and can only be built on Windows. It also needs the VBSCRIPT optional feature. NSIS can be cross-compiled from macOS or Linux with `cargo-xwin` (`tauri build --runner cargo-xwin --target x86_64-pc-windows-msvc`), but the docs call this less tested, a last resort, and say it needs an external signing tool. — [Windows installer docs](https://v2.tauri.app/distribute/windows-installer/)
- `webviewInstallMode` options: `downloadBootstrapper` is the default and adds 0 MB but needs internet. `embedBootstrapper` adds about 1.8 MB. `offlineInstaller` adds about 127 MB. `fixedVersion` adds about 180 MB and takes a `path`. `skip` is not recommended. `minimumWebview2Version` can force an update. — [Windows installer docs](https://v2.tauri.app/distribute/windows-installer/)
- NSIS `installMode`: `perUser` is the default, needs no admin, and installs to `%LOCALAPPDATA%`. `perMachine` installs to Program Files and needs admin. `both` lets the user choose. — [Windows installer docs](https://v2.tauri.app/distribute/windows-installer/)
- Windows ARM64: install the VS "C++ ARM64 build tools", add `rustup target add aarch64-pc-windows-msvc`, and build with `--target aarch64-pc-windows-msvc`. The NSIS installer itself runs x86 under emulation, but the app is native ARM64. — [Windows installer docs](https://v2.tauri.app/distribute/windows-installer/)
- Universal macOS: the Tauri commit that added the universal target says sidecars must also be universal and named `*-universal-apple-darwin`. Community guides disagree on whether Tauri lipos per-arch sidecars automatically. [VERIFY] — [Tauri commit](https://www.github.com/tauri-apps/tauri/commit/3035e4581c161ec7f0bd6d9b42e9015cf1dd1d77); [DEV universal guide](https://dev.to/hiyoyok/building-a-universal-binary-with-tauri-v2-its-easier-than-you-think-1b53); [stuffbucket sidecar triples](https://stuffbucket.github.io/skills/catalog/tauri-sidecar-target-triples/)
- tauri-action is at `@v1`. The README matrix uses `macos-latest` with `--target aarch64-apple-darwin` and `--target x86_64-apple-darwin`, plus `windows-latest` and `ubuntu-22.04`. It needs `permissions: contents: write`. Inputs include `tagName` (with a `__VERSION__` placeholder), `releaseName`, `releaseDraft`, `prerelease`, `args`, `uploadUpdaterJson` (default true, writes latest.json), `uploadUpdaterSignatures` (default true), `updaterJsonPreferNsis` and `projectPath`. — [tauri-action README](https://github.com/tauri-apps/tauri-action)

### Inferences
- Suggested matrix: macos-latest aarch64, macos-latest x86_64 (or one universal build), windows-latest x64, and windows-latest with `--target aarch64-pc-windows-msvc` (or a native `windows-11-arm` runner [VERIFY availability]). Add `rustup target add` per entry. Prebuild or download the matching Node sidecar for each triple before `tauri build`.
- Prefer NSIS on Windows: per-user installs need no admin, it can be cross-built, and the updater JSON can prefer it via `updaterJsonPreferNsis`. Keep `downloadBootstrapper`, since Windows 10 and 11 nearly always have WebView2 already. [VERIFY]
- Per-arch macOS builds keep each DMG smaller. A bundled Node sidecar (about 50 MB or more) would double in a universal build.

### Gaps
- I did not fetch the macOS DMG bundle config docs (background, window layout, `minimumSystemVersion`).

## Q6. Code signing and notarization; costs; unsigned consequences

### Takeaway
macOS needs a $99/yr Apple Developer account, a Developer ID Application certificate, and notarization. Tauri handles both when the APPLE_* env vars are set. On Windows, EV certificates no longer give instant SmartScreen reputation. Azure Artifact Signing (formerly Trusted Signing) through `signCommand` is the modern cloud-HSM route. Unsigned apps get Gatekeeper and SmartScreen warnings, and Windows Smart App Control can block them outright.

### Cited Findings
- Apple: a paid account costs $99/year. Free accounts cannot notarize. Only the Account Holder can create Developer ID Application certificates. Notarization is required with Developer ID. — [Tauri macOS signing](https://v2.tauri.app/distribute/sign/macos/)
- macOS env vars: `APPLE_CERTIFICATE` (base64 .p12), `APPLE_CERTIFICATE_PASSWORD`, `APPLE_SIGNING_IDENTITY` (or `bundle.macOS.signingIdentity`). For notarization, either the App Store Connect API (`APPLE_API_ISSUER`, `APPLE_API_KEY`, `APPLE_API_KEY_PATH` to an AuthKey .p8) or an Apple ID (`APPLE_ID`, `APPLE_PASSWORD` as an app-specific password, `APPLE_TEAM_ID`). `--skip-stapling` is available. The CI example uses a temporary keychain and `KEYCHAIN_PASSWORD`, and greps "Apple Development", so change it to "Developer ID Application". — [Tauri macOS signing](https://v2.tauri.app/distribute/sign/macos/)
- Ad-hoc signing (`"signingIdentity": "-"`) meets Apple Silicon's must-be-signed rule. Users still have to approve the app in Privacy & Security. — [Tauri macOS signing](https://v2.tauri.app/distribute/sign/macos/)
- Windows: signing reduces SmartScreen warnings and is needed for the Microsoft Store. Windows 11 Smart App Control can block unsigned apps even when they did not come from a browser. Since 2024, EV certificates no longer grant instant SmartScreen reputation. OV and EV both build reputation over time, so sign every release with the same certificate. — [Tauri Windows signing](https://v2.tauri.app/distribute/sign/windows/)
- Windows config: `bundle.windows.certificateThumbprint`, `digestAlgorithm: "sha256"`, `timestampUrl`, or a custom `signCommand` with `%1` as the file. The default signing works only on Windows. — [Tauri Windows signing](https://v2.tauri.app/distribute/sign/windows/)
- Azure Artifact Signing (formerly Azure Code Signing or Trusted Signing): `cargo install artifact-signing-cli`, set the `AZURE_CLIENT_ID`, `AZURE_CLIENT_SECRET` and `AZURE_TENANT_ID` env vars, and use `"signCommand": "artifact-signing-cli -e https://wus2.codesigning.azure.net -a MyAccount -c MyProfile -d MyApp %1"`. The docs name the tool `artifact-signing-cli`, not the older `trusted-signing-cli`. — [Tauri Windows signing](https://v2.tauri.app/distribute/sign/windows/)
- The Azure Key Vault route uses `relic` with `relic.conf` and `signCommand: "relic sign --file %1 --key azure --config relic.conf"`. — [Tauri Windows signing](https://v2.tauri.app/distribute/sign/windows/)
- Artifact Signing has Basic and Premium SKUs. Basic includes 5,000 signatures per month and one certificate profile of each type, and Premium includes 100,000. Billing starts when the account is created. Keys live in FIPS 140-3 Level 3 HSMs. — [Azure pricing page](https://azure.microsoft.com/en-us/pricing/details/artifact-signing/); [MS Learn overview](https://learn.microsoft.com/en-us/azure/artifact-signing/overview)
- Node SEA docs: sign the resulting executable on macOS. — [Node SEA docs](https://nodejs.org/download/release/latest/docs/api/single-executable-applications.html)

### Inferences
- Every Mach-O inside the .app must be signed with the hardened runtime for notarization to pass. That includes sidecars (the Node binary), any `.node` native addons in resources, and Playwright's Chromium if it were bundled. That is another reason to download browsers at runtime into app data. Bundled Node probably needs entitlements such as `com.apple.security.cs.allow-jit` and possibly `allow-unsigned-executable-memory` under hardened runtime, set through `bundle.macOS.entitlements`. [VERIFY]
- On Windows, sign the sidecar `.exe` as well as the installer and main exe, since SmartScreen and Smart App Control check each binary that runs.

### Gaps
- The Azure pricing page shows the dollar amounts as "$-" in cached copies. From memory it is about $9.99/month for Basic, but this is not verified. Individual-developer and country eligibility also could not be confirmed. Microsoft has varied this by region over time. [VERIFY]
- I found no current 2026 OV/EV certificate price survey. Commercial OV/EV typically costs a few hundred USD per year and now needs an HSM token or cloud HSM, but this is unsourced.
- I did not confirm the exact Gatekeeper UX on macOS Sequoia and later for unsigned or un-notarized apps, specifically whether right-click > Open was removed in favor of a Settings approval. Tauri's docs only say users must approve in Privacy & Security.

## Q7. Auto-update with tauri-plugin-updater + GitHub Releases latest.json

### Takeaway
Update signing (minisign-style keys from `tauri signer generate`) is mandatory and separate from OS code signing. Set `createUpdaterArtifacts: true`, put the public key content in `plugins.updater.pubkey`, and point `endpoints` at the GitHub release asset `latest.json`, which tauri-action uploads by default.

### Cited Findings
- Generate keys with `npm run tauri signer generate -- -w ~/.tauri/myapp.key`. At build time set `TAURI_SIGNING_PRIVATE_KEY` (content or path) and `TAURI_SIGNING_PRIVATE_KEY_PASSWORD`. `.env` files do not work for these, so export them. If you lose the key, existing installs can never be updated. — [Updater plugin](https://v2.tauri.app/plugin/updater/)
- Config: `bundle.createUpdaterArtifacts: true` (`"v1Compatible"` is for migrations and will be removed in v3), `plugins.updater.pubkey` (key content, not a path), `endpoints` (supports `{{target}}`, `{{arch}}` and `{{current_version}}`; tried in order, falling through only on non-2XX; TLS enforced) and `windows.installMode`: `passive` (default), `basicUi` or `quiet`. — [Updater plugin](https://v2.tauri.app/plugin/updater/)
- Static `latest.json`: requires `version` and, per platform key (`darwin-aarch64`, `darwin-x86_64`, `windows-x86_64`, …), a `url` and `signature` holding the .sig file contents. The whole file is validated before the version check, so one bad platform entry breaks updates for everyone. — [Updater plugin](https://v2.tauri.app/plugin/updater/)
- JS: `check()` → `update.downloadAndInstall(progressCb)` → `relaunch()` from `@tauri-apps/plugin-process`. Downgrades are blocked unless you set `version_comparator` in Rust. On Windows the app exits during install, so use `on_before_exit` for cleanup. Runtime overrides of endpoints, pubkey and target are Rust-only. Capability: `updater:default`. — [Updater plugin](https://v2.tauri.app/plugin/updater/)
- tauri-action uploads `latest.json` (`uploadUpdaterJson: true`) and `.sig` files by default. `updaterJsonPreferNsis` selects NSIS over MSI. — [tauri-action README](https://github.com/tauri-apps/tauri-action)

### Inferences
- Typical endpoint: `https://github.com/<owner>/<repo>/releases/latest/download/latest.json`. `releases/latest` ignores drafts and prereleases, so publish the draft that tauri-action creates to roll out an update. With a matrix of separate jobs, each job merges its platform into the same release's latest.json. Check that the arm64-Windows entry, `windows-aarch64`, appears.
- Store `TAURI_SIGNING_PRIVATE_KEY` in GitHub Secrets alongside the Apple and Azure secrets, and back up the key offline.

### Gaps
- I did not check how tauri-action names `windows-aarch64` entries when both MSI and NSIS exist for ARM64.

## Q8. Frontend stack choices and size/memory vs Electron

### Takeaway
The common pairing for this kind of app is React + Vite + TypeScript + Tailwind + shadcn/ui. opcode, the most popular Claude Code GUI on Tauri, uses exactly that stack. Tauri installers are roughly an order of magnitude smaller than Electron's. Memory savings are real but depend on how they are measured. A bundled Node sidecar and Playwright browsers erase much of the size advantage.

### Cited Findings
- opcode: Tauri 2, React 18, TypeScript, Vite 6, Tailwind v4, shadcn/ui, SQLite via rusqlite, with Bun as the package manager. — [opcode README](https://github.com/winfunc/opcode)
- Size: one benchmark measured about 8.6 MiB for Tauri vs about 244 MiB for Electron. Better Stack (updated Jul 2026) measured 57 MB vs 323 MB. Memory with 6 windows was about 172 MB vs 409 MB. — [Hopp/DEV](https://dev.to/gethopp/tauri-vs-electron-performance-bundle-size-and-the-real-trade-offs-1el4); [Better Stack](https://betterstack.com/community/guides/scaling-nodejs/tauri-vs-electron-vs-deno-vs-electrobun/)
- Caveat: Tauri's own memory benchmark methodology has been questioned, and Tauri builds are slower because of Rust compilation. — [tauri#5889](https://github.com/tauri-apps/tauri/issues/5889); [Hopp/DEV](https://dev.to/gethopp/tauri-vs-electron-performance-bundle-size-and-the-real-trade-offs-1el4)

### Inferences
- Because this app must run Node anyway, Electron is a real alternative: Node is built in, there is no sidecar packaging, and child_process is native. Tauri's advantages are a smaller shell, a Rust backend for process supervision, and the capability ACL. Its costs are cross-engine CSS and JS differences between WebKit on macOS and WebView2 on Windows, and the separate Node sidecar packaging.

### Gaps
- I found no benchmark of a Tauri-plus-Node-sidecar app against Electron.

## Q9. Prior art: Tauri/Electron GUIs wrapping AI coding CLIs

### Takeaway
opcode (formerly Claudia; Tauri 2, AGPL-3.0, about 22.5k stars) expects `claude` on PATH, reads `~/.claude`, runs agents in separate processes, and has well-documented macOS PATH bugs. Crystal (Electron, Stravu) ran parallel Claude Code sessions in git worktrees. It was deprecated with its final release on Feb 26 2026 in favor of Nimbalyst. Claude Code now has native worktree support.

### Cited Findings
- opcode needs `claude` on PATH (check with `claude --version`). It detects `~/.claude` on first run, keeps data local with no telemetry, and runs agents in separate background processes through a `process/` module. It targets Windows 10/11, macOS 11+ and Linux. Release binaries were "Will Be Published Soon", with no signing info. It is licensed AGPL-3.0 and is not affiliated with Anthropic. — [opcode README](https://github.com/winfunc/opcode)
- opcode PATH failures under Finder launch with Homebrew or nvm Node are described in Q4. — [opcode issue #58](https://github.com/winfunc/opcode/issues/58)
- Crystal: Electron with React 19, TypeScript and SQLite. It ran multiple Claude Code sessions, each in its own git worktree. Its final release was v0.3.5 on Feb 26 2026, after which it was deprecated in favor of Nimbalyst. — [Crystal repo](https://github.com/stravu/crystal); [Nimbalyst blog](https://nimbalyst.com/blog/crystal-supercharge-your-development-with-multi-session-claude-code-management)
- Claude Code now supports git worktrees directly. — [Better Stack worktrees guide](https://betterstack.com/community/guides/ai/git-worktrees-claude/)

### Inferences
- Patterns worth copying: detect the CLI with `which` plus known paths and `claude --version`. Show an install CTA when it is missing. Leave auth to the CLI (the user runs `claude` and `/login` once in a terminal). `/login` is not available in `-p` mode, and `--bare` ignores OAuth. Stream sessions with `-p --output-format stream-json`, and resume by `session_id`.
- Because opcode is AGPL-3.0, do not copy its code into a differently licensed app.

### Gaps
- I did not inspect opcode's Rust source to confirm whether it uses `--output-format stream-json` and how it resolves the binary path.
- I did not research Nimbalyst, or other wrappers such as Conductor or Claude Squad, in depth.
