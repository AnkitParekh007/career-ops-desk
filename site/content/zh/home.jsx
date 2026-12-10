import Link from "@/components/LocaleLink";
import { BASE } from "@/lib/site";
import { SITE_URL, REPO, VERSION, DOWNLOADS } from "@/lib/site";
import HomeEffects from "@/components/HomeEffects";
import JsonLd from "@/components/JsonLd";

const FAQ = [
  ["这是 career-ops 的官方应用吗？", "不是。它是一个独立的、采用 MIT 许可的项目，在不改动 career-ops 的前提下对其进行封装。我们已向 career-ops 的维护者提出了这个项目，并申请了使用该名称的许可。"],
  ["我需要会用终端吗？", "不需要。你唯一会见到终端的时候，是 AI 登录期间的内置终端，而且它会替你运行 CLI 的常规登录流程。"],
  ["要花钱吗？", "应用和 career-ops 都是免费的。career-ops 会用 AI CLI 来完成职位评分等工作，而这个 CLI 可能有它自己的费用。career-ops 也支持免费的本地引擎。"],
  ["我的数据会去哪里？", "保存在你选择的文件夹里，就在你自己的电脑上。应用没有服务器、没有账号，也没有分析。你的 AI CLI 会与它自己的服务商通信，和你直接使用它时一样。"],
  ["为什么打开时 macOS 或 Windows 会给出警告？", "这些构建版本还没有进行代码签名，因为签名证书需要花钱。macOS 和 Windows 的安装指南会告诉你如何安全地打开它。"],
  ["设置完成后占用多大空间？", "大约 1.6 GB：Node（~222 MB）、career-ops 及其依赖包（~800 MB），以及 Chromium（~586 MB）。如果你使用自己的 Chrome 或 Edge 来生成 PDF，则约为 1 GB。"],
];

const LD = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "career-ops desk",
    description: "一款适用于 macOS 和 Windows 的免费桌面应用，无需使用终端，即可安装并运行开源 AI 求职智能体 career-ops。",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "求职",
    operatingSystem: "macOS 12+, Windows 10/11",
    softwareVersion: VERSION,
    url: SITE_URL + "/",
    downloadUrl: [DOWNLOADS.macArm, DOWNLOADS.macIntel, DOWNLOADS.windows],
    installUrl: SITE_URL + "/download/",
    screenshot: SITE_URL + "/assets/img/main.jpg",
    license: "https://opensource.org/licenses/MIT",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: { "@type": "Person", name: "Ankit Parekh", url: "https://github.com/AnkitParekh007" },
    codeRepository: REPO,
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  },
];

export const meta = {"title": "career-ops desk：无需终端的 career-ops", "description": "一款适用于 macOS 和 Windows 的免费桌面应用：安装 career-ops，帮你登录 AI 助手，并在独立窗口中打开 career-ops。无需终端，无需配置文件。"};

