import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({"title":"PDFs & browsers · career-ops desk docs","description":"How career-ops desk sets up PDF generation, and how to use your own Chrome, Edge or Brave instead of downloading Chromium.","path":"/docs/pdfs/","docs":true});

export default function Page() {
  return (
    <>
    <p className="eyebrow">Using it</p>
    <h1>{"PDFs & browsers"}</h1>
    <p className="lede">career-ops prints tailored CVs and cover letters to PDF with a headless browser. You can download one, or use the browser you already have.</p>
    <h2 id="option-a-download-chromium">Option A: download Chromium<a className="anchor" href="#option-a-download-chromium" aria-label="Link to this section">#</a></h2>
    <p>{"The default. The app runs "}<code>playwright install chromium</code>{" into Playwright's usual per-user cache, with a progress bar. Chromium, its headless shell and ffmpeg add up to about 586 MB."}</p>
    <h2 id="option-b-use-your-browser">Option B: use your browser<a className="anchor" href="#option-b-use-your-browser" aria-label="Link to this section">#</a></h2>
    <p>{"If Brave, Google Chrome, Microsoft Edge or Chromium is installed, the PDF browser row shows "}<strong>{"Use <browser>"}</strong>. Clicking it:</p>
    <ul>
      <li>{"writes "}<code>CAREER_OPS_BROWSER_AUTODETECT=1</code>{" to your folder's "}<code>.env</code>, career-ops' own setting for this;</li>
      <li>marks the row as ready, without downloading anything.</li>
    </ul>
    <p>{"career-ops then finds the browser itself, checking Brave, Chrome, Edge and Chromium in that order. "}<strong>Download instead</strong>{" removes the line and goes back to option A."}</p>
    <h2 id="job-sites-open-in-your-chrome">Job sites open in your Chrome<a className="anchor" href="#job-sites-open-in-your-chrome" aria-label="Link to this section">#</a></h2>
    <p>{"career-ops opens third-party job pages in your installed, auto-updated Google Chrome. The app deliberately doesn't set "}<code>PLAYWRIGHT_BROWSERS_PATH</code>, because setting it would switch that behaviour off.</p>
    <h2 id="the-pdf-helper-process">The PDF helper process<a className="anchor" href="#the-pdf-helper-process" aria-label="Link to this section">#</a></h2>
    <p>career-ops starts a small background PDF process (<code>generate-pdf.mjs --pdf-server</code>) to make repeated PDFs fast. It exits by itself after 30 idle minutes. That's career-ops' design, so on macOS you may see it briefly after quitting the app.</p>
    </>
  );
}
