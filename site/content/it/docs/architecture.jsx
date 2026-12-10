import Link from "@/components/LocaleLink";
import Mermaid from "@/components/Mermaid";

export const meta = {"title": "Architettura · career-ops desk docs", "description": "Come è costruito career-ops desk: una shell Tauri 2, un core Rust e career-ops eseguito senza modifiche come server locale."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Sotto il cofano</p>
    <h1>Architettura</h1>
    <p className="lede">Tre parti: una singola pagina HTML di configurazione, un core Rust costruito con Tauri 2 e career-ops stesso, non modificato, eseguito come server Node locale la cui interfaccia viene mostrata dalla finestra.</p>
    <h2 id="system-overview">Panoramica del sistema<a className="anchor" href="#system-overview" aria-label="Link a questa sezione">#</a></h2>
    <Mermaid chart={"flowchart LR\n  subgraph APP[\"career-ops desk (Tauri 2)\"]\n    direction TB\n    UI[\"Setup UIapp/ui/index.html\"]\n    subgraph CORE[\"Core Rust\"]\n      direction TB\n      LIB[\"lib.rs · finestra, menu, guardia di navigazione\"]\n      PROV[\"provision.rs · installazione e rilevamento\"]\n      ENG[\"engine.rs · avvio / arresto del server\"]\n      PTY[\"pty.rs · terminale di accesso\"]\n      PROC[\"proc.rs · avvio, log, Job Object\"]\n    end\n    UI <-- \"IPC\" --> CORE\n  end\n  subgraph ENGINE[\"career-ops (tag fissato)\"]\n    WD[\"Watchdog Node\"] --> WEB[\"web/server.mjs su 127.0.0.1\"]\n    DOC[\"doctor.mjs · remember-cli.mjs · generate-pdf.mjs\"]\n  end\n  DATA[(\"Your folderCAREER_OPS_ROOT\")]\n  CLIS[\"CLI di IA\"]\n  BR[\"Chromium o il tuo Chrome/Edge\"]\n  PROV -- \"download · git clone · npm\" --> ENGINE\n  ENG -- avvia --> WD\n  PTY -- \"PTY / ConPTY\" --> CLIS\n  LIB -- \"la WebView mostra\" --> WEB\n  ENGINE --> DATA\n  ENGINE --> CLIS\n  ENGINE --> BR\n"} />
    <h2 id="every-launch">A ogni avvio<a className="anchor" href="#every-launch" aria-label="Link a questa sezione">#</a></h2>
    <Mermaid chart={"flowchart TD\n  A([L'app si avvia]) --> B{Configurazione completata?}\n  B -- no --> S[Procedura guidata]\n  B -- sì --> C{Node, engine e cartella presenti?}\n  C -- no --> S\n  C -- sì --> D[Sceglie una porta loopback libera]\n  D --> E[\"Avvia il watchdog → web/server.mjs start -p PORT\"]\n  E --> F{HTTP sotto 500 entro 2 min?}\n  F -- no --> X[Mostra errore e log]\n  F -- sì --> G[\"Mostra http://127.0.0.1:PORT/\"]\n"} />
    <h2 id="process-lifecycle">Ciclo di vita dei processi<a className="anchor" href="#process-lifecycle" aria-label="Link a questa sezione">#</a></h2>
    <p>Nessun processo deve sopravvivere all'app. Ci sono due livelli di protezione:</p>
    <ul>
      <li><strong>Chiusura normale:</strong>{" all'uscita l'app invia "}<code>SIGTERM</code>{" al gruppo di processi del server, attende 5 secondi, poi invia "}<code>SIGKILL</code>{". Su Windows usa "}<code>taskkill /T /F</code>. Anche il terminale di accesso viene fermato.</li>
      <li><strong>Crash o chiusura forzata:</strong>{" su macOS il server gira sotto un minuscolo watchdog Node che termina l'intero gruppo quando la pipe dell'app si chiude (verificato con "}<code>kill -9</code>{"). Su Windows il server e il terminale stanno in un "}<strong>Job Object</strong>{" con "}<code>KILL_ON_JOB_CLOSE</code>, quindi Windows li termina quando il processo dell'app scompare.</li>
    </ul>
    <h2 id="rust-ui-commands">Comandi Rust ↔ UI<a className="anchor" href="#rust-ui-commands" aria-label="Link a questa sezione">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>Comando</th>
          <th>Scopo</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>get_status</code></td>
          <td>Stato di Node / git / engine / browser</td>
        </tr>
        <tr>
          <td><code>detect_clis</code></td>
          <td>CLI di IA installate, versioni, stato di accesso</td>
        </tr>
        <tr>
          <td><code>run_task</code></td>
          <td>{"Esegue un'attività di installazione: "}<code>node</code>{", "}<code>git</code>{", "}<code>engine</code>{" o "}<code>chromium</code></td>
        </tr>
        <tr>
          <td><code>set_data_dir</code></td>
          <td>Imposta e prepara la tua cartella</td>
        </tr>
        <tr>
          <td><code>use_system_browser</code></td>
          <td>{"Attiva o disattiva "}<code>CAREER_OPS_BROWSER_AUTODETECT</code></td>
        </tr>
        <tr>
          <td><code>choose_cli</code></td>
          <td>{"Salva la tua CLI di IA tramite "}<code>remember-cli.mjs</code></td>
        </tr>
        <tr>
          <td><code>run_doctor</code></td>
          <td>{"Restituisce "}<code>doctor.mjs --json</code></td>
        </tr>
        <tr>
          <td><code>finish_setup</code>{", "}<code>open_career_ops</code></td>
          <td>Avvia il server e lo mostra</td>
        </tr>
        <tr>
          <td><code>term_start</code>{", "}<code>term_write</code>{", "}<code>term_resize</code>{", "}<code>term_stop</code></td>
          <td>Il terminale di accesso</td>
        </tr>
      </tbody>
    </table>
    <p>{"Eventi da Rust alla pagina: "}<code>progress</code>{", "}<code>log</code>{", "}<code>task-done</code>{", "}<code>engine-error</code>{", "}<code>term-data</code>{" e "}<code>term-exit</code>.</p>
    <h2 id="environment-for-career-ops">Ambiente per career-ops<a className="anchor" href="#environment-for-career-ops" aria-label="Link a questa sezione">#</a></h2>
    <ul>
      <li><code>CAREER_OPS_ROOT</code>: la tua cartella.</li>
      <li><code>PATH</code>: prima il Node gestito dall'app.</li>
      <li><code>PLAYWRIGHT_SKIP_BROWSER_GC=1</code>.</li>
      <li><code>PLAYWRIGHT_BROWSERS_PATH</code>{" "}<strong>non</strong>{" è impostata, di proposito (vedi "}<Link href="/docs/pdfs/#job-sites-open-in-your-chrome">PDF</Link>).</li>
    </ul>
    <h2 id="tech-stack">Stack tecnologico<a className="anchor" href="#tech-stack" aria-label="Link a questa sezione">#</a></h2>
    <p>Tauri 2.13, Rust (stable), portable-pty 0.9, windows-sys 0.60, base64 0.22, @xterm/xterm 5.5.0 e @xterm/addon-fit 0.10.0. La pagina di configurazione è HTML, CSS e JavaScript puri, senza framework.</p>
    </>
  );
}
