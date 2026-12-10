import Link from "@/components/LocaleLink";

export const meta = {"title": "在 Windows 上安装 · career-ops desk 文档", "description": "在 Windows 10 或 11 上安装 career-ops desk，无需管理员权限。"};

export default function Content() {
  return (
    <>
    <p className="eyebrow">入门</p>
    <h1>在 Windows 上安装</h1>
    <p className="lede">适用于 64 位 Windows 10 和 11，安装包仅 3.3 MB。它只为你的用户账户安装，因此不需要管理员密码。</p>
    <div className="callout note">
      <p><strong>Windows 状态：</strong>{"安装包会在 GitHub 的 Windows 机器上自动构建并测试，包括安装、启动和干净退出。在真实电脑上手动完整测试设置、登录和 PDF 生成这一步还有待完成。如果出了问题，请"}<a href="https://github.com/AnkitParekh007/career-ops-desk/issues/new" rel="noopener">提交一个 issue</a>。</p>
    </div>
    <h2 id="install">安装<a className="anchor" href="#install" aria-label="链接到此节">#</a></h2>
    <ol className="step-list">
      <li><strong>下载</strong>{" "}<code>career-ops-desk-windows-x64-setup.exe</code>{"，可在"}<Link href="/download/">下载页面</Link>{"获取。"}</li>
      <li><strong>运行它。</strong>{" 如果 SmartScreen 提示“Windows protected your PC”，请点击 "}<strong>More info</strong>{"，然后点击 "}<strong>Run anyway</strong>。出现这个提示，是因为安装包还没有进行代码签名。</li>
      <li><strong>完成安装。</strong>{"它会安装到你的用户文件夹中，并添加一个“开始”菜单项。"}</li>
      <li><strong>从“开始”菜单打开 career-ops desk</strong>{"，并按照"}<Link href="/docs/setup-wizard/">设置向导</Link>操作。</li>
    </ol>
    <h2 id="webview2">WebView2<a className="anchor" href="#webview2" aria-label="链接到此节">#</a></h2>
    <p>应用使用 Microsoft Edge WebView2 来绘制窗口，它已经是 Windows 11 和大多数已更新的 Windows 10 电脑的一部分。如果缺少它，安装程序会自动从 Microsoft 下载。</p>
    <h2 id="git-on-windows">Windows 上的 git<a className="anchor" href="#git-on-windows" aria-label="链接到此节">#</a></h2>
    <p>{"如果没有安装 git，“安装”步骤会打开 "}<a href="https://git-scm.com/download/win" rel="noopener">git-scm.com</a>{"。请使用默认选项安装 git，然后在应用中点击 "}<strong>Check again</strong>{"。"}</p>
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
          <td><code>%LOCALAPPDATA%\career-ops desk\</code></td>
        </tr>
        <tr>
          <td>Node.js 和 career-ops</td>
          <td><code>%APPDATA%\app.careerdesk.desktop\</code></td>
        </tr>
        <tr>
          <td>你的文件（默认）</td>
          <td><code>Documents\career-ops desk\</code></td>
        </tr>
        <tr>
          <td>日志</td>
          <td><code>%LOCALAPPDATA%\app.careerdesk.desktop\logs\</code></td>
        </tr>
      </tbody>
    </table>
    <h2 id="uninstall">卸载<a className="anchor" href="#uninstall" aria-label="链接到此节">#</a></h2>
    <p>{"使用 "}<strong>Settings → Apps → Installed apps → career-ops desk → Uninstall</strong>{"（设置 → 应用 → 已安装的应用 → career-ops desk → 卸载）。如果还想删除已下载的 Node.js 和 career-ops，请删除 "}<code>%APPDATA%\app.careerdesk.desktop</code>。你的文件夹不会被动。</p>
    </>
  );
}
