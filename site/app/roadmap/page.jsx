import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({"title":"Roadmap & changelog · career-ops desk","description":"What's built, what's next and what changed in career-ops desk.","path":"/roadmap/"});

export default function Page() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">{"Roadmap & changelog"}</p>
        <h1 className="split"><span className="split-line"><span>Built in the open,</span></span><span className="split-line"><span><em>one milestone at a time.</em></span></span></h1>
        <p className="lede" data-reveal="" style={{"--i":"2"}}>{"Here's where the project is today and what comes next. For the detailed log and test evidence, see the "}<a href="https://github.com/AnkitParekh007/career-ops-desk/blob/main/docs/status/LEAN-CHECKPOINT.md" rel="noopener">checkpoint on GitHub</a>.</p>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap" style={{"maxWidth":"860px"}}>
        <div className="timeline" data-stagger="">
          <article className="tl-item next">
            <span className="tl-tag">Next · M3</span>
            <h3>Updates from inside the app</h3>
            <p>{"One-click career-ops updates through career-ops' own "}<code>update-system.mjs</code>, plus an update check for the app itself.</p>
          </article>
          <article className="tl-item next">
            <span className="tl-tag">In progress</span>
            <h3>Windows, all the way through</h3>
            <p>The Windows installer builds on GitHub's servers and passes an automated install, launch and cleanup test. A full hands-on run of setup, sign-in and PDFs on a real Windows PC is next.</p>
          </article>
          <article className="tl-item next">
            <span className="tl-tag">Waiting</span>
            <h3>Signed installers</h3>
            <p>Signing is already wired into the build. It needs Apple and Windows signing certificates, so that macOS and Windows stop warning on first launch.</p>
          </article>
          <article className="tl-item next">
            <span className="tl-tag">Waiting</span>
            <h3>A home and a name</h3>
            <p>{"Proposed to the career-ops maintainers in "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">Discussion #8919</a>: should this live in career-ops, as a plugin, or as its own project? Permission to use the name has been requested.</p>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Released · 0.1.0</span>
            <h3>First preview release</h3>
            <ul>
              <li>{"macOS (Apple silicon and Intel) and Windows installers on "}<a href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest" rel="noopener">GitHub Releases</a>, with SHA-256 checksums</li>
              <li>{"Built and published by CI from a "}<code>desk-v*</code>{" tag"}</li>
              <li>Unsigned for now: the install guides show how to open it the first time</li>
            </ul>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Done · M2</span>
            <h3>Sign-in, PDFs, cleanup, installers</h3>
            <ul>
              <li>Built-in terminal for AI CLI sign-in (xterm.js + PTY, ConPTY on Windows)</li>
              <li>"Signed in / Not signed in" for Claude Code and Codex</li>
              <li>Use your own Chrome, Edge or Brave for PDFs instead of downloading Chromium</li>
              <li>Windows Job Object so a crash never leaves the server running</li>
              <li>DMG and NSIS installers from one GitHub Actions workflow, with optional signing</li>
              <li>Renamed to career-ops desk, with career-ops' orange design tokens</li>
            </ul>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Done · M1</span>
            <h3>The setup wizard</h3>
            <ul>
              <li>Node.js download with SHA-256 check, git detection, career-ops clone at a pinned tag</li>
              <li>Choose your data folder, with career-ops' own folder layout and marker</li>
              <li>{"Detect the AI CLIs career-ops supports, and save your choice with "}<code>remember-cli.mjs</code></li>
              <li>{"Health check from "}<code>doctor.mjs --json</code></li>
            </ul>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Done · M0</span>
            <h3>A spike that proved it works</h3>
            <p>{"A Tauri window starts career-ops' own web server on a free local port, shows it, and shuts it down cleanly, including after a "}<code>kill -9</code>.</p>
          </article>
        </div>
      </div>
    </section>
    </>
  );
}
