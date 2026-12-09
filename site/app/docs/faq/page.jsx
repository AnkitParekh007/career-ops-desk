import Link from "next/link";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({"title":"FAQ · career-ops desk docs","description":"Answers to common questions about career-ops desk.","path":"/docs/faq/","docs":true});

export default function Page() {
  return (
    <>
    <p className="eyebrow">Using it</p>
    <h1>FAQ</h1>
    <p className="lede">{"Quick answers. If yours isn't here, "}<a href="https://github.com/AnkitParekh007/career-ops-desk/issues" rel="noopener">ask on GitHub</a>.</p>
    <h2 id="is-this-official-career-ops">Is this official career-ops?<a className="anchor" href="#is-this-official-career-ops" aria-label="Link to this section">#</a></h2>
    <p>{"No. It's an independent, MIT-licensed project that runs career-ops unchanged. It has been "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">proposed to the career-ops maintainers</a>.</p>
    <h2 id="does-it-change-how-career-ops-works">Does it change how career-ops works?<a className="anchor" href="#does-it-change-how-career-ops-works" aria-label="Link to this section">#</a></h2>
    <p>No. You get career-ops' own web interface, with the same features and the same files. The app only installs it, starts it and stops it.</p>
    <h2 id="which-career-ops-version-does-it-use">Which career-ops version does it use?<a className="anchor" href="#which-career-ops-version-does-it-use" aria-label="Link to this section">#</a></h2>
    <p>{"A pinned release, currently "}<code>career-ops-v1.41.0</code>. Pinning means every install gets a version that's been tested with the app. In-app updates are the next milestone.</p>
    <h2 id="can-i-use-my-existing-career-ops-folder">Can I use my existing career-ops folder?<a className="anchor" href="#can-i-use-my-existing-career-ops-folder" aria-label="Link to this section">#</a></h2>
    <p>{"Yes. Choose it on the "}<strong>Your files</strong>{" step. See "}<Link href="/docs/your-files/">Your files</Link>.</p>
    <h2 id="do-i-need-an-ai-subscription">Do I need an AI subscription?<a className="anchor" href="#do-i-need-an-ai-subscription" aria-label="Link to this section">#</a></h2>
    <p>You need some AI CLI for scoring and tailoring. Many have free tiers, and career-ops also supports local models. Scanning and the tracker work without one.</p>
    <h2 id="is-my-data-sent-anywhere">Is my data sent anywhere?<a className="anchor" href="#is-my-data-sent-anywhere" aria-label="Link to this section">#</a></h2>
    <p>{"Not by the app. career-ops fetches job postings, and your AI CLI talks to its provider, just as they do without the app. See "}<Link href="/privacy/">Privacy</Link>.</p>
    <h2 id="why-the-security-warning-when-i-open-it">Why the security warning when I open it?<a className="anchor" href="#why-the-security-warning-when-i-open-it" aria-label="Link to this section">#</a></h2>
    <p>{"The builds aren't code-signed yet. Follow the "}<Link href="/docs/install-macos/">macOS</Link>{" or "}<Link href="/docs/install-windows/">Windows</Link>{" guide."}</p>
    <h2 id="does-it-work-on-linux">Does it work on Linux?<a className="anchor" href="#does-it-work-on-linux" aria-label="Link to this section">#</a></h2>
    <p>Not yet. Tauri supports Linux, so it's possible, but it hasn't been built or tested.</p>
    <h2 id="why-is-it-1-6-gb-after-setup">Why is it 1.6 GB after setup?<a className="anchor" href="#why-is-it-1-6-gb-after-setup" aria-label="Link to this section">#</a></h2>
    <p>Node.js (~222 MB), career-ops with its packages and built web UI (~800 MB), and Chromium (~586 MB). Using your own browser for PDFs saves about 586 MB.</p>
    <h2 id="how-do-i-uninstall">How do I uninstall?<a className="anchor" href="#how-do-i-uninstall" aria-label="Link to this section">#</a></h2>
    <p>{"See the uninstall section for "}<Link href="/docs/install-macos/#uninstall">macOS</Link>{" or "}<Link href="/docs/install-windows/#uninstall">Windows</Link>.</p>
    </>
  );
}
