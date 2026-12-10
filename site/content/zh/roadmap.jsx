
export const meta = {"title": "路线图与更新日志 · career-ops desk", "description": "career-ops desk 已完成的功能、接下来的计划，以及有哪些变化。"};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">{"路线图与更新日志"}</p>
        <h1 className="split"><span className="split-line"><span>公开构建，</span></span><span className="split-line"><span><em>一次一个里程碑。</em></span></span></h1>
        <p className="lede" data-reveal="" style={{"--i":"2"}}>{"这里是项目目前的进展，以及接下来的计划。详细日志和测试证据，请见 "}<a href="https://github.com/AnkitParekh007/career-ops-desk/blob/main/docs/status/LEAN-CHECKPOINT.md" rel="noopener">GitHub 上的检查点文档</a>。</p>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap" style={{"maxWidth":"860px"}}>
        <div className="timeline" data-stagger="">
          <article className="tl-item next">
            <span className="tl-tag">下一步 · M3</span>
            <h3>在应用内更新</h3>
            <p>{"通过 career-ops 自带的 "}<code>update-system.mjs</code>，一键更新 career-ops，并为应用本身提供更新检查。</p>
          </article>
          <article className="tl-item next">
            <span className="tl-tag">进行中</span>
            <h3>Windows 全流程打通</h3>
            <p>Windows 安装包已在 GitHub 的服务器上构建，并通过了自动化的安装、启动和清理测试。接下来是在真实的 Windows 电脑上完整手动跑一遍设置、登录和 PDF 生成。</p>
          </article>
          <article className="tl-item next">
            <span className="tl-tag">等待中</span>
            <h3>已签名的安装包</h3>
            <p>签名流程已经接入构建。现在只差 Apple 和 Windows 的签名证书，有了它们，macOS 和 Windows 就不会在首次启动时再弹出警告。</p>
          </article>
          <article className="tl-item next">
            <span className="tl-tag">等待中</span>
            <h3>归属与名称</h3>
            <p>{"我们已在 "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">Discussion #8919</a> 中向 career-ops 维护者提出：这个项目应该放进 career-ops、做成插件，还是作为独立项目？我们也已申请使用这个名称的许可。</p>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">已发布 · 0.1.0</span>
            <h3>首个预览版</h3>
            <ul>
              <li>{"macOS（Apple silicon 和 Intel）与 Windows 安装包已发布在 "}<a href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest" rel="noopener">GitHub Releases</a>，并附有 SHA-256 校验和</li>
              <li>{"由 CI 根据 "}<code>desk-v*</code>{" 标签构建并发布"}</li>
              <li>暂未签名：安装指南会告诉你首次如何打开</li>
            </ul>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">完成 · M2</span>
            <h3>登录、PDF、清理与安装包</h3>
            <ul>
              <li>用于 AI CLI 登录的内置终端（xterm.js + PTY，Windows 上为 ConPTY）</li>
              <li>为 Claude Code 和 Codex 显示“已登录/未登录”</li>
              <li>可使用你自己的 Chrome、Edge 或 Brave 生成 PDF，无需下载 Chromium</li>
              <li>使用 Windows Job Object，即使崩溃也不会留下仍在运行的服务器</li>
              <li>通过同一个 GitHub Actions 工作流构建 DMG 和 NSIS 安装包，可选签名</li>
              <li>更名为 career-ops desk，并采用 career-ops 的橙色设计变量</li>
            </ul>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">完成 · M1</span>
            <h3>设置向导</h3>
            <ul>
              <li>下载 Node.js 并进行 SHA-256 校验，检测 git，在固定标签处克隆 career-ops</li>
              <li>选择你的数据文件夹，沿用 career-ops 自己的文件夹结构和标记文件</li>
              <li>{"检测 career-ops 支持的 AI CLI，并通过 "}<code>remember-cli.mjs</code> 保存你的选择</li>
              <li>{"通过 "}<code>doctor.mjs --json</code> 进行健康检查</li>
            </ul>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">完成 · M0</span>
            <h3>验证可行性的原型</h3>
            <p>{"一个 Tauri 窗口会在空闲的本地端口上启动 career-ops 自带的 Web 服务器，显示其界面，并在退出时干净地关闭它，即使是在 "}<code>kill -9</code> 之后。</p>
          </article>
        </div>
      </div>
    </section>
    </>
  );
}
