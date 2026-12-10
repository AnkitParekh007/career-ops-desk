import Link from "@/components/LocaleLink";
import { BASE } from "@/lib/site";

export const meta = {"title": "设置向导 · career-ops desk 文档", "description": "career-ops desk 设置向导的每一个步骤：它做什么、下载什么，以及会改动什么。"};

export default function Content() {
  return (
    <>
    <p className="eyebrow">入门</p>
    <h1>设置向导</h1>
    <p className="lede">共五个步骤。每一步要么下载一个固定版本、经过验证的文件，要么运行 career-ops 自己的某条命令，因此你能清楚地看到到底发生了什么。</p>
    <h2 id="1-welcome">1. 欢迎<a className="anchor" href="#1-welcome" aria-label="链接到此节">#</a></h2>
    <p>{"一段简短的介绍。在你点击下一步的 "}<strong>Install everything</strong>{" 之前，不会下载任何内容。"}</p>
    <h2 id="2-install">2. 安装<a className="anchor" href="#2-install" aria-label="链接到此节">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>项目</th>
          <th>会发生什么</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Node.js</td>
          <td>从 nodejs.org 把 Node v26.15.0 下载到应用自己的文件夹中，并用内置于应用中的 SHA-256 进行校验。你系统里的 Node（如果有）绝不会被使用或改动。</td>
        </tr>
        <tr>
          <td>git</td>
          <td>检测 git。如果缺失，则打开 Apple 的命令行工具安装程序（macOS）或 git-scm.com（Windows）。</td>
        </tr>
        <tr>
          <td>career-ops</td>
          <td>{"运行 "}<code>git clone --branch career-ops-v1.41.0</code>{"，然后依次运行 "}<code>npm install</code>{"、"}<code>npm --prefix web ci</code>{" 和 "}<code>npm --prefix web run build</code>。</td>
        </tr>
        <tr>
          <td>PDF 浏览器</td>
          <td>{"带着进度条运行 "}<code>playwright install chromium</code>{"，或者在已安装 Chrome（或 Edge、Brave、Chromium）时，提供 "}<strong>Use Google Chrome</strong>{" 选项。参见 "}<Link href="/docs/pdfs/">{"PDF 与浏览器"}</Link>。</td>
        </tr>
      </tbody>
    </table>
    <p>{"打开列表下方的 "}<strong>Details</strong>{"，可以查看实时日志。"}</p>
    <h2 id="3-your-files">3. 你的文件<a className="anchor" href="#3-your-files" aria-label="链接到此节">#</a></h2>
    <p>{"选择 career-ops 把你的数据存放在哪里。应用会在那里创建 career-ops 的标准文件夹，并写入 career-ops 自己的 "}<code>.career-ops-data</code>{" 标记文件，这样 AI CLI 会话就会使用同一个文件夹。更多内容参见"}<Link href="/docs/your-files/">你的文件</Link>。</p>
    <h2 id="4-ai-assistant">4. AI 助手<a className="anchor" href="#4-ai-assistant" aria-label="链接到此节">#</a></h2>
    <p>{"列出 career-ops 支持的 AI CLI 及其版本，并标出正在使用的那一个。Claude Code 和 Codex 还会显示 "}<strong>Signed in</strong>{" 或 "}<strong>Not signed in</strong>{"。选择其中一个，如有需要就地登录。参见 "}<Link href="/docs/ai-assistants/">{"AI 助手与登录"}</Link>。</p>
    <img src={`${BASE}/assets/img/setup-ai.jpg`} alt="“AI 助手”步骤，其中 Claude Code 正在使用且已登录" loading="lazy" width="1400" height="841" />
    <h2 id="5-health-check">5. 健康检查<a className="anchor" href="#5-health-check" aria-label="链接到此节">#</a></h2>
    <p>{"运行 career-ops 自带的 "}<code>node doctor.mjs --json</code>{"，并把结果显示为一份检查清单。标记为 "}<strong>To do</strong>{" 的项目（例如添加你的简历），是 career-ops 打开之后会帮你完成的事。准备好之后，点击 "}<strong>Open career-ops</strong>{"。"}</p>
    <h2 id="coming-back-later">之后再回来<a className="anchor" href="#coming-back-later" aria-label="链接到此节">#</a></h2>
    <p>{"随时打开 "}<strong>{"Setup & Health…"}</strong>{"（"}<kbd>⌘</kbd>{" "}<kbd>,</kbd>{" / "}<kbd>Ctrl</kbd>{" "}<kbd>,</kbd>{"），即可重新检查、更换文件夹或切换 AI 助手。点击 "}<strong>Back to career-ops</strong>{" 就会回到你之前所在的位置。"}</p>
    </>
  );
}
