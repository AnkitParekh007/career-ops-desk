import Link from "@/components/LocaleLink";
import Mermaid from "@/components/Mermaid";

export const meta = {"title": "Arquitetura · career-ops desk docs", "description": "Como o career-ops desk é construído: um shell Tauri 2, um núcleo em Rust e o career-ops rodando sem modificações como servidor local."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Por dentro</p>
    <h1>Arquitetura</h1>
    <p className="lede">Três partes: uma única página HTML de configuração, um núcleo em Rust feito com Tauri 2 e o próprio career-ops, sem modificações, rodando como um servidor Node local cuja interface a janela exibe.</p>
    <h2 id="system-overview">Visão geral do sistema<a className="anchor" href="#system-overview" aria-label="Link para esta seção">#</a></h2>
    <Mermaid chart={"flowchart LR\n  subgraph APP[\"career-ops desk (Tauri 2)\"]\n    direction TB\n    UI[\"Setup UIapp/ui/index.html\"]\n    subgraph CORE[\"Rust core\"]\n      direction TB\n      LIB[\"lib.rs · window, menu, nav guard\"]\n      PROV[\"provision.rs · install & detect\"]\n      ENG[\"engine.rs · start / stop server\"]\n      PTY[\"pty.rs · sign-in terminal\"]\n      PROC[\"proc.rs · spawn, logs, Job Object\"]\n    end\n    UI <-- \"IPC\" --> CORE\n  end\n  subgraph ENGINE[\"career-ops (pinned tag)\"]\n    WD[\"Node watchdog\"] --> WEB[\"web/server.mjs on 127.0.0.1\"]\n    DOC[\"doctor.mjs · remember-cli.mjs · generate-pdf.mjs\"]\n  end\n  DATA[(\"Your folderCAREER_OPS_ROOT\")]\n  CLIS[\"AI CLIs\"]\n  BR[\"Chromium or your Chrome/Edge\"]\n  PROV -- \"download · git clone · npm\" --> ENGINE\n  ENG -- spawn --> WD\n  PTY -- \"PTY / ConPTY\" --> CLIS\n  LIB -- \"WebView shows\" --> WEB\n  ENGINE --> DATA\n  ENGINE --> CLIS\n  ENGINE --> BR\n"} />
    <h2 id="every-launch">A cada inicialização<a className="anchor" href="#every-launch" aria-label="Link para esta seção">#</a></h2>
    <Mermaid chart={"flowchart TD\n  A([App starts]) --> B{Setup complete?}\n  B -- no --> S[Setup wizard]\n  B -- yes --> C{Node, engine and folder present?}\n  C -- no --> S\n  C -- yes --> D[Pick a free loopback port]\n  D --> E[\"Spawn watchdog → web/server.mjs start -p PORT\"]\n  E --> F{HTTP below 500 within 2 min?}\n  F -- no --> X[Show error and logs]\n  F -- yes --> G[\"Show http://127.0.0.1:PORT/\"]\n"} />
    <h2 id="process-lifecycle">Ciclo de vida dos processos<a className="anchor" href="#process-lifecycle" aria-label="Link para esta seção">#</a></h2>
    <p>Nenhum processo deve sobreviver ao app. Há duas camadas de proteção:</p>
    <ul>
      <li><strong>Encerramento normal:</strong>{" ao sair, o app envia "}<code>SIGTERM</code>{" ao grupo de processos do servidor, espera 5 segundos e então envia "}<code>SIGKILL</code>{". No Windows, usa "}<code>taskkill /T /F</code>. O terminal de login também é encerrado.</li>
      <li><strong>Falha ou encerramento forçado:</strong>{" no macOS, o servidor roda sob um pequeno watchdog em Node que encerra todo o grupo quando o pipe do app fecha (verificado com "}<code>kill -9</code>{"). No Windows, o servidor e o terminal ficam em um "}<strong>Job Object</strong>{" com "}<code>KILL_ON_JOB_CLOSE</code>, então o Windows os encerra quando o processo do app termina.</li>
    </ul>
    <h2 id="rust-ui-commands">Comandos Rust ↔ interface<a className="anchor" href="#rust-ui-commands" aria-label="Link para esta seção">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>Comando</th>
          <th>Finalidade</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>get_status</code></td>
          <td>Estado do Node / git / engine / navegador</td>
        </tr>
        <tr>
          <td><code>detect_clis</code></td>
          <td>CLIs de IA instaladas, versões e status de login</td>
        </tr>
        <tr>
          <td><code>run_task</code></td>
          <td>{"Executa uma tarefa de instalação: "}<code>node</code>{", "}<code>git</code>{", "}<code>engine</code>{" ou "}<code>chromium</code></td>
        </tr>
        <tr>
          <td><code>set_data_dir</code></td>
          <td>Define e prepara a sua pasta</td>
        </tr>
        <tr>
          <td><code>use_system_browser</code></td>
          <td>{"Alterna "}<code>CAREER_OPS_BROWSER_AUTODETECT</code></td>
        </tr>
        <tr>
          <td><code>choose_cli</code></td>
          <td>{"Salva a sua CLI de IA via "}<code>remember-cli.mjs</code></td>
        </tr>
        <tr>
          <td><code>run_doctor</code></td>
          <td>{"Retorna "}<code>doctor.mjs --json</code></td>
        </tr>
        <tr>
          <td><code>finish_setup</code>{", "}<code>open_career_ops</code></td>
          <td>Inicia o servidor e o exibe</td>
        </tr>
        <tr>
          <td><code>term_start</code>{", "}<code>term_write</code>{", "}<code>term_resize</code>{", "}<code>term_stop</code></td>
          <td>O terminal de login</td>
        </tr>
      </tbody>
    </table>
    <p>{"Eventos do Rust para a página: "}<code>progress</code>{", "}<code>log</code>{", "}<code>task-done</code>{", "}<code>engine-error</code>{", "}<code>term-data</code>{" e "}<code>term-exit</code>.</p>
    <h2 id="environment-for-career-ops">Ambiente para o career-ops<a className="anchor" href="#environment-for-career-ops" aria-label="Link para esta seção">#</a></h2>
    <ul>
      <li><code>CAREER_OPS_ROOT</code>: a sua pasta.</li>
      <li><code>PATH</code>: o Node gerenciado vem primeiro.</li>
      <li><code>PLAYWRIGHT_SKIP_BROWSER_GC=1</code>.</li>
      <li><code>PLAYWRIGHT_BROWSERS_PATH</code>{" "}<strong>não</strong>{" é definida, de propósito (veja "}<Link href="/docs/pdfs/#job-sites-open-in-your-chrome">PDFs</Link>).</li>
    </ul>
    <h2 id="tech-stack">Stack tecnológico<a className="anchor" href="#tech-stack" aria-label="Link para esta seção">#</a></h2>
    <p>Tauri 2.13, Rust (stable), portable-pty 0.9, windows-sys 0.60, base64 0.22, @xterm/xterm 5.5.0 and @xterm/addon-fit 0.10.0. A página de configuração é HTML, CSS e JavaScript puros, sem framework.</p>
    </>
  );
}
