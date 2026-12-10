# Lean checkpoint: career-ops desk

_Last updated: 2026-12-09_

## State
- **Milestones:** M0 spike, M1 setup wizard, and M2 (sign-in terminal, Windows Job Object), plus a browser fallback and packaging, are done on macOS arm64. The plan is `docs/research/plan.md`.
- **Name:** renamed from "Career Desk" to "career-ops desk" at the user's request. **Blocker for public release:** upstream TRADEMARK.md requires written permission for a product name containing "career-ops" (hi@santifer.io).
- **Identifier:** still `app.careerdesk.desktop`, so existing app data was kept. Changing it moves the 1.6 GB app data folder.
- **Repo:** public GitHub repo `AnkitParekh007/career-ops-desk` (made public 2026-12-10 at the user's request; history scanned clean first).
- **Upstream pin:** `career-ops-v1.41.0` = `22a615dd3907d924bbb2995dbe76f64056a73f2e` (web 0.19.0).
- **Toolchain:** Rust 1.99.1, Tauri 2.13, portable-pty 0.9, windows-sys 0.60, base64 0.22, @xterm/xterm 5.5.0, @xterm/addon-fit 0.10.0.

## Changed files (this round)
- **Branding:**
  - `app/ui/index.html` uses career-ops design tokens (brand `#dd7627`, near-black on brand, warm neutrals). No green is left.
  - New orange icon from `app/icon-source.svg`, regenerated into `app/src-tauri/icons/`.
  - Name changes in `tauri.conf.json` (productName plus bundle metadata), `Cargo.toml`, `package.json`, `lib.rs` and `provision.rs`.
  - Default data folder is now `~/Documents/career-ops desk` (`settings.rs`).
- **`app/src-tauri/src/pty.rs` (new):** PTY session with `term_start`, `term_write`, `term_resize` and `term_stop`; `.cmd` shims run via `cmd.exe /d /c` on Windows.
- **`app/src-tauri/src/provision.rs`:**
  - `PLAYWRIGHT_BROWSERS_PATH` removed.
  - System browser detection mirrors upstream's CANDIDATES; `use_system_browser` writes `CAREER_OPS_BROWSER_AUTODETECT`.
  - CLI `signed_in` status for claude and codex, plus `login_args` and `find_cli`.
- **`app/src-tauri/src/proc.rs`:** `tie_to_app` adds a process to a Windows Job Object with KILL_ON_JOB_CLOSE (a no-op on Unix).
- **`app/src-tauri/src/engine.rs`:** ties the server to the job; adds the `use_system_browser` command.
- **`app/src-tauri/src/lib.rs`:** registers the PTY state and commands, and stops the PTY on exit.
- **`app/ui/index.html`:** "Use <browser>" and "Download instead" buttons, Signed in pills, the "Sign in…" terminal panel, and `accent-color`.
- **`app/ui/vendor/xterm/` (new):** xterm.js, addon-fit, CSS and LICENSE.
- **`.github/workflows/desktop-build.yml` (new):** macOS arm64/x64 DMG and Windows x64 NSIS, with optional signing secrets.
- **Docs:** `app/README.md` and `docs/images/signin-terminal.jpg`.

## Machine state changes
- **Data folder:** the installed app's data folder moved from the scratch test folder to `~/Documents/career-ops desk`. `settings.json` and the engine `.career-ops-data` marker were updated, and `.env` now holds only `CAREER_OPS_CLI`. The scratch folder was deleted.
- **Chromium 1255:** moved from the app data `ms-playwright` folder to `~/Library/Caches/ms-playwright`.
- **Windows build target:** `rustup target add x86_64-pc-windows-msvc` was installed.
- **Stale processes:** two old `generate-pdf --pdf-server` processes (from earlier tests) were stopped.

## Test evidence (measured 2026-12-09, macOS arm64, release `.app`)
- **Build:** `cargo build --release` has no warnings. The DMG builds with `CI=true npx tauri build --bundles dmg` (4.8 MB); the `.app` is 15 MB.
- **Branding:** the window, menu and Setup are titled "career-ops desk", with orange buttons, ticks, radios and progress bars.
- **Relaunch:** setup was not repeated, and the health check passed for data root `~/Documents/career-ops desk` and CLI claude.
- **Signed-in status:** Claude Code and Codex showed "Signed in", from status-command exit codes and parsing; the output was not logged.
- **PTY:** the sign-in terminal ran a stand-in CLI.
  - Colours and the `stty size` of 21×77 came through.
  - Typed input reached the process, and its exit was reported.
  - The panel scrolls into view.
- **Quit with the terminal waiting for input:** no stand-in, `server.mjs` or `next-server` was left.
- **Browser fallback:** with bundled Chromium 1255 moved aside, Install showed "Use Google Chrome".
  - The click wrote `CAREER_OPS_BROWSER_AUTODETECT=1`.
  - Upstream's `resolveBrowserExecutable()` returned Google Chrome (source auto).
  - Upstream's `generate-pdf.mjs` produced a 1-page PDF of 16.9 KB.
  - "Download instead" removed the line and kept `CAREER_OPS_CLI`.
  - Test output and the `pdf-index.tsv` entry were deleted, and Chromium was restored.
- **Windows code:** the `windows-sys` 0.60 signatures (CreateJobObjectW, SetInformationJobObject, OpenProcess, AssignProcessToJobObject, and the constants) were checked against the crate source. A full `cargo check --target x86_64-pc-windows-msvc` could not run on macOS: aws-lc-sys needs the Windows SDK headers.

## Not covered / blockers
- **Windows has never been run.** The Job Object, ConPTY, `.cmd` shims and the NSIS installer are written but unverified. The CI workflow is the first real compile; it needs a GitHub repo and the user's OK to push.
- **Signing:** no Apple Developer ID or Windows code-signing certificate. These are paid and the user's own; the workflow takes them as secrets.
- **Real sign-in flows** (`claude auth login`, `codex login`) were not run, to avoid touching the user's accounts. Only the stand-in CLI was exercised.
- **Login-state detection** covers Claude Code and Codex only. Other CLIs show no pill.
- **PDF helper:** upstream's detached `--pdf-server` can outlive the app on macOS for up to 30 idle minutes, by upstream design.
- **Crash with the terminal open (macOS kill -9):** not tested. The PTY child should get SIGHUP when the master closes.

## Next task
1. **Windows build and test:** put the project in a GitHub repo, run `desktop-build`, then do the first run and the crash cleanup on Windows x64.
2. **Trademark permission** for the name, or a different name, before any public release.
3. **M3:** engine updates (fetch new upstream tag, rebuild, rollback).

## Token optimization pack (installed 2026-12-10)
- Source: `~/Desktop/Projects/Developer/tools/claude-optimization-pack`. It was installed from a trimmed copy that left out the pack's `CLAUDE.md`, because those rules are already in the global `~/.claude/CLAUDE.md`. It also left out its checkpoint template, because this file is the authoritative checkpoint.
- Installed: `.claude/lean-pack/preflight.py`, 8 manual skills (`/lean-preflight`, `/lean-resume`, `/lean-graph`, `/lean-implement`, `/lean-ci`, `/lean-review`, `/lean-checkpoint`, `/lean-usage`) and `.graphifyignore`. The `.graphifyignore` also excludes `app/ui/vendor/`, icons, lockfiles and images.
- Rollback: run `python3 <pack>/bootstrap.py rollback .` (it uses `.claude/lean-pack-state.json`, which is local only; don't commit it).
- Graph: `graphify extract . --code-only` (local AST, run with API keys unset) covers 14 files and gives 259 nodes, 490 edges and 14 communities in `graphify-out/` (local only).
  - `app/ui/index.html` is not indexed, because HTML is not a code type for graphify; use rg for it.
  - To refresh after code changes, run `graphify update .`.
- Preflight: no git repo yet, so branch and SHA are null, and no API key is set.

## GitHub + first Windows build (2026-12-10)
- Repo: private `AnkitParekh007/career-ops-desk`, branch `main`, commit `01a43c5` (60 files, scanned for secrets first; graph, pack backups and build output are ignored).
- Workflow now has a `platforms` input (all / windows / macos) because macOS minutes cost 10x on private repos. It also has a Windows smoke test.
- Run 48383986760 (Windows only) passed in about 15 minutes:
  - Rust compile on MSVC, including ConPTY, the Job Object code and windows-sys calls, succeeded.
  - It produced `career-ops desk_0.1.0_x64-setup.exe` (3.3 MB, unsigned).
  - The silent install (`/S`) put `career-ops-desk.exe` in `%LOCALAPPDATA%\career-ops desk`.
  - The app stayed running for 25 seconds; its child process was msedgewebview2.
  - After a force-kill, no child processes were left.
- Still untested on Windows: the setup wizard by hand, Node/engine install, the server and Job Object cleanup with the server running, the sign-in terminal and PDFs. These need an interactive Windows machine or VM.
- Next: download the installer artifact from the run page and click through setup on a real Windows PC.

## Upstream outreach (2026-12-10)
- Posted Discussion #8919 (Proposals), mentioning @santifer: https://github.com/career-ops-hq/career-ops/discussions/8919. It asks where the app should live (core, plugin or separate project), for permission to use the name and brand colours, and for the preferred first PR.
- No upstream PR yet. CONTRIBUTING requires an approved issue for features, and in #1522 the maintainer routed desktop apps to Discussions. Wait for the maintainer's answer.
- Follow-up + trademark email sent to hi@santifer.io on 2026-12-10 (text in `docs/outreach/trademark-email-draft.md`).
- LICENSE (MIT) added. Repo made public 2026-12-10 before the naming answer, at the user's request; rename if the maintainer declines.

## Website (2026-12-10)
- Live at https://ankitparekh007.github.io/career-ops-desk/. It is deployed by `.github/workflows/pages.yml` on every push to `site/**`.
- (Superseded: removed and replaced by the Next.js site in `site/app/`, see below.) `site/build.mjs` was a zero-dependency builder. It produces 18 pages: home, download, roadmap, about, privacy, 404, and 12 docs pages. The build fails on broken internal links.
- Checked:
  - Local preview at desktop size (1440×900) and mobile size (375×812).
  - Light and dark themes.
  - Mermaid diagrams on the architecture page.
  - No horizontal overflow on mobile.
  - All live URLs return 200.
  - The 404 page works at any depth.
  - Content stays visible without JavaScript.
- Open: the download buttons point to `releases/latest`, but no GitHub Release exists yet. Fonts load from Google Fonts, and the privacy page says so.

## First release + React website (2026-12-10)
- **Release `desk-v0.1.0`** is published at https://github.com/AnkitParekh007/career-ops-desk/releases/tag/desk-v0.1.0. Pushing a `desk-v*` tag runs the new `release` job in `desktop-build.yml`, which uploads three installers and a checksum file under fixed names:
  - `career-ops-desk-macos-apple-silicon.dmg`
  - `career-ops-desk-macos-intel.dmg`
  - `career-ops-desk-windows-x64-setup.exe`
  - `SHA256SUMS.txt`
- Release notes come from `.github/release-notes.md`. The website links to `releases/latest/download/<name>`, so it doesn't need updating for each release.
- Checked: all three `latest/download` links return 200. The Apple silicon DMG matches its checksum, contains `career-ops desk.app` (arm64), and is ad-hoc signed only. The installers are unsigned.
- The website (`site/`) is now Next.js 16.5.1 + React 19.3.1, exported as static HTML (`output: export`, `basePath /career-ops-desk`, `trailingSlash`). `npm run build` writes `out/` and checks its links (935 OK). `pages.yml` deploys it.
- SEO:
  - `lib/site.js` `pageMeta()` gives each page a canonical URL, Open Graph and Twitter tags.
  - `public/og.png` is the 1200×630 share image.
  - `app/sitemap.js`, `app/robots.js` and `app/manifest.js` generate the sitemap, robots file and web manifest.
  - JSON-LD: WebSite (every page), SoftwareApplication + FAQPage (home), BreadcrumbList + TechArticle (docs).
  - Fonts are self-hosted with next/font, and Mermaid is bundled (no CDN).
- URLs are now clean, e.g. `/download/` instead of `download.html`. Old `.html` URLs return 404.
- Checked locally at desktop and mobile sizes:
  - light and dark themes;
  - client-side page changes, including scrolling to the top;
  - the fold, chores, Mermaid, the table of contents and copy buttons;
  - no console errors.
- Checked live: every page returns 200, unknown pages return 404, and the download buttons point at the correct files.
- Next: Windows hands-on test, signing certificates, M3 (in-app updates).

## Site visual audit: screenshots (2026-12-10)
- Root cause: global `img { max-width:100% }` had no `height:auto`, so React's width/height attrs (1400x841) stretched every screenshot vertically when shrunk. Added `img, video { height:auto }`.
- Bento feature card: screenshot cropped (6:5, object-fit cover, left-top) and column widened to 1.35fr for legibility.
- Gallery height now derived from figure width (removed ~240px empty block on mobile).
- `main { overflow-x: clip }`: fanned gallery caused 429px page width on 375px mobile.
- Verified: 10 pages x 375/1440, full scroll, no horizontal overflow, all images at natural aspect ratio; link check 935 OK.

## Old HTML / stale URL cleanup (2026-12-10)
- Old builder (`site/build.mjs`, `site/src/*.html`) already deleted in 3de59ec; removed stale `site/dist/` from .gitignore.
- Old `.html` page URLs (download.html, about.html, docs/*.html) return 404 live; no repo file, release note, repo homepage or Discussion #8919 links to them. All site URLs in the repo return 200.
- Kept: `app/ui/index.html` (the desktop app's own UI, not the website).

## Windows release installer test (2026-12-10)
- New workflow `.github/workflows/windows-release-test.yml` (manual; optional `tag` input). Run 48404309633: all steps passed on Windows Server 2025 (10.0.26100), WebView2 158.
- Released `career-ops-desk-windows-x64-setup.exe` (desk-v0.1.0): SHA-256 matches SHA256SUMS; NotSigned (expected); silent per-user install in 2s to `%LOCALAPPDATA%\career-ops desk`; Apps & features entry (0.1.0) and Start-menu shortcut present.
- Launched from Start menu: window "career-ops desk" up at 3/10/25s, ~33 MB, Welcome step renders correctly (screenshots in run artifact). Silent uninstall removes exe, shortcut and uninstall entry; WebView2 cache in `%LOCALAPPDATA%\app.careerdesk.desktop` stays (Tauri default).
- Observed: ~3s blank white window on cold first launch; Windows menu bar has a single menu titled "career-ops desk".
- Not covered: the Install step itself (Node/git/career-ops/Playwright download), SmartScreen prompt, Windows 10/11 desktop editions, ARM64.

## White-flash fix + Windows wizard E2E (2026-12-10, in progress)
- Fix verified: CI build run 48405431800 (mac x64 + Windows green; arm64 was still queued) opens its window at 3.8s with the Welcome screen fully drawn in the first visible frame (release 0.1.0: 1.2-1.5s, then ~3s blank white). Test run 48407629998, installer job green.
- WebView2 ignores WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS and the HKCU per-app registry override (wry always passes its own args). Added test-only cargo feature `e2e` (app/src-tauri) that opens DevTools port 9222; never in release builds. The windows-release-test.yml `wizard` job builds with it and runs .github/scripts/win-wizard-e2e.mjs.
- Driver bugs fixed (picked about:blank target; missing #wizard counted as visible). NEXT: check the wizard job of the latest windows-release-test run; review shots/wizard + wizard.log; fix any real Install-step bug. No release tag cut.

## Site header parity with career-ops.org (2026-12-10, main @ f46c28b, uncommitted)
- Header now has: ⌘K/Ctrl+K and "/" search modal, light/dark segmented switch, language menu (EN ES FR DE PT IT ZH TR), GitHub icon button.
- Files: site/components/{Header,Footer,ThemeToggle,Search,LangMenu}.jsx, site/lib/i18n.js, site/scripts/build-search.mjs (new; writes out/search-index.json, 92 sections), site/app/site.css, site/app/layout.jsx (sets <html lang> before paint), site/package.json (build runs the index script).
- Language scope: header, search and footer are translated; page bodies stay English (menu says so).
- Evidence: `npm run build` OK, link check 975 internal links OK; browser check at 1280px and 375px: search finds "windows smartscreen" and Enter opens /docs/install-windows/#install; German switches nav/footer and html lang=de; dark theme switch works; no console errors from the site.
- Next: commit + push (needs user OK); optional full page translation.

## Full site translation with next-intl (2026-12-10, main @ fe32368 + this commit)
- next-intl 4.17.2. English at root, es fr de pt it zh tr under /<code>/ (app/[locale]/, generateStaticParams, dynamicParams=false).
- UI strings: site/messages/<code>.json (client: lib/i18n.js useI18n via createTranslator). Page content: site/content/<code>/<slug>.jsx; routes are thin wrappers from lib/page.jsx; content/registry.js generated by scripts/i18n-registry.mjs (prebuild/predev), missing translation falls back to English.
- LocaleLink keeps links in the current language; language menu navigates to the same page in the new locale; hreflang alternates + per-locale canonical/og:locale; sitemap lists all locales; search index per locale (search-index-<code>.json) with ending-tolerant matching.
- Translations: machine-translated (one agent per language), not reviewed by native speakers. App/OS button labels, code, terminal/app mockups and Mermaid kept English by rule (site/i18n/README.md).
- Tools: scripts/check-jsx.mjs (parse check), scripts/i18n-parity.mjs (structure vs English; 3 known benign diffs: it build-from-source code comments, tr pdfs word order).
- Fixed before deploy: early theme/lang script regex broke in template literal (Invalid regular expression flags).
- Evidence: npm run build OK, 141 static pages, link check 7316 OK; browser: /de/ home, /de/download/ and /zh/ at 375px, /zh/docs/install-windows/, /tr/docs/architecture/ (mermaid renders, lang=tr), es search "desinstalar" → /es/docs/faq/#how-do-i-uninstall, switching es→en keeps page+hash.
- Next: push (needs OK); optional native-speaker review; German number formatting (1.6 GB) left as English style.
