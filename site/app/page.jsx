import Link from "next/link";
import { BASE } from "@/lib/site";
import { pageMeta, SITE_URL, REPO, VERSION, DOWNLOADS } from "@/lib/site";
import HomeEffects from "@/components/HomeEffects";
import JsonLd from "@/components/JsonLd";

const FAQ = [
  ["Is this the official career-ops app?", "No. It's an independent, MIT-licensed project that wraps career-ops without changing it. It has been proposed to the career-ops maintainers, and permission to use the name has been requested."],
  ["Do I need to know how to use a terminal?", "No. The only time you'll see a terminal is the built-in one during AI sign-in, and it runs your CLI's normal login for you."],
  ["Does it cost anything?", "The app and career-ops are free. career-ops uses an AI CLI for things like scoring jobs, and that CLI may have its own costs. career-ops also supports free and local engines."],
  ["Where does my data go?", "Into the folder you choose, on your computer. The app has no servers, no accounts and no analytics. Your AI CLI talks to its own provider, as it does when you use it directly."],
  ["Why does macOS or Windows warn me when I open it?", "The builds aren't code-signed yet, because signing certificates cost money. The macOS and Windows install guides show how to open it safely."],
  ["How big is it once set up?", "About 1.6 GB: Node (~222 MB), career-ops and its packages (~800 MB), and Chromium (~586 MB). It's about 1 GB if you use your own Chrome or Edge for PDFs."],
];

const LD = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "career-ops desk",
    description: "A free desktop app for macOS and Windows that installs and runs career-ops, the open-source AI job-search agent, without the terminal.",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Job search",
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

export const metadata = pageMeta({"title":"career-ops desk: career-ops without the terminal","description":"A free desktop app for macOS and Windows that installs career-ops, signs you in to your AI assistant and opens career-ops in its own window. No terminal, no config files.","path":"/"});

