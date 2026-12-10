import Link from "@/components/LocaleLink";

export const meta = {"title": "故障排查 · career-ops desk 文档", "description": "常见 career-ops desk 问题的解决办法：安装失败、服务器无法启动、登录和 PDF。"};

export default function Content() {
  return (
    <>
    <p className="eyebrow">使用</p>
    <h1>故障排查</h1>
    <p className="lede">大多数问题都会出现在日志里。先从日志看起，再在下面找到与你的症状对应的条目。</p>
    <h2 id="find-the-logs">查找日志<a className="anchor" href="#find-the-logs" aria-label="链接到此节">#</a></h2>
    <ul>
      <li><strong>在应用中：</strong>{"Help → Show Logs Folder（macOS），或应用菜单 → Show Logs Folder（Windows）。"}</li>
      <li><strong>在设置过程中：</strong>{"打开任意步骤下方的 "}<strong>Details</strong>{"，即可查看实时日志。"}</li>
      <li><strong>在磁盘上：</strong>{" "}<code>engine.log</code>{"，位于 "}<code>~/Library/Logs/app.careerdesk.desktop/</code>{"（macOS）或 "}<code>%LOCALAPPDATA%\app.careerdesk.desktop\logs\</code>{"（Windows）。"}</li>
    </ul>
    <h2 id="install-step">安装步骤<a className="anchor" href="#install-step" aria-label="链接到此节">#</a></h2>
    <h3 id="node-js-download-fails-or-checksum-mismatch">Node.js 下载失败，或提示“checksum mismatch”<a className="anchor" href="#node-js-download-fails-or-checksum-mismatch" aria-label="链接到此节">#</a></h3>
    <p>{"下载在途中被中断或被篡改了。请再次点击 "}<strong>Install everything</strong>{"。如果你处在企业代理之后，请换一个网络试试。"}</p>
    <h3 id="git-isn-t-found-after-installing-it">安装了 git 之后仍找不到它<a className="anchor" href="#git-isn-t-found-after-installing-it" aria-label="链接到此节">#</a></h3>
    <p>{"点击 "}<strong>Check again</strong>{"。在 Windows 上，如果仍然找不到，请退出并重新打开应用，让它读取新的 "}<code>PATH</code>。</p>
    <h3 id="career-ops-install-fails-during-npm">{"career-ops 在 "}<code>npm</code>{" 阶段安装失败"}<a className="anchor" href="#career-ops-install-fails-during-npm" aria-label="链接到此节">#</a></h3>
    <p>{"通常是网络暂时出了问题。再次点击 "}<strong>Install everything</strong>{"：已完成的步骤会被跳过。同时确认你有大约 1.6 GB 的可用空间。"}</p>
    <h3 id="chromium-download-is-slow-or-fails">Chromium 下载很慢或失败<a className="anchor" href="#chromium-download-is-slow-or-fails" aria-label="链接到此节">#</a></h3>
    <p>{"改用你自己的浏览器（参见 "}<Link href="/docs/pdfs/">{"PDF 与浏览器"}</Link>）。</p>
    <h2 id="opening-career-ops">打开 career-ops<a className="anchor" href="#opening-career-ops" aria-label="链接到此节">#</a></h2>
    <h3 id="the-web-server-exited-before-it-was-ready">提示“The web server exited before it was ready”<a className="anchor" href="#the-web-server-exited-before-it-was-ready" aria-label="链接到此节">#</a></h3>
    <p>{"打开日志，查看最后几行。常见原因是安装不完整（请再次运行 "}<strong>Install everything</strong>{"），或磁盘空间不足。"}</p>
    <h3 id="the-web-server-did-not-become-ready-within-2-minutes">提示“The web server did not become ready within 2 minutes”<a className="anchor" href="#the-web-server-did-not-become-ready-within-2-minutes" aria-label="链接到此节">#</a></h3>
    <p>{"在较旧的机器上，安装后的第一次启动可能会很慢。请再次点击 "}<strong>Open career-ops</strong>{"。如果问题反复出现，请把日志附在 issue 中。"}</p>
    <h3 id="the-window-is-blank">窗口一片空白<a className="anchor" href="#the-window-is-blank" aria-label="链接到此节">#</a></h3>
    <p>{"按 "}<kbd>⌘</kbd>{" "}<kbd>R</kbd>{" / "}<kbd>Ctrl</kbd>{" "}<kbd>R</kbd>{" 重新加载。在 Windows 上，请确认已安装 WebView2（参见"}<Link href="/docs/install-windows/">在 Windows 上安装</Link>）。</p>
    <h2 id="sign-in">登录<a className="anchor" href="#sign-in" aria-label="链接到此节">#</a></h2>
    <h3 id="not-signed-in-even-though-i-signed-in">明明已登录，却显示“Not signed in”<a className="anchor" href="#not-signed-in-even-though-i-signed-in" aria-label="链接到此节">#</a></h3>
    <p>{"点击 "}<strong>Check again</strong>{"。有些 CLI 只有在登录命令退出时才会保存凭据。如果你是通过浏览器登录的，请确认终端面板显示了 "}<strong>Finished</strong>。</p>
    <h3 id="my-cli-isn-t-listed-as-installed">我的 CLI 没有显示为已安装<a className="anchor" href="#my-cli-isn-t-listed-as-installed" aria-label="链接到此节">#</a></h3>
    <p>{"应用搜索的文件夹与 career-ops 相同。如果你把 CLI 装在了不寻常的位置，请用它的官方安装程序重新安装，然后点击 "}<strong>Check again</strong>。</p>
    <h2 id="start-fresh">从头开始<a className="anchor" href="#start-fresh" aria-label="链接到此节">#</a></h2>
    <p>退出应用，并删除它的应用数据文件夹（<code>~/Library/Application Support/app.careerdesk.desktop</code>{" 或 "}<code>%APPDATA%\app.careerdesk.desktop</code>）。下次启动时会重新运行设置。你的文件夹不会被动。</p>
    <h2 id="still-stuck">还是解决不了？<a className="anchor" href="#still-stuck" aria-label="链接到此节">#</a></h2>
    <p><a href="https://github.com/AnkitParekh007/career-ops-desk/issues/new" rel="noopener">提交一个 issue</a>{"，附上你的操作系统、你点击了什么，以及 "}<code>engine.log</code>{" 的最后 30 行。请先删除其中的个人信息。"}</p>
    </>
  );
}
