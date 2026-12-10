import Link from "@/components/LocaleLink";
import Mermaid from "@/components/Mermaid";

export const meta = {"title": "架构 · career-ops desk 文档", "description": "career-ops desk 是如何构建的：一个 Tauri 2 外壳、一个 Rust 核心，以及作为本地服务器原样运行的 career-ops。"};

export default function Content() {
  return (
    <>
    <p className="eyebrow">底层原理</p>
    <h1>架构</h1>
    <p className="lede">由三部分组成：一个单文件 HTML 设置页面、一个用 Tauri 2 构建的 Rust 核心，以及 career-ops 本身。career-ops 未经修改，作为本地 Node 服务器运行，窗口显示的就是它的界面。</p>
    <h2 id="system-overview">系统概览<a className="anchor" href="#system-overview" aria-label="链接到此节">#</a></h2>
    <Mermaid chart={"flowchart LR\n  subgraph APP[\"career-ops desk (Tauri 2)\"]\n    direction TB\n    UI[\"Setup UIapp/ui/index.html\"]\n    subgraph CORE[\"Rust core\"]\n      direction TB\n      LIB[\"lib.rs · window, menu, nav guard\"]\n      PROV[\"provision.rs · install & detect\"]\n      ENG[\"engine.rs · start / stop server\"]\n      PTY[\"pty.rs · sign-in terminal\"]\n      PROC[\"proc.rs · spawn, logs, Job Object\"]\n    end\n    UI <-- \"IPC\" --> CORE\n  end\n  subgraph ENGINE[\"career-ops (pinned tag)\"]\n    WD[\"Node watchdog\"] --> WEB[\"web/server.mjs on 127.0.0.1\"]\n    DOC[\"doctor.mjs · remember-cli.mjs · generate-pdf.mjs\"]\n  end\n  DATA[(\"Your folderCAREER_OPS_ROOT\")]\n  CLIS[\"AI CLIs\"]\n  BR[\"Chromium or your Chrome/Edge\"]\n  PROV -- \"download · git clone · npm\" --> ENGINE\n  ENG -- spawn --> WD\n  PTY -- \"PTY / ConPTY\" --> CLIS\n  LIB -- \"WebView shows\" --> WEB\n  ENGINE --> DATA\n  ENGINE --> CLIS\n  ENGINE --> BR\n"} />
    <h2 id="every-launch">每次启动<a className="anchor" href="#every-launch" aria-label="链接到此节">#</a></h2>
    <Mermaid chart={"flowchart TD\n  A([App starts]) --> B{Setup complete?}\n  B -- no --> S[Setup wizard]\n  B -- yes --> C{Node, engine and folder present?}\n  C -- no --> S\n  C -- yes --> D[Pick a free loopback port]\n  D --> E[\"Spawn watchdog → web/server.mjs start -p PORT\"]\n  E --> F{HTTP below 500 within 2 min?}\n  F -- no --> X[Show error and logs]\n  F -- yes --> G[\"Show http://127.0.0.1:PORT/\"]\n"} />
    <h2 id="process-lifecycle">进程生命周期<a className="anchor" href="#process-lifecycle" aria-label="链接到此节">#</a></h2>
    <p>任何进程都不应比应用活得更久。为此有两层保护：</p>
    <ul>
      <li><strong>正常退出：</strong>{"退出时，应用会向服务器的进程组发送 "}<code>SIGTERM</code>{"，等待 5 秒，然后发送 "}<code>SIGKILL</code>{"。在 Windows 上则使用 "}<code>taskkill /T /F</code>。登录终端也会一并停止。</li>
      <li><strong>崩溃或强制退出：</strong>{"在 macOS 上，服务器运行在一个很小的 Node 看护进程之下，当应用的管道关闭时，它会终止整个进程组（已通过 "}<code>kill -9</code>{" 验证）。在 Windows 上，服务器和终端被放在一个 "}<strong>Job Object</strong>{" 中，并设置了 "}<code>KILL_ON_JOB_CLOSE</code>，因此应用进程消失时，Windows 会结束它们。</li>
    </ul>
    <h2 id="rust-ui-commands">Rust ↔ UI 命令<a className="anchor" href="#rust-ui-commands" aria-label="链接到此节">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>命令</th>
          <th>用途</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>get_status</code></td>
          <td>Node / git / 引擎 / 浏览器的状态</td>
        </tr>
        <tr>
          <td><code>detect_clis</code></td>
          <td>已安装的 AI CLI、版本和已登录状态</td>
        </tr>
        <tr>
          <td><code>run_task</code></td>
          <td>{"运行一项安装任务："}<code>node</code>{"、"}<code>git</code>{"、"}<code>engine</code>{" 或 "}<code>chromium</code></td>
        </tr>
        <tr>
          <td><code>set_data_dir</code></td>
          <td>设置并准备你的文件夹</td>
        </tr>
        <tr>
          <td><code>use_system_browser</code></td>
          <td>{"切换 "}<code>CAREER_OPS_BROWSER_AUTODETECT</code></td>
        </tr>
        <tr>
          <td><code>choose_cli</code></td>
          <td>{"通过 "}<code>remember-cli.mjs</code>{" 保存你的 AI CLI"}</td>
        </tr>
        <tr>
          <td><code>run_doctor</code></td>
          <td>{"返回 "}<code>doctor.mjs --json</code>{" 的结果"}</td>
        </tr>
        <tr>
          <td><code>finish_setup</code>{", "}<code>open_career_ops</code></td>
          <td>启动服务器并显示其界面</td>
        </tr>
        <tr>
          <td><code>term_start</code>{", "}<code>term_write</code>{", "}<code>term_resize</code>{", "}<code>term_stop</code></td>
          <td>登录终端</td>
        </tr>
      </tbody>
    </table>
    <p>{"从 Rust 发往页面的事件："}<code>progress</code>{"、"}<code>log</code>{"、"}<code>task-done</code>{"、"}<code>engine-error</code>{"、"}<code>term-data</code>{" 和 "}<code>term-exit</code>。</p>
    <h2 id="environment-for-career-ops">career-ops 的运行环境<a className="anchor" href="#environment-for-career-ops" aria-label="链接到此节">#</a></h2>
    <ul>
      <li><code>CAREER_OPS_ROOT</code>：你的文件夹。</li>
      <li><code>PATH</code>：由应用管理的 Node 排在最前。</li>
      <li><code>PLAYWRIGHT_SKIP_BROWSER_GC=1</code>。</li>
      <li><code>PLAYWRIGHT_BROWSERS_PATH</code>{" 是"}<strong>有意不设置</strong>{"的（见 "}<Link href="/docs/pdfs/#job-sites-open-in-your-chrome">PDF</Link>）。</li>
    </ul>
    <h2 id="tech-stack">技术栈<a className="anchor" href="#tech-stack" aria-label="链接到此节">#</a></h2>
    <p>Tauri 2.13、Rust（stable）、portable-pty 0.9、windows-sys 0.60、base64 0.22、@xterm/xterm 5.5.0 和 @xterm/addon-fit 0.10.0。设置页面使用纯 HTML、CSS 和 JavaScript，没有任何框架。</p>
    </>
  );
}
