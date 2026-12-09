import Link from "next/link";
import { BASE } from "@/lib/site";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({"title":"Quick start · career-ops desk docs","description":"Install career-ops desk, click through setup, and open career-ops in about ten minutes.","path":"/docs/","docs":true});

export default function Page() {
  return (
    <>
    <p className="eyebrow">Get started</p>
    <h1>Quick start</h1>
    <p className="lede">From a fresh download to career-ops running, in about ten minutes. Most of that is download time.</p>
    <h2 id="before-you-begin">Before you begin<a className="anchor" href="#before-you-begin" aria-label="Link to this section">#</a></h2>
    <ul>
      <li><strong>A Mac</strong>{" on macOS 12 or later, or "}<strong>a Windows PC</strong>{" on Windows 10 or 11 (64-bit)."}</li>
      <li><strong>About 1.6 GB of free space</strong>{" (about 1 GB if you use your own Chrome or Edge for PDFs)."}</li>
      <li><strong>An AI CLI</strong>{" such as "}<a href="https://claude.ai/code" rel="noopener">Claude Code</a>, Codex or Gemini CLI. You can also add one later: scanning job boards and the tracker work without one.</li>
    </ul>
    <h2 id="five-steps">Five steps<a className="anchor" href="#five-steps" aria-label="Link to this section">#</a></h2>
    <ol className="step-list">
      <li><strong>Download and install the app.</strong>{" Get it from the "}<Link href="/download/">download page</Link>{", then follow the guide for "}<Link href="/docs/install-macos/">macOS</Link>{" or "}<Link href="/docs/install-windows/">Windows</Link>.</li>
      <li><strong>Click "Install everything".</strong>{" The app downloads Node.js, career-ops and a PDF browser into its own folder. Nothing else on your computer changes."}</li>
      <li><strong>Choose a folder for your files.</strong>{" Your CV, tracker, reports and PDFs go here. The default is "}<code>Documents/career-ops desk</code>.</li>
      <li><strong>Pick your AI assistant</strong>{" and sign in if you need to, all inside the app."}</li>
      <li><strong>Run the health check, then open career-ops.</strong>{" Paste or drop in your CV and you're off."}</li>
    </ol>
    <img src={`${BASE}/assets/img/setup-install.jpg`} alt="The Install step with every item marked Ready" loading="lazy" width="1400" height="841" />
    <h2 id="after-setup">After setup<a className="anchor" href="#after-setup" aria-label="Link to this section">#</a></h2>
    <p>{"Next time you open the app, it goes straight to career-ops. To change anything later, open "}<strong>{"Setup & Health…"}</strong>:</p>
    <table>
      <thead>
        <tr>
          <th>Action</th>
          <th>macOS</th>
          <th>Windows</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{"Setup & Health"}</td>
          <td><kbd>⌘</kbd>{" "}<kbd>,</kbd>{" or career-ops desk menu"}</td>
          <td><kbd>Ctrl</kbd>{" "}<kbd>,</kbd>{" or the app menu"}</td>
        </tr>
        <tr>
          <td>Reload career-ops</td>
          <td><kbd>⌘</kbd>{" "}<kbd>R</kbd></td>
          <td><kbd>Ctrl</kbd>{" "}<kbd>R</kbd></td>
        </tr>
        <tr>
          <td>Show logs</td>
          <td>Help → Show Logs Folder</td>
          <td>App menu → Show Logs Folder</td>
        </tr>
      </tbody>
    </table>
    <div className="callout note">
      <p>{"New to career-ops itself? Its own "}<a href="https://career-ops.org/docs" rel="noopener">documentation</a>{" explains modes, portals, scoring and the tracker. Everything there works the same inside the app."}</p>
    </div>
    </>
  );
}
