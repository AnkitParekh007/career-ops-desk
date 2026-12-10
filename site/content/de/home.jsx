import Link from "@/components/LocaleLink";
import { BASE } from "@/lib/site";
import { SITE_URL, REPO, VERSION, DOWNLOADS } from "@/lib/site";
import HomeEffects from "@/components/HomeEffects";
import JsonLd from "@/components/JsonLd";

const FAQ = [
  ["Ist das die offizielle career-ops-App?", "Nein. Es ist ein unabhängiges Projekt unter MIT-Lizenz, das career-ops umhüllt, ohne es zu verändern. Es wurde den career-ops-Maintainern vorgeschlagen, und die Erlaubnis, den Namen zu verwenden, wurde angefragt."],
  ["Muss ich mich mit dem Terminal auskennen?", "Nein. Ein Terminal siehst du nur bei der KI-Anmeldung, und zwar das integrierte, das die normale Anmeldung deiner CLI für dich ausführt."],
  ["Kostet es etwas?", "Die App und career-ops sind kostenlos. career-ops nutzt eine KI-CLI für Dinge wie das Bewerten von Jobs, und diese CLI kann eigene Kosten haben. career-ops unterstützt auch kostenlose und lokale Engines."],
  ["Wohin gehen meine Daten?", "In den Ordner, den du wählst, auf deinem Computer. Die App hat keine Server, keine Konten und keine Analyse-Tools. Deine KI-CLI spricht mit ihrem eigenen Anbieter, so wie bei direkter Nutzung."],
  ["Warum warnt mich macOS oder Windows beim Öffnen?", "Die Builds sind noch nicht codesigniert, weil Signaturzertifikate Geld kosten. Die Installationsanleitungen für macOS und Windows zeigen, wie du sie sicher öffnest."],
  ["Wie groß ist es nach der Einrichtung?", "Etwa 1.6 GB: Node (~222 MB), career-ops und seine Pakete (~800 MB) und Chromium (~586 MB). Es sind etwa 1 GB, wenn du für PDFs deinen eigenen Chrome oder Edge nutzt."],
];

const LD = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "career-ops desk",
    description: "Eine kostenlose Desktop-App für macOS und Windows, die career-ops, den Open-Source-KI-Agenten für die Jobsuche, ohne Terminal installiert und ausführt.",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Jobsuche",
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

