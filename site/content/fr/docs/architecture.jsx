import Link from "@/components/LocaleLink";
import Mermaid from "@/components/Mermaid";

export const meta = {"title": "Architecture · career-ops desk docs", "description": "Comment career-ops desk est construit : une enveloppe Tauri 2, un cœur Rust et career-ops exécuté sans modification comme serveur local."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Sous le capot</p>
    <h1>Architecture</h1>
    <p className="lede">Trois éléments : une seule page HTML de configuration, un cœur Rust construit avec Tauri 2, et career-ops lui-même, sans modification, exécuté comme serveur Node local dont la fenêtre affiche l'interface.</p>
    <h2 id="system-overview">Vue d'ensemble du système<a className="anchor" href="#system-overview" aria-label="Lien vers cette section">#</a></h2>
    <Mermaid chart={"flowchart LR\n  subgraph APP[\"career-ops desk (Tauri 2)\"]\n    direction TB\n    UI[\"Setup UIapp/ui/index.html\"]\n    subgraph CORE[\"Rust core\"]\n      direction TB\n      LIB[\"lib.rs · window, menu, nav guard\"]\n      PROV[\"provision.rs · install & detect\"]\n      ENG[\"engine.rs · start / stop server\"]\n      PTY[\"pty.rs · sign-in terminal\"]\n      PROC[\"proc.rs · spawn, logs, Job Object\"]\n    end\n    UI <-- \"IPC\" --> CORE\n  end\n  subgraph ENGINE[\"career-ops (pinned tag)\"]\n    WD[\"Node watchdog\"] --> WEB[\"web/server.mjs on 127.0.0.1\"]\n    DOC[\"doctor.mjs · remember-cli.mjs · generate-pdf.mjs\"]\n  end\n  DATA[(\"Your folderCAREER_OPS_ROOT\")]\n  CLIS[\"AI CLIs\"]\n  BR[\"Chromium or your Chrome/Edge\"]\n  PROV -- \"download · git clone · npm\" --> ENGINE\n  ENG -- spawn --> WD\n  PTY -- \"PTY / ConPTY\" --> CLIS\n  LIB -- \"WebView shows\" --> WEB\n  ENGINE --> DATA\n  ENGINE --> CLIS\n  ENGINE --> BR\n"} />
    <h2 id="every-launch">À chaque lancement<a className="anchor" href="#every-launch" aria-label="Lien vers cette section">#</a></h2>
    <Mermaid chart={"flowchart TD\n  A([App starts]) --> B{Setup complete?}\n  B -- no --> S[Setup wizard]\n  B -- yes --> C{Node, engine and folder present?}\n  C -- no --> S\n  C -- yes --> D[Pick a free loopback port]\n  D --> E[\"Spawn watchdog → web/server.mjs start -p PORT\"]\n  E --> F{HTTP below 500 within 2 min?}\n  F -- no --> X[Show error and logs]\n  F -- yes --> G[\"Show http://127.0.0.1:PORT/\"]\n"} />
    <h2 id="process-lifecycle">Cycle de vie des processus<a className="anchor" href="#process-lifecycle" aria-label="Lien vers cette section">#</a></h2>
    <p>Aucun processus ne doit survivre à l'application. Il y a deux niveaux de protection :</p>
    <ul>
      <li><strong>Fermeture normale :</strong>{" à la sortie, l'application envoie "}<code>SIGTERM</code>{" au groupe de processus du serveur, attend 5 secondes, puis envoie "}<code>SIGKILL</code>{". Sous Windows, elle utilise "}<code>taskkill /T /F</code>. Le terminal de connexion est arrêté lui aussi.</li>
      <li><strong>Plantage ou arrêt forcé :</strong>{" sous macOS, le serveur s'exécute sous un minuscule watchdog Node qui tue tout son groupe lorsque le tube de l'application se ferme (vérifié avec "}<code>kill -9</code>{"). Sous Windows, le serveur et le terminal se trouvent dans un "}<strong>Job Object</strong>{" avec "}<code>KILL_ON_JOB_CLOSE</code>, si bien que Windows les termine lorsque le processus de l'application disparaît.</li>
    </ul>
    <h2 id="rust-ui-commands">Commandes Rust ↔ interface<a className="anchor" href="#rust-ui-commands" aria-label="Lien vers cette section">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>Commande</th>
          <th>Rôle</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>get_status</code></td>
          <td>État de Node / git / moteur / navigateur</td>
        </tr>
        <tr>
          <td><code>detect_clis</code></td>
          <td>CLI d'IA installés, versions, état de connexion</td>
        </tr>
        <tr>
          <td><code>run_task</code></td>
          <td>{"Exécute une tâche d'installation : "}<code>node</code>{", "}<code>git</code>{", "}<code>engine</code>{" ou "}<code>chromium</code></td>
        </tr>
        <tr>
          <td><code>set_data_dir</code></td>
          <td>Définit et prépare votre dossier</td>
        </tr>
        <tr>
          <td><code>use_system_browser</code></td>
          <td>{"Active ou désactive "}<code>CAREER_OPS_BROWSER_AUTODETECT</code></td>
        </tr>
        <tr>
          <td><code>choose_cli</code></td>
          <td>{"Enregistre votre CLI d'IA via "}<code>remember-cli.mjs</code></td>
        </tr>
        <tr>
          <td><code>run_doctor</code></td>
          <td>{"Renvoie "}<code>doctor.mjs --json</code></td>
        </tr>
        <tr>
          <td><code>finish_setup</code>{", "}<code>open_career_ops</code></td>
          <td>Démarre le serveur et l'affiche</td>
        </tr>
        <tr>
          <td><code>term_start</code>{", "}<code>term_write</code>{", "}<code>term_resize</code>{", "}<code>term_stop</code></td>
          <td>Le terminal de connexion</td>
        </tr>
      </tbody>
    </table>
    <p>{"Événements de Rust vers la page : "}<code>progress</code>{", "}<code>log</code>{", "}<code>task-done</code>{", "}<code>engine-error</code>{", "}<code>term-data</code>{" et "}<code>term-exit</code>.</p>
    <h2 id="environment-for-career-ops">Environnement pour career-ops<a className="anchor" href="#environment-for-career-ops" aria-label="Lien vers cette section">#</a></h2>
    <ul>
      <li><code>CAREER_OPS_ROOT</code> : votre dossier.</li>
      <li><code>PATH</code> : le Node géré par l'application en premier.</li>
      <li><code>PLAYWRIGHT_SKIP_BROWSER_GC=1</code>.</li>
      <li><code>PLAYWRIGHT_BROWSERS_PATH</code>{" n'est "}<strong>pas</strong>{" défini, volontairement (voir "}<Link href="/docs/pdfs/#job-sites-open-in-your-chrome">PDF</Link>).</li>
    </ul>
    <h2 id="tech-stack">Pile technique<a className="anchor" href="#tech-stack" aria-label="Lien vers cette section">#</a></h2>
    <p>Tauri 2.13, Rust (stable), portable-pty 0.9, windows-sys 0.60, base64 0.22, @xterm/xterm 5.5.0 et @xterm/addon-fit 0.10.0. La page de configuration est du HTML, du CSS et du JavaScript simples, sans framework.</p>
    </>
  );
}
