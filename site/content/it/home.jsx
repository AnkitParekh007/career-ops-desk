import Link from "@/components/LocaleLink";
import { BASE } from "@/lib/site";
import { SITE_URL, REPO, VERSION, DOWNLOADS } from "@/lib/site";
import HomeEffects from "@/components/HomeEffects";
import JsonLd from "@/components/JsonLd";

const FAQ = [
  ["È l'app ufficiale di career-ops?", "No. È un progetto indipendente, con licenza MIT, che racchiude career-ops senza modificarlo. È stato proposto ai maintainer di career-ops ed è stata richiesta l'autorizzazione a usare il nome."],
  ["Devo saper usare un terminale?", "No. L'unica volta in cui vedrai un terminale è quello integrato durante l'accesso all'IA, e per te esegue il normale login della tua CLI."],
  ["Ha dei costi?", "L'app e career-ops sono gratuiti. career-ops usa una CLI di IA per attività come valutare le offerte, e quella CLI può avere costi propri. career-ops supporta anche motori gratuiti e locali."],
  ["Dove finiscono i miei dati?", "Nella cartella che scegli, sul tuo computer. L'app non ha server, account né analytics. La tua CLI di IA comunica con il proprio provider, come fa quando la usi direttamente."],
  ["Perché macOS o Windows mi avvisano quando la apro?", "Le build non sono ancora firmate, perché i certificati di firma costano. Le guide all'installazione per macOS e Windows mostrano come aprirla in sicurezza."],
  ["Quanto spazio occupa una volta configurata?", "Circa 1,6 GB: Node (~222 MB), career-ops e i suoi pacchetti (~800 MB) e Chromium (~586 MB). Circa 1 GB se usi il tuo Chrome o Edge per i PDF."],
];

const LD = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "career-ops desk",
    description: "Un'app desktop gratuita per macOS e Windows che installa ed esegue career-ops, l'agente IA open source per la ricerca del lavoro, senza il terminale.",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Ricerca del lavoro",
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

export const meta = {"title": "career-ops desk: career-ops senza il terminale", "description": "Un'app desktop gratuita per macOS e Windows che installa career-ops, ti fa accedere al tuo assistente IA e apre career-ops in una finestra tutta sua. Niente terminale, niente file di configurazione."};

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
              <a className="hero-badge" href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener" data-reveal=""><b>Novità</b>{" Proposta al progetto career-ops → "}</a>
              <h1 id="hero-title" className="split"><span className="split-line"><span>career-ops,</span></span>{" "}<span className="split-line"><span>senza</span></span>{" "}<span className="split-line"><span>terminale.</span></span></h1>
              <p className="lede" data-reveal="" style={{"--i":"3"}}>{" career-ops è un agente IA open source per la ricerca del lavoro che gira sul tuo computer. Per configurarlo prima dovevi clonare un repository, installare Node e Playwright e digitare comandi. "}<strong>career-ops desk trasforma tutto questo in pochi clic.</strong></p>
              <div className="btn-row" data-reveal="" style={{"--i":"4"}}><Link className="btn btn-brand magnetic" href="/download/">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 19.5h14" />
  </svg>
{" Scarica "}  <span data-os-label="">gratis</span>
</Link>{" "}<Link className="btn btn-ghost magnetic" href="/docs/">Leggi la documentazione</Link></div>
              <ul className="hero-meta" data-reveal="" style={{"--i":"5"}}>
                <li>{"macOS e Windows"}</li>
                <li>{"Gratuita e con licenza MIT"}</li>
                <li>I tuoi dati restano sul tuo computer</li>
              </ul>
            </div>
            <div className="fold" data-fold="" data-reveal="scale" style={{"--i":"2"}} aria-label="Animazione: un terminale pieno di comandi di configurazione si ripiega in una semplice finestra di configurazione">
              <span className="fold-label a">Prima</span>
              <span className="fold-label b">Dopo</span>
              <div className="win term" aria-hidden="true">
                <div className="win-bar"><i /><i /><i /><span>~/career-ops: zsh</span></div>
                <div className="term-body"><span className="tl"><span className="ps">{"$ "}</span><span className="c">git clone github.com/career-ops-hq/career-ops</span></span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">{"cd career-ops && npm install"}</span></span>{" "}<span className="tl out">added 1,284 packages in 48s</span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">{"npm --prefix web ci && npm --prefix web run build"}</span></span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">npx playwright install chromium</span></span>{" "}<span className="tl out">Download di Chromium 140 MiB ▓▓▓▓▓▓▓░░░ 71%</span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">claude auth login</span></span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">node remember-cli.mjs claude</span></span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">node doctor.mjs</span></span>{" "}<span className="tl err">✗ node: comando non trovato</span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="caret" /></span></div>
              </div>
              <div className="win appwin" aria-hidden="true">
                <div className="win-bar"><i /><i /><i /><span>career-ops desk</span></div>
                <div className="app-inner">
                  <div className="app-side">
                    <div className="app-logo"><img src={`${BASE}/assets/img/icon.svg`} alt="" />career-ops desk</div>
                    <div className="app-step"><span className="dot" />Benvenuto</div>
                    <div className="app-step"><span className="dot" />Installazione</div>
                    <div className="app-step"><span className="dot" />I tuoi file</div>
                    <div className="app-step"><span className="dot" />Assistente IA</div>
                    <div className="app-step"><span className="dot" />Controllo</div>
                  </div>
                  <div className="app-main">
                    <h4>Installazione</h4>
                    <p>career-ops desk li scarica nella propria cartella. Nient'altro sul tuo computer cambia.</p>
                    <div className="app-list">
                      <div className="app-row">
                        <div>
