import Link from "@/components/LocaleLink";

export const meta = {"title": "macOS'ta kurulum · career-ops desk docs", "description": "career-ops desk'i bir Mac'e kur ve henüz imzalı olmasa da ilk seferde aç."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Başlarken</p>
    <h1>macOS'ta kurulum</h1>
    <p className="lede">macOS 12 Monterey ve sonrasında, Apple silicon ve Intel Mac'lerde çalışır.</p>
    <h2 id="install">Kurulum<a className="anchor" href="#install" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <ol className="step-list">
      <li><strong>Mac'in için DMG'yi indir:</strong>{" "}<Link href="/download/">indirme sayfasından</Link>{" al. Apple silicon Mac'ler (M1 ve sonrası) "}<code>career-ops-desk-macos-apple-silicon.dmg</code>{" dosyasını; Intel Mac'ler "}<code>career-ops-desk-macos-intel.dmg</code>{" dosyasını kullanır."}</li>
      <li><strong>DMG'yi aç</strong>{" ve "}<strong>career-ops desk</strong>{" uygulamasını "}<strong>Applications</strong>{" klasörüne sürükle."}</li>
      <li><strong>Applications'tan aç.</strong>{" İlk seferde bir sonraki bölüme bak."}</li>
    </ol>
    <h2 id="opening-an-unsigned-app">İmzasız bir uygulamayı açmak<a className="anchor" href="#opening-an-unsigned-app" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>Uygulama henüz bir Apple Developer sertifikasıyla imzalı değil; bu yüzden macOS ilk açılışta onu "cannot be opened" ya da "could not verify" (açılamıyor / doğrulanamadı) gibi bir mesajla engeller.</p>
    <ol className="step-list">
      <li>Uygulamayı bir kez açmayı dene ve uyarıyı kapat.</li>
      <li>{""}<strong>{"System Settings → Privacy & Security"}</strong>{" bölümünü aç."}</li>
      <li>{"career-ops desk ile ilgili mesaja kadar aşağı kaydır ve "}<strong>Open Anyway</strong>{" düğmesine tıkla, sonra onayla."}</li>
    </ol>
    <p>{"Bunu yalnızca bir kez yapman gerekir. Eski macOS sürümlerinde uygulamaya Control tuşuyla tıklayıp "}<strong>Open</strong>{" de seçebilirsin."}</p>
    <div className="callout">
      <p>{"Bunu yalnızca bu projenin "}<a href="https://github.com/AnkitParekh007/career-ops-desk/releases" rel="noopener">GitHub Releases</a>{" sayfasından indirdiğin ya da kendin derlediğin bir kopya için yap."}</p>
    </div>
    <h2 id="git-on-macos">macOS'ta git<a className="anchor" href="#git-on-macos" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"career-ops git ile indirilir. git yüklü değilse Install adımı, onu içeren Apple'ın "}<strong>Command Line Tools</strong>{" paketini kurmayı önerir. Bir sistem penceresi açılır; "}<strong>Install</strong>{" düğmesine tıkla ve birkaç dakika bekle, sonra "}<strong>Check again</strong>{" düğmesine tıkla."}</p>
    <p>{"Uygulama, araçlar kurulmadan önce yer tutucu "}<code>/usr/bin/git</code>{" dosyasını asla çalıştırmaz; bu yüzden sistem açılır penceresi yalnızca sen istediğinde görünür."}</p>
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
          <td><code>/Applications/career-ops desk.app</code></td>
        </tr>
        <tr>
          <td>Node.js ve career-ops</td>
          <td><code>~/Library/Application Support/app.careerdesk.desktop/</code></td>
        </tr>
        <tr>
          <td>Dosyaların (varsayılan)</td>
          <td><code>~/Documents/career-ops desk/</code></td>
        </tr>
        <tr>
          <td>Günlükler</td>
          <td><code>~/Library/Logs/app.careerdesk.desktop/</code></td>
        </tr>
      </tbody>
    </table>
    <h2 id="uninstall">Kaldırma<a className="anchor" href="#uninstall" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"Uygulamadan çık, sonra Applications'tan Çöp Sepeti'ne sürükle. İndirilen Node.js ve career-ops'u kaldırmak için "}<code>~/Library/Application Support/app.careerdesk.desktop</code>{" klasörünü sil. Verilerini de silmek istemiyorsan dosyalarının klasörünü sakla."}</p>
    </>
  );
}
