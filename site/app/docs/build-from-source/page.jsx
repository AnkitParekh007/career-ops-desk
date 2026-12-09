import Pre from "@/components/Pre";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({"title":"Build from source · career-ops desk docs","description":"Build career-ops desk yourself, run it in development, and produce signed installers with GitHub Actions.","path":"/docs/build-from-source/","docs":true});

export default function Page() {
  return (
    <>
    <p className="eyebrow">Under the hood</p>
    <h1>Build from source</h1>
    <p className="lede">You need Rust (stable) and Node 22.13 or later. A first build takes a few minutes while Rust compiles the dependencies.</p>
    <h2 id="get-the-code">Get the code<a className="anchor" href="#get-the-code" aria-label="Link to this section">#</a></h2>
    <Pre><code><span className="ps">{"$ "}</span>{"git clone {{repo}}.git"}</code>{"\n"}<code><span className="ps">{"$ "}</span>{"cd career-ops-desk/app"}</code>{"\n"}<code><span className="ps">{"$ "}</span>{"npm install"}</code></Pre>
    <h2 id="run-in-development">Run in development<a className="anchor" href="#run-in-development" aria-label="Link to this section">#</a></h2>
    <Pre><code><span className="ps">{"$ "}</span>{"npx tauri dev"}</code></Pre>
    <p>Two optional overrides help while developing:</p>
    <ul>
      <li><code>CAREER_DESK_ENGINE_DIR</code>: use an existing career-ops checkout instead of the app's own.</li>
      <li><code>CAREER_DESK_NODE</code>: use a specific Node binary.</li>
    </ul>
    <h2 id="build-an-installer">Build an installer<a className="anchor" href="#build-an-installer" aria-label="Link to this section">#</a></h2>
    <h3 id="macos">macOS<a className="anchor" href="#macos" aria-label="Link to this section">#</a></h3>
    <Pre><code><span className="ps">{"$ "}</span>{"CI=true npx tauri build --bundles dmg"}</code></Pre>
    <p><code>CI=true</code>{" skips the Finder styling step, which otherwise waits on an Automation permission prompt. The DMG is written to "}<code>app/src-tauri/target/release/bundle/dmg/</code>.</p>
    <h3 id="windows">Windows<a className="anchor" href="#windows" aria-label="Link to this section">#</a></h3>
    <Pre><code><span className="ps">{"> "}</span>{"npx tauri build --bundles nsis"}</code></Pre>
    <p>{"You need the Visual Studio C++ Build Tools. The installer is written to "}<code>app\src-tauri\target\release\bundle\nsis\</code>.</p>
    <h2 id="build-with-github-actions">Build with GitHub Actions<a className="anchor" href="#build-with-github-actions" aria-label="Link to this section">#</a></h2>
    <p>{"The "}<code>desktop-build</code>{" workflow builds the macOS DMGs (Apple silicon and Intel) and the Windows installer on GitHub's machines. Then it installs the Windows build silently, launches it and checks that nothing is left running after it's killed."}</p>
    <ol className="step-list">
      <li>Fork the repository.</li>
      <li>{"Open "}<strong>Actions → desktop-build → Run workflow</strong>{", and choose "}<code>all</code>{", "}<code>windows</code>{" or "}<code>macos</code>.</li>
      <li>{"Download the installers from the finished run's "}<strong>Artifacts</strong>.</li>
    </ol>
    <p>{"Pushing a tag that starts with "}<code>desk-v</code>{" runs the same workflow."}</p>
    <h2 id="signing">Signing<a className="anchor" href="#signing" aria-label="Link to this section">#</a></h2>
    <p>Add these repository secrets and the same workflow produces signed installers. Without them it builds unsigned ones.</p>
    <table>
      <thead>
        <tr>
          <th>Platform</th>
          <th>Secrets</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>macOS</td>
          <td><code>APPLE_CERTIFICATE</code>{", "}<code>APPLE_CERTIFICATE_PASSWORD</code>{", "}<code>APPLE_SIGNING_IDENTITY</code>{", and for notarisation "}<code>APPLE_ID</code>{", "}<code>APPLE_PASSWORD</code>{", "}<code>APPLE_TEAM_ID</code></td>
        </tr>
        <tr>
          <td>Windows</td>
          <td><code>WINDOWS_CERTIFICATE</code>{" (base64 .pfx), "}<code>WINDOWS_CERTIFICATE_PASSWORD</code></td>
        </tr>
      </tbody>
    </table>
    <h2 id="project-layout">Project layout<a className="anchor" href="#project-layout" aria-label="Link to this section">#</a></h2>
    <Pre><code>{"app/ui/index.html          "}<span className="cm">{"# setup wizard (vanilla JS)"}</span></code>{"\n"}<code>{"app/ui/vendor/xterm/       "}<span className="cm">{"# xterm.js, bundled for offline use"}</span></code>{"\n"}<code>{"app/src-tauri/src/         "}<span className="cm">{"# lib · provision · engine · pty · proc · settings"}</span></code>{"\n"}<code>{".github/workflows/         "}<span className="cm">{"# installers + this website"}</span></code>{"\n"}<code>{"site/                      "}<span className="cm">{"# this website (zero-dependency build)"}</span></code></Pre>
    </>
  );
}
