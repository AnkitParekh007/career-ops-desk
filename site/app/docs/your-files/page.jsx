import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({"title":"Your files · career-ops desk docs","description":"Where career-ops desk keeps your CV, tracker, reports and PDFs, and how to move, back up or reuse that folder.","path":"/docs/your-files/","docs":true});

export default function Page() {
  return (
    <>
    <p className="eyebrow">Using it</p>
    <h1>Your files</h1>
    <p className="lede">Everything that's yours lives in one folder you choose. The app and career-ops updates never touch it.</p>
    <h2 id="two-kinds-of-files">Two kinds of files<a className="anchor" href="#two-kinds-of-files" aria-label="Link to this section">#</a></h2>
    <p>{"career-ops separates "}<strong>your data</strong>{" from "}<strong>its own code</strong>{" (its "}<a href="https://github.com/career-ops-hq/career-ops/blob/main/DATA_CONTRACT.md" rel="noopener">data contract</a>). The app keeps them apart on disk:</p>
    <table>
      <thead>
        <tr>
          <th>Your folder</th>
          <th>App folder</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>cv.md</code>{", "}<code>config/</code>{", "}<code>data/</code>{", "}<code>reports/</code>{", "}<code>output/</code>{", "}<code>.env</code>{" …"}</td>
          <td>{"Node.js, the career-ops checkout and its packages, "}<code>settings.json</code></td>
        </tr>
        <tr>
          <td>Back this up</td>
          <td>Can be deleted and reinstalled at any time</td>
        </tr>
      </tbody>
    </table>
    <h2 id="how-it-works">How it works<a className="anchor" href="#how-it-works" aria-label="Link to this section">#</a></h2>
    <p>{"Every career-ops process the app starts gets "}<code>CAREER_OPS_ROOT</code>{" set to your folder, the switch career-ops provides for this. The app also writes career-ops' marker file in the checkout, so an AI CLI session started there uses the same folder."}</p>
    <h2 id="already-using-career-ops">Already using career-ops?<a className="anchor" href="#already-using-career-ops" aria-label="Link to this section">#</a></h2>
    <p>{"On the "}<strong>Your files</strong>{" step, click "}<strong>Choose another folder…</strong>{" and pick the folder you already use. Everything in it shows up in the app."}</p>
    <div className="callout">
      <p>{"Pick a folder "}<em>outside</em>{" the app's own career-ops copy. The app refuses that location, so updates can never overwrite your data."}</p>
    </div>
    <h2 id="back-up-sync">{"Back up & sync"}<a className="anchor" href="#back-up-sync" aria-label="Link to this section">#</a></h2>
    <p>It's a normal folder, so Time Machine, File History, iCloud Drive, OneDrive or git all work. If you sync it across machines, avoid running career-ops on two machines at once.</p>
    <h2 id="the-env-file">{"The "}<code>.env</code>{" file"}<a className="anchor" href="#the-env-file" aria-label="Link to this section">#</a></h2>
    <p>{"The app writes only career-ops' own settings to your folder's "}<code>.env</code>:</p>
    <ul>
      <li><code>CAREER_OPS_CLI</code>{": your chosen AI assistant (written by "}<code>remember-cli.mjs</code>).</li>
      <li><code>CAREER_OPS_BROWSER_AUTODETECT=1</code>: only if you chose your own browser for PDFs.</li>
    </ul>
    </>
  );
}
