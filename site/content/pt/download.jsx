import Link from "@/components/LocaleLink";

export const meta = {"title": "Baixe o career-ops desk para macOS e Windows", "description": "Baixe o career-ops desk: um DMG para Macs com Apple silicon e Intel, e um instalador por usuário de 3.3 MB para Windows 10 e 11."};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">Download</p>
        <h1 className="split"><span className="split-line"><span>Baixe o app.</span></span><span className="split-line"><span><em>Pule a configuração.</em></span></span></h1>
        <p className="lede" data-reveal="" style={{"--i":"2"}}>Gratuito e de código aberto. O instalador é pequeno, e o app baixa tudo o que mais precisar durante a configuração.</p>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap">
        <div className="dl-grid" data-stagger="">
          <article className="dl-card" data-os-card="mac">
            <span className="badge-me">Seu sistema</span>
            <div className="os">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.1-1.2 2.9-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.4-3.9ZM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4Z" />
              </svg>
              <h2>macOS</h2>
            </div>
            <ul>
              <li>macOS 12 Monterey ou mais recente</li>
              <li>Versões para Apple silicon (série M) e Intel</li>
              <li>DMG de arrastar para Aplicativos</li>
            </ul>
            <div className="btn-row"><a className="btn btn-brand magnetic" href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest/download/career-ops-desk-macos-apple-silicon.dmg">Apple silicon (M1+)</a>{" "}<a className="btn btn-ghost" href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest/download/career-ops-desk-macos-intel.dmg">Mac Intel</a>{" "}<Link className="btn btn-ghost" href="/docs/install-macos/">Guia de instalação</Link></div>
          </article>
          <article className="dl-card" data-os-card="windows">
            <span className="badge-me">Seu sistema</span>
            <div className="os">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M3 5.1 10.4 4v7.1H3zm0 13.8 7.4 1.1v-7H3zM11.3 3.9 21 2.5v8.6h-9.7zm0 16.2 9.7 1.4v-8.6h-9.7z" />
              </svg>
              <h2>Windows</h2>
            </div>
            <ul>
              <li>Windows 10 ou 11, 64 bits</li>
              <li>Instalador de 3.3 MB, instala só para você, sem precisar de direitos de administrador</li>
              <li>Baixa o runtime WebView2 da Microsoft se ele estiver ausente</li>
            </ul>
            <div className="btn-row"><a className="btn btn-brand magnetic" href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest/download/career-ops-desk-windows-x64-setup.exe">Baixar para Windows</a>{" "}<Link className="btn btn-ghost" href="/docs/install-windows/">Guia de instalação</Link></div>
          </article>
        </div>
        <div className="callout" data-reveal="">
          <div>
            <p><strong>Prévia inicial.</strong>{" Os instaladores ainda não têm assinatura de código, então o macOS e o Windows mostram um aviso na primeira vez que você abre o app. Os guias de instalação mostram como passar por ele."}</p>
            <p>{"Não sabe qual Mac você tem? Abra o menu Apple → "}<strong>About This Mac</strong>{" (Sobre este Mac): \"Chip: Apple M…\" significa Apple silicon. Todos os arquivos e seus checksums SHA-256 estão na "}<a href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest" rel="noopener">página de releases</a>{", ou você pode "}<Link href="/docs/build-from-source/">compilar por conta própria</Link>.</p>
          </div>
        </div>
        <div className="section-head" style={{"marginTop":"96px"}}>
          <p className="eyebrow" data-reveal="">Depois de instalar</p>
          <h2 className="split"><span className="split-line"><span>O que a configuração baixa</span></span></h2>
        </div>
        <div className="prose" data-reveal="">
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Tamanho</th>
                <th>De onde vem</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Node.js v26.15.0</td>
                <td>~222 MB</td>
                <td>nodejs.org, verificado com um SHA-256 embutido no app</td>
              </tr>
              <tr>
                <td>career-ops v1.41.0 + pacotes</td>
                <td>~800 MB</td>
                <td>GitHub (git clone em uma tag fixa) e npm</td>
              </tr>
              <tr>
                <td>Chromium para PDFs</td>
                <td>~586 MB</td>
                <td>Playwright, ou dispensado se você usa seu próprio Chrome, Edge ou Brave</td>
              </tr>
              <tr>
                <td>git</td>
                <td>varia</td>
                <td>Só se estiver ausente: Command Line Tools da Apple no macOS, git-scm.com no Windows</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
    </>
  );
}
