import Link from "@/components/LocaleLink";
import { BASE } from "@/lib/site";

export const meta = {"title": "Kurulum sihirbazı · career-ops desk docs", "description": "career-ops desk kurulum sihirbazının her adımı: ne yaptığı, ne indirdiği ve neyi değiştirdiği."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Başlarken</p>
    <h1>Kurulum sihirbazı</h1>
    <p className="lede">Beş adım. Her biri ya sabitlenmiş, doğrulanmış bir dosya indirir ya da career-ops'un kendi komutlarından birini çalıştırır; böylece tam olarak ne olduğunu görebilirsin.</p>
    <h2 id="1-welcome">1. Hoş geldin<a className="anchor" href="#1-welcome" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"Kısa bir tanıtım. Bir sonraki adımda "}<strong>Install everything</strong>{" düğmesine tıklayana kadar hiçbir şey indirilmez."}</p>
    <h2 id="2-install">2. Kurulum<a className="anchor" href="#2-install" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>Öğe</th>
          <th>Ne olur</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Node.js</td>
          <td>Node v26.15.0'ı nodejs.org'dan uygulamanın kendi klasörüne indirir ve uygulamaya gömülü bir SHA-256 ile doğrular. Sistemindeki Node, varsa, asla kullanılmaz ya da değiştirilmez.</td>
        </tr>
        <tr>
          <td>git</td>
          <td>git'i algılar. Eksikse Apple'ın Command Line Tools yükleyicisini (macOS) veya git-scm.com'u (Windows) açar.</td>
        </tr>
        <tr>
          <td>career-ops</td>
          <td>{""}<code>git clone --branch career-ops-v1.41.0</code>{" komutunu, ardından "}<code>npm install</code>{", "}<code>npm --prefix web ci</code>{" ve "}<code>npm --prefix web run build</code>{" komutlarını çalıştırır."}</td>
        </tr>
        <tr>
          <td>PDF tarayıcısı</td>
          <td>{"Bir ilerleme çubuğuyla "}<code>playwright install chromium</code>{" komutunu çalıştırır; ya da yüklüyse "}<strong>Use Google Chrome</strong>{" (veya Edge, Brave, Chromium) seçeneğini sunar. "}<Link href="/docs/pdfs/">{"PDF'ler ve tarayıcılar"}</Link>{" sayfasına bak."}</td>
        </tr>
      </tbody>
    </table>
    <p>{"Canlı günlüğü izlemek için listenin altındaki "}<strong>Details</strong>{" bölümünü aç."}</p>
    <h2 id="3-your-files">3. Dosyaların<a className="anchor" href="#3-your-files" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"career-ops'un verilerini nerede tutacağını seç. Uygulama orada career-ops'un standart klasörlerini oluşturur ve career-ops'un kendi "}<code>.career-ops-data</code>{" işaretçisini yazar; böylece yapay zekâ CLI oturumları aynı klasörü kullanır. Ayrıntılar için "}<Link href="/docs/your-files/">Dosyaların</Link>{" sayfasına bak."}</p>
    <h2 id="4-ai-assistant">4. Yapay zekâ asistanı<a className="anchor" href="#4-ai-assistant" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"career-ops'un desteklediği yapay zekâ CLI'larını sürümleriyle birlikte listeler ve hangisinin kullanımda olduğunu işaretler. Claude Code ve Codex ayrıca "}<strong>Signed in</strong>{" veya "}<strong>Not signed in</strong>{" durumunu gösterir. Birini seç ve gerekiyorsa orada hemen giriş yap. "}<Link href="/docs/ai-assistants/">{"Yapay zekâ asistanları ve giriş"}</Link>{" sayfasına bak."}</p>
    <img src={`${BASE}/assets/img/setup-ai.jpg`} alt="Claude Code'un kullanımda ve giriş yapılmış olduğu yapay zekâ asistanı adımı" loading="lazy" width="1400" height="841" />
    <h2 id="5-health-check">5. Sağlık denetimi<a className="anchor" href="#5-health-check" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"career-ops'un kendi "}<code>node doctor.mjs --json</code>{" komutunu çalıştırır ve sonucu bir kontrol listesi olarak gösterir. CV'ni eklemek gibi "}<strong>To do</strong>{" olarak işaretli öğeler, career-ops açıldıktan sonra sana yardım edeceği şeylerdir. Hazır olduğunda "}<strong>Open career-ops</strong>{" düğmesine tıkla."}</p>
    <h2 id="coming-back-later">Sonra geri dönmek<a className="anchor" href="#coming-back-later" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"Yeniden denetlemek, klasörünü değiştirmek veya yapay zekâ asistanını değiştirmek için istediğin zaman "}<strong>{"Setup & Health…"}</strong>{" ("}<kbd>⌘</kbd>{" "}<kbd>,</kbd>{" / "}<kbd>Ctrl</kbd>{" "}<kbd>,</kbd>{") seçeneğini aç. "}<strong>Back to career-ops</strong>{" seni kaldığın yere döndürür."}</p>
    </>
  );
}
