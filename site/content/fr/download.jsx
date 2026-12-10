import Link from "@/components/LocaleLink";

export const meta = {"title": "Télécharger career-ops desk pour macOS et Windows", "description": "Téléchargez career-ops desk : un DMG pour les Mac Apple silicon et Intel, et un installateur par utilisateur de 3,3 Mo pour Windows 10 et 11."};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">Télécharger</p>
        <h1 className="split"><span className="split-line"><span>Prenez l'application.</span></span><span className="split-line"><span><em>Oubliez la configuration.</em></span></span></h1>
        <p className="lede" data-reveal="" style={{"--i":"2"}}>Gratuit et open source. L'installateur est léger, et l'application télécharge tout le reste dont elle a besoin pendant la configuration.</p>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap">
        <div className="dl-grid" data-stagger="">
          <article className="dl-card" data-os-card="mac">
            <span className="badge-me">Votre système</span>
            <div className="os">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.1-1.2 2.9-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.4-3.9ZM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4Z" />
              </svg>
              <h2>macOS</h2>
            </div>
            <ul>
              <li>macOS 12 Monterey ou version ultérieure</li>
              <li>Versions Apple silicon (série M) et Intel</li>
              <li>DMG à glisser dans Applications</li>
            </ul>
            <div className="btn-row"><a className="btn btn-brand magnetic" href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest/download/career-ops-desk-macos-apple-silicon.dmg">Apple silicon (M1+)</a>{" "}<a className="btn btn-ghost" href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest/download/career-ops-desk-macos-intel.dmg">Mac Intel</a>{" "}<Link className="btn btn-ghost" href="/docs/install-macos/">Guide d'installation</Link></div>
          </article>
          <article className="dl-card" data-os-card="windows">
            <span className="badge-me">Votre système</span>
            <div className="os">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M3 5.1 10.4 4v7.1H3zm0 13.8 7.4 1.1v-7H3zM11.3 3.9 21 2.5v8.6h-9.7zm0 16.2 9.7 1.4v-8.6h-9.7z" />
              </svg>
              <h2>Windows</h2>
            </div>
            <ul>
              <li>Windows 10 ou 11, 64 bits</li>
              <li>Installateur de 3,3 Mo, installé pour vous seul, sans droits administrateur</li>
              <li>Récupère le runtime WebView2 de Microsoft s'il est absent</li>
            </ul>
            <div className="btn-row"><a className="btn btn-brand magnetic" href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest/download/career-ops-desk-windows-x64-setup.exe">Télécharger pour Windows</a>{" "}<Link className="btn btn-ghost" href="/docs/install-windows/">Guide d'installation</Link></div>
          </article>
        </div>
        <div className="callout" data-reveal="">
          <div>
            <p><strong>Préversion.</strong>{" Les installateurs ne sont pas encore signés numériquement, donc macOS et Windows affichent un avertissement la première fois que vous ouvrez l'application. Les guides d'installation expliquent comment le contourner."}</p>
            <p>{"Vous ne savez pas quel Mac vous avez ? Ouvrez le menu Apple → "}<strong>À propos de ce Mac</strong>{" : « Puce : Apple M… » signifie Apple silicon. Chaque fichier et sa somme de contrôle SHA-256 se trouvent sur la "}<a href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest" rel="noopener">page de la version</a>{", ou vous pouvez la "}<Link href="/docs/build-from-source/">compiler vous-même</Link>.</p>
          </div>
        </div>
        <div className="section-head" style={{"marginTop":"96px"}}>
          <p className="eyebrow" data-reveal="">Après l'installation</p>
          <h2 className="split"><span className="split-line"><span>Ce que la configuration télécharge</span></span></h2>
        </div>
        <div className="prose" data-reveal="">
          <table>
            <thead>
              <tr>
                <th>Élément</th>
                <th>Taille</th>
                <th>Provenance</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Node.js v26.15.0</td>
                <td>~222 Mo</td>
                <td>nodejs.org, vérifié par rapport à un SHA-256 intégré à l'application</td>
              </tr>
              <tr>
                <td>career-ops v1.41.0 + paquets</td>
                <td>~800 Mo</td>
                <td>GitHub (git clone à un tag figé) et npm</td>
              </tr>
              <tr>
                <td>Chromium pour les PDF</td>
                <td>~586 Mo</td>
                <td>Playwright, ou ignoré si vous utilisez votre propre Chrome, Edge ou Brave</td>
              </tr>
              <tr>
                <td>git</td>
                <td>variable</td>
                <td>Seulement s'il est absent : les outils en ligne de commande d'Apple sur macOS, git-scm.com sur Windows</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
    </>
  );
}