export default function Content() {
  return (
    <>
      <JsonLd data={LD} />
      <HomeEffects />
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-track" data-hero-track="">
        <div className="hero-stage">
          <canvas className="hero-canvas" data-field="" aria-hidden="true" />
          <div className="hero-glow" aria-hidden="true" />
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <a className="hero-badge" href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener" data-reveal=""><b>新</b>{" 已向 career-ops 项目提出 → "}</a>
              <h1 id="hero-title" className="split"><span className="split-line"><span>career-ops，</span></span>{" "}<span className="split-line"><span>无需</span></span>{" "}<span className="split-line"><span>终端。</span></span></h1>
              <p className="lede" data-reveal="" style={{"--i":"3"}}>{" career-ops 是一款运行在你自己电脑上的开源 AI 求职智能体。以前要把它跑起来，你得克隆仓库、安装 Node 和 Playwright，再敲一堆命令。"}<strong>career-ops desk 把这一切变成了几次点击。</strong></p>
              <div className="btn-row" data-reveal="" style={{"--i":"4"}}><Link className="btn btn-brand magnetic" href="/download/">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 19.5h14" />
  </svg>
{" 下载 "}  <span data-os-label="">免费</span>
</Link>{" "}<Link className="btn btn-ghost magnetic" href="/docs/">阅读文档</Link></div>
              <ul className="hero-meta" data-reveal="" style={{"--i":"5"}}>
                <li>{"macOS 和 Windows"}</li>
                <li>{"免费，采用 MIT 许可"}</li>
                <li>你的数据留在你的电脑上</li>
              </ul>
            </div>
            <div className="fold" data-fold="" data-reveal="scale" style={{"--i":"2"}} aria-label="动画：一个满是设置命令的终端折叠收起，变成一个简单的设置窗口">
              <span className="fold-label a">之前</span>
              <span className="fold-label b">之后</span>
              <div className="win term" aria-hidden="true">
                <div className="win-bar"><i /><i /><i /><span>~/career-ops: zsh</span></div>
                <div className="term-body"><span className="tl"><span className="ps">{"$ "}</span><span className="c">git clone github.com/career-ops-hq/career-ops</span></span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">{"cd career-ops && npm install"}</span></span>{" "}<span className="tl out">added 1,284 packages in 48s</span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">{"npm --prefix web ci && npm --prefix web run build"}</span></span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">npx playwright install chromium</span></span>{" "}<span className="tl out">Downloading Chromium 140 MiB ▓▓▓▓▓▓▓░░░ 71%</span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">claude auth login</span></span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">node remember-cli.mjs claude</span></span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">node doctor.mjs</span></span>{" "}<span className="tl err">✗ node: command not found</span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="caret" /></span></div>
              </div>
              <div className="win appwin" aria-hidden="true">
                <div className="win-bar"><i /><i /><i /><span>career-ops desk</span></div>
                <div className="app-inner">
                  <div className="app-side">
                    <div className="app-logo"><img src={`${BASE}/assets/img/icon.svg`} alt="" />career-ops desk</div>
                    <div className="app-step"><span className="dot" />Welcome</div>
                    <div className="app-step"><span className="dot" />Install</div>
                    <div className="app-step"><span className="dot" />Your files</div>
                    <div className="app-step"><span className="dot" />AI assistant</div>
                    <div className="app-step"><span className="dot" />Health check</div>
                  </div>
                  <div className="app-main">
                    <h4>Install</h4>
                    <p>career-ops desk downloads these into its own folder. Nothing else on your computer changes.</p>
                    <div className="app-list">
                      <div className="app-row">
                        <div>
Node.js                          <small>v26.15.0 · checksum verified</small>
                          <div className="bar"><b /></div>
                        </div>
                        <span className="pill">Waiting</span>
                      </div>
                      <div className="app-row">
                        <div>
git                          <small>found on this computer</small>
                          <div className="bar"><b /></div>
                        </div>
                        <span className="pill">Waiting</span>
                      </div>
                      <div className="app-row">
                        <div>
career-ops                          <small>v1.41.0</small>
                          <div className="bar"><b /></div>
                        </div>
                        <span className="pill">Waiting</span>
                      </div>
                      <div className="app-row">
                        <div>
PDF browser                          <small>uses your Chrome</small>
                          <div className="bar"><b /></div>
                        </div>
                        <span className="pill">Waiting</span>
                      </div>
                    </div>
                    <span className="app-cta">Open career-ops →</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="scroll-cue" aria-hidden="true">向下滚动<i /></div>
        </div>
      </div>
    </section>
    <section className="marquee" aria-label="支持 career-ops 所支持的 AI 助手">
      <p className="marquee-label">支持你已在使用的 AI CLI</p>
      <div className="marquee-track" aria-hidden="true"><span>Claude Code</span><span>Codex</span><span>Gemini CLI</span><span>Kimi Code</span><span>OpenCode</span><span>GitHub Copilot CLI</span><span>Qwen CLI</span><span>Pi</span><span>Antigravity CLI</span><span>Grok Build</span>{" "}<span>Claude Code</span><span>Codex</span><span>Gemini CLI</span><span>Kimi Code</span><span>OpenCode</span><span>GitHub Copilot CLI</span><span>Qwen CLI</span><span>Pi</span><span>Antigravity CLI</span><span>Grok Build</span></div>
    </section>
    <section className="chores" aria-labelledby="chores-title">
      <div className="chores-track" data-chores-track="">
        <div className="chores-stage">
          <div className="wrap section-head" style={{"marginBottom":"0"}}>
            <p className="eyebrow">你可以省掉的事</p>
            <h2 id="chores-title" className="split"><span className="split-line"><span>{"六件杂事，"}<em>零</em>{"条命令。"}</span></span></h2>
          </div>
          <div className="chores-row" data-chores-row="">
            <article className="chore">
              <span className="n">01</span>
              <pre>{"brew install node@22"}</pre>
              <div>
                <h3>安装合适的 Node</h3>
                <p>一个私有的、经过校验和验证的 Node，绝不会碰你的系统。</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">02</span>
              <pre>{"git clone … && npm install"}</pre>
              <div>
                <h3>获取 career-ops</h3>
                <p>在固定的发布版本处克隆，装好依赖，并构建好网页界面。</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">03</span>
              <pre>{"npx playwright install chromium"}</pre>
              <div>
                <h3>准备用于生成 PDF 的浏览器</h3>
                <p>也可以完全跳过下载，直接使用你已有的 Chrome、Edge 或 Brave。</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">04</span>
              <pre>{"mkdir ~/career-data && export CAREER_OPS_ROOT=…"}</pre>
              <div>
                <h3>选择文件存放的位置</h3>
                <p>只需选一次文件夹。career-ops 的更新绝不会动它。</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">05</span>
              <pre>{"claude auth login"}</pre>
              <div>
                <h3>登录你的 AI</h3>
                <p>使用 CLI 自己的登录流程，在应用内置的终端中完成。你的凭据始终留在 CLI 里。</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">06</span>
              <pre>{"node web/server.mjs start"}</pre>
              <div>
                <h3>每次都要启动服务器</h3>
                <p>应用会替你启动它、显示它，并在你退出时将其关闭。</p>
              </div>
            </article>
            <article className="chore chore-final">
              <span className="n">→</span>
              <div>
                <p className="big">一个窗口。</p>
                <p>打开应用，career-ops 就在那里。</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
    <section className="section" id="features" aria-labelledby="features-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">功能</p>
          <h2 id="features-title" className="split"><span className="split-line"><span>一个小巧的应用，</span></span><span className="split-line"><span>{"替你搞定那些"}<em>枯燥</em>{"的部分。"}</span></span></h2>
          <p className="lede" data-reveal="">它不会改动 career-ops 的任何一项功能。它安装的是原版，运行的是 career-ops 自己的命令，打开的也是 career-ops 自己的界面。</p>
        </div>
        <div className="bento" data-stagger="">
          <article className="card span-4 card-feature" data-tilt="">
            <div>
              <span className="ico">
                <svg viewBox="0 0 24 24">
                  <path d="M4 7h16M4 12h10M4 17h7" />
                  <path d="m15 16 2 2 4-4" />
                </svg>
              </span>
              <h3>是设置向导，不是 README</h3>
              <p>只需五个友好的步骤，就能从刚下载好的应用走到 career-ops 运行起来。每一步都会显示它在做什么，有进度条，如果你好奇，还有详细日志可看。</p>
            </div>
            <div className="shot"><img src={`${BASE}/assets/img/setup-install.jpg`} alt="设置向导的“安装”步骤，显示 Node.js、git、career-ops 和 PDF 浏览器均已就绪" loading="lazy" width="1400" height="841" /></div>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="16" rx="3" />
                <path d="m7 10 3 2-3 2M12 15h5" />
              </svg>
            </span>
            <h3>无需终端即可登录</h3>
            <p>点击“Sign in…”，就会在应用内的真实终端（Windows 上为 ConPTY）中打开你的 AI CLI 自己的登录流程。</p>
            <div className="mini-term"><span className="ps">$</span>{" claude auth login"}<br /><span className="ok">✓ Signed in</span></div>
          </article>
          <article className="card span-3" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" />
                <path d="M8 12.5 11 15l5-6" />
              </svg>
            </span>
            <h3>知道你是否已登录</h3>
            <p>检测 career-ops 支持的 AI CLI，显示它们的版本，并检查 Claude Code 和 Codex 是否已登录。</p>
            <div className="cli-chips"><span className="signed">Claude Code · Signed in</span><span className="signed">Codex · Signed in</span><span>Gemini CLI</span><span>OpenCode</span><span>Qwen</span><span>Copilot</span></div>
          </article>
          <article className="card span-3" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M7 3h7l5 5v13H7z" />
                <path d="M14 3v5h5M10 13h6M10 17h4" />
              </svg>
            </span>
            <h3>用你已有的浏览器生成 PDF</h3>
            <p>career-ops 会把为你定制的简历打印成 PDF。如果已安装 Chrome、Edge 或 Brave，就直接使用它，省下约 280 MB 的下载，用的是 career-ops 本来就有的一项设置。</p>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              </svg>
            </span>
            <h3>你的文件，你的文件夹</h3>
            <p>简历、跟踪表、报告和 PDF 都放在你选择的同一个文件夹里。可以备份、同步，也可以一直保留。</p>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <h3>不留后台进程</h3>
            <p>退出应用，本地服务器也随之关闭。在 Windows 上，即使应用崩溃，也会通过 Job Object 完成清理。</p>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
                <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
              </svg>
            </span>
            <h3>小巧的原生安装包</h3>
            <p>Windows 安装包仅 3.3 MB，无需管理员权限；另有适用于 Apple silicon 和 Intel Mac 的 DMG。</p>
          </article>
        </div>
      </div>
    </section>
    <section className="section section-ink rounded-top" aria-labelledby="how-title">
      <div className="wrap">
        <div className="steps-split">
          <div className="sticky-shot">
            <div className="section-head" style={{"marginBottom":"32px"}}>
              <p className="eyebrow">工作原理</p>
              <h2 id="how-title" className="split"><span className="split-line"><span>下载，点击，</span></span><span className="split-line"><span><em>开始求职。</em></span></span></h2>
              <p className="lede" data-reveal="">首次设置大约需要十分钟，大部分时间都在等下载。之后几秒钟就能打开。</p>
            </div>
            <img src={`${BASE}/assets/img/setup-ai.jpg`} alt="“AI 助手”步骤，列出已安装的 AI CLI 及其已登录标记" loading="lazy" width="1400" height="841" data-reveal="scale" style={{"borderRadius":"16px","border":"1px solid var(--line)","boxShadow":"var(--shadow)"}} />
          </div>
          <div className="steps" data-steps="">
            <div className="steps-line" aria-hidden="true"><b /></div>
            <div className="step">
              <span className="step-n">1</span>
              <div>
                <h3>安装应用</h3>
                <p>下载 DMG 或 Windows 安装包。在 Windows 上，它只为当前用户安装，因此不需要管理员密码。</p>
              </div>
            </div>
            <div className="step">
              <span className="step-n">2</span>
              <div>
                <h3>点击“Install everything”</h3>
                <p>应用会获取 Node.js（并校验其 SHA-256），在固定的发布版本处克隆 career-ops，安装依赖包，构建网页界面，并准备好用于生成 PDF 的浏览器。</p>
                <div className="tags"><code>node v26.15.0</code><code>career-ops v1.41.0</code><code>playwright</code></div>
              </div>
            </div>
            <div className="step">
              <span className="step-n">3</span>
              <div>
                <h3>为你的文件选一个文件夹</h3>
                <p>{"默认位置是 "}<code>Documents/career-ops desk</code>。已经在用 career-ops？把它指向你现有的文件夹，所有内容都会显示出来。</p>
              </div>
            </div>
            <div className="step">
              <span className="step-n">4</span>
              <div>
                <h3>选择你的 AI 助手</h3>
                <p>{"选择你希望 career-ops 使用的 CLI，如有需要，可以就地登录。你的选择会通过 career-ops 自带的 "}<code>remember-cli.mjs</code> 保存。</p>
              </div>
            </div>
            <div className="step">
              <span className="step-n">5</span>
              <div>
                <h3>检查，然后打开 career-ops</h3>
                <p>{"career-ops 自带的 "}<code>doctor.mjs</code>{" 会运行，并显示一份易读的检查清单。随后 career-ops 就会在窗口中打开，等你放入简历。"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="section section-ink rounded-bottom" style={{"paddingTop":"0"}} aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="section-head center">
          <p className="eyebrow">应用内部</p>
          <h2 id="gallery-title" className="split"><span className="split-line"><span>{"真正的 career-ops，"}<em>在真正的窗口里。</em></span></span></h2>
        </div>
        <div className="gallery" data-gallery="">
          <figure>
            <img src={`${BASE}/assets/img/setup-install.jpg`} alt="设置向导：安装步骤" loading="lazy" width="1400" height="841" />
            <figcaption>设置</figcaption>
          </figure>
          <figure>
            <img src={`${BASE}/assets/img/setup-ai.jpg`} alt="设置向导：AI 助手步骤" loading="lazy" width="1400" height="841" />
            <figcaption>AI 助手</figcaption>
          </figure>
          <figure>
            <img src={`${BASE}/assets/img/main.jpg`} alt="career-ops 自带的网页界面，运行在 career-ops desk 窗口中" loading="lazy" width="1400" height="841" />
            <figcaption>career-ops</figcaption>
          </figure>
        </div>
      </div>
    </section>
    <section className="section" aria-labelledby="arch-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">底层原理</p>
          <h2 id="arch-title" className="split"><span className="split-line"><span>给真东西套上的</span></span><span className="split-line"><span><em>一层薄壳。</em></span></span></h2>
          <p className="lede" data-reveal="">{"Tauri 2，外加约 1,900 行 Rust 和 HTML。设置页面与一个 Rust 核心通信，由它在 "}<code>127.0.0.1</code> 上安装并运行未经修改的 career-ops。</p>
        </div>
        <svg className="arch" viewBox="0 0 960 400" role="img" aria-label="架构图：应用内部有设置页面和 Rust 核心；career-ops 引擎作为本地服务器运行；你的数据文件夹、AI CLI 和浏览器位于应用之外。">
          <rect className="group node" x="10" y="20" width="370" height="360" rx="22" />
          <text className="glabel node" x="32" y="48">career-ops desk</text>
          <rect className="group node" x="560" y="20" width="390" height="230" rx="22" />
          <text className="glabel node" x="582" y="48">career-ops（未修改）</text>
          <path className="wire" data-draw="" d="M195 130 V190" />
          <path className="flow" d="M380 230 C 470 230, 470 140, 580 140" />
          <path className="flow" d="M380 290 C 470 290, 470 330, 580 330" />
          <path className="flow" d="M755 180 V 270" />
          <path className="flow" d="M890 180 C 920 220, 920 300, 880 320" />
          <path className="wire" data-draw="" d="M330 70 C 460 40, 560 70, 600 95" />
          <g className="node">
            <rect className="box soft" x="40" y="72" width="310" height="58" rx="14" />
            <text x="62" y="98">设置页面</text>
            <text className="t-small" x="62" y="116">index.html · 原生 JS · xterm.js</text>
          </g>
          <g className="node">
            <rect className="box brand" x="40" y="190" width="310" height="160" rx="16" />
            <text className="on-brand" x="62" y="218">Rust 核心 (Tauri 2)</text>
            <text className="t-small" x="62" y="244" style={{"fill":"var(--on-brand)","opacity":".8"}}>{"provision · 安装与检测"}</text>
            <text className="t-small" x="62" y="264" style={{"fill":"var(--on-brand)","opacity":".8"}}>{"engine · 启停服务器"}</text>
            <text className="t-small" x="62" y="284" style={{"fill":"var(--on-brand)","opacity":".8"}}>pty · 登录终端</text>
            <text className="t-small" x="62" y="304" style={{"fill":"var(--on-brand)","opacity":".8"}}>proc · 日志、PATH、Job Object</text>
            <text className="t-small" x="62" y="324" style={{"fill":"var(--on-brand)","opacity":".8"}}>settings · settings.json</text>
          </g>
          <text className="t-small node" x="205" y="166">IPC</text>
          <g className="node">
            <rect className="box" x="590" y="80" width="330" height="100" rx="14" />
            <text x="612" y="108">web/server.mjs</text>
            <text className="t-small" x="612" y="128">career-ops 自带界面，位于 127.0.0.1:port</text>
            <text className="t-small" x="612" y="148">doctor.mjs · remember-cli.mjs</text>
            <text className="t-small" x="612" y="166">generate-pdf.mjs · …</text>
          </g>
          <g className="node">
            <rect className="box" x="590" y="270" width="160" height="100" rx="14" />
            <text x="610" y="300">你的文件夹</text>
            <text className="t-small" x="610" y="320">CAREER_OPS_ROOT</text>
            <text className="t-small" x="610" y="338">cv.md · data/ ·</text>
            <text className="t-small" x="610" y="354">reports/ · output/</text>
          </g>
          <g className="node">
            <rect className="box" x="770" y="270" width="160" height="100" rx="14" />
            <text x="790" y="300">AI CLI + 浏览器</text>
            <text className="t-small" x="790" y="320">claude · codex · …</text>
            <text className="t-small" x="790" y="338">Chromium 或你的</text>
            <text className="t-small" x="790" y="354">Chrome / Edge</text>
          </g>
          <text className="t-small node" x="440" y="62">WebView 显示</text>
          <text className="t-small node" x="430" y="174">启动 + 看护</text>
          <text className="t-small node" x="430" y="322">PTY / ConPTY</text>
        </svg>
        <p data-reveal="" style={{"marginTop":"28px"}}><Link className="btn btn-ghost" href="/docs/architecture/">阅读架构文档 →</Link></p>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}} aria-labelledby="local-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">和 career-ops 一样，本地优先</p>
          <h2 id="local-title" className="split"><span className="split-line"><span>没有任何托管服务。</span></span><span className="split-line"><span><em>无需注册任何账号。</em></span></span></h2>
        </div>
        <div className="stats" data-stagger="">
          <div className="stat"><b data-count="0">0</b><span>个需要创建的账号。登录你已在付费使用的 AI CLI，或者用一个免费的。</span></div>
          <div className="stat"><b>127.0.0.1</b><span>服务器唯一监听的地址：你自己的电脑。</span></div>
          <div className="stat"><b data-count="3.3" data-suffix=" MB">3.3 MB</b><span>就是 Windows 安装包的大小。其余内容都在设置过程中下载。</span></div>
          <div className="stat"><b data-count="0">0</b><span>个 career-ops 文件被改动。它运行的就是发布时的原版 career-ops。</span></div>
        </div>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}} aria-labelledby="faq-title">
      <div className="wrap" style={{"maxWidth":"900px"}}>
        <div className="section-head">
          <p className="eyebrow">常见问题</p>
          <h2 id="faq-title" className="split"><span className="split-line"><span>常见问题解答。</span></span></h2>
        </div>
        <div className="faq" data-stagger="">
          <details>
            <summary>这是 career-ops 的官方应用吗？<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>{"不是。它是一个独立的、采用 MIT 许可的项目，在不改动 career-ops 的前提下对其进行封装。我们已"}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">向 career-ops 的维护者提出了这个项目</a>，并申请了使用该名称的许可。</p>
              </div>
            </div>
          </details>
          <details>
            <summary>我需要会用终端吗？<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>不需要。你唯一会见到终端的时候，是 AI 登录期间的内置终端，而且它会替你运行 CLI 的常规登录流程。</p>
              </div>
            </div>
          </details>
          <details>
            <summary>要花钱吗？<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>应用和 career-ops 都是免费的。career-ops 会用 AI CLI 来完成职位评分等工作，而这个 CLI 可能有它自己的费用。career-ops 也支持免费的本地引擎。</p>
              </div>
            </div>
          </details>
          <details>
            <summary>我的数据会去哪里？<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>保存在你选择的文件夹里，就在你自己的电脑上。应用没有服务器、没有账号，也没有分析。你的 AI CLI 会与它自己的服务商通信，和你直接使用它时一样。</p>
              </div>
            </div>
          </details>
          <details>
            <summary>为什么打开时 macOS 或 Windows 会给出警告？<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>{"这些构建版本还没有进行代码签名，因为签名证书需要花钱。"}<Link href="/docs/install-macos/">macOS</Link>{" 和 "}<Link href="/docs/install-windows/">Windows</Link>{" 的安装指南会告诉你如何安全地打开它。"}</p>
              </div>
            </div>
          </details>
          <details>
            <summary>设置完成后占用多大空间？<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>大约 1.6 GB：Node（~222 MB）、career-ops 及其依赖包（~800 MB），以及 Chromium（~586 MB）。如果你使用自己的 Chrome 或 Edge 来生成 PDF，则约为 1 GB。</p>
              </div>
            </div>
          </details>
        </div>
        <p data-reveal="" style={{"marginTop":"28px"}}><Link href="/docs/faq/">在常见问题中查看更多解答 →</Link></p>
      </div>
    </section>
    <section className="section cta" aria-labelledby="cta-title">
      <div className="cta-orbit" aria-hidden="true"><span style={{"--s":"520"}} /><span style={{"--s":"760"}} /><span style={{"--s":"1020"}} /></div>
      <div className="wrap">
        <p className="eyebrow" style={{"justifyContent":"center"}}>准备好了就出发</p>
        <h2 id="cta-title" className="split"><span className="split-line"><span>别再敲命令，</span></span><span className="split-line"><span><em>开始投递吧。</em></span></span></h2>
        <div className="btn-row" data-reveal=""><Link className="btn btn-brand magnetic" href="/download/">{"下载 "}<span data-os-label="">免费</span></Link>{" "}<a className="btn btn-ghost magnetic" href="https://github.com/AnkitParekh007/career-ops-desk" rel="noopener">
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
{" 在 GitHub 上加星标 "}</a></div>
      </div>
    </section>
    </>
  );
}
