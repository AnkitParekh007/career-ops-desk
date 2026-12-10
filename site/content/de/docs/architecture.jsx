import Link from "@/components/LocaleLink";
import Mermaid from "@/components/Mermaid";

export const meta = {"title": "Architektur · career-ops desk docs", "description": "Wie career-ops desk aufgebaut ist: eine Tauri-2-Shell, ein Rust-Kern und career-ops, das unverändert als lokaler Server läuft."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Unter der Haube</p>
    <h1>Architektur</h1>
    <p className="lede">Drei Teile: eine einzelne HTML-Einrichtungsseite, ein mit Tauri 2 gebauter Rust-Kern und career-ops selbst, unverändert, als lokaler Node-Server, dessen Oberfläche das Fenster anzeigt.</p>
    <h2 id="system-overview">Systemübersicht<a className="anchor" href="#system-overview" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <Mermaid chart={"flowchart LR\n  subgraph APP[\"career-ops desk (Tauri 2)\"]\n    direction TB\n    UI[\"Setup UIapp/ui/index.html\"]\n    subgraph CORE[\"Rust core\"]\n      direction TB\n      LIB[\"lib.rs · window, menu, nav guard\"]\n      PROV[\"provision.rs · install & detect\"]\n      ENG[\"engine.rs · start / stop server\"]\n      PTY[\"pty.rs · sign-in terminal\"]\n      PROC[\"proc.rs · spawn, logs, Job Object\"]\n    end\n    UI <-- \"IPC\" --> CORE\n  end\n  subgraph ENGINE[\"career-ops (pinned tag)\"]\n    WD[\"Node watchdog\"] --> WEB[\"web/server.mjs on 127.0.0.1\"]\n    DOC[\"doctor.mjs · remember-cli.mjs · generate-pdf.mjs\"]\n  end\n  DATA[(\"Your folderCAREER_OPS_ROOT\")]\n  CLIS[\"AI CLIs\"]\n  BR[\"Chromium or your Chrome/Edge\"]\n  PROV -- \"download · git clone · npm\" --> ENGINE\n  ENG -- spawn --> WD\n  PTY -- \"PTY / ConPTY\" --> CLIS\n  LIB -- \"WebView shows\" --> WEB\n  ENGINE --> DATA\n  ENGINE --> CLIS\n  ENGINE --> BR\n"} />
    <h2 id="every-launch">Bei jedem Start<a className="anchor" href="#every-launch" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <Mermaid chart={"flowchart TD\n  A([App starts]) --> B{Setup complete?}\n  B -- no --> S[Setup wizard]\n  B -- yes --> C{Node, engine and folder present?}\n  C -- no --> S\n  C -- yes --> D[Pick a free loopback port]\n  D --> E[\"Spawn watchdog → web/server.mjs start -p PORT\"]\n  E --> F{HTTP below 500 within 2 min?}\n  F -- no --> X[Show error and logs]\n  F -- yes --> G[\"Show http://127.0.0.1:PORT/\"]\n"} />
    <h2 id="process-lifecycle">Lebenszyklus der Prozesse<a className="anchor" href="#process-lifecycle" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>Kein Prozess soll die App überleben. Dafür gibt es zwei Schutzebenen:</p>
    <ul>
      <li><strong>Normales Beenden:</strong>{" beim Beenden sendet die App "}<code>SIGTERM</code>{" an die Prozessgruppe des Servers, wartet 5 Sekunden und sendet dann "}<code>SIGKILL</code>{". Unter Windows nutzt sie "}<code>taskkill /T /F</code>{". Das Anmeldeterminal wird ebenfalls gestoppt."}</li>
      <li><strong>Absturz oder erzwungenes Beenden:</strong>{" unter macOS läuft der Server unter einem winzigen Node-Watchdog, der seine ganze Gruppe beendet, wenn die Pipe der App schließt (verifiziert mit "}<code>kill -9</code>{"). Unter Windows liegen Server und Terminal in einem "}<strong>Job Object</strong>{" mit "}<code>KILL_ON_JOB_CLOSE</code>{", sodass Windows sie beendet, wenn der Prozess der App verschwindet."}</li>
    </ul>
    <h2 id="rust-ui-commands">Befehle zwischen Rust und UI<a className="anchor" href="#rust-ui-commands" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>Befehl</th>
          <th>Zweck</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>get_status</code></td>
          <td>Status von Node / git / Engine / Browser</td>
        </tr>
        <tr>
          <td><code>detect_clis</code></td>
          <td>Installierte KI-CLIs, Versionen, Anmeldestatus</td>
        </tr>
        <tr>
          <td><code>run_task</code></td>
          <td>{"Führt eine Installationsaufgabe aus: "}<code>node</code>{", "}<code>git</code>{", "}<code>engine</code>{" oder "}<code>chromium</code></td>
        </tr>
        <tr>
          <td><code>set_data_dir</code></td>
          <td>Legt deinen Ordner fest und bereitet ihn vor</td>
        </tr>
        <tr>
          <td><code>use_system_browser</code></td>
          <td>{"Schaltet "}<code>CAREER_OPS_BROWSER_AUTODETECT</code>{" um"}</td>
        </tr>
        <tr>
          <td><code>choose_cli</code></td>
          <td>{"Speichert deine KI-CLI über "}<code>remember-cli.mjs</code></td>
        </tr>
        <tr>
          <td><code>run_doctor</code></td>
          <td>{"Gibt "}<code>doctor.mjs --json</code>{" zurück"}</td>
        </tr>
        <tr>
          <td><code>finish_setup</code>{", "}<code>open_career_ops</code></td>
          <td>Startet den Server und zeigt ihn an</td>
        </tr>
        <tr>
          <td><code>term_start</code>{", "}<code>term_write</code>{", "}<code>term_resize</code>{", "}<code>term_stop</code></td>
          <td>Das Anmeldeterminal</td>
        </tr>
      </tbody>
    </table>
    <p>{"Ereignisse von Rust an die Seite: "}<code>progress</code>{", "}<code>log</code>{", "}<code>task-done</code>{", "}<code>engine-error</code>{", "}<code>term-data</code>{" und "}<code>term-exit</code>.</p>
    <h2 id="environment-for-career-ops">Umgebung für career-ops<a className="anchor" href="#environment-for-career-ops" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <ul>
      <li><code>CAREER_OPS_ROOT</code>: dein Ordner.</li>
      <li><code>PATH</code>: das verwaltete Node zuerst.</li>
      <li><code>PLAYWRIGHT_SKIP_BROWSER_GC=1</code>.</li>
      <li><code>PLAYWRIGHT_BROWSERS_PATH</code>{" ist absichtlich "}<strong>nicht</strong>{" gesetzt (siehe "}<Link href="/docs/pdfs/#job-sites-open-in-your-chrome">PDFs</Link>).</li>
    </ul>
    <h2 id="tech-stack">Tech-Stack<a className="anchor" href="#tech-stack" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>Tauri 2.13, Rust (stable), portable-pty 0.9, windows-sys 0.60, base64 0.22, @xterm/xterm 5.5.0 und @xterm/addon-fit 0.10.0. Die Einrichtungsseite besteht aus reinem HTML, CSS und JavaScript, ohne Framework.</p>
    </>
  );
}
