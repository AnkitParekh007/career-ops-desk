import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({"title":"About · career-ops desk","description":"Why career-ops desk exists, how it relates to career-ops, and the rules it follows.","path":"/about/"});

export default function Page() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">About</p>
        <h1 className="split"><span className="split-line"><span>A desk for a tool</span></span><span className="split-line"><span><em>that deserves more people.</em></span></span></h1>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap prose" style={{"maxWidth":"760px"}} data-reveal="">
        <p className="lede">career-ops is one of the most thoughtful job-search tools around. It's local-first, it keeps a human in the loop, and it's free. But to use it you need to be comfortable in a terminal, and most job seekers aren't.</p>
        <p>career-ops desk exists to close that gap. It's a small native app that installs career-ops, keeps it running, and gets out of the way. Everything you actually do, like scanning, scoring, tailoring and tracking, happens in career-ops' own interface.</p>
        <h2>How it relates to career-ops</h2>
        <p>{"career-ops desk is an "}<strong>independent, community project</strong>. It's not an official career-ops product and isn't endorsed by its maintainers. It doesn't fork or patch career-ops. It downloads a released version and runs it unchanged.</p>
        <p>{"A desktop app is something the career-ops maintainer has called a "}<em>real direction</em>, and there's an open RFC about a stable interface for one (<a href="https://github.com/career-ops-hq/career-ops/issues/1029" rel="noopener">#1029</a>{"). This app has been proposed in "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">Discussion #8919</a>, asking where it should live.</p>
        <h2>The rules it follows</h2>
        <ol className="step-list">
          <li><strong>Never change career-ops.</strong>{" No patches and no new data formats. It respects career-ops' "}<a href="https://github.com/career-ops-hq/career-ops/blob/main/DATA_CONTRACT.md" rel="noopener">User/System layer contract</a>.</li>
          <li><strong>Use career-ops' own switches</strong>{", such as "}<code>CAREER_OPS_ROOT</code>{", "}<code>CAREER_OPS_BROWSER_AUTODETECT</code>{", "}<code>remember-cli.mjs</code>{" and "}<code>doctor.mjs --json</code>.</li>
          <li><strong>Stay local.</strong>{" Nothing is hosted, and the server listens only on "}<code>127.0.0.1</code>.</li>
          <li><strong>Leave nothing behind.</strong>{" Every process the app starts stops when it does."}</li>
          <li><strong>Look like career-ops.</strong>{" Its design tokens, its orange, and no other accent colour."}</li>
        </ol>
        <h2>{"Name & brand"}</h2>
        <p>{"The name \"career-ops\" and its visual identity belong to the career-ops maintainer, under their "}<a href="https://github.com/career-ops-hq/career-ops/blob/main/TRADEMARK.md" rel="noopener">trademark policy</a>. Written permission to use "career-ops desk" and the orange has been requested. If it isn't granted, the app will be renamed and recoloured.</p>
        <h2>Credits</h2>
        <ul>
          <li><a href="https://github.com/career-ops-hq/career-ops" rel="noopener">career-ops</a>{" by Santiago Fernández de Valderrama and its contributors (MIT)"}</li>
          <li><a href="https://tauri.app" rel="noopener">Tauri</a>{", "}<a href="https://xtermjs.org" rel="noopener">xterm.js</a>{" and "}<a href="https://github.com/wez/wezterm/tree/main/pty" rel="noopener">portable-pty</a></li>
          <li>Built by Ankit Parekh with help from Claude Code. MIT-licensed.</li>
        </ul>
        <p><a className="btn btn-brand" href="https://github.com/AnkitParekh007/career-ops-desk" rel="noopener">See the source on GitHub</a></p>
      </div>
    </section>
    </>
  );
}
