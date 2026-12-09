import Link from "next/link";
import { BASE } from "@/lib/site";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({"title":"The setup wizard · career-ops desk docs","description":"Every step of the career-ops desk setup wizard: what it does, what it downloads and what it changes.","path":"/docs/setup-wizard/","docs":true});

export default function Page() {
  return (
    <>
    <p className="eyebrow">Get started</p>
    <h1>The setup wizard</h1>
    <p className="lede">Five steps. Each one either downloads a pinned, verified file or runs one of career-ops' own commands, so you can see exactly what happens.</p>
    <h2 id="1-welcome">1. Welcome<a className="anchor" href="#1-welcome" aria-label="Link to this section">#</a></h2>
    <p>{"A short introduction. Nothing is downloaded until you click "}<strong>Install everything</strong>{" on the next step."}</p>
    <h2 id="2-install">2. Install<a className="anchor" href="#2-install" aria-label="Link to this section">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>Item</th>
          <th>What happens</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Node.js</td>
          <td>Downloads Node v26.15.0 from nodejs.org into the app's own folder and checks it against a SHA-256 built into the app. Your system Node, if any, is never used or changed.</td>
        </tr>
        <tr>
          <td>git</td>
          <td>Detects git. If it's missing, opens Apple's Command Line Tools installer (macOS) or git-scm.com (Windows).</td>
        </tr>
        <tr>
          <td>career-ops</td>
          <td>{"Runs "}<code>git clone --branch career-ops-v1.41.0</code>{", then "}<code>npm install</code>{", "}<code>npm --prefix web ci</code>{" and "}<code>npm --prefix web run build</code>.</td>
        </tr>
        <tr>
          <td>PDF browser</td>
          <td>{"Runs "}<code>playwright install chromium</code>{" with a progress bar, or offers "}<strong>Use Google Chrome</strong>{" (or Edge, Brave, Chromium) if one is installed. See "}<Link href="/docs/pdfs/">{"PDFs & browsers"}</Link>.</td>
        </tr>
      </tbody>
    </table>
    <p>{"Open "}<strong>Details</strong>{" under the list to watch the live log."}</p>
    <h2 id="3-your-files">3. Your files<a className="anchor" href="#3-your-files" aria-label="Link to this section">#</a></h2>
    <p>{"Choose where career-ops keeps your data. The app creates career-ops' standard folders there and writes career-ops' own "}<code>.career-ops-data</code>{" marker, so AI CLI sessions use the same folder. Read more in "}<Link href="/docs/your-files/">Your files</Link>.</p>
    <h2 id="4-ai-assistant">4. AI assistant<a className="anchor" href="#4-ai-assistant" aria-label="Link to this section">#</a></h2>
    <p>{"Lists the AI CLIs career-ops supports, with their versions, and marks which one is in use. Claude Code and Codex also show "}<strong>Signed in</strong>{" or "}<strong>Not signed in</strong>{". Pick one, and sign in right there if needed. See "}<Link href="/docs/ai-assistants/">{"AI assistants & sign-in"}</Link>.</p>
    <img src={`${BASE}/assets/img/setup-ai.jpg`} alt="The AI assistant step with Claude Code in use and signed in" loading="lazy" width="1400" height="841" />
    <h2 id="5-health-check">5. Health check<a className="anchor" href="#5-health-check" aria-label="Link to this section">#</a></h2>
    <p>{"Runs career-ops' own "}<code>node doctor.mjs --json</code>{" and shows the result as a checklist. Items marked "}<strong>To do</strong>{", such as adding your CV, are things career-ops will help you with once it opens. Click "}<strong>Open career-ops</strong>{" when you're ready."}</p>
    <h2 id="coming-back-later">Coming back later<a className="anchor" href="#coming-back-later" aria-label="Link to this section">#</a></h2>
    <p>{"Open "}<strong>{"Setup & Health…"}</strong>{" ("}<kbd>⌘</kbd>{" "}<kbd>,</kbd>{" / "}<kbd>Ctrl</kbd>{" "}<kbd>,</kbd>{") at any time to re-check, change your folder or switch AI assistant. "}<strong>Back to career-ops</strong>{" returns you to where you were."}</p>
    </>
  );
}
