
export const meta = {"title": "安全与隐私模型 · career-ops desk 文档", "description": "career-ops desk 如何限制网页内容的能力、处理凭据，以及验证下载内容。"};

export default function Content() {
  return (
    <>
    <p className="eyebrow">底层原理</p>
    <h1>{"安全与隐私模型"}</h1>
    <p className="lede">应用会运行一个本地网页服务器并显示网页内容，因此它在自己的设置页面与其他一切内容之间划下了一条明确的界线。</p>
    <h2 id="only-the-setup-page-can-call-rust">只有设置页面可以调用 Rust<a className="anchor" href="#only-the-setup-page-can-call-rust" aria-label="链接到此节">#</a></h2>
    <p>{"Tauri 的 IPC 权限只适用于随应用打包的 "}<code>index.html</code>{"，并且仅限于 "}<code>core</code>{"、"}<code>dialog:allow-open</code>{" 和 "}<code>opener:default</code>{"。由 "}<code>127.0.0.1</code>{" 提供的 career-ops 页面，"}<strong>无法</strong>{"访问应用的任何命令。"}</p>
    <h2 id="navigation-guard">导航守卫<a className="anchor" href="#navigation-guard" aria-label="链接到此节">#</a></h2>
    <p>{"窗口只能显示应用自己的页面和本机回环服务器。其他任何链接，包括 "}<code>target="_blank"</code>{" 和 "}<code>window.open</code>，都会改用你的默认浏览器打开。</p>
    <h2 id="local-only">仅限本地<a className="anchor" href="#local-only" aria-label="链接到此节">#</a></h2>
    <p>{"服务器绑定在 "}<code>127.0.0.1</code>{" 上的一个随机空闲端口。没有任何东西监听你的网络，也没有任何东西被托管。"}</p>
    <h2 id="credentials">凭据<a className="anchor" href="#credentials" aria-label="链接到此节">#</a></h2>
    <ul>
      <li>登录使用 CLI 自己的流程，在真实的终端中完成。应用不会读取、存储或转发你输入的内容。</li>
      <li>已登录检查只使用退出码和解析后的结果，其输出绝不会被记录。</li>
      <li>应用绝不会索要密码、API 密钥或令牌。</li>
    </ul>
    <h2 id="verified-pinned-downloads">经过验证、固定版本的下载<a className="anchor" href="#verified-pinned-downloads" aria-label="链接到此节">#</a></h2>
    <ul>
      <li>Node.js 压缩包在解压之前，会先用内置于应用中的 SHA-256 值进行校验。</li>
      <li>career-ops 是在固定的发布标签处克隆的，而不是不断变化的分支。</li>
    </ul>
    <h2 id="builds">构建<a className="anchor" href="#builds" aria-label="链接到此节">#</a></h2>
    <p>安装包由 GitHub Actions 根据这个公开仓库构建，因此任何人都可以查看工作流。代码签名（Apple 公证和 Windows Authenticode）已经接入，一旦添加证书就会启用。</p>
    <h2 id="reporting-a-problem">报告问题<a className="anchor" href="#reporting-a-problem" aria-label="链接到此节">#</a></h2>
    <p>{"发现了安全问题？请使用 GitHub 的"}<a href="https://github.com/AnkitParekh007/career-ops-desk/security/advisories/new" rel="noopener">私密漏洞报告</a>{"，而不是公开提交 issue。"}</p>
    </>
  );
}
