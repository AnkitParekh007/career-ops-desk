import { BASE } from "@/lib/site";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({"title":"AI assistants & sign-in · career-ops desk docs","description":"Which AI CLIs career-ops desk detects, how signed-in status works, and how the built-in sign-in terminal keeps your credentials with the CLI.","path":"/docs/ai-assistants/","docs":true});

export default function Page() {
  return (
    <>
    <p className="eyebrow">Using it</p>
    <h1>{"AI assistants & sign-in"}</h1>
    <p className="lede">career-ops uses an AI CLI to score jobs, tailor CVs and draft answers. The app finds the ones you have, shows whether you're signed in, and lets you sign in without opening a terminal.</p>
    <h2 id="supported-clis">Supported CLIs<a className="anchor" href="#supported-clis" aria-label="Link to this section">#</a></h2>
    <p>The app detects the CLIs in career-ops' own registry, using the same search folders as career-ops' web UI. These include:</p>
    <p>Claude Code · Codex · Gemini CLI · Kimi Code CLI · OpenCode · Pi · GitHub Copilot CLI · Qwen CLI · Antigravity CLI · Grok Build CLI.</p>
    <p>{"A CLI that isn't installed shows a "}<strong>Get it</strong>{" link to its official page. Install it, then click "}<strong>Check again</strong>.</p>
    <h2 id="signed-in-status">Signed-in status<a className="anchor" href="#signed-in-status" aria-label="Link to this section">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>CLI</th>
          <th>How the app checks</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Claude Code</td>
          <td><code>claude auth status</code></td>
        </tr>
        <tr>
          <td>Codex</td>
          <td><code>codex login status</code></td>
        </tr>
        <tr>
          <td>Others</td>
          <td>No badge yet. Sign-in still works through the terminal below.</td>
        </tr>
      </tbody>
    </table>
    <p>Only the result is used (signed in or not). The command's output is never shown or logged.</p>
    <h2 id="signing-in">Signing in<a className="anchor" href="#signing-in" aria-label="Link to this section">#</a></h2>
    <ol className="step-list">
      <li>{"Click "}<strong>Sign in…</strong>{" next to the CLI."}</li>
      <li>{"A terminal panel opens inside the app and runs the CLI's own sign-in, for example "}<code>claude auth login</code>{" or "}<code>codex login</code>. Other CLIs start normally and show their own login prompt.</li>
      <li>{"If it opens your browser, finish there and come back. When the CLI exits, the panel shows "}<strong>Finished</strong>{" and the list refreshes."}</li>
    </ol>
    <img src={`${BASE}/assets/img/signin-terminal.jpg`} alt="The built-in sign-in terminal running inside the setup page" loading="lazy" width="640" height="382" />
    <div className="callout note">
      <p><strong>Your credentials stay with the CLI.</strong>{" The terminal is a real pseudo-terminal (ConPTY on Windows) connected straight to the CLI. career-ops desk doesn't read, save or forward what you type."}</p>
    </div>
    <h2 id="choosing-one">Choosing one<a className="anchor" href="#choosing-one" aria-label="Link to this section">#</a></h2>
    <p>{"Select a CLI and click "}<strong>Use this assistant</strong>{". The choice is saved with career-ops' own "}<code>{"node remember-cli.mjs <id>"}</code>{", so it's the same setting career-ops uses everywhere. You can also "}<strong>Skip for now</strong>: scanning job boards and the tracker work without an AI.</p>
    </>
  );
}