export default function Page() {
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
              <a className="hero-badge" href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener" data-reveal=""><b>New</b>{" Proposed to the career-ops project → "}</a>
              <h1 id="hero-title" className="split"><span className="split-line"><span>career-ops,</span></span>{" "}<span className="split-line"><span>without the</span></span>{" "}<span className="split-line"><span>terminal.</span></span></h1>
              <p className="lede" data-reveal="" style={{"--i":"3"}}>{" career-ops is an open-source AI job-search agent that runs on your own computer. To set it up you used to clone a repo, install Node and Playwright, and type commands. "}<strong>career-ops desk turns all of that into a few clicks.</strong></p>
              <div className="btn-row" data-reveal="" style={{"--i":"4"}}><Link className="btn btn-brand magnetic" href="/download/">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 19.5h14" />
  </svg>
{" Download "}  <span data-os-label="">free</span>
</Link>{" "}<Link className="btn btn-ghost magnetic" href="/docs/">Read the docs</Link></div>
              <ul className="hero-meta" data-reveal="" style={{"--i":"5"}}>
                <li>{"macOS & Windows"}</li>
                <li>{"Free & MIT-licensed"}</li>
                <li>Your data stays on your machine</li>
              </ul>
            </div>
            <div className="fold" data-fold="" data-reveal="scale" style={{"--i":"2"}} aria-label="Animation: a terminal full of setup commands folds away into a simple setup window">
              <span className="fold-label a">Before</span>
              <span className="fold-label b">After</span>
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
          <div className="scroll-cue" aria-hidden="true">Scroll<i /></div>
        </div>
      </div>
    </section>
    <section className="marquee" aria-label="Works with the AI assistants career-ops supports">
      <p className="marquee-label">Works with the AI CLI you already use</p>
      <div className="marquee-track" aria-hidden="true"><span>Claude Code</span><span>Codex</span><span>Gemini CLI</span><span>Kimi Code</span><span>OpenCode</span><span>GitHub Copilot CLI</span><span>Qwen CLI</span><span>Pi</span><span>Antigravity CLI</span><span>Grok Build</span>{" "}<span>Claude Code</span><span>Codex</span><span>Gemini CLI</span><span>Kimi Code</span><span>OpenCode</span><span>GitHub Copilot CLI</span><span>Qwen CLI</span><span>Pi</span><span>Antigravity CLI</span><span>Grok Build</span></div>
    </section>
    <section className="chores" aria-labelledby="chores-title">
      <div className="chores-track" data-chores-track="">
        <div className="chores-stage">
          <div className="wrap section-head" style={{"marginBottom":"0"}}>
            <p className="eyebrow">What you skip</p>
            <h2 id="chores-title" className="split"><span className="split-line"><span>{"Six chores. "}<em>Zero</em>{" commands."}</span></span></h2>
          </div>
          <div className="chores-row" data-chores-row="">
            <article className="chore">
              <span className="n">01</span>
              <pre>{"brew install node@22"}</pre>
              <div>
                <h3>Install the right Node</h3>
                <p>A private, checksum-verified Node that never touches your system.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">02</span>
              <pre>{"git clone … && npm install"}</pre>
              <div>
                <h3>Get career-ops</h3>
                <p>Cloned at a pinned release, with dependencies installed and the web UI built.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">03</span>
              <pre>{"npx playwright install chromium"}</pre>
              <div>
                <h3>Set up a PDF browser</h3>
                <p>Or skip the download completely and use the Chrome, Edge or Brave you already have.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">04</span>
              <pre>{"mkdir ~/career-data && export CAREER_OPS_ROOT=…"}</pre>
              <div>
                <h3>Choose where your files live</h3>
                <p>Pick a folder once. Updates to career-ops never touch it.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">05</span>
              <pre>{"claude auth login"}</pre>
              <div>
                <h3>Sign in to your AI</h3>
                <p>Your CLI's own sign-in, in a terminal built into the app. Your credentials stay with the CLI.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">06</span>
              <pre>{"node web/server.mjs start"}</pre>
              <div>
                <h3>Start the server, every time</h3>
                <p>The app starts it, shows it, and shuts it down when you quit.</p>
              </div>
            </article>
            <article className="chore chore-final">
              <span className="n">→</span>
              <div>
                <p className="big">One window.</p>
                <p>Open the app and career-ops is there.</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
    <section className="section" id="features" aria-labelledby="features-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Features</p>
          <h2 id="features-title" className="split"><span className="split-line"><span>A small app that</span></span><span className="split-line"><span>{"does the "}<em>boring</em>{" parts."}</span></span></h2>
          <p className="lede" data-reveal="">It doesn't change a single career-ops feature. It installs the real thing, runs career-ops' own commands, and opens career-ops' own interface.</p>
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
              <h3>A setup wizard, not a README</h3>
              <p>Five friendly steps take you from a fresh download to career-ops running. Each step shows what it's doing, with progress bars and a details log if you're curious.</p>
            </div>
            <div className="shot"><img src={`${BASE}/assets/img/setup-install.jpg`} alt="The Install step of the setup wizard showing Node.js, git, career-ops and PDF browser all ready" loading="lazy" width="1400" height="841" /></div>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="16" rx="3" />
                <path d="m7 10 3 2-3 2M12 15h5" />
              </svg>
            </span>
            <h3>Sign in without a terminal</h3>
            <p>"Sign in…" opens your AI CLI's own login inside the app, on a real terminal (ConPTY on Windows).</p>
            <div className="mini-term"><span className="ps">$</span>{" claude auth login"}<br /><span className="ok">✓ Signed in</span></div>
          </article>
          <article className="card span-3" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" />
                <path d="M8 12.5 11 15l5-6" />
              </svg>
            </span>
            <h3>Knows if you're signed in</h3>
            <p>Detects the AI CLIs career-ops supports, shows their versions, and checks whether Claude Code and Codex are signed in.</p>
            <div className="cli-chips"><span className="signed">Claude Code · Signed in</span><span className="signed">Codex · Signed in</span><span>Gemini CLI</span><span>OpenCode</span><span>Qwen</span><span>Copilot</span></div>
          </article>
          <article className="card span-3" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M7 3h7l5 5v13H7z" />
                <path d="M14 3v5h5M10 13h6M10 17h4" />
              </svg>
            </span>
            <h3>PDFs with the browser you have</h3>
            <p>career-ops prints tailored CVs to PDF. If Chrome, Edge or Brave is installed, use it and skip the ~280 MB download, using a setting career-ops already has.</p>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              </svg>
            </span>
            <h3>Your files, your folder</h3>
            <p>CV, tracker, reports and PDFs live in one folder you choose. Back it up, sync it, keep it.</p>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <h3>Leaves nothing running</h3>
            <p>Quit and the local server goes with it. On Windows, even a crash cleans up, using a Job Object.</p>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
                <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
              </svg>
            </span>
            <h3>Small, native installers</h3>
            <p>A 3.3 MB Windows installer with no admin rights needed, and a DMG for Apple silicon and Intel Macs.</p>
          </article>
        </div>
      </div>
    </section>
    <section className="section section-ink rounded-top" aria-labelledby="how-title">
      <div className="wrap">
        <div className="steps-split">
          <div className="sticky-shot">
            <div className="section-head" style={{"marginBottom":"32px"}}>
              <p className="eyebrow">How it works</p>
              <h2 id="how-title" className="split"><span className="split-line"><span>Download. Click.</span></span><span className="split-line"><span><em>Job search.</em></span></span></h2>
              <p className="lede" data-reveal="">About ten minutes the first time, mostly waiting for downloads. After that it opens in seconds.</p>
            </div>
            <img src={`${BASE}/assets/img/setup-ai.jpg`} alt="The AI assistant step listing installed AI CLIs with signed-in badges" loading="lazy" width="1400" height="841" data-reveal="scale" style={{"borderRadius":"16px","border":"1px solid var(--line)","boxShadow":"var(--shadow)"}} />
          </div>
          <div className="steps" data-steps="">
            <div className="steps-line" aria-hidden="true"><b /></div>
            <div className="step">
              <span className="step-n">1</span>
              <div>
                <h3>Install the app</h3>
                <p>Download the DMG or the Windows installer. On Windows it installs just for you, so no admin password is needed.</p>
              </div>
            </div>
            <div className="step">
              <span className="step-n">2</span>
              <div>
                <h3>Click "Install everything"</h3>
                <p>The app fetches Node.js (checking its SHA-256), clones career-ops at a pinned release, installs its packages, builds the web UI, and sets up a PDF browser.</p>
                <div className="tags"><code>node v26.15.0</code><code>career-ops v1.41.0</code><code>playwright</code></div>
              </div>
            </div>
            <div className="step">
              <span className="step-n">3</span>
              <div>
                <h3>Pick a folder for your files</h3>
                <p>{"The default is "}<code>Documents/career-ops desk</code>. Already using career-ops? Point it at your existing folder and everything shows up.</p>
              </div>
            </div>
            <div className="step">
              <span className="step-n">4</span>
              <div>
                <h3>Choose your AI assistant</h3>
                <p>{"Pick the CLI you want career-ops to use, and sign in right there if you need to. The choice is saved with career-ops' own "}<code>remember-cli.mjs</code>.</p>
              </div>
            </div>
            <div className="step">
              <span className="step-n">5</span>
              <div>
                <h3>Check, then open career-ops</h3>
                <p>{"career-ops' own "}<code>doctor.mjs</code>{" runs and shows a readable checklist. Then career-ops opens in the window, ready for your CV."}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="section section-ink rounded-bottom" style={{"paddingTop":"0"}} aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="section-head center">
          <p className="eyebrow">Inside the app</p>
          <h2 id="gallery-title" className="split"><span className="split-line"><span>{"The real career-ops, "}<em>in a real window.</em></span></span></h2>
        </div>
        <div className="gallery" data-gallery="">
          <figure>
            <img src={`${BASE}/assets/img/setup-install.jpg`} alt="Setup wizard: Install step" loading="lazy" width="1400" height="841" />
            <figcaption>Setup</figcaption>
          </figure>
          <figure>
            <img src={`${BASE}/assets/img/setup-ai.jpg`} alt="Setup wizard: AI assistant step" loading="lazy" width="1400" height="841" />
            <figcaption>AI assistant</figcaption>
          </figure>
          <figure>
            <img src={`${BASE}/assets/img/main.jpg`} alt="career-ops' own web interface running inside the career-ops desk window" loading="lazy" width="1400" height="841" />
            <figcaption>career-ops</figcaption>
          </figure>
        </div>
      </div>
    </section>
    <section className="section" aria-labelledby="arch-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Under the hood</p>
          <h2 id="arch-title" className="split"><span className="split-line"><span>A thin shell around</span></span><span className="split-line"><span><em>the real thing.</em></span></span></h2>
          <p className="lede" data-reveal="">{"Tauri 2 and about 1,900 lines of Rust and HTML. The setup page talks to a Rust core, which installs and runs career-ops, unmodified, on "}<code>127.0.0.1</code>.</p>
        </div>
        <svg className="arch" viewBox="0 0 960 400" role="img" aria-label="Architecture: setup page and Rust core inside the app; career-ops engine as a local server; your data folder, AI CLIs and browser outside.">
          <rect className="group node" x="10" y="20" width="370" height="360" rx="22" />
          <text className="glabel node" x="32" y="48">career-ops desk</text>
          <rect className="group node" x="560" y="20" width="390" height="230" rx="22" />
          <text className="glabel node" x="582" y="48">career-ops (unmodified)</text>
          <path className="wire" data-draw="" d="M195 130 V190" />
          <path className="flow" d="M380 230 C 470 230, 470 140, 580 140" />
          <path className="flow" d="M380 290 C 470 290, 470 330, 580 330" />
          <path className="flow" d="M755 180 V 270" />
          <path className="flow" d="M890 180 C 920 220, 920 300, 880 320" />
          <path className="wire" data-draw="" d="M330 70 C 460 40, 560 70, 600 95" />
          <g className="node">
            <rect className="box soft" x="40" y="72" width="310" height="58" rx="14" />
            <text x="62" y="98">Setup page</text>
            <text className="t-small" x="62" y="116">index.html · vanilla JS · xterm.js</text>
          </g>
          <g className="node">
            <rect className="box brand" x="40" y="190" width="310" height="160" rx="16" />
            <text className="on-brand" x="62" y="218">Rust core (Tauri 2)</text>
            <text className="t-small" x="62" y="244" style={{"fill":"var(--on-brand)","opacity":".8"}}>{"provision · install & detect"}</text>
            <text className="t-small" x="62" y="264" style={{"fill":"var(--on-brand)","opacity":".8"}}>{"engine · start & stop server"}</text>
            <text className="t-small" x="62" y="284" style={{"fill":"var(--on-brand)","opacity":".8"}}>pty · sign-in terminal</text>
            <text className="t-small" x="62" y="304" style={{"fill":"var(--on-brand)","opacity":".8"}}>proc · logs, PATH, Job Object</text>
            <text className="t-small" x="62" y="324" style={{"fill":"var(--on-brand)","opacity":".8"}}>settings · settings.json</text>
          </g>
          <text className="t-small node" x="205" y="166">IPC</text>
          <g className="node">
            <rect className="box" x="590" y="80" width="330" height="100" rx="14" />
            <text x="612" y="108">web/server.mjs</text>
            <text className="t-small" x="612" y="128">career-ops' own UI on 127.0.0.1:port</text>
            <text className="t-small" x="612" y="148">doctor.mjs · remember-cli.mjs</text>
            <text className="t-small" x="612" y="166">generate-pdf.mjs · …</text>
          </g>
          <g className="node">
            <rect className="box" x="590" y="270" width="160" height="100" rx="14" />
            <text x="610" y="300">Your folder</text>
            <text className="t-small" x="610" y="320">CAREER_OPS_ROOT</text>
            <text className="t-small" x="610" y="338">cv.md · data/ ·</text>
            <text className="t-small" x="610" y="354">reports/ · output/</text>
          </g>
          <g className="node">
            <rect className="box" x="770" y="270" width="160" height="100" rx="14" />
            <text x="790" y="300">AI CLI + browser</text>
            <text className="t-small" x="790" y="320">claude · codex · …</text>
            <text className="t-small" x="790" y="338">Chromium or your</text>
            <text className="t-small" x="790" y="354">Chrome / Edge</text>
          </g>
          <text className="t-small node" x="440" y="62">WebView shows</text>
          <text className="t-small node" x="430" y="174">spawn + watchdog</text>
          <text className="t-small node" x="430" y="322">PTY / ConPTY</text>
        </svg>
        <p data-reveal="" style={{"marginTop":"28px"}}><Link className="btn btn-ghost" href="/docs/architecture/">Read the architecture docs →</Link></p>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}} aria-labelledby="local-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Local-first, like career-ops</p>
          <h2 id="local-title" className="split"><span className="split-line"><span>Nothing hosted.</span></span><span className="split-line"><span><em>Nothing to sign up for.</em></span></span></h2>
        </div>
        <div className="stats" data-stagger="">
          <div className="stat"><b data-count="0">0</b><span>accounts to create. Sign in to the AI CLI you already pay for, or use a free one.</span></div>
          <div className="stat"><b>127.0.0.1</b><span>The only address the server listens on: your own machine.</span></div>
          <div className="stat"><b data-count="3.3" data-suffix=" MB">3.3 MB</b><span>for the Windows installer. Everything else downloads during setup.</span></div>
          <div className="stat"><b data-count="0">0</b><span>career-ops files changed. It runs career-ops exactly as released.</span></div>
        </div>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}} aria-labelledby="faq-title">
      <div className="wrap" style={{"maxWidth":"900px"}}>
        <div className="section-head">
          <p className="eyebrow">Questions</p>
          <h2 id="faq-title" className="split"><span className="split-line"><span>Frequently asked.</span></span></h2>
        </div>
        <div className="faq" data-stagger="">
          <details>
            <summary>Is this the official career-ops app?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>{"No. It's an independent, MIT-licensed project that wraps career-ops without changing it. It has been "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">proposed to the career-ops maintainers</a>, and permission to use the name has been requested.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Do I need to know how to use a terminal?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>No. The only time you'll see a terminal is the built-in one during AI sign-in, and it runs your CLI's normal login for you.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Does it cost anything?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>The app and career-ops are free. career-ops uses an AI CLI for things like scoring jobs, and that CLI may have its own costs. career-ops also supports free and local engines.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Where does my data go?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>Into the folder you choose, on your computer. The app has no servers, no accounts and no analytics. Your AI CLI talks to its own provider, as it does when you use it directly.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Why does macOS or Windows warn me when I open it?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>{"The builds aren't code-signed yet, because signing certificates cost money. The "}<Link href="/docs/install-macos/">macOS</Link>{" and "}<Link href="/docs/install-windows/">Windows</Link>{" guides show how to open it safely."}</p>
              </div>
            </div>
          </details>
          <details>
            <summary>How big is it once set up?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>About 1.6 GB: Node (~222 MB), career-ops and its packages (~800 MB), and Chromium (~586 MB). It's about 1 GB if you use your own Chrome or Edge for PDFs.</p>
              </div>
            </div>
          </details>
        </div>
        <p data-reveal="" style={{"marginTop":"28px"}}><Link href="/docs/faq/">More answers in the FAQ →</Link></p>
      </div>
    </section>
    <section className="section cta" aria-labelledby="cta-title">
      <div className="cta-orbit" aria-hidden="true"><span style={{"--s":"520"}} /><span style={{"--s":"760"}} /><span style={{"--s":"1020"}} /></div>
      <div className="wrap">
        <p className="eyebrow" style={{"justifyContent":"center"}}>Ready when you are</p>
        <h2 id="cta-title" className="split"><span className="split-line"><span>Stop typing.</span></span><span className="split-line"><span><em>Start applying.</em></span></span></h2>
        <div className="btn-row" data-reveal=""><Link className="btn btn-brand magnetic" href="/download/">{"Download "}<span data-os-label="">free</span></Link>{" "}<a className="btn btn-ghost magnetic" href="https://github.com/AnkitParekh007/career-ops-desk" rel="noopener">
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
{" Star on GitHub "}</a></div>
      </div>
    </section>
    </>
  );
}
