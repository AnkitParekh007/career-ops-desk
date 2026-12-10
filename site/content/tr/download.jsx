import Link from "@/components/LocaleLink";

export const meta = {"title": "career-ops desk'i macOS ve Windows için indir", "description": "career-ops desk'i indir: Apple silicon ve Intel Mac'ler için bir DMG ve Windows 10 ile 11 için 3,3 MB'lık kullanıcı başına yükleyici."};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">İndir</p>
        <h1 className="split"><span className="split-line"><span>Uygulamayı al.</span></span><span className="split-line"><span><em>Kurulum derdini atla.</em></span></span></h1>
        <p className="lede" data-reveal="" style={{"--i":"2"}}>Ücretsiz ve açık kaynak. Yükleyici küçük; gerisini uygulama kurulum sırasında kendisi indiriyor.</p>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap">
        <div className="dl-grid" data-stagger="">
          <article className="dl-card" data-os-card="mac">
            <span className="badge-me">Sistemin</span>
            <div className="os">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.1-1.2 2.9-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.4-3.9ZM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4Z" />
              </svg>
              <h2>macOS</h2>
            </div>
            <ul>
              <li>macOS 12 Monterey veya üzeri</li>
              <li>Apple silicon (M serisi) ve Intel sürümleri</li>
              <li>Uygulamalar'a sürükle-bırak DMG</li>
            </ul>
            <div className="btn-row"><a className="btn btn-brand magnetic" href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest/download/career-ops-desk-macos-apple-silicon.dmg">Apple silicon (M1+)</a>{" "}<a className="btn btn-ghost" href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest/download/career-ops-desk-macos-intel.dmg">Intel Mac</a>{" "}<Link className="btn btn-ghost" href="/docs/install-macos/">Kurulum rehberi</Link></div>
          </article>
          <article className="dl-card" data-os-card="windows">
            <span className="badge-me">Sistemin</span>
            <div className="os">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M3 5.1 10.4 4v7.1H3zm0 13.8 7.4 1.1v-7H3zM11.3 3.9 21 2.5v8.6h-9.7zm0 16.2 9.7 1.4v-8.6h-9.7z" />
              </svg>
              <h2>Windows</h2>
            </div>
            <ul>
              <li>Windows 10 veya 11, 64 bit</li>
              <li>3,3 MB'lık yükleyici, yalnızca senin için kurulur, yönetici hakkı gerekmez</li>
              <li>Eksikse Microsoft'un WebView2 çalışma zamanını indirir</li>
            </ul>
            <div className="btn-row"><a className="btn btn-brand magnetic" href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest/download/career-ops-desk-windows-x64-setup.exe">Windows için indir</a>{" "}<Link className="btn btn-ghost" href="/docs/install-windows/">Kurulum rehberi</Link></div>
          </article>
        </div>
        <div className="callout" data-reveal="">
          <div>
            <p><strong>Erken önizleme.</strong>{" Yükleyiciler henüz kod imzalı değil; bu yüzden macOS ve Windows uygulamayı ilk açtığında bir uyarı gösterir. Kurulum rehberleri bunun nasıl aşılacağını gösteriyor."}</p>
            <p>{"Hangi Mac'e sahip olduğundan emin değil misin? Apple menüsü → "}<strong>About This Mac</strong>{" (Bu Mac Hakkında) bölümünü aç: \"Chip: Apple M…\" yazıyorsa Apple silicon'dur. Her dosya ve SHA-256 sağlama toplamı "}<a href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest" rel="noopener">sürüm sayfasında</a>{"; ya da "}<Link href="/docs/build-from-source/">kendin derleyebilirsin</Link>.</p>
          </div>
        </div>
        <div className="section-head" style={{"marginTop":"96px"}}>
          <p className="eyebrow" data-reveal="">Kurulumdan sonra</p>
          <h2 className="split"><span className="split-line"><span>Kurulum neler indirir</span></span></h2>
        </div>
        <div className="prose" data-reveal="">
          <table>
            <thead>
              <tr>
                <th>Öğe</th>
                <th>Boyut</th>
                <th>Nereden geliyor</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Node.js v26.15.0</td>
                <td>~222 MB</td>
                <td>nodejs.org, uygulamaya gömülü bir SHA-256 ile doğrulanır</td>
              </tr>
              <tr>
                <td>career-ops v1.41.0 + paketler</td>
                <td>~800 MB</td>
                <td>GitHub (sabitlenmiş bir etiketten git clone) ve npm</td>
              </tr>
              <tr>
                <td>PDF'ler için Chromium</td>
                <td>~586 MB</td>
                <td>Playwright; kendi Chrome, Edge ya da Brave tarayıcını kullanırsan atlanır</td>
              </tr>
              <tr>
                <td>git</td>
                <td>değişir</td>
                <td>Yalnızca eksikse: macOS'ta Apple'ın Command Line Tools'u, Windows'ta git-scm.com</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
    </>
  );
}
