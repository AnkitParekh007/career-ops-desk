import Link from "@/components/LocaleLink";
import { BASE } from "@/lib/site";

export const meta = {"title": "Hızlı başlangıç · career-ops desk docs", "description": "career-ops desk'i kur, kurulumu tıkla geç ve yaklaşık on dakikada career-ops'u aç."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Başlarken</p>
    <h1>Hızlı başlangıç</h1>
    <p className="lede">Yeni indirilmiş bir dosyadan çalışan career-ops'a, yaklaşık on dakikada. Bunun çoğu indirme süresi.</p>
    <h2 id="before-you-begin">Başlamadan önce<a className="anchor" href="#before-you-begin" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <ul>
      <li><strong>macOS 12 veya üzeri bir Mac</strong>{" ya da "}<strong>Windows 10 veya 11 (64 bit) bir Windows bilgisayar</strong>{"."}</li>
      <li><strong>Yaklaşık 1,6 GB boş alan</strong>{" (PDF'ler için kendi Chrome veya Edge'ini kullanırsan yaklaşık 1 GB)."}</li>
      <li><strong>Bir yapay zekâ CLI'ı</strong>{", örneğin "}<a href="https://claude.ai/code" rel="noopener">Claude Code</a>, Codex ya da Gemini CLI. Sonradan da ekleyebilirsin: iş panolarını taramak ve takipçi, bunsuz da çalışır.</li>
    </ul>
    <h2 id="five-steps">Beş adım<a className="anchor" href="#five-steps" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <ol className="step-list">
      <li><strong>Uygulamayı indir ve kur.</strong>{" "}<Link href="/download/">İndirme sayfasından</Link>{" al, sonra "}<Link href="/docs/install-macos/">macOS</Link>{" ya da "}<Link href="/docs/install-windows/">Windows</Link>{" rehberini izle."}</li>
      <li><strong>"Install everything" düğmesine tıkla.</strong>{" Uygulama Node.js'i, career-ops'u ve bir PDF tarayıcısını kendi klasörüne indirir. Bilgisayarında başka hiçbir şey değişmez."}</li>
      <li><strong>Dosyaların için bir klasör seç.</strong>{" CV'n, takipçin, raporların ve PDF'lerin buraya gider. Varsayılan "}<code>Documents/career-ops desk</code>.</li>
      <li><strong>Yapay zekâ asistanını seç</strong>{" ve gerekiyorsa giriş yap; hepsi uygulamanın içinde."}</li>
      <li><strong>Sağlık denetimini çalıştır, sonra career-ops'u aç.</strong>{" CV'ni yapıştır ya da bırak, hazırsın."}</li>
    </ol>
    <img src={`${BASE}/assets/img/setup-install.jpg`} alt="Her öğesi Ready olarak işaretlenmiş Install adımı" loading="lazy" width="1400" height="841" />
    <h2 id="after-setup">Kurulumdan sonra<a className="anchor" href="#after-setup" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"Uygulamayı bir sonraki açışında doğrudan career-ops'a gider. Sonradan bir şeyi değiştirmek için "}<strong>{"Setup & Health…"}</strong>{" seçeneğini aç:"}</p>
    <table>
      <thead>
        <tr>
          <th>Eylem</th>
          <th>macOS</th>
          <th>Windows</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{"Setup & Health"}</td>
          <td><kbd>⌘</kbd>{" "}<kbd>,</kbd>{" veya career-ops desk menüsü"}</td>
          <td><kbd>Ctrl</kbd>{" "}<kbd>,</kbd>{" veya uygulama menüsü"}</td>
        </tr>
        <tr>
          <td>career-ops'u yeniden yükle</td>
          <td><kbd>⌘</kbd>{" "}<kbd>R</kbd></td>
          <td><kbd>Ctrl</kbd>{" "}<kbd>R</kbd></td>
        </tr>
        <tr>
          <td>Günlükleri göster</td>
          <td>Help → Show Logs Folder</td>
          <td>Uygulama menüsü → Show Logs Folder</td>
        </tr>
      </tbody>
    </table>
    <div className="callout note">
      <p>{"career-ops'a yeni misin? Kendi "}<a href="https://career-ops.org/docs" rel="noopener">dokümantasyonu</a>{" modları, portalları, puanlamayı ve takipçiyi anlatıyor. Orada anlatılan her şey uygulamanın içinde de aynı çalışır."}</p>
    </div>
    </>
  );
}
