# Launch readiness audit (2026-12-10)

Verdict: **not ready for a public LinkedIn/Reddit launch yet.** 3 blockers, 4 should-fix items.

## Blockers
1. **Name/brand permission.** Upstream TRADEMARK.md: product names containing "career-ops" need written permission (hi@santifer.io, subject "Trademark request — ..."); colour schemes/visual identity are reserved too. Trademark filed with OEPM (classes 9, 42). README already says permission is "pending". Discussion #8919: 0 replies. Fix: get written permission, or rename to a distinct name ("works with career-ops" wording is explicitly allowed) and change the orange identity.
2. **Windows first-run setup never verified end to end.** Install/launch/uninstall pass on a clean VM (run 48404309633); the Install step (Node, career-ops, PDF browser) is untested. In progress in a separate session.
3. **Unsigned installers.** macOS 15+ needs System Settings > Open Anyway; Windows SmartScreen shows "Unknown publisher". For an app that downloads and runs code, a mass, non-technical audience will read this as malware. Fix: Apple Developer ID + notarization ($99/yr); Windows via SignPath Foundation (free for OSS) or Azure Trusted Signing. CI already accepts the secrets.

## Should fix before launch
4. No auto-update (no tauri-plugin-updater). Launch-day bug fixes won't reach early users; the pinned career-ops tag (v1.41.0) also goes stale.
5. No SECURITY.md, CONTRIBUTING, issue templates (community profile 42%). Expect a bug-report spike.
6. `csp: null` on the setup page (hardening; IPC is already limited to the app's own origin).
7. Untested: Intel Mac and Windows ARM64 hands-on; Windows 10/11 desktop editions.

## Already in good shape
Allow-listed IPC commands; career-ops web UI gets no capabilities; Node pinned with SHA-256; external links leave the app; per-user install, no admin; clean uninstall; MIT; clear "not official" disclaimers; site SEO and docs; checksums on releases.
