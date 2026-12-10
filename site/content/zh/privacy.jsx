
export const meta = {"title": "隐私 · career-ops desk", "description": "career-ops desk 和本网站会如何处理你的数据，以及不会做什么。"};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">隐私</p>
        <h1 className="split"><span className="split-line"><span>内容很短，</span></span><span className="split-line"><span><em>因为没什么可说的。</em></span></span></h1>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap prose" style={{"maxWidth":"760px"}} data-reveal="">
        <h2>应用</h2>
        <ul>
          <li><strong>没有账号，没有分析，没有遥测。</strong>{"应用没有自己的服务器。"}</li>
          <li><strong>你的文件保存在你选择的文件夹中</strong>，位于你自己的电脑上。</li>
          <li>
            <strong>网络使用</strong>
{"仅限于设置过程，以及 career-ops 自身的运作："}            <ul>
              <li>设置期间：下载 Node.js（nodejs.org）、克隆 career-ops（GitHub）、安装依赖包（npm），以及可选的 Chromium（Playwright 的 CDN）；</li>
              <li>使用期间：career-ops 所做的一切，例如抓取职位信息，以及你的 AI CLI 发送给其服务商的内容。</li>
            </ul>
          </li>
          <li><strong>凭据。</strong>{"AI 登录由你的 CLI 自己的流程完成。应用绝不会读取、存储或记录你的凭据。为了显示“已登录”，它只会检查 CLI 的状态命令是否执行成功。"}</li>
          <li><strong>日志</strong>{"保存在你的电脑上（帮助 → Show Logs Folder）。"}</li>
        </ul>
        <h2>本网站</h2>
        <ul>
          <li>{"本站托管在 GitHub Pages 上，因此 GitHub 会按照"}<a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">其隐私声明</a>处理你的访问。</li>
          <li>字体和所有脚本都由本站提供，不会从 Google 或任何其他第三方加载内容。</li>
          <li>没有 Cookie，没有分析，也没有追踪器。你选择的浅色/深色模式只保存在浏览器的本地存储中。</li>
        </ul>
      </div>
    </section>
    </>
  );
}
