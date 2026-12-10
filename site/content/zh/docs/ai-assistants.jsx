import { BASE } from "@/lib/site";

export const meta = {"title": "AI 助手与登录 · career-ops desk 文档", "description": "career-ops desk 会检测哪些 AI CLI、已登录状态如何判断，以及内置登录终端如何让你的凭据始终留在 CLI 中。"};

export default function Content() {
  return (
    <>
    <p className="eyebrow">使用</p>
    <h1>{"AI 助手与登录"}</h1>
    <p className="lede">career-ops 通过 AI CLI 来给职位评分、定制简历和起草回答。应用会找出你已安装的 CLI，显示你是否已登录，并让你无需打开终端就能完成登录。</p>
    <h2 id="supported-clis">支持的 CLI<a className="anchor" href="#supported-clis" aria-label="链接到此节">#</a></h2>
    <p>应用会检测 career-ops 自带注册表中的 CLI，使用的搜索文件夹与 career-ops 的网页界面相同。包括：</p>
    <p>Claude Code · Codex · Gemini CLI · Kimi Code CLI · OpenCode · Pi · GitHub Copilot CLI · Qwen CLI · Antigravity CLI · Grok Build CLI。</p>
    <p>{"尚未安装的 CLI 会显示一个指向其官方页面的 "}<strong>Get it</strong>{" 链接。装好之后，点击 "}<strong>Check again</strong>。</p>
    <h2 id="signed-in-status">已登录状态<a className="anchor" href="#signed-in-status" aria-label="链接到此节">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>CLI</th>
          <th>应用如何检查</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Claude Code</td>
          <td><code>claude auth status</code></td>
        </tr>
        <tr>
          <td>Codex</td>
          <td><code>codex login status</code></td>
        </tr>
        <tr>
          <td>其他</td>
          <td>暂无状态标记。仍可通过下面的终端登录。</td>
        </tr>
      </tbody>
    </table>
    <p>只会使用结果（已登录或未登录）。命令的输出绝不会显示或记录。</p>
    <h2 id="signing-in">登录<a className="anchor" href="#signing-in" aria-label="链接到此节">#</a></h2>
    <ol className="step-list">
      <li>{"点击 CLI 旁边的 "}<strong>Sign in…</strong>{"。"}</li>
      <li>{"应用内会打开一个终端面板，并运行该 CLI 自己的登录命令，例如 "}<code>claude auth login</code>{" 或 "}<code>codex login</code>。其他 CLI 会正常启动，并显示它们自己的登录提示。</li>
      <li>{"如果它打开了你的浏览器，请在浏览器中完成登录，然后回到应用。CLI 退出后，面板会显示 "}<strong>Finished</strong>{"，列表也会刷新。"}</li>
    </ol>
    <img src={`${BASE}/assets/img/signin-terminal.jpg`} alt="在设置页面中运行的内置登录终端" loading="lazy" width="640" height="382" />
    <div className="callout note">
      <p><strong>你的凭据始终留在 CLI 里。</strong>{"这个终端是一个真实的伪终端（Windows 上为 ConPTY），直接连接到 CLI。career-ops desk 不会读取、保存或转发你输入的任何内容。"}</p>
    </div>
    <h2 id="choosing-one">选择一个<a className="anchor" href="#choosing-one" aria-label="链接到此节">#</a></h2>
    <p>{"选中一个 CLI，然后点击 "}<strong>Use this assistant</strong>{"。你的选择会通过 career-ops 自带的 "}<code>{"node remember-cli.mjs <id>"}</code>{" 保存，因此它和 career-ops 在所有地方使用的是同一项设置。你也可以点击 "}<strong>Skip for now</strong>：扫描招聘网站和跟踪表无需 AI 也能使用。</p>
    </>
  );
}
