import Link from "@/components/LocaleLink";

export const meta = {"title": "Scarica career-ops desk per macOS e Windows", "description": "Scarica career-ops desk: un DMG per Mac Apple silicon e Intel e un installer per utente da 3,3 MB per Windows 10 e 11."};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">Download</p>
        <h1 className="split"><span className="split-line"><span>Scarica l'app.</span></span><span className="split-line"><span><em>Salta la configurazione.</em></span></span></h1>
        <p className="lede" data-reveal="" style={{"--i":"2"}}>Gratuita e open source. L'installer è piccolo e l'app scarica tutto il resto durante la configurazione.</p>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap">
        <div className="dl-grid" data-stagger="">
          <article className="dl-card" data-os-card="mac">
            <span className="badge-me">Il tuo sistema</span>
            <div className="os">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.1-1.2 2.9-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.4-3.9ZM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4Z" />
              </svg>
              <h2>macOS</h2>
            </div>
            <ul>
              <li>macOS 12 Monterey o successivo</li>
              <li>Versioni per Apple silicon (serie M) e Intel</li>
              <li>DMG da trascinare in Applicazioni</li>
            </ul>
            <div className="btn-row"><a className="btn btn-brand magnetic" href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest/download/career-ops-desk-macos-apple-silicon.dmg">Apple silicon (M1+)</a>{" "}<a className="btn btn-ghost" href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest/download/career-ops-desk-macos-intel.dmg">Mac Intel</a>{" "}<Link className="btn btn-ghost" href="/docs/install-macos/">Guida all'installazione</Link></div>
          </article>
          <article className="dl-card" data-os-card="windows">
            <span className="badge-me">Il tuo sistema</span>
            <div className="os">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M3 5.1 10.4 4v7.1H3zm0 13.8 7.4 1.1v-7H3zM11.3 3.9 21 2.5v8.6h-9.7zm0 16.2 9.7 1.4v-8.6h-9.7z" />
              </svg>
              <h2>Windows</h2>
            </div>
            <ul>
              <li>Windows 10 o 11, 64 bit</li>
              <li>Installer da 3,3 MB, si installa solo per te, senza diritti di amministratore</li>
              <li>Scarica il runtime WebView2 di Microsoft se manca</li>
            </ul>
            <div className="btn-row"><a className="btn btn-brand magnetic" href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest/download/career-ops-desk-windows-x64-setup.exe">Scarica per Windows</a>{" "}<Link className="btn btn-ghost" href="/docs/install-windows/">Guida all'installazione</Link></div>
          </article>
        </div>
        <div className="callout" data-reveal="">
          <div>
            <p><strong>Anteprima iniziale.</strong>{" Gli installer non sono ancora firmati, quindi macOS e Windows mostrano un avviso la prima volta che apri l'app. Le guide all'installazione spiegano come superarlo."}</p>
            <p>{"Non sai che Mac hai? Apri il menu Apple → "}<strong>Informazioni su questo Mac</strong>{": \"Chip: Apple M…\" significa Apple silicon. Ogni file e il suo checksum SHA-256 si trovano nella "}<a href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest" rel="noopener">pagina della release</a>{", oppure puoi "}<Link href="/docs/build-from-source/">compilarla da solo</Link>.</p>
          </div>
        </div>
        <div className="section-head" style={{"marginTop":"96px"}}>
          <p className="eyebrow" data-reveal="">Dopo l'installazione</p>
          <h2 className="split"><span className="split-line"><span>Cosa scarica la configurazione</span></span></h2>
        </div>
        <div className="prose" data-reveal="">
          <table>
            <thead>
              <tr>
                <th>Elemento</th>
                <th>Dimensione</th>
                <th>Da dove proviene</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Node.js v26.15.0</td>
                <td>~222 MB</td>
                <td>nodejs.org, verificato con uno SHA-256 incorporato nell'app</td>
              </tr>
              <tr>
                <td>career-ops v1.41.0 + pacchetti</td>
                <td>~800 MB</td>
                <td>GitHub (git clone a un tag fissato) e npm</td>
              </tr>
              <tr>
                <td>Chromium per i PDF</td>
                <td>~586 MB</td>
                <td>Playwright, oppure saltato se usi il tuo Chrome, Edge o Brave</td>
              </tr>
              <tr>
                <td>git</td>
                <td>variabile</td>
                <td>Solo se manca: Command Line Tools di Apple su macOS, git-scm.com su Windows</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
    </>
  );
}
