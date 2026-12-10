import Link from "@/components/LocaleLink";

export const meta = {"title": "在 macOS 上安装 · career-ops desk 文档", "description": "在 Mac 上安装 career-ops desk，并在它尚未签名的情况下完成首次打开。"};

export default function Content() {
  return (
    <>
    <p className="eyebrow">入门</p>
    <h1>在 macOS 上安装</h1>
    <p className="lede">适用于 macOS 12 Monterey 及更高版本，支持 Apple silicon 和 Intel Mac。</p>
    <h2 id="install">安装<a className="anchor" href="#install" aria-label="链接到此节">#</a></h2>
    <ol className="step-list">
      <li><strong>下载适合你 Mac 的 DMG</strong>{"，可在"}<Link href="/download/">下载页面</Link>{"获取。Apple silicon Mac（M1 及更新机型）使用 "}<code>career-ops-desk-macos-apple-silicon.dmg</code>{"；Intel Mac 使用 "}<code>career-ops-desk-macos-intel.dmg</code>。</li>
      <li><strong>打开 DMG</strong>{"，把 "}<strong>career-ops desk</strong>{" 拖进 "}<strong>Applications</strong>{"（应用程序）。"}</li>
      <li><strong>从“应用程序”中打开它。</strong>{"首次打开时，请看下一节。"}</li>
    </ol>
    <h2 id="opening-an-unsigned-app">打开未签名的应用<a className="anchor" href="#opening-an-unsigned-app" aria-label="链接到此节">#</a></h2>
    <p>这个应用还没有用 Apple Developer 证书签名，所以 macOS 会在首次启动时拦截它，提示“无法打开”或“无法验证”。</p>
    <ol className="step-list">
      <li>先尝试打开一次应用，然后关闭警告。</li>
      <li>{"打开 "}<strong>{"System Settings → Privacy & Security"}</strong>{"（系统设置 → 隐私与安全性）。"}</li>
      <li>{"向下滚动，找到关于 career-ops desk 的提示，点击 "}<strong>Open Anyway</strong>{"（仍要打开），然后确认。"}</li>
    </ol>
    <p>{"这只需要做一次。在较旧的 macOS 版本上，你也可以按住 Control 键点击应用，然后选择 "}<strong>Open</strong>{"（打开）。"}</p>
    <div className="callout">
      <p>{"只对你从本项目的 "}<a href="https://github.com/AnkitParekh007/career-ops-desk/releases" rel="noopener">GitHub Releases</a>{" 下载的副本，或你自己构建的副本这样操作。"}</p>
    </div>
    <h2 id="git-on-macos">macOS 上的 git<a className="anchor" href="#git-on-macos" aria-label="链接到此节">#</a></h2>
    <p>{"career-ops 是通过 git 下载的。如果没有安装 git，“安装”步骤会提示你安装 Apple 的 "}<strong>Command Line Tools</strong>{"（命令行工具），其中包含 git。系统会弹出一个窗口，点击 "}<strong>Install</strong>{"，等待几分钟，然后点击 "}<strong>Check again</strong>。</p>
    <p>{"在这些工具装好之前，应用绝不会运行占位的 "}<code>/usr/bin/git</code>{"，因此只有在你主动要求时，才会出现系统弹窗。"}</p>
    <h2 id="where-things-go">各项内容存放在哪里<a className="anchor" href="#where-things-go" aria-label="链接到此节">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>内容</th>
          <th>位置</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>应用</td>
          <td><code>/Applications/career-ops desk.app</code></td>
        </tr>
        <tr>
          <td>Node.js 和 career-ops</td>
          <td><code>~/Library/Application Support/app.careerdesk.desktop/</code></td>
        </tr>
        <tr>
          <td>你的文件（默认）</td>
          <td><code>~/Documents/career-ops desk/</code></td>
        </tr>
        <tr>
          <td>日志</td>
          <td><code>~/Library/Logs/app.careerdesk.desktop/</code></td>
        </tr>
      </tbody>
    </table>
    <h2 id="uninstall">卸载<a className="anchor" href="#uninstall" aria-label="链接到此节">#</a></h2>
    <p>{"退出应用，然后把它从“应用程序”拖到废纸篓。如果还想删除已下载的 Node.js 和 career-ops，请删除 "}<code>~/Library/Application Support/app.careerdesk.desktop</code>。除非你也想删除自己的数据，否则请保留你的文件夹。</p>
    </>
  );
}
