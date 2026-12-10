import Pre from "@/components/Pre";

export const meta = {"title": "Kaynaktan derle · career-ops desk docs", "description": "career-ops desk'i kendin derle, geliştirme modunda çalıştır ve GitHub Actions ile imzalı yükleyiciler üret."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Kaputun altında</p>
    <h1>Kaynaktan derle</h1>
    <p className="lede">Rust'a (stable) ve Node 22.13 veya üzerine ihtiyacın var. Rust bağımlılıkları derlerken ilk derleme birkaç dakika sürer.</p>
    <h2 id="get-the-code">Kodu al<a className="anchor" href="#get-the-code" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <Pre><code><span className="ps">{"$ "}</span>{"git clone {{repo}}.git"}</code>{"\n"}<code><span className="ps">{"$ "}</span>{"cd career-ops-desk/app"}</code>{"\n"}<code><span className="ps">{"$ "}</span>{"npm install"}</code></Pre>
    <h2 id="run-in-development">Geliştirme modunda çalıştır<a className="anchor" href="#run-in-development" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <Pre><code><span className="ps">{"$ "}</span>{"npx tauri dev"}</code></Pre>
    <p>Geliştirirken iki isteğe bağlı geçersiz kılma işe yarar:</p>
    <ul>
      <li><code>CAREER_DESK_ENGINE_DIR</code>: uygulamanın kendi kopyası yerine mevcut bir career-ops checkout'unu kullan.</li>
      <li><code>CAREER_DESK_NODE</code>: belirli bir Node ikili dosyasını kullan.</li>
    </ul>
    <h2 id="build-an-installer">Yükleyici derle<a className="anchor" href="#build-an-installer" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <h3 id="macos">macOS<a className="anchor" href="#macos" aria-label="Bu bölümün bağlantısı">#</a></h3>
    <Pre><code><span className="ps">{"$ "}</span>{"CI=true npx tauri build --bundles dmg"}</code></Pre>
    <p><code>CI=true</code>{", aksi hâlde bir Otomasyon izni istemini bekleyen Finder biçimlendirme adımını atlar. DMG şuraya yazılır: "}<code>app/src-tauri/target/release/bundle/dmg/</code>.</p>
    <h3 id="windows">Windows<a className="anchor" href="#windows" aria-label="Bu bölümün bağlantısı">#</a></h3>
    <Pre><code><span className="ps">{"> "}</span>{"npx tauri build --bundles nsis"}</code></Pre>
    <p>{"Visual Studio C++ Build Tools gerekir. Yükleyici şuraya yazılır: "}<code>app\src-tauri\target\release\bundle\nsis\</code>.</p>
    <h2 id="build-with-github-actions">GitHub Actions ile derle<a className="anchor" href="#build-with-github-actions" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{""}<code>desktop-build</code>{" iş akışı, macOS DMG'lerini (Apple silicon ve Intel) ve Windows yükleyicisini GitHub'ın makinelerinde derler. Sonra Windows derlemesini sessizce kurar, başlatır ve sonlandırıldıktan sonra arkada hiçbir şeyin çalışmadığını denetler."}</p>
    <ol className="step-list">
      <li>Depoyu fork'la.</li>
      <li>{""}<strong>Actions → desktop-build → Run workflow</strong>{" yolunu aç ve "}<code>all</code>{", "}<code>windows</code>{" ya da "}<code>macos</code>{" seç."}</li>
      <li>{"Yükleyicileri biten çalıştırmanın "}<strong>Artifacts</strong>{" bölümünden indir."}</li>
    </ol>
    <p>{""}<code>desk-v</code>{" ile başlayan bir etiket göndermek aynı iş akışını çalıştırır."}</p>
    <h2 id="signing">İmzalama<a className="anchor" href="#signing" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>Şu depo gizli anahtarlarını (secrets) ekle; aynı iş akışı imzalı yükleyiciler üretir. Onlar olmadan imzasız olanları derler.</p>
    <table>
      <thead>
        <tr>
          <th>Platform</th>
          <th>Gizli anahtarlar</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>macOS</td>
          <td><code>APPLE_CERTIFICATE</code>{", "}<code>APPLE_CERTIFICATE_PASSWORD</code>{", "}<code>APPLE_SIGNING_IDENTITY</code>{" ve notarizasyon için "}<code>APPLE_ID</code>{", "}<code>APPLE_PASSWORD</code>{", "}<code>APPLE_TEAM_ID</code></td>
        </tr>
        <tr>
          <td>Windows</td>
          <td><code>WINDOWS_CERTIFICATE</code>{" (base64 .pfx), "}<code>WINDOWS_CERTIFICATE_PASSWORD</code></td>
        </tr>
      </tbody>
    </table>
    <h2 id="project-layout">Proje düzeni<a className="anchor" href="#project-layout" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <Pre><code>{"app/ui/index.html          "}<span className="cm">{"# setup wizard (vanilla JS)"}</span></code>{"\n"}<code>{"app/ui/vendor/xterm/       "}<span className="cm">{"# xterm.js, bundled for offline use"}</span></code>{"\n"}<code>{"app/src-tauri/src/         "}<span className="cm">{"# lib · provision · engine · pty · proc · settings"}</span></code>{"\n"}<code>{".github/workflows/         "}<span className="cm">{"# installers + this website"}</span></code>{"\n"}<code>{"site/                      "}<span className="cm">{"# this website (zero-dependency build)"}</span></code></Pre>
    </>
  );
}
