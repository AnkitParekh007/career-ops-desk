import Link from "@/components/LocaleLink";

export const meta = {"title": "SSS · career-ops desk docs", "description": "career-ops desk hakkında sık sorulan soruların yanıtları."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Kullanım</p>
    <h1>SSS</h1>
    <p className="lede">{"Kısa yanıtlar. Seninki burada yoksa "}<a href="https://github.com/AnkitParekh007/career-ops-desk/issues" rel="noopener">GitHub'da sor</a>.</p>
    <h2 id="is-this-official-career-ops">Bu resmî career-ops mu?<a className="anchor" href="#is-this-official-career-ops" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"Hayır. career-ops'u değiştirmeden çalıştıran bağımsız, MIT lisanslı bir proje. "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">career-ops geliştiricilerine önerildi</a>.</p>
    <h2 id="does-it-change-how-career-ops-works">career-ops'un çalışma şeklini değiştiriyor mu?<a className="anchor" href="#does-it-change-how-career-ops-works" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>Hayır. Aynı özelliklere ve aynı dosyalara sahip, career-ops'un kendi web arayüzünü alırsın. Uygulama onu yalnızca kurar, başlatır ve durdurur.</p>
    <h2 id="which-career-ops-version-does-it-use">Hangi career-ops sürümünü kullanıyor?<a className="anchor" href="#which-career-ops-version-does-it-use" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"Sabitlenmiş bir sürüm, şu an "}<code>career-ops-v1.41.0</code>. Sabitlemek, her kurulumun uygulamayla test edilmiş bir sürüm almasını sağlar. Uygulama içi güncellemeler sıradaki kilometre taşı.</p>
    <h2 id="can-i-use-my-existing-career-ops-folder">Mevcut career-ops klasörümü kullanabilir miyim?<a className="anchor" href="#can-i-use-my-existing-career-ops-folder" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"Evet. Onu "}<strong>Your files</strong>{" adımında seç. "}<Link href="/docs/your-files/">Dosyaların</Link>{" sayfasına bak."}</p>
    <h2 id="do-i-need-an-ai-subscription">Yapay zekâ aboneliği gerekiyor mu?<a className="anchor" href="#do-i-need-an-ai-subscription" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>Puanlama ve uyarlama için bir yapay zekâ CLI'ına ihtiyacın var. Birçoğunun ücretsiz katmanı var ve career-ops yerel modelleri de destekliyor. Tarama ve takip, bunsuz da çalışır.</p>
    <h2 id="is-my-data-sent-anywhere">Verilerim bir yere gönderiliyor mu?<a className="anchor" href="#is-my-data-sent-anywhere" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"Uygulama tarafından hayır. career-ops iş ilanlarını çeker ve yapay zekâ CLI'ın sağlayıcısıyla konuşur; uygulama olmadan da aynısını yaparlar. "}<Link href="/privacy/">Gizlilik</Link>{" sayfasına bak."}</p>
    <h2 id="why-the-security-warning-when-i-open-it">Açarken neden güvenlik uyarısı çıkıyor?<a className="anchor" href="#why-the-security-warning-when-i-open-it" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"Derlemeler henüz kod imzalı değil. "}<Link href="/docs/install-macos/">macOS</Link>{" ya da "}<Link href="/docs/install-windows/">Windows</Link>{" rehberini izle."}</p>
    <h2 id="does-it-work-on-linux">Linux'ta çalışıyor mu?<a className="anchor" href="#does-it-work-on-linux" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>Henüz değil. Tauri Linux'u destekliyor, yani mümkün, ama derlenmedi ve test edilmedi.</p>
    <h2 id="why-is-it-1-6-gb-after-setup">Kurulumdan sonra neden 1,6 GB tutuyor?<a className="anchor" href="#why-is-it-1-6-gb-after-setup" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>Node.js (~222 MB), paketleri ve derlenmiş web arayüzüyle career-ops (~800 MB) ve Chromium (~586 MB). PDF'ler için kendi tarayıcını kullanmak yaklaşık 586 MB kazandırır.</p>
    <h2 id="how-do-i-uninstall">Nasıl kaldırırım?<a className="anchor" href="#how-do-i-uninstall" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"Kaldırma bölümüne bak: "}<Link href="/docs/install-macos/#uninstall">macOS</Link>{" veya "}<Link href="/docs/install-windows/#uninstall">Windows</Link>.</p>
    </>
  );
}
