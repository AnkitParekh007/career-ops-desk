import Link from "@/components/LocaleLink";

export const meta = {"title": "Descarga career-ops desk para macOS y Windows", "description": "Descarga career-ops desk: un DMG para Mac con Apple silicon e Intel, y un instalador por usuario de 3.3 MB para Windows 10 y 11."};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">Descarga</p>
        <h1 className="split"><span className="split-line"><span>Consigue la app.</span></span><span className="split-line"><span><em>Sáltate la configuración.</em></span></span></h1>
        <p className="lede" data-reveal="" style={{"--i":"2"}}>Gratis y de código abierto. El instalador es pequeño y la app descarga todo lo demás que necesita durante la configuración.</p>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap">
        <div className="dl-grid" data-stagger="">
          <article className="dl-card" data-os-card="mac">
            <span className="badge-me">Tu sistema</span>
            <div className="os">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.1-1.2 2.9-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.4-3.9ZM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4Z" />
              </svg>
              <h2>macOS</h2>
            </div>
            <ul>
              <li>macOS 12 Monterey o posterior</li>
              <li>Versiones para Apple silicon (serie M) e Intel</li>
              <li>DMG de arrastrar a Aplicaciones</li>
            </ul>
            <div className="btn-row"><a className="btn btn-brand magnetic" href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest/download/career-ops-desk-macos-apple-silicon.dmg">Apple silicon (M1+)</a>{" "}<a className="btn btn-ghost" href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest/download/career-ops-desk-macos-intel.dmg">Mac con Intel</a>{" "}<Link className="btn btn-ghost" href="/docs/install-macos/">Guía de instalación</Link></div>
          </article>
          <article className="dl-card" data-os-card="windows">
            <span className="badge-me">Tu sistema</span>
            <div className="os">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M3 5.1 10.4 4v7.1H3zm0 13.8 7.4 1.1v-7H3zM11.3 3.9 21 2.5v8.6h-9.7zm0 16.2 9.7 1.4v-8.6h-9.7z" />
              </svg>
              <h2>Windows</h2>
            </div>
            <ul>
              <li>Windows 10 u 11, 64 bits</li>
              <li>Instalador de 3.3 MB, se instala solo para ti, sin permisos de administrador</li>
              <li>Descarga el runtime WebView2 de Microsoft si falta</li>
            </ul>
            <div className="btn-row"><a className="btn btn-brand magnetic" href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest/download/career-ops-desk-windows-x64-setup.exe">Descargar para Windows</a>{" "}<Link className="btn btn-ghost" href="/docs/install-windows/">Guía de instalación</Link></div>
          </article>
        </div>
        <div className="callout" data-reveal="">
          <div>
            <p><strong>Versión preliminar.</strong>{" Los instaladores aún no están firmados, así que macOS y Windows muestran un aviso la primera vez que abres la app. Las guías de instalación explican cómo superarlo."}</p>
            <p>{"¿No sabes qué Mac tienes? Abre el menú Apple → "}<strong>About This Mac</strong>{" (Acerca de este Mac): \"Chip: Apple M…\" significa Apple silicon. Cada archivo y su suma de verificación SHA-256 están en la "}<a href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest" rel="noopener">página de la versión</a>{", o puedes "}<Link href="/docs/build-from-source/">compilarla tú mismo</Link>.</p>
          </div>
        </div>
        <div className="section-head" style={{"marginTop":"96px"}}>
          <p className="eyebrow" data-reveal="">Después de instalar</p>
          <h2 className="split"><span className="split-line"><span>Qué descarga la configuración</span></span></h2>
        </div>
        <div className="prose" data-reveal="">
          <table>
            <thead>
              <tr>
                <th>Elemento</th>
                <th>Tamaño</th>
                <th>De dónde viene</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Node.js v26.15.0</td>
                <td>~222 MB</td>
                <td>nodejs.org, comprobado con un SHA-256 integrado en la app</td>
              </tr>
              <tr>
                <td>career-ops v1.41.0 + paquetes</td>
                <td>~800 MB</td>
                <td>GitHub (git clone en una etiqueta fijada) y npm</td>
              </tr>
              <tr>
                <td>Chromium para PDFs</td>
                <td>~586 MB</td>
                <td>Playwright, o se omite si usas tu propio Chrome, Edge o Brave</td>
              </tr>
              <tr>
                <td>git</td>
                <td>varía</td>
                <td>Solo si falta: las Command Line Tools de Apple en macOS, git-scm.com en Windows</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
    </>
  );
}
