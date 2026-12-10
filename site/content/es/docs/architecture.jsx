import Link from "@/components/LocaleLink";
import Mermaid from "@/components/Mermaid";

export const meta = {"title": "Arquitectura · career-ops desk docs", "description": "Cómo está construido career-ops desk: un shell de Tauri 2, un núcleo en Rust y career-ops ejecutándose sin modificar como servidor local."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Por dentro</p>
    <h1>Arquitectura</h1>
    <p className="lede">Tres partes: una única página HTML de configuración, un núcleo en Rust creado con Tauri 2 y el propio career-ops, sin modificar, ejecutándose como servidor Node local cuya interfaz muestra la ventana.</p>
    <h2 id="system-overview">Visión general del sistema<a className="anchor" href="#system-overview" aria-label="Enlace a esta sección">#</a></h2>
    <Mermaid chart={"flowchart LR\n  subgraph APP[\"career-ops desk (Tauri 2)\"]\n    direction TB\n    UI[\"Setup UIapp/ui/index.html\"]\n    subgraph CORE[\"Rust core\"]\n      direction TB\n      LIB[\"lib.rs · window, menu, nav guard\"]\n      PROV[\"provision.rs · install & detect\"]\n      ENG[\"engine.rs · start / stop server\"]\n      PTY[\"pty.rs · sign-in terminal\"]\n      PROC[\"proc.rs · spawn, logs, Job Object\"]\n    end\n    UI <-- \"IPC\" --> CORE\n  end\n  subgraph ENGINE[\"career-ops (pinned tag)\"]\n    WD[\"Node watchdog\"] --> WEB[\"web/server.mjs on 127.0.0.1\"]\n    DOC[\"doctor.mjs · remember-cli.mjs · generate-pdf.mjs\"]\n  end\n  DATA[(\"Your folderCAREER_OPS_ROOT\")]\n  CLIS[\"AI CLIs\"]\n  BR[\"Chromium or your Chrome/Edge\"]\n  PROV -- \"download · git clone · npm\" --> ENGINE\n  ENG -- spawn --> WD\n  PTY -- \"PTY / ConPTY\" --> CLIS\n  LIB -- \"WebView shows\" --> WEB\n  ENGINE --> DATA\n  ENGINE --> CLIS\n  ENGINE --> BR\n"} />
    <h2 id="every-launch">En cada inicio<a className="anchor" href="#every-launch" aria-label="Enlace a esta sección">#</a></h2>
    <Mermaid chart={"flowchart TD\n  A([App starts]) --> B{Setup complete?}\n  B -- no --> S[Setup wizard]\n  B -- yes --> C{Node, engine and folder present?}\n  C -- no --> S\n  C -- yes --> D[Pick a free loopback port]\n  D --> E[\"Spawn watchdog → web/server.mjs start -p PORT\"]\n  E --> F{HTTP below 500 within 2 min?}\n  F -- no --> X[Show error and logs]\n  F -- yes --> G[\"Show http://127.0.0.1:PORT/\"]\n"} />
    <h2 id="process-lifecycle">Ciclo de vida de los procesos<a className="anchor" href="#process-lifecycle" aria-label="Enlace a esta sección">#</a></h2>
    <p>Ningún proceso debería sobrevivir a la app. Hay dos capas de protección:</p>
    <ul>
      <li><strong>Cierre normal:</strong>{" al salir, la app envía "}<code>SIGTERM</code>{" al grupo de procesos del servidor, espera 5 segundos y después envía "}<code>SIGKILL</code>{". En Windows usa "}<code>taskkill /T /F</code>. La terminal de inicio de sesión también se detiene.</li>
      <li><strong>Fallo o cierre forzado:</strong>{" en macOS, el servidor se ejecuta bajo un pequeño watchdog de Node que mata todo su grupo cuando se cierra la tubería de la app (verificado con "}<code>kill -9</code>{"). En Windows, el servidor y la terminal están en un "}<strong>Job Object</strong>{" con "}<code>KILL_ON_JOB_CLOSE</code>, de modo que Windows los termina cuando desaparece el proceso de la app.</li>
    </ul>
    <h2 id="rust-ui-commands">Comandos entre Rust y la interfaz<a className="anchor" href="#rust-ui-commands" aria-label="Enlace a esta sección">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>Comando</th>
          <th>Finalidad</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>get_status</code></td>
          <td>Estado de Node / git / motor / navegador</td>
        </tr>
        <tr>
          <td><code>detect_clis</code></td>
          <td>CLI de IA instalados, versiones, estado de sesión iniciada</td>
        </tr>
        <tr>
          <td><code>run_task</code></td>
          <td>{"Ejecuta una tarea de instalación: "}<code>node</code>{", "}<code>git</code>{", "}<code>engine</code>{" o "}<code>chromium</code></td>
        </tr>
        <tr>
          <td><code>set_data_dir</code></td>
          <td>Define y prepara tu carpeta</td>
        </tr>
        <tr>
          <td><code>use_system_browser</code></td>
          <td>{"Activa o desactiva "}<code>CAREER_OPS_BROWSER_AUTODETECT</code></td>
        </tr>
        <tr>
          <td><code>choose_cli</code></td>
          <td>{"Guarda tu CLI de IA mediante "}<code>remember-cli.mjs</code></td>
        </tr>
        <tr>
          <td><code>run_doctor</code></td>
          <td>{"Devuelve "}<code>doctor.mjs --json</code></td>
        </tr>
        <tr>
          <td><code>finish_setup</code>{", "}<code>open_career_ops</code></td>
          <td>Arranca el servidor y lo muestra</td>
        </tr>
        <tr>
          <td><code>term_start</code>{", "}<code>term_write</code>{", "}<code>term_resize</code>{", "}<code>term_stop</code></td>
          <td>La terminal de inicio de sesión</td>
        </tr>
      </tbody>
    </table>
    <p>{"Eventos de Rust a la página: "}<code>progress</code>{", "}<code>log</code>{", "}<code>task-done</code>{", "}<code>engine-error</code>{", "}<code>term-data</code>{" y "}<code>term-exit</code>.</p>
    <h2 id="environment-for-career-ops">Entorno para career-ops<a className="anchor" href="#environment-for-career-ops" aria-label="Enlace a esta sección">#</a></h2>
    <ul>
      <li><code>CAREER_OPS_ROOT</code>: tu carpeta.</li>
      <li><code>PATH</code>: primero el Node gestionado por la app.</li>
      <li><code>PLAYWRIGHT_SKIP_BROWSER_GC=1</code>.</li>
      <li><code>PLAYWRIGHT_BROWSERS_PATH</code>{" "}<strong>no</strong>{" se define, a propósito (consulta "}<Link href="/docs/pdfs/#job-sites-open-in-your-chrome">PDFs</Link>).</li>
    </ul>
    <h2 id="tech-stack">Pila tecnológica<a className="anchor" href="#tech-stack" aria-label="Enlace a esta sección">#</a></h2>
    <p>Tauri 2.13, Rust (stable), portable-pty 0.9, windows-sys 0.60, base64 0.22, @xterm/xterm 5.5.0 y @xterm/addon-fit 0.10.0. La página de configuración es HTML, CSS y JavaScript sin framework.</p>
    </>
  );
}