Node.js                          <small>v26.15.0 · checksum verificato</small>
                          <div className="bar"><b /></div>
                        </div>
                        <span className="pill">In attesa</span>
                      </div>
                      <div className="app-row">
                        <div>
git                          <small>trovato su questo computer</small>
                          <div className="bar"><b /></div>
                        </div>
                        <span className="pill">In attesa</span>
                      </div>
                      <div className="app-row">
                        <div>
career-ops                          <small>v1.41.0</small>
                          <div className="bar"><b /></div>
                        </div>
                        <span className="pill">In attesa</span>
                      </div>
                      <div className="app-row">
                        <div>
Browser per i PDF                          <small>usa il tuo Chrome</small>
                          <div className="bar"><b /></div>
                        </div>
                        <span className="pill">In attesa</span>
                      </div>
                    </div>
                    <span className="app-cta">Apri career-ops →</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="scroll-cue" aria-hidden="true">Scorri<i /></div>
        </div>
      </div>
    </section>
    <section className="marquee" aria-label="Funziona con gli assistenti IA supportati da career-ops">
      <p className="marquee-label">Funziona con la CLI di IA che usi già</p>
      <div className="marquee-track" aria-hidden="true"><span>Claude Code</span><span>Codex</span><span>Gemini CLI</span><span>Kimi Code</span><span>OpenCode</span><span>GitHub Copilot CLI</span><span>Qwen CLI</span><span>Pi</span><span>Antigravity CLI</span><span>Grok Build</span>{" "}<span>Claude Code</span><span>Codex</span><span>Gemini CLI</span><span>Kimi Code</span><span>OpenCode</span><span>GitHub Copilot CLI</span><span>Qwen CLI</span><span>Pi</span><span>Antigravity CLI</span><span>Grok Build</span></div>
    </section>
    <section className="chores" aria-labelledby="chores-title">
      <div className="chores-track" data-chores-track="">
        <div className="chores-stage">
          <div className="wrap section-head" style={{"marginBottom":"0"}}>
            <p className="eyebrow">Cosa ti risparmi</p>
            <h2 id="chores-title" className="split"><span className="split-line"><span>{"Sei faccende. "}<em>Zero</em>{" comandi."}</span></span></h2>
          </div>
          <div className="chores-row" data-chores-row="">
            <article className="chore">
              <span className="n">01</span>
              <pre>{"brew install node@22"}</pre>
              <div>
                <h3>Installare il Node giusto</h3>
                <p>Un Node privato, verificato con checksum, che non tocca mai il tuo sistema.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">02</span>
              <pre>{"git clone … && npm install"}</pre>
              <div>
                <h3>Ottenere career-ops</h3>
                <p>Clonato a una release fissata, con le dipendenze installate e l'interfaccia web compilata.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">03</span>
              <pre>{"npx playwright install chromium"}</pre>
              <div>
                <h3>Configurare un browser per i PDF</h3>
                <p>Oppure salta del tutto il download e usa il Chrome, Edge o Brave che hai già.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">04</span>
              <pre>{"mkdir ~/career-data && export CAREER_OPS_ROOT=…"}</pre>
              <div>
                <h3>Scegliere dove vivono i tuoi file</h3>
                <p>Scegli una cartella una volta sola. Gli aggiornamenti di career-ops non la toccano mai.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">05</span>
              <pre>{"claude auth login"}</pre>
              <div>
                <h3>Accedere alla tua IA</h3>
                <p>L'accesso della tua CLI, in un terminale integrato nell'app. Le tue credenziali restano alla CLI.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">06</span>
              <pre>{"node web/server.mjs start"}</pre>
              <div>
                <h3>Avviare il server, ogni volta</h3>
                <p>L'app lo avvia, lo mostra e lo chiude quando esci.</p>
              </div>
            </article>
            <article className="chore chore-final">
              <span className="n">→</span>
              <div>
                <p className="big">Una sola finestra.</p>
                <p>Apri l'app e career-ops è lì.</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
    <section className="section" id="features" aria-labelledby="features-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Funzionalità</p>
          <h2 id="features-title" className="split"><span className="split-line"><span>Una piccola app che</span></span><span className="split-line"><span>{"si occupa delle parti "}<em>noiose.</em></span></span></h2>
          <p className="lede" data-reveal="">Non cambia nemmeno una funzione di career-ops. Installa quello vero, esegue i comandi di career-ops e apre l'interfaccia di career-ops.</p>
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
              <h3>Una procedura guidata, non un README</h3>
              <p>Cinque semplici passaggi ti portano da un download appena fatto a career-ops in esecuzione. Ogni passaggio mostra cosa sta facendo, con barre di avanzamento e un log dei dettagli se sei curioso.</p>
            </div>
            <div className="shot"><img src={`${BASE}/assets/img/setup-install.jpg`} alt="Il passaggio Install della procedura guidata, con Node.js, git, career-ops e il browser per i PDF tutti pronti" loading="lazy" width="1400" height="841" /></div>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="16" rx="3" />
                <path d="m7 10 3 2-3 2M12 15h5" />
              </svg>
            </span>
            <h3>Accedi senza un terminale</h3>
            <p>"Sign in…" apre il login della tua CLI di IA dentro l'app, su un vero terminale (ConPTY su Windows).</p>
            <div className="mini-term"><span className="ps">$</span>{" claude auth login"}<br /><span className="ok">✓ Accesso effettuato</span></div>
          </article>
          <article className="card span-3" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" />
                <path d="M8 12.5 11 15l5-6" />
              </svg>
            </span>
            <h3>Sa se hai effettuato l'accesso</h3>
            <p>Rileva le CLI di IA supportate da career-ops, mostra le loro versioni e controlla se Claude Code e Codex hanno effettuato l'accesso.</p>
            <div className="cli-chips"><span className="signed">Claude Code · Accesso effettuato</span><span className="signed">Codex · Accesso effettuato</span><span>Gemini CLI</span><span>OpenCode</span><span>Qwen</span><span>Copilot</span></div>
          </article>
          <article className="card span-3" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M7 3h7l5 5v13H7z" />
                <path d="M14 3v5h5M10 13h6M10 17h4" />
              </svg>
            </span>
            <h3>PDF con il browser che hai</h3>
            <p>career-ops stampa in PDF i CV personalizzati. Se Chrome, Edge o Brave è installato, usalo e salta il download da ~280 MB, grazie a un'impostazione che career-ops ha già.</p>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              </svg>
            </span>
            <h3>I tuoi file, la tua cartella</h3>
            <p>CV, tracker, report e PDF vivono in un'unica cartella che scegli tu. Falla in backup, sincronizzala, tienila.</p>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <h3>Non lascia nulla in esecuzione</h3>
            <p>Chiudi l'app e il server locale si ferma con lei. Su Windows, anche un crash viene ripulito grazie a un Job Object.</p>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
                <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
              </svg>
            </span>
            <h3>Installer piccoli e nativi</h3>
            <p>Un installer Windows da 3,3 MB che non richiede diritti di amministratore e un DMG per Mac Apple silicon e Intel.</p>
          </article>
        </div>
      </div>
    </section>
    <section className="section section-ink rounded-top" aria-labelledby="how-title">
      <div className="wrap">
        <div className="steps-split">
          <div className="sticky-shot">
            <div className="section-head" style={{"marginBottom":"32px"}}>
              <p className="eyebrow">Come funziona</p>
              <h2 id="how-title" className="split"><span className="split-line"><span>Scarica. Clicca.</span></span><span className="split-line"><span><em>Cerca lavoro.</em></span></span></h2>
              <p className="lede" data-reveal="">Circa dieci minuti la prima volta, soprattutto in attesa dei download. Poi si apre in pochi secondi.</p>
            </div>
            <img src={`${BASE}/assets/img/setup-ai.jpg`} alt="Il passaggio dell'assistente IA con l'elenco delle CLI di IA installate e i badge di accesso effettuato" loading="lazy" width="1400" height="841" data-reveal="scale" style={{"borderRadius":"16px","border":"1px solid var(--line)","boxShadow":"var(--shadow)"}} />
          </div>
          <div className="steps" data-steps="">
            <div className="steps-line" aria-hidden="true"><b /></div>
            <div className="step">
              <span className="step-n">1</span>
              <div>
                <h3>Installa l'app</h3>
                <p>Scarica il DMG o l'installer per Windows. Su Windows si installa solo per te, quindi non serve la password di amministratore.</p>
              </div>
            </div>
            <div className="step">
              <span className="step-n">2</span>
              <div>
                <h3>Fai clic su "Install everything"</h3>
                <p>L'app scarica Node.js (verificandone lo SHA-256), clona career-ops a una release fissata, installa i suoi pacchetti, compila l'interfaccia web e configura un browser per i PDF.</p>
                <div className="tags"><code>node v26.15.0</code><code>career-ops v1.41.0</code><code>playwright</code></div>
              </div>
            </div>
            <div className="step">
              <span className="step-n">3</span>
              <div>
                <h3>Scegli una cartella per i tuoi file</h3>
                <p>{"Quella predefinita è "}<code>Documents/career-ops desk</code>. Usi già career-ops? Indica la tua cartella esistente e tutto compare.</p>
              </div>
            </div>
            <div className="step">
              <span className="step-n">4</span>
              <div>
                <h3>Scegli il tuo assistente IA</h3>
                <p>{"Scegli la CLI che vuoi far usare a career-ops e, se serve, accedi direttamente da lì. La scelta viene salvata con "}<code>remember-cli.mjs</code> di career-ops.</p>
              </div>
            </div>
            <div className="step">
              <span className="step-n">5</span>
              <div>
                <h3>Controlla, poi apri career-ops</h3>
                <p>{"Viene eseguito "}<code>doctor.mjs</code>{" di career-ops, che mostra un elenco di controllo leggibile. Poi career-ops si apre nella finestra, pronto per il tuo CV."}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="section section-ink rounded-bottom" style={{"paddingTop":"0"}} aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="section-head center">
          <p className="eyebrow">Dentro l'app</p>
          <h2 id="gallery-title" className="split"><span className="split-line"><span>{"Il vero career-ops, "}<em>in una vera finestra.</em></span></span></h2>
        </div>
        <div className="gallery" data-gallery="">
          <figure>
            <img src={`${BASE}/assets/img/setup-install.jpg`} alt="Procedura guidata: passaggio Install" loading="lazy" width="1400" height="841" />
            <figcaption>Configurazione</figcaption>
          </figure>
          <figure>
            <img src={`${BASE}/assets/img/setup-ai.jpg`} alt="Procedura guidata: passaggio Assistente IA" loading="lazy" width="1400" height="841" />
            <figcaption>Assistente IA</figcaption>
          </figure>
          <figure>
            <img src={`${BASE}/assets/img/main.jpg`} alt="L'interfaccia web di career-ops in esecuzione dentro la finestra di career-ops desk" loading="lazy" width="1400" height="841" />
            <figcaption>career-ops</figcaption>
          </figure>
        </div>
      </div>
    </section>
    <section className="section" aria-labelledby="arch-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Sotto il cofano</p>
          <h2 id="arch-title" className="split"><span className="split-line"><span>Un sottile involucro attorno</span></span><span className="split-line"><span><em>alla cosa vera.</em></span></span></h2>
          <p className="lede" data-reveal="">{"Tauri 2 e circa 1.900 righe di Rust e HTML. La pagina di configurazione dialoga con un core Rust, che installa ed esegue career-ops, senza modifiche, su "}<code>127.0.0.1</code>.</p>
        </div>
        <svg className="arch" viewBox="0 0 960 400" role="img" aria-label="Architettura: pagina di configurazione e core Rust dentro l'app; il motore career-ops come server locale; la tua cartella dati, le CLI di IA e il browser all'esterno.">
          <rect className="group node" x="10" y="20" width="370" height="360" rx="22" />
          <text className="glabel node" x="32" y="48">career-ops desk</text>
          <rect className="group node" x="560" y="20" width="390" height="230" rx="22" />
          <text className="glabel node" x="582" y="48">career-ops (non modificato)</text>
          <path className="wire" data-draw="" d="M195 130 V190" />
          <path className="flow" d="M380 230 C 470 230, 470 140, 580 140" />
          <path className="flow" d="M380 290 C 470 290, 470 330, 580 330" />
          <path className="flow" d="M755 180 V 270" />
          <path className="flow" d="M890 180 C 920 220, 920 300, 880 320" />
          <path className="wire" data-draw="" d="M330 70 C 460 40, 560 70, 600 95" />
          <g className="node">
            <rect className="box soft" x="40" y="72" width="310" height="58" rx="14" />
            <text x="62" y="98">Pagina di configurazione</text>
            <text className="t-small" x="62" y="116">index.html · JS puro · xterm.js</text>
          </g>
          <g className="node">
            <rect className="box brand" x="40" y="190" width="310" height="160" rx="16" />
            <text className="on-brand" x="62" y="218">Rust core (Tauri 2)</text>
            <text className="t-small" x="62" y="244" style={{"fill":"var(--on-brand)","opacity":".8"}}>{"provision · installa e rileva"}</text>
            <text className="t-small" x="62" y="264" style={{"fill":"var(--on-brand)","opacity":".8"}}>{"engine · avvia e ferma il server"}</text>
            <text className="t-small" x="62" y="284" style={{"fill":"var(--on-brand)","opacity":".8"}}>pty · terminale di accesso</text>
            <text className="t-small" x="62" y="304" style={{"fill":"var(--on-brand)","opacity":".8"}}>proc · log, PATH, Job Object</text>
            <text className="t-small" x="62" y="324" style={{"fill":"var(--on-brand)","opacity":".8"}}>settings · settings.json</text>
          </g>
          <text className="t-small node" x="205" y="166">IPC</text>
          <g className="node">
            <rect className="box" x="590" y="80" width="330" height="100" rx="14" />
            <text x="612" y="108">web/server.mjs</text>
            <text className="t-small" x="612" y="128">UI di career-ops su 127.0.0.1:port</text>
            <text className="t-small" x="612" y="148">doctor.mjs · remember-cli.mjs</text>
            <text className="t-small" x="612" y="166">generate-pdf.mjs · …</text>
          </g>
          <g className="node">
            <rect className="box" x="590" y="270" width="160" height="100" rx="14" />
            <text x="610" y="300">La tua cartella</text>
            <text className="t-small" x="610" y="320">CAREER_OPS_ROOT</text>
            <text className="t-small" x="610" y="338">cv.md · data/ ·</text>
            <text className="t-small" x="610" y="354">reports/ · output/</text>
          </g>
          <g className="node">
            <rect className="box" x="770" y="270" width="160" height="100" rx="14" />
            <text x="790" y="300">CLI di IA + browser</text>
            <text className="t-small" x="790" y="320">claude · codex · …</text>
            <text className="t-small" x="790" y="338">Chromium o il tuo</text>
            <text className="t-small" x="790" y="354">Chrome / Edge</text>
          </g>
          <text className="t-small node" x="440" y="62">la WebView mostra</text>
          <text className="t-small node" x="430" y="174">avvio + watchdog</text>
          <text className="t-small node" x="430" y="322">PTY / ConPTY</text>
        </svg>
        <p data-reveal="" style={{"marginTop":"28px"}}><Link className="btn btn-ghost" href="/docs/architecture/">Leggi la documentazione sull'architettura →</Link></p>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}} aria-labelledby="local-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Local-first, come career-ops</p>
          <h2 id="local-title" className="split"><span className="split-line"><span>Niente ospitato online.</span></span><span className="split-line"><span><em>Niente a cui iscriversi.</em></span></span></h2>
        </div>
        <div className="stats" data-stagger="">
          <div className="stat"><b data-count="0">0</b><span>account da creare. Accedi alla CLI di IA che già paghi, oppure usane una gratuita.</span></div>
          <div className="stat"><b>127.0.0.1</b><span>L'unico indirizzo su cui il server è in ascolto: il tuo computer.</span></div>
          <div className="stat"><b data-count="3.3" data-suffix=" MB">3.3 MB</b><span>per l'installer di Windows. Tutto il resto si scarica durante la configurazione.</span></div>
          <div className="stat"><b data-count="0">0</b><span>file di career-ops modificati. Esegue career-ops esattamente come rilasciato.</span></div>
        </div>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}} aria-labelledby="faq-title">
      <div className="wrap" style={{"maxWidth":"900px"}}>
        <div className="section-head">
          <p className="eyebrow">Domande</p>
          <h2 id="faq-title" className="split"><span className="split-line"><span>Domande frequenti.</span></span></h2>
        </div>
        <div className="faq" data-stagger="">
          <details>
            <summary>È l'app ufficiale di career-ops?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>{"No. È un progetto indipendente, con licenza MIT, che racchiude career-ops senza modificarlo. È stato "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">proposto ai maintainer di career-ops</a>, ed è stata richiesta l'autorizzazione a usare il nome.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Devo saper usare un terminale?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>No. L'unica volta in cui vedrai un terminale è quello integrato durante l'accesso all'IA, e per te esegue il normale login della tua CLI.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Ha dei costi?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>L'app e career-ops sono gratuiti. career-ops usa una CLI di IA per attività come valutare le offerte, e quella CLI può avere costi propri. career-ops supporta anche motori gratuiti e locali.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Dove finiscono i miei dati?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>Nella cartella che scegli, sul tuo computer. L'app non ha server, account né analytics. La tua CLI di IA comunica con il proprio provider, come fa quando la usi direttamente.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Perché macOS o Windows mi avvisano quando la apro?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>{"Le build non sono ancora firmate, perché i certificati di firma costano. Le guide all'installazione per "}<Link href="/docs/install-macos/">macOS</Link>{" e "}<Link href="/docs/install-windows/">Windows</Link>{" mostrano come aprirla in sicurezza."}</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Quanto spazio occupa una volta configurata?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>Circa 1,6 GB: Node (~222 MB), career-ops e i suoi pacchetti (~800 MB) e Chromium (~586 MB). Circa 1 GB se usi il tuo Chrome o Edge per i PDF.</p>
              </div>
            </div>
          </details>
        </div>
        <p data-reveal="" style={{"marginTop":"28px"}}><Link href="/docs/faq/">Altre risposte nelle FAQ →</Link></p>
      </div>
    </section>
    <section className="section cta" aria-labelledby="cta-title">
      <div className="cta-orbit" aria-hidden="true"><span style={{"--s":"520"}} /><span style={{"--s":"760"}} /><span style={{"--s":"1020"}} /></div>
      <div className="wrap">
        <p className="eyebrow" style={{"justifyContent":"center"}}>Pronto quando lo sei tu</p>
        <h2 id="cta-title" className="split"><span className="split-line"><span>Smetti di digitare.</span></span><span className="split-line"><span><em>Inizia a candidarti.</em></span></span></h2>
        <div className="btn-row" data-reveal=""><Link className="btn btn-brand magnetic" href="/download/">{"Scarica "}<span data-os-label="">gratis</span></Link>{" "}<a className="btn btn-ghost magnetic" href="https://github.com/AnkitParekh007/career-ops-desk" rel="noopener">
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
{" Metti una stella su GitHub "}</a></div>
      </div>
    </section>
    </>
  );
}
