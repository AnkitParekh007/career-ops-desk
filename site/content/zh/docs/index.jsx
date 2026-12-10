import Link from "@/components/LocaleLink";
import { BASE } from "@/lib/site";

export const meta = {"title": "快速开始 · career-ops desk 文档", "description": "安装 career-ops desk，点几下完成设置，大约十分钟后就能打开 career-ops。"};

export default function Content() {
  return (
    <>
    <p className="eyebrow">入门</p>
    <h1>快速开始</h1>
    <p className="lede">从刚下载好的应用到 career-ops 运行起来，大约十分钟，其中大部分是下载时间。</p>
    <h2 id="before-you-begin">开始之前<a className="anchor" href="#before-you-begin" aria-label="链接到此节">#</a></h2>
    <ul>
      <li><strong>一台 Mac</strong>{"，系统为 macOS 12 或更高版本；或者"}<strong>一台 Windows 电脑</strong>{"，系统为 Windows 10 或 11（64 位）。"}</li>
      <li><strong>大约 1.6 GB 的可用空间</strong>{"（如果使用你自己的 Chrome 或 Edge 生成 PDF，则约为 1 GB）。"}</li>
      <li><strong>一个 AI CLI</strong>{"，例如 "}<a href="https://claude.ai/code" rel="noopener">Claude Code</a>、Codex 或 Gemini CLI。你也可以稍后再添加：扫描招聘网站和跟踪表不需要它。</li>
    </ul>
    <h2 id="five-steps">五个步骤<a className="anchor" href="#five-steps" aria-label="链接到此节">#</a></h2>
    <ol className="step-list">
      <li><strong>下载并安装应用。</strong>{"从"}<Link href="/download/">下载页面</Link>{"获取，然后按照 "}<Link href="/docs/install-macos/">macOS</Link>{" 或 "}<Link href="/docs/install-windows/">Windows</Link>{" 的指南操作。"}</li>
      <li><strong>点击“Install everything”。</strong>{"应用会把 Node.js、career-ops 和一个用于生成 PDF 的浏览器下载到它自己的文件夹中。你电脑上的其他内容都不会改变。"}</li>
      <li><strong>为你的文件选一个文件夹。</strong>{"你的简历、跟踪表、报告和 PDF 都会放在这里。默认位置是 "}<code>Documents/career-ops desk</code>。</li>
      <li><strong>选择你的 AI 助手</strong>{"，如有需要就登录，全部在应用内完成。"}</li>
      <li><strong>运行健康检查，然后打开 career-ops。</strong>{"粘贴或拖入你的简历，就可以开始了。"}</li>
    </ol>
    <img src={`${BASE}/assets/img/setup-install.jpg`} alt="“安装”步骤，所有项目都标记为 Ready" loading="lazy" width="1400" height="841" />
    <h2 id="after-setup">设置完成之后<a className="anchor" href="#after-setup" aria-label="链接到此节">#</a></h2>
    <p>{"下次打开应用时，它会直接进入 career-ops。之后想更改任何设置，请打开 "}<strong>{"Setup & Health…"}</strong>：</p>
    <table>
      <thead>
        <tr>
          <th>操作</th>
          <th>macOS</th>
          <th>Windows</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{"Setup & Health"}</td>
          <td><kbd>⌘</kbd>{" "}<kbd>,</kbd>{" 或 career-ops desk 菜单"}</td>
          <td><kbd>Ctrl</kbd>{" "}<kbd>,</kbd>{" 或应用菜单"}</td>
        </tr>
        <tr>
          <td>重新加载 career-ops</td>
          <td><kbd>⌘</kbd>{" "}<kbd>R</kbd></td>
          <td><kbd>Ctrl</kbd>{" "}<kbd>R</kbd></td>
        </tr>
        <tr>
          <td>查看日志</td>
          <td>Help → Show Logs Folder</td>
          <td>App menu → Show Logs Folder</td>
        </tr>
      </tbody>
    </table>
    <div className="callout note">
      <p>{"刚接触 career-ops 本身？它自己的"}<a href="https://career-ops.org/docs" rel="noopener">文档</a>{"会讲解模式、招聘门户、评分和跟踪表。那里的一切在应用内的工作方式都一样。"}</p>
    </div>
    </>
  );
}