export const meta = {"title": "career-ops desk: career-ops ohne das Terminal", "description": "Eine kostenlose Desktop-App für macOS und Windows, die career-ops installiert, dich bei deinem KI-Assistenten anmeldet und career-ops in einem eigenen Fenster öffnet. Kein Terminal, keine Konfigurationsdateien."};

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
              <a className="hero-badge" href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener" data-reveal=""><b>Neu</b>{" Dem career-ops-Projekt vorgeschlagen → "}</a>
              <h1 id="hero-title" className="split"><span className="split-line"><span>career-ops,</span></span>{" "}<span className="split-line"><span>ohne das</span></span>{" "}<span className="split-line"><span>Terminal.</span></span></h1>
              <p className="lede" data-reveal="" style={{"--i":"3"}}>{" career-ops ist ein Open-Source-KI-Agent für die Jobsuche, der auf deinem eigenen Computer läuft. Für die Einrichtung musstest du bisher ein Repo klonen, Node und Playwright installieren und Befehle tippen. "}<strong>career-ops desk macht daraus ein paar Klicks.</strong></p>
              <div className="btn-row" data-reveal="" style={{"--i":"4"}}><Link className="btn btn-brand magnetic" href="/download/">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 19.5h14" />
  </svg>
{" Herunterladen "}  <span data-os-label="">kostenlos</span>
</Link>{" "}<Link className="btn btn-ghost magnetic" href="/docs/">Dokumentation lesen</Link></div>
              <ul className="hero-meta" data-reveal="" style={{"--i":"5"}}>
                <li>{"macOS & Windows"}</li>
                <li>{"Kostenlos & MIT-lizenziert"}</li>
                <li>Deine Daten bleiben auf deinem Rechner</li>
              </ul>
            </div>
            <div className="fold" data-fold="" data-reveal="scale" style={{"--i":"2"}} aria-label="Animation: Ein Terminal voller Einrichtungsbefehle klappt zu einem einfachen Einrichtungsfenster zusammen">
              <span className="fold-label a">Vorher</span>
              <span className="fold-label b">Nachher</span>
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
          <div className="scroll-cue" aria-hidden="true">Scrollen<i /></div>
        </div>
      </div>
    </section>
    <section className="marquee" aria-label="Funktioniert mit den KI-Assistenten, die career-ops unterstützt">
      <p className="marquee-label">Funktioniert mit der KI-CLI, die du schon nutzt</p>
      <div className="marquee-track" aria-hidden="true"><span>Claude Code</span><span>Codex</span><span>Gemini CLI</span><span>Kimi Code</span><span>OpenCode</span><span>GitHub Copilot CLI</span><span>Qwen CLI</span><span>Pi</span><span>Antigravity CLI</span><span>Grok Build</span>{" "}<span>Claude Code</span><span>Codex</span><span>Gemini CLI</span><span>Kimi Code</span><span>OpenCode</span><span>GitHub Copilot CLI</span><span>Qwen CLI</span><span>Pi</span><span>Antigravity CLI</span><span>Grok Build</span></div>
    </section>
    <section className="chores" aria-labelledby="chores-title">
      <div className="chores-track" data-chores-track="">
        <div className="chores-stage">
          <div className="wrap section-head" style={{"marginBottom":"0"}}>
            <p className="eyebrow">Was du dir sparst</p>
            <h2 id="chores-title" className="split"><span className="split-line"><span>{"Sechs Aufgaben. "}<em>Null</em>{" Befehle."}</span></span></h2>
          </div>
          <div className="chores-row" data-chores-row="">
            <article className="chore">
              <span className="n">01</span>
              <pre>{"brew install node@22"}</pre>
              <div>
                <h3>Das richtige Node installieren</h3>
                <p>Ein privates, per Prüfsumme verifiziertes Node, das dein System nie berührt.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">02</span>
              <pre>{"git clone … && npm install"}</pre>
              <div>
                <h3>career-ops holen</h3>
                <p>Bei einem festgelegten Release geklont, mit installierten Abhängigkeiten und gebauter Web-Oberfläche.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">03</span>
              <pre>{"npx playwright install chromium"}</pre>
              <div>
                <h3>Einen PDF-Browser einrichten</h3>
                <p>Oder den Download ganz überspringen und den Chrome, Edge oder Brave nutzen, den du schon hast.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">04</span>
              <pre>{"mkdir ~/career-data && export CAREER_OPS_ROOT=…"}</pre>
              <div>
                <h3>Festlegen, wo deine Dateien liegen</h3>
                <p>Wähle einmal einen Ordner. Updates von career-ops fassen ihn nie an.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">05</span>
              <pre>{"claude auth login"}</pre>
              <div>
                <h3>Bei deiner KI anmelden</h3>
                <p>Die eigene Anmeldung deiner CLI, in einem in die App integrierten Terminal. Deine Zugangsdaten bleiben bei der CLI.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">06</span>
              <pre>{"node web/server.mjs start"}</pre>
              <div>
                <h3>Den Server starten, jedes Mal</h3>
                <p>Die App startet ihn, zeigt ihn an und fährt ihn herunter, wenn du sie beendest.</p>
              </div>
            </article>
            <article className="chore chore-final">
              <span className="n">→</span>
              <div>
                <p className="big">Ein Fenster.</p>
                <p>Öffne die App und career-ops ist da.</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
    <section className="section" id="features" aria-labelledby="features-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Funktionen</p>
          <h2 id="features-title" className="split"><span className="split-line"><span>Eine kleine App, die</span></span><span className="split-line"><span>{"die "}<em>langweiligen</em>{" Teile erledigt."}</span></span></h2>
          <p className="lede" data-reveal="">Sie verändert keine einzige career-ops-Funktion. Sie installiert das Original, führt die eigenen Befehle von career-ops aus und öffnet die eigene Oberfläche von career-ops.</p>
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
              <h3>Ein Einrichtungsassistent statt einer README</h3>
              <p>Fünf freundliche Schritte führen dich vom frischen Download zum laufenden career-ops. Jeder Schritt zeigt, was er gerade tut, mit Fortschrittsbalken und einem Detailprotokoll, falls du neugierig bist.</p>
            </div>
            <div className="shot"><img src={`${BASE}/assets/img/setup-install.jpg`} alt="Der Installationsschritt des Einrichtungsassistenten, in dem Node.js, git, career-ops und der PDF-Browser alle bereit sind" loading="lazy" width="1400" height="841" /></div>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="16" rx="3" />
                <path d="m7 10 3 2-3 2M12 15h5" />
              </svg>
            </span>
            <h3>Anmelden ohne Terminal</h3>
            <p>„Sign in…“ öffnet die eigene Anmeldung deiner KI-CLI in der App, in einem echten Terminal (ConPTY unter Windows).</p>
            <div className="mini-term"><span className="ps">$</span>{" claude auth login"}<br /><span className="ok">✓ Signed in</span></div>
          </article>
          <article className="card span-3" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" />
                <path d="M8 12.5 11 15l5-6" />
              </svg>
            </span>
            <h3>Weiß, ob du angemeldet bist</h3>
            <p>Erkennt die KI-CLIs, die career-ops unterstützt, zeigt ihre Versionen und prüft, ob Claude Code und Codex angemeldet sind.</p>
            <div className="cli-chips"><span className="signed">Claude Code · Signed in</span><span className="signed">Codex · Signed in</span><span>Gemini CLI</span><span>OpenCode</span><span>Qwen</span><span>Copilot</span></div>
          </article>
          <article className="card span-3" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M7 3h7l5 5v13H7z" />
                <path d="M14 3v5h5M10 13h6M10 17h4" />
              </svg>
            </span>
            <h3>PDFs mit dem Browser, den du hast</h3>
            <p>career-ops druckt angepasste Lebensläufe als PDF. Ist Chrome, Edge oder Brave installiert, nutze ihn und spar dir den Download von ~280 MB, über eine Einstellung, die career-ops bereits hat.</p>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              </svg>
            </span>
            <h3>Deine Dateien, dein Ordner</h3>
            <p>Lebenslauf, Tracker, Berichte und PDFs liegen in einem Ordner, den du wählst. Sichere ihn, synchronisiere ihn, behalte ihn.</p>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <h3>Lässt nichts weiterlaufen</h3>
            <p>Beende die App, und der lokale Server geht mit. Unter Windows räumt sogar ein Absturz auf, dank eines Job Object.</p>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
                <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
              </svg>
            </span>
            <h3>Kleine, native Installer</h3>
            <p>Ein 3.3 MB großer Windows-Installer ohne Administratorrechte und ein DMG für Macs mit Apple Silicon und Intel.</p>
          </article>
        </div>
      </div>
    </section>
    <section className="section section-ink rounded-top" aria-labelledby="how-title">
      <div className="wrap">
        <div className="steps-split">
          <div className="sticky-shot">
            <div className="section-head" style={{"marginBottom":"32px"}}>
              <p className="eyebrow">So funktioniert es</p>
              <h2 id="how-title" className="split"><span className="split-line"><span>Herunterladen. Klicken.</span></span><span className="split-line"><span><em>Jobsuche.</em></span></span></h2>
              <p className="lede" data-reveal="">Beim ersten Mal etwa zehn Minuten, hauptsächlich Warten auf Downloads. Danach öffnet es sich in Sekunden.</p>
            </div>
            <img src={`${BASE}/assets/img/setup-ai.jpg`} alt="Der Schritt KI-Assistent mit einer Liste installierter KI-CLIs und Anmelde-Badges" loading="lazy" width="1400" height="841" data-reveal="scale" style={{"borderRadius":"16px","border":"1px solid var(--line)","boxShadow":"var(--shadow)"}} />
          </div>
          <div className="steps" data-steps="">
            <div className="steps-line" aria-hidden="true"><b /></div>
            <div className="step">
              <span className="step-n">1</span>
              <div>
                <h3>Die App installieren</h3>
                <p>Lade das DMG oder den Windows-Installer herunter. Unter Windows installiert er nur für dich, daher ist kein Administratorpasswort nötig.</p>
              </div>
            </div>
            <div className="step">
              <span className="step-n">2</span>
              <div>
                <h3>Auf „Install everything“ klicken</h3>
                <p>Die App lädt Node.js herunter (und prüft seine SHA-256), klont career-ops bei einem festgelegten Release, installiert dessen Pakete, baut die Web-Oberfläche und richtet einen PDF-Browser ein.</p>
                <div className="tags"><code>node v26.15.0</code><code>career-ops v1.41.0</code><code>playwright</code></div>
              </div>
            </div>
            <div className="step">
              <span className="step-n">3</span>
              <div>
                <h3>Einen Ordner für deine Dateien wählen</h3>
                <p>{"Standard ist "}<code>Documents/career-ops desk</code>. Du nutzt career-ops schon? Zeig auf deinen vorhandenen Ordner, und alles erscheint.</p>
              </div>
            </div>
            <div className="step">
              <span className="step-n">4</span>
              <div>
                <h3>Deinen KI-Assistenten wählen</h3>
                <p>{"Wähle die CLI, die career-ops nutzen soll, und melde dich bei Bedarf gleich dort an. Die Auswahl wird mit dem eigenen "}<code>remember-cli.mjs</code> von career-ops gespeichert.</p>
              </div>
            </div>
            <div className="step">
              <span className="step-n">5</span>
              <div>
                <h3>Prüfen, dann career-ops öffnen</h3>
                <p>{"Das eigene "}<code>doctor.mjs</code>{" von career-ops läuft und zeigt eine gut lesbare Checkliste. Dann öffnet sich career-ops im Fenster, bereit für deinen Lebenslauf."}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="section section-ink rounded-bottom" style={{"paddingTop":"0"}} aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="section-head center">
          <p className="eyebrow">In der App</p>
          <h2 id="gallery-title" className="split"><span className="split-line"><span>{"Das echte career-ops, "}<em>in einem echten Fenster.</em></span></span></h2>
        </div>
        <div className="gallery" data-gallery="">
          <figure>
            <img src={`${BASE}/assets/img/setup-install.jpg`} alt="Einrichtungsassistent: Installationsschritt" loading="lazy" width="1400" height="841" />
            <figcaption>Einrichtung</figcaption>
          </figure>
          <figure>
            <img src={`${BASE}/assets/img/setup-ai.jpg`} alt="Einrichtungsassistent: Schritt KI-Assistent" loading="lazy" width="1400" height="841" />
            <figcaption>KI-Assistent</figcaption>
          </figure>
          <figure>
            <img src={`${BASE}/assets/img/main.jpg`} alt="Die eigene Weboberfläche von career-ops, die im Fenster von career-ops desk läuft" loading="lazy" width="1400" height="841" />
            <figcaption>career-ops</figcaption>
          </figure>
        </div>
      </div>
    </section>
    <section className="section" aria-labelledby="arch-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Unter der Haube</p>
          <h2 id="arch-title" className="split"><span className="split-line"><span>Eine dünne Hülle um</span></span><span className="split-line"><span><em>das Original.</em></span></span></h2>
          <p className="lede" data-reveal="">{"Tauri 2 und etwa 1,900 Zeilen Rust und HTML. Die Einrichtungsseite spricht mit einem Rust-Kern, der career-ops unverändert installiert und auf "}<code>127.0.0.1</code> ausführt.</p>
        </div>
        <svg className="arch" viewBox="0 0 960 400" role="img" aria-label="Architektur: Einrichtungsseite und Rust-Kern innerhalb der App; career-ops-Engine als lokaler Server; dein Datenordner, KI-CLIs und Browser außerhalb.">
          <rect className="group node" x="10" y="20" width="370" height="360" rx="22" />
          <text className="glabel node" x="32" y="48">career-ops desk</text>
          <rect className="group node" x="560" y="20" width="390" height="230" rx="22" />
          <text className="glabel node" x="582" y="48">career-ops (unverändert)</text>
          <path className="wire" data-draw="" d="M195 130 V190" />
          <path className="flow" d="M380 230 C 470 230, 470 140, 580 140" />
          <path className="flow" d="M380 290 C 470 290, 470 330, 580 330" />
          <path className="flow" d="M755 180 V 270" />
          <path className="flow" d="M890 180 C 920 220, 920 300, 880 320" />
          <path className="wire" data-draw="" d="M330 70 C 460 40, 560 70, 600 95" />
          <g className="node">
            <rect className="box soft" x="40" y="72" width="310" height="58" rx="14" />
            <text x="62" y="98">Einrichtungsseite</text>
            <text className="t-small" x="62" y="116">index.html · vanilla JS · xterm.js</text>
          </g>
          <g className="node">
            <rect className="box brand" x="40" y="190" width="310" height="160" rx="16" />
            <text className="on-brand" x="62" y="218">Rust-Kern (Tauri 2)</text>
            <text className="t-small" x="62" y="244" style={{"fill":"var(--on-brand)","opacity":".8"}}>{"provision · installieren & erkennen"}</text>
            <text className="t-small" x="62" y="264" style={{"fill":"var(--on-brand)","opacity":".8"}}>{"engine · Server starten & stoppen"}</text>
            <text className="t-small" x="62" y="284" style={{"fill":"var(--on-brand)","opacity":".8"}}>pty · Anmeldeterminal</text>
            <text className="t-small" x="62" y="304" style={{"fill":"var(--on-brand)","opacity":".8"}}>proc · Logs, PATH, Job Object</text>
            <text className="t-small" x="62" y="324" style={{"fill":"var(--on-brand)","opacity":".8"}}>settings · settings.json</text>
          </g>
          <text className="t-small node" x="205" y="166">IPC</text>
          <g className="node">
            <rect className="box" x="590" y="80" width="330" height="100" rx="14" />
            <text x="612" y="108">web/server.mjs</text>
            <text className="t-small" x="612" y="128">eigene UI von career-ops auf 127.0.0.1:port</text>
            <text className="t-small" x="612" y="148">doctor.mjs · remember-cli.mjs</text>
            <text className="t-small" x="612" y="166">generate-pdf.mjs · …</text>
          </g>
          <g className="node">
            <rect className="box" x="590" y="270" width="160" height="100" rx="14" />
            <text x="610" y="300">Dein Ordner</text>
            <text className="t-small" x="610" y="320">CAREER_OPS_ROOT</text>
            <text className="t-small" x="610" y="338">cv.md · data/ ·</text>
            <text className="t-small" x="610" y="354">reports/ · output/</text>
          </g>
          <g className="node">
            <rect className="box" x="770" y="270" width="160" height="100" rx="14" />
            <text x="790" y="300">KI-CLI + Browser</text>
            <text className="t-small" x="790" y="320">claude · codex · …</text>
            <text className="t-small" x="790" y="338">Chromium oder dein</text>
            <text className="t-small" x="790" y="354">Chrome / Edge</text>
          </g>
          <text className="t-small node" x="440" y="62">WebView zeigt</text>
          <text className="t-small node" x="430" y="174">spawn + watchdog</text>
          <text className="t-small node" x="430" y="322">PTY / ConPTY</text>
        </svg>
        <p data-reveal="" style={{"marginTop":"28px"}}><Link className="btn btn-ghost" href="/docs/architecture/">Architektur-Doku lesen →</Link></p>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}} aria-labelledby="local-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Lokal zuerst, wie career-ops</p>
          <h2 id="local-title" className="split"><span className="split-line"><span>Nichts gehostet.</span></span><span className="split-line"><span><em>Nichts, wofür du dich anmelden musst.</em></span></span></h2>
        </div>
        <div className="stats" data-stagger="">
          <div className="stat"><b data-count="0">0</b><span>Konten, die du anlegen musst. Melde dich bei der KI-CLI an, für die du ohnehin zahlst, oder nutze eine kostenlose.</span></div>
          <div className="stat"><b>127.0.0.1</b><span>Die einzige Adresse, auf der der Server lauscht: dein eigener Rechner.</span></div>
          <div className="stat"><b data-count="3.3" data-suffix=" MB">3.3 MB</b><span>für den Windows-Installer. Alles andere wird bei der Einrichtung heruntergeladen.</span></div>
          <div className="stat"><b data-count="0">0</b><span>career-ops-Dateien verändert. Es führt career-ops genau so aus, wie es veröffentlicht wurde.</span></div>
        </div>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}} aria-labelledby="faq-title">
      <div className="wrap" style={{"maxWidth":"900px"}}>
        <div className="section-head">
          <p className="eyebrow">Fragen</p>
          <h2 id="faq-title" className="split"><span className="split-line"><span>Häufig gestellte Fragen.</span></span></h2>
        </div>
        <div className="faq" data-stagger="">
          <details>
            <summary>Ist das die offizielle career-ops-App?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>{"Nein. Es ist ein unabhängiges Projekt unter MIT-Lizenz, das career-ops umhüllt, ohne es zu verändern. Es wurde "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">den career-ops-Maintainern vorgeschlagen</a>, und die Erlaubnis, den Namen zu verwenden, wurde angefragt.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Muss ich mich mit dem Terminal auskennen?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>Nein. Ein Terminal siehst du nur bei der KI-Anmeldung, und zwar das integrierte, das die normale Anmeldung deiner CLI für dich ausführt.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Kostet es etwas?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>Die App und career-ops sind kostenlos. career-ops nutzt eine KI-CLI für Dinge wie das Bewerten von Jobs, und diese CLI kann eigene Kosten haben. career-ops unterstützt auch kostenlose und lokale Engines.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Wohin gehen meine Daten?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>In den Ordner, den du wählst, auf deinem Computer. Die App hat keine Server, keine Konten und keine Analyse-Tools. Deine KI-CLI spricht mit ihrem eigenen Anbieter, so wie bei direkter Nutzung.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Warum warnt mich macOS oder Windows beim Öffnen?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>{"Die Builds sind noch nicht codesigniert, weil Signaturzertifikate Geld kosten. Die Installationsanleitungen für "}<Link href="/docs/install-macos/">macOS</Link>{" und "}<Link href="/docs/install-windows/">Windows</Link>{" zeigen, wie du sie sicher öffnest."}</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Wie groß ist es nach der Einrichtung?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>Etwa 1.6 GB: Node (~222 MB), career-ops und seine Pakete (~800 MB) und Chromium (~586 MB). Es sind etwa 1 GB, wenn du für PDFs deinen eigenen Chrome oder Edge nutzt.</p>
              </div>
            </div>
          </details>
        </div>
        <p data-reveal="" style={{"marginTop":"28px"}}><Link href="/docs/faq/">Weitere Antworten in der FAQ →</Link></p>
      </div>
    </section>
    <section className="section cta" aria-labelledby="cta-title">
      <div className="cta-orbit" aria-hidden="true"><span style={{"--s":"520"}} /><span style={{"--s":"760"}} /><span style={{"--s":"1020"}} /></div>
      <div className="wrap">
        <p className="eyebrow" style={{"justifyContent":"center"}}>Bereit, wenn du es bist</p>
        <h2 id="cta-title" className="split"><span className="split-line"><span>Schluss mit Tippen.</span></span><span className="split-line"><span><em>Fang an, dich zu bewerben.</em></span></span></h2>
        <div className="btn-row" data-reveal=""><Link className="btn btn-brand magnetic" href="/download/">{"Herunterladen "}<span data-os-label="">kostenlos</span></Link>{" "}<a className="btn btn-ghost magnetic" href="https://github.com/AnkitParekh007/career-ops-desk" rel="noopener">
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
{" Auf GitHub mit einem Stern markieren "}</a></div>
      </div>
    </section>
    </>
  );
}
