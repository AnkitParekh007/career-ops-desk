
export const meta = {"title": "关于 · career-ops desk", "description": "career-ops desk 为什么存在、它与 career-ops 的关系，以及它遵循的规则。"};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">关于</p>
        <h1 className="split"><span className="split-line"><span>给一款好工具配一张桌子，</span></span><span className="split-line"><span><em>让更多人用得上它。</em></span></span></h1>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap prose" style={{"maxWidth":"760px"}} data-reveal="">
        <p className="lede">career-ops 是目前最用心的求职工具之一。它以本地优先，让人始终参与其中，而且免费。但要用它，你得习惯使用终端，而大多数求职者并不习惯。</p>
        <p>career-ops desk 就是为了补上这道缺口。它是一个小巧的原生应用，负责安装 career-ops、让它保持运行，然后默默退到一边。你真正要做的事，比如扫描、评分、定制简历和跟踪进度，都在 career-ops 自己的界面里完成。</p>
        <h2>它与 career-ops 的关系</h2>
        <p>{"career-ops desk 是一个"}<strong>独立的社区项目</strong>。它不是 career-ops 的官方产品，也没有得到其维护者的背书。它不会 fork 或修改 career-ops，只是下载某个已发布的版本，并原样运行。</p>
        <p>{"career-ops 的维护者曾表示，桌面应用是一个"}<em>真正的方向</em>，目前还有一个关于桌面应用稳定接口的 RFC（<a href="https://github.com/career-ops-hq/career-ops/issues/1029" rel="noopener">#1029</a>{"）。这个应用已在 "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">Discussion #8919</a> 中提出，询问它应该放在哪里。</p>
        <h2>它遵循的规则</h2>
        <ol className="step-list">
          <li><strong>绝不改动 career-ops。</strong>{"不打补丁，也不引入新的数据格式。它遵守 career-ops 的"}<a href="https://github.com/career-ops-hq/career-ops/blob/main/DATA_CONTRACT.md" rel="noopener">用户层/系统层约定</a>。</li>
          <li><strong>使用 career-ops 自带的开关</strong>{"，例如 "}<code>CAREER_OPS_ROOT</code>{"、"}<code>CAREER_OPS_BROWSER_AUTODETECT</code>{"、"}<code>remember-cli.mjs</code>{" 和 "}<code>doctor.mjs --json</code>。</li>
          <li><strong>保持本地。</strong>{"没有任何托管服务，服务器只监听 "}<code>127.0.0.1</code>。</li>
          <li><strong>不留痕迹。</strong>{"应用启动的每个进程，都会在应用退出时一并停止。"}</li>
          <li><strong>看起来就像 career-ops。</strong>{"沿用它的设计变量和橙色，不添加其他强调色。"}</li>
        </ol>
        <h2>{"名称与品牌"}</h2>
        <p>{"“career-ops”这个名称及其视觉形象归 career-ops 维护者所有，受其"}<a href="https://github.com/career-ops-hq/career-ops/blob/main/TRADEMARK.md" rel="noopener">商标政策</a>约束。我们已申请书面许可，以使用“career-ops desk”这个名称和橙色。如果未获批准，应用将更名并更换配色。</p>
        <h2>致谢</h2>
        <ul>
          <li><a href="https://github.com/career-ops-hq/career-ops" rel="noopener">career-ops</a>{"，作者 Santiago Fernández de Valderrama 及其贡献者（MIT）"}</li>
          <li><a href="https://tauri.app" rel="noopener">Tauri</a>{"、"}<a href="https://xtermjs.org" rel="noopener">xterm.js</a>{" 和 "}<a href="https://github.com/wez/wezterm/tree/main/pty" rel="noopener">portable-pty</a></li>
          <li>由 Ankit Parekh 在 Claude Code 的协助下开发，采用 MIT 许可。</li>
        </ul>
        <p><a className="btn btn-brand" href="https://github.com/AnkitParekh007/career-ops-desk" rel="noopener">在 GitHub 上查看源码</a></p>
      </div>
    </section>
    </>
  );
}
