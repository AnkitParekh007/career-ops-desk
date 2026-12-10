import Link from "@/components/LocaleLink";

export const meta = {"title": "Windows'ta kurulum · career-ops desk docs", "description": "career-ops desk'i yönetici hakkı gerekmeden Windows 10 veya 11'e kur."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Başlarken</p>
    <h1>Windows'ta kurulum</h1>
    <p className="lede">64 bit Windows 10 ve 11 için 3,3 MB'lık bir yükleyici. Yalnızca kullanıcı hesabın için kurulur; bu yüzden yönetici parolası gerekmez.</p>
    <div className="callout note">
      <p><strong>Windows durumu:</strong>{" yükleyici, GitHub'ın Windows makinelerinde otomatik olarak derleniyor ve test ediliyor: kurulum, başlatma ve temiz çıkış. Gerçek bir bilgisayarda kurulumun, girişin ve PDF'lerin elle tam testi henüz yapılmadı. Bir şey ters giderse lütfen "}<a href="https://github.com/AnkitParekh007/career-ops-desk/issues/new" rel="noopener">bir issue aç</a>.</p>
    </div>
    <h2 id="install">Kurulum<a className="anchor" href="#install" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <ol className="step-list">
      <li><strong>İndir:</strong>{" "}<code>career-ops-desk-windows-x64-setup.exe</code>{" dosyasını "}<Link href="/download/">indirme sayfasından</Link> al.</li>
      <li><strong>Çalıştır.</strong>{" SmartScreen \"Windows protected your PC\" derse "}<strong>More info</strong>{", sonra "}<strong>Run anyway</strong>{" düğmesine tıkla. Bu, yükleyici henüz kod imzalı olmadığı için görünür."}</li>
      <li><strong>Yükleyiciyi bitir.</strong>{" Kullanıcı klasörüne kurulur ve bir Başlat menüsü girdisi ekler."}</li>
      <li><strong>career-ops desk'i aç:</strong>{" Başlat menüsünden aç ve "}<Link href="/docs/setup-wizard/">kurulum sihirbazını</Link> izle.</li>
    </ol>
    <h2 id="webview2">WebView2<a className="anchor" href="#webview2" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>Uygulama penceresini Microsoft Edge WebView2 ile çizer; bu zaten Windows 11'in ve güncel Windows 10 bilgisayarların çoğunun parçasıdır. Eksikse yükleyici onu Microsoft'tan otomatik olarak indirir.</p>
    <h2 id="git-on-windows">Windows'ta git<a className="anchor" href="#git-on-windows" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"git yüklü değilse Install adımı "}<a href="https://git-scm.com/download/win" rel="noopener">git-scm.com</a>{" sayfasını açar. git'i varsayılan seçeneklerle kur, sonra uygulamada "}<strong>Check again</strong>{" düğmesine tıkla."}</p>
    <h2 id="where-things-go">Neler nereye gider<a className="anchor" href="#where-things-go" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>Ne</th>
          <th>Konum</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Uygulama</td>
          <td><code>%LOCALAPPDATA%\career-ops desk\</code></td>
        </tr>
        <tr>
          <td>Node.js ve career-ops</td>
          <td><code>%APPDATA%\app.careerdesk.desktop\</code></td>
        </tr>
        <tr>
          <td>Dosyaların (varsayılan)</td>
          <td><code>Documents\career-ops desk\</code></td>
        </tr>
        <tr>
          <td>Günlükler</td>
          <td><code>%LOCALAPPDATA%\app.careerdesk.desktop\logs\</code></td>
        </tr>
      </tbody>
    </table>
    <h2 id="uninstall">Kaldırma<a className="anchor" href="#uninstall" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{""}<strong>Settings → Apps → Installed apps → career-ops desk → Uninstall</strong>{" yolunu kullan. İndirilen Node.js ve career-ops'u da kaldırmak için "}<code>%APPDATA%\app.careerdesk.desktop</code>{" klasörünü sil. Dosyalarının klasörüne dokunulmaz."}</p>
    </>
  );
}
