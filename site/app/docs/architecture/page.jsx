import Link from "next/link";
import Mermaid from "@/components/Mermaid";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({"title":"Architecture · career-ops desk docs","description":"How career-ops desk is built: a Tauri 2 shell, a Rust core and career-ops running unmodified as a local server.","path":"/docs/architecture/","docs":true});

export default function Page() {
  return (
    <>
    <p className="eyebrow">Under the hood</p>
    <h1>Architecture</h1>
    <p className="lede">Three parts: a single HTML setup page, a Rust core built with Tauri 2, and career-ops itself, unmodified, running as a local Node server whose UI the window shows.</p>
    <h2 id="system-overview">System overview<a className="anchor" href="#system-overview" aria-label="Link to this section">#</a></h2>
    <Mermaid chart={"flowchart LR\n  subgraph APP[\"career-ops desk (Tauri 2)\"]\n    direction TB\n    UI[\"Setup UIapp/ui/index.html\"]\n    subgraph CORE[\"Rust core\"]\n      direction TB\n      LIB[\"lib.rs · window, menu, nav guard\"]\n      PROV[\"provision.rs · install & detect\"]\n      ENG[\"engine.rs · start / stop server\"]\n      PTY[\"pty.rs · sign-in terminal\"]\n      PROC[\"proc.rs · spawn, logs, Job Object\"]\n    end\n    UI <-- \"IPC\" --> CORE\n  end\n  subgraph ENGINE[\"career-ops (pinned tag)\"]\n    WD[\"Node watchdog\"] --> WEB[\"web/server.mjs on 127.0.0.1\"]\n    DOC[\"doctor.mjs · remember-cli.mjs · generate-pdf.mjs\"]\n  end\n  DATA[(\"Your folderCAREER_OPS_ROOT\")]\n  CLIS[\"AI CLIs\"]\n  BR[\"Chromium or your Chrome/Edge\"]\n  PROV -- \"download · git clone · npm\" --> ENGINE\n  ENG -- spawn --> WD\n  PTY -- \"PTY / ConPTY\" --> CLIS\n  LIB -- \"WebView shows\" --> WEB\n  ENGINE --> DATA\n  ENGINE --> CLIS\n  ENGINE --> BR\n"} />
    <h2 id="every-launch">Every launch<a className="anchor" href="#every-launch" aria-label="Link to this section">#</a></h2>
    <Mermaid chart={"flowchart TD\n  A([App starts]) --> B{Setup complete?}\n  B -- no --> S[Setup wizard]\n  B -- yes --> C{Node, engine and folder present?}\n  C -- no --> S\n  C -- yes --> D[Pick a free loopback port]\n  D --> E[\"Spawn watchdog → web/server.mjs start -p PORT\"]\n  E --> F{HTTP below 500 within 2 min?}\n  F -- no --> X[Show error and logs]\n  F -- yes --> G[\"Show http://127.0.0.1:PORT/\"]\n"} />
    <h2 id="process-lifecycle">Process lifecycle<a className="anchor" href="#process-lifecycle" aria-label="Link to this section">#</a></h2>
    <p>No process should outlive the app. There are two layers of protection:</p>
    <ul>
      <li><strong>Normal quit:</strong>{" on exit the app sends "}<code>SIGTERM</code>{" to the server's process group, waits 5 seconds, then "}<code>SIGKILL</code>{". On Windows it uses "}<code>taskkill /T /F</code>. The sign-in terminal is stopped too.</li>
      <li><strong>Crash or force-quit:</strong>{" on macOS, the server runs under a tiny Node watchdog that kills its whole group when the app's pipe closes (verified with "}<code>kill -9</code>{"). On Windows, the server and terminal sit in a "}<strong>Job Object</strong>{" with "}<code>KILL_ON_JOB_CLOSE</code>, so Windows ends them when the app's process goes away.</li>
    </ul>
    <h2 id="rust-ui-commands">Rust ↔ UI commands<a className="anchor" href="#rust-ui-commands" aria-label="Link to this section">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>Command</th>
          <th>Purpose</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>get_status</code></td>
          <td>Node / git / engine / browser state</td>
        </tr>
        <tr>
          <td><code>detect_clis</code></td>
          <td>Installed AI CLIs, versions, signed-in status</td>
        </tr>
        <tr>
          <td><code>run_task</code></td>
          <td>{"Runs one install task: "}<code>node</code>{", "}<code>git</code>{", "}<code>engine</code>{" or "}<code>chromium</code></td>
        </tr>
        <tr>
          <td><code>set_data_dir</code></td>
          <td>Sets and prepares your folder</td>
        </tr>
        <tr>
          <td><code>use_system_browser</code></td>
          <td>{"Toggles "}<code>CAREER_OPS_BROWSER_AUTODETECT</code></td>
        </tr>
        <tr>
          <td><code>choose_cli</code></td>
          <td>{"Saves your AI CLI via "}<code>remember-cli.mjs</code></td>
        </tr>
        <tr>
          <td><code>run_doctor</code></td>
          <td>{"Returns "}<code>doctor.mjs --json</code></td>
        </tr>
        <tr>
          <td><code>finish_setup</code>{", "}<code>open_career_ops</code></td>
          <td>Boots the server and shows it</td>
        </tr>
        <tr>
          <td><code>term_start</code>{", "}<code>term_write</code>{", "}<code>term_resize</code>{", "}<code>term_stop</code></td>
          <td>The sign-in terminal</td>
        </tr>
      </tbody>
    </table>
    <p>{"Events from Rust to the page: "}<code>progress</code>{", "}<code>log</code>{", "}<code>task-done</code>{", "}<code>engine-error</code>{", "}<code>term-data</code>{" and "}<code>term-exit</code>.</p>
    <h2 id="environment-for-career-ops">Environment for career-ops<a className="anchor" href="#environment-for-career-ops" aria-label="Link to this section">#</a></h2>
    <ul>
      <li><code>CAREER_OPS_ROOT</code>: your folder.</li>
      <li><code>PATH</code>: the managed Node first.</li>
      <li><code>PLAYWRIGHT_SKIP_BROWSER_GC=1</code>.</li>
      <li><code>PLAYWRIGHT_BROWSERS_PATH</code>{" is "}<strong>not</strong>{" set, on purpose (see "}<Link href="/docs/pdfs/#job-sites-open-in-your-chrome">PDFs</Link>).</li>
    </ul>
    <h2 id="tech-stack">Tech stack<a className="anchor" href="#tech-stack" aria-label="Link to this section">#</a></h2>
    <p>Tauri 2.13, Rust (stable), portable-pty 0.9, windows-sys 0.60, base64 0.22, @xterm/xterm 5.5.0 and @xterm/addon-fit 0.10.0. The setup page is plain HTML, CSS and JavaScript, with no framework.</p>
    </>
  );
}
