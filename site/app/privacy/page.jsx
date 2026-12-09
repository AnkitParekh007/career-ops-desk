import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({"title":"Privacy · career-ops desk","description":"What career-ops desk and this website do, and don't do, with your data.","path":"/privacy/"});

export default function Page() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">Privacy</p>
        <h1 className="split"><span className="split-line"><span>Short, because</span></span><span className="split-line"><span><em>there's little to say.</em></span></span></h1>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap prose" style={{"maxWidth":"760px"}} data-reveal="">
        <h2>The app</h2>
        <ul>
          <li><strong>No accounts, no analytics, no telemetry.</strong>{" The app has no servers of its own."}</li>
          <li><strong>Your files stay in the folder you choose</strong>, on your computer.</li>
          <li>
            <strong>Network use</strong>
{" is limited to setup and to what career-ops itself does: "}            <ul>
              <li>during setup: downloading Node.js (nodejs.org), cloning career-ops (GitHub), installing packages (npm) and, optionally, Chromium (Playwright's CDN);</li>
              <li>while you use it: whatever career-ops does, such as fetching job postings, and whatever your AI CLI sends to its provider.</li>
            </ul>
          </li>
          <li><strong>Credentials.</strong>{" AI sign-in is your CLI's own flow. The app never reads, stores or logs your credentials. To show \"Signed in\", it reads only whether the CLI's status command succeeds."}</li>
          <li><strong>Logs</strong>{" stay on your computer (Help → Show Logs Folder)."}</li>
        </ul>
        <h2>This website</h2>
        <ul>
          <li>{"It's hosted on GitHub Pages, so GitHub processes your visit under "}<a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">its privacy statement</a>.</li>
          <li>Fonts and every script are served from this site. Nothing loads from Google or any other third party.</li>
          <li>There are no cookies, no analytics and no trackers. Your light/dark choice is saved only in your browser's local storage.</li>
        </ul>
      </div>
    </section>
    </>
  );
}
