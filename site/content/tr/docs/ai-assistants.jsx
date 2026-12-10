import { BASE } from "@/lib/site";

export const meta = {"title": "Yapay zekâ asistanları ve giriş · career-ops desk docs", "description": "career-ops desk hangi yapay zekâ CLI'larını algılar, giriş durumu nasıl çalışır ve yerleşik giriş terminali kimlik bilgilerini nasıl CLI'da tutar."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Kullanım</p>
    <h1>{"Yapay zekâ asistanları ve giriş"}</h1>
    <p className="lede">career-ops, işleri puanlamak, CV'leri uyarlamak ve yanıt taslakları hazırlamak için bir yapay zekâ CLI'ı kullanır. Uygulama sahip olduklarını bulur, giriş yapıp yapmadığını gösterir ve terminal açmadan giriş yapmanı sağlar.</p>
    <h2 id="supported-clis">Desteklenen CLI'lar<a className="anchor" href="#supported-clis" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>Uygulama, career-ops'un kendi kayıt defterindeki CLI'ları, career-ops web arayüzüyle aynı arama klasörlerini kullanarak algılar. Bunlar arasında şunlar var:</p>
    <p>Claude Code · Codex · Gemini CLI · Kimi Code CLI · OpenCode · Pi · GitHub Copilot CLI · Qwen CLI · Antigravity CLI · Grok Build CLI.</p>
    <p>{"Yüklü olmayan bir CLI, resmî sayfasına giden bir "}<strong>Get it</strong>{" bağlantısı gösterir. Onu yükle, sonra "}<strong>Check again</strong>{" düğmesine tıkla."}</p>
    <h2 id="signed-in-status">Giriş durumu<a className="anchor" href="#signed-in-status" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>CLI</th>
          <th>Uygulama nasıl denetler</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Claude Code</td>
          <td><code>claude auth status</code></td>
        </tr>
        <tr>
          <td>Codex</td>
          <td><code>codex login status</code></td>
        </tr>
        <tr>
          <td>Diğerleri</td>
          <td>Henüz rozet yok. Giriş yine de aşağıdaki terminal üzerinden çalışır.</td>
        </tr>
      </tbody>
    </table>
    <p>Yalnızca sonuç kullanılır (giriş yapıldı ya da yapılmadı). Komutun çıktısı asla gösterilmez ya da günlüğe yazılmaz.</p>
    <h2 id="signing-in">Giriş yapmak<a className="anchor" href="#signing-in" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <ol className="step-list">
      <li>{"CLI'ın yanındaki "}<strong>Sign in…</strong>{" düğmesine tıkla."}</li>
      <li>{"Uygulamanın içinde bir terminal paneli açılır ve CLI'ın kendi giriş komutunu çalıştırır, örneğin "}<code>claude auth login</code>{" veya "}<code>codex login</code>. Diğer CLI'lar normal başlar ve kendi giriş istemini gösterir.</li>
      <li>{"Tarayıcını açarsa orada bitir ve geri dön. CLI çıktığında panel "}<strong>Finished</strong>{" gösterir ve liste yenilenir."}</li>
    </ol>
    <img src={`${BASE}/assets/img/signin-terminal.jpg`} alt="Kurulum sayfasının içinde çalışan yerleşik giriş terminali" loading="lazy" width="640" height="382" />
    <div className="callout note">
      <p><strong>Kimlik bilgilerin CLI'da kalır.</strong>{" Terminal, doğrudan CLI'a bağlı gerçek bir sahte terminaldir (Windows'ta ConPTY). career-ops desk yazdıklarını okumaz, kaydetmez ya da iletmez."}</p>
    </div>
    <h2 id="choosing-one">Birini seçmek<a className="anchor" href="#choosing-one" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"Bir CLI seç ve "}<strong>Use this assistant</strong>{" düğmesine tıkla. Seçim career-ops'un kendi "}<code>{"node remember-cli.mjs <id>"}</code>{" komutuyla kaydedilir; yani career-ops'un her yerde kullandığı ayarın aynısıdır. Ayrıca "}<strong>Skip for now</strong>{" diyebilirsin: iş panolarını taramak ve takipçi, yapay zekâ olmadan da çalışır."}</p>
    </>
  );
}
