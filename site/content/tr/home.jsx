import Link from "@/components/LocaleLink";
import { BASE } from "@/lib/site";
import { SITE_URL, REPO, VERSION, DOWNLOADS } from "@/lib/site";
import HomeEffects from "@/components/HomeEffects";
import JsonLd from "@/components/JsonLd";

const FAQ = [
  ["Bu resmî career-ops uygulaması mı?", "Hayır. career-ops'u değiştirmeden saran bağımsız, MIT lisanslı bir proje. career-ops geliştiricilerine önerildi ve adı kullanmak için izin istendi."],
  ["Terminal kullanmayı bilmem gerekiyor mu?", "Hayır. Terminali yalnızca yapay zekâ girişi sırasında, uygulamanın içindeki yerleşik terminalde göreceksin; o da senin yerine CLI'ının normal girişini çalıştırır."],
  ["Bir maliyeti var mı?", "Uygulama ve career-ops ücretsiz. career-ops işleri puanlamak gibi şeyler için bir yapay zekâ CLI'ı kullanır ve o CLI'ın kendi maliyetleri olabilir. career-ops ayrıca ücretsiz ve yerel motorları da destekler."],
  ["Verilerim nereye gidiyor?", "Bilgisayarında, seçtiğin klasöre. Uygulamanın sunucusu, hesabı ve analitiği yok. Yapay zekâ CLI'ın, doğrudan kullandığında olduğu gibi kendi sağlayıcısıyla konuşur."],
  ["macOS ya da Windows açarken neden uyarı veriyor?", "Derlemeler henüz kod imzalı değil, çünkü imzalama sertifikaları para tutuyor. macOS ve Windows kurulum rehberleri onu güvenle nasıl açacağını gösteriyor."],
  ["Kurulumdan sonra ne kadar yer kaplıyor?", "Yaklaşık 1,6 GB: Node (~222 MB), career-ops ve paketleri (~800 MB) ve Chromium (~586 MB). PDF'ler için kendi Chrome ya da Edge'ini kullanırsan yaklaşık 1 GB."],
];

const LD = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "career-ops desk",
    description: "macOS ve Windows için, açık kaynaklı yapay zekâ iş arama ajanı career-ops'u terminal olmadan kuran ve çalıştıran ücretsiz bir masaüstü uygulaması.",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "İş arama",
    operatingSystem: "macOS 12+, Windows 10/11",
    softwareVersion: VERSION,
    url: SITE_URL + "/",
    downloadUrl: [DOWNLOADS.macArm, DOWNLOADS.macIntel, DOWNLOADS.windows],
    installUrl: SITE_URL + "/download/",
    screenshot: SITE_URL + "/assets/img/main.jpg",
    license: "https://opensource.org/licenses/MIT",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: { "@type": "Person", name: "Ankit Parekh", url: "https://github.com/AnkitParekh007" },
    codeRepository: REPO,
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  },
];

export const meta = {"title": "career-ops desk: terminalsiz career-ops", "description": "macOS ve Windows için; career-ops'u kuran, yapay zekâ asistanına girişini yaptıran ve career-ops'u kendi penceresinde açan ücretsiz bir masaüstü uygulaması. Terminal yok, yapılandırma dosyası yok."};

export default function Content() {
  return (
    <>
      <JsonLd data={LD} />
      <HomeEffects />
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-track" data-hero-track="">
        <div className="hero-stage">
          <canvas className="hero-canvas" data-field="" aria-hidden="true" />
          <div className="hero-glow" aria-hidden="true" />
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <a className="hero-badge" href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener" data-reveal=""><b>Yeni</b>{" career-ops projesine önerildi → "}</a>
              <h1 id="hero-title" className="split"><span className="split-line"><span>career-ops,</span></span>{" "}<span className="split-line"><span>terminal</span></span>{" "}<span className="split-line"><span>olmadan.</span></span></h1>
              <p className="lede" data-reveal="" style={{"--i":"3"}}>{" career-ops, kendi bilgisayarında çalışan açık kaynaklı bir yapay zekâ iş arama ajanı. Kurmak için eskiden bir depo klonlaman, Node ve Playwright yüklemen ve komutlar yazman gerekiyordu. "}<strong>career-ops desk bunların hepsini birkaç tıklamaya çeviriyor.</strong></p>
              <div className="btn-row" data-reveal="" style={{"--i":"4"}}><Link className="btn btn-brand magnetic" href="/download/">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 19.5h14" />
  </svg>
{" İndir "}  <span data-os-label="">ücretsiz</span>
</Link>{" "}<Link className="btn btn-ghost magnetic" href="/docs/">Dokümanları oku</Link></div>
              <ul className="hero-meta" data-reveal="" style={{"--i":"5"}}>
                <li>{"macOS ve Windows"}</li>
                <li>{"Ücretsiz ve MIT lisanslı"}</li>
                <li>Verilerin makinende kalır</li>
              </ul>
            </div>
            <div className="fold" data-fold="" data-reveal="scale" style={{"--i":"2"}} aria-label="Animasyon: kurulum komutlarıyla dolu bir terminal, sade bir kurulum penceresine dönüşüyor">
              <span className="fold-label a">Önce</span>
              <span className="fold-label b">Sonra</span>
              <div className="win term" aria-hidden="true">
                <div className="win-bar"><i /><i /><i /><span>~/career-ops: zsh</span></div>
                <div className="term-body"><span className="tl"><span className="ps">{"$ "}</span><span className="c">git clone github.com/career-ops-hq/career-ops</span></span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">{"cd career-ops && npm install"}</span></span>{" "}<span className="tl out">added 1,284 packages in 48s</span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">{"npm --prefix web ci && npm --prefix web run build"}</span></span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">npx playwright install chromium</span></span>{" "}<span className="tl out">Downloading Chromium 140 MiB ▓▓▓▓▓▓▓░░░ 71%</span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">claude auth login</span></span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">node remember-cli.mjs claude</span></span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">node doctor.mjs</span></span>{" "}<span className="tl err">✗ node: command not found</span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="caret" /></span></div>
              </div>
              <div className="win appwin" aria-hidden="true">
                <div className="win-bar"><i /><i /><i /><span>career-ops desk</span></div>
                <div className="app-inner">
                  <div className="app-side">
                    <div className="app-logo"><img src={`${BASE}/assets/img/icon.svg`} alt="" />career-ops desk</div>
                    <div className="app-step"><span className="dot" />Hoş geldin</div>
                    <div className="app-step"><span className="dot" />Kurulum</div>
                    <div className="app-step"><span className="dot" />Dosyaların</div>
                    <div className="app-step"><span className="dot" />Yapay zekâ asistanı</div>
                    <div className="app-step"><span className="dot" />Sağlık denetimi</div>
                  </div>
                  <div className="app-main">
                    <h4>Kurulum</h4>
                    <p>career-ops desk bunları kendi klasörüne indirir. Bilgisayarında başka hiçbir şey değişmez.</p>
                    <div className="app-list">
                      <div className="app-row">
                        <div>
Node.js                          <small>v26.15.0 · sağlama toplamı doğrulandı</small>
                          <div className="bar"><b /></div>
                        </div>
                        <span className="pill">Bekliyor</span>
                      </div>
                      <div className="app-row">
                        <div>
git                          <small>bu bilgisayarda bulundu</small>
                          <div className="bar"><b /></div>
                        </div>
                        <span className="pill">Bekliyor</span>
                      </div>
                      <div className="app-row">
                        <div>
career-ops                          <small>v1.41.0</small>
                          <div className="bar"><b /></div>
                        </div>
                        <span className="pill">Bekliyor</span>
                      </div>
                      <div className="app-row">
                        <div>
PDF tarayıcısı                          <small>Chrome'unu kullanır</small>
                          <div className="bar"><b /></div>
                        </div>
                        <span className="pill">Bekliyor</span>
                      </div>
                    </div>
                    <span className="app-cta">career-ops'u aç →</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="scroll-cue" aria-hidden="true">Kaydır<i /></div>
        </div>
      </div>
    </section>
    <section className="marquee" aria-label="career-ops'un desteklediği yapay zekâ asistanlarıyla çalışır">
      <p className="marquee-label">Zaten kullandığın yapay zekâ CLI'ıyla çalışır</p>
      <div className="marquee-track" aria-hidden="true"><span>Claude Code</span><span>Codex</span><span>Gemini CLI</span><span>Kimi Code</span><span>OpenCode</span><span>GitHub Copilot CLI</span><span>Qwen CLI</span><span>Pi</span><span>Antigravity CLI</span><span>Grok Build</span>{" "}<span>Claude Code</span><span>Codex</span><span>Gemini CLI</span><span>Kimi Code</span><span>OpenCode</span><span>GitHub Copilot CLI</span><span>Qwen CLI</span><span>Pi</span><span>Antigravity CLI</span><span>Grok Build</span></div>
    </section>
    <section className="chores" aria-labelledby="chores-title">
      <div className="chores-track" data-chores-track="">
        <div className="chores-stage">
          <div className="wrap section-head" style={{"marginBottom":"0"}}>
            <p className="eyebrow">Atladıkların</p>
            <h2 id="chores-title" className="split"><span className="split-line"><span>{"Altı angarya. "}<em>Sıfır</em>{" komut."}</span></span></h2>
          </div>
          <div className="chores-row" data-chores-row="">
            <article className="chore">
              <span className="n">01</span>
              <pre>{"brew install node@22"}</pre>
              <div>
                <h3>Doğru Node'u kur</h3>
                <p>Sistemine hiç dokunmayan, sağlama toplamı doğrulanmış özel bir Node.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">02</span>
              <pre>{"git clone … && npm install"}</pre>
              <div>
                <h3>career-ops'u al</h3>
                <p>Sabitlenmiş bir sürümden klonlanır, bağımlılıklar kurulur ve web arayüzü derlenir.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">03</span>
              <pre>{"npx playwright install chromium"}</pre>
              <div>
                <h3>PDF tarayıcısı kur</h3>
                <p>Ya da indirmeyi tamamen atla ve zaten sahip olduğun Chrome, Edge veya Brave'i kullan.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">04</span>
              <pre>{"mkdir ~/career-data && export CAREER_OPS_ROOT=…"}</pre>
              <div>
                <h3>Dosyalarının nerede duracağını seç</h3>
                <p>Bir kez klasör seç. career-ops güncellemeleri ona asla dokunmaz.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">05</span>
              <pre>{"claude auth login"}</pre>
              <div>
                <h3>Yapay zekâna giriş yap</h3>
                <p>CLI'ının kendi girişi, uygulamaya yerleşik bir terminalde. Kimlik bilgilerin CLI'da kalır.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">06</span>
              <pre>{"node web/server.mjs start"}</pre>
              <div>
                <h3>Sunucuyu her seferinde başlat</h3>
                <p>Uygulama onu başlatır, gösterir ve çıktığında kapatır.</p>
              </div>
            </article>
            <article className="chore chore-final">
              <span className="n">→</span>
              <div>
                <p className="big">Tek pencere.</p>
                <p>Uygulamayı aç, career-ops orada.</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
    <section className="section" id="features" aria-labelledby="features-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Özellikler</p>
          <h2 id="features-title" className="split"><span className="split-line"><span>Sıkıcı kısımları</span></span><span className="split-line"><span>{"senin yerine "}<em>yapan</em>{" küçük bir uygulama."}</span></span></h2>
          <p className="lede" data-reveal="">career-ops'un tek bir özelliğini bile değiştirmez. Gerçeğini kurar, career-ops'un kendi komutlarını çalıştırır ve career-ops'un kendi arayüzünü açar.</p>
        </div>
        <div className="bento" data-stagger="">
          <article className="card span-4 card-feature" data-tilt="">
            <div>
              <span className="ico">
                <svg viewBox="0 0 24 24">
                  <path d="M4 7h16M4 12h10M4 17h7" />
                  <path d="m15 16 2 2 4-4" />
                </svg>
              </span>
              <h3>README değil, bir kurulum sihirbazı</h3>
              <p>Beş kolay adım, yeni indirilmiş bir dosyadan çalışan career-ops'a götürür. Her adım ne yaptığını ilerleme çubuklarıyla gösterir; merak edersen bir ayrıntı günlüğü de var.</p>
            </div>
            <div className="shot"><img src={`${BASE}/assets/img/setup-install.jpg`} alt="Kurulum sihirbazının Install adımı: Node.js, git, career-ops ve PDF tarayıcısı hazır" loading="lazy" width="1400" height="841" /></div>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="16" rx="3" />
                <path d="m7 10 3 2-3 2M12 15h5" />
              </svg>
            </span>
            <h3>Terminalsiz giriş yap</h3>
            <p>"Sign in…" düğmesi, yapay zekâ CLI'ının kendi girişini uygulamanın içinde, gerçek bir terminalde açar (Windows'ta ConPTY).</p>
            <div className="mini-term"><span className="ps">$</span>{" claude auth login"}<br /><span className="ok">✓ Signed in</span></div>
          </article>
          <article className="card span-3" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" />
                <path d="M8 12.5 11 15l5-6" />
              </svg>
            </span>
            <h3>Giriş yapıp yapmadığını bilir</h3>
            <p>career-ops'un desteklediği yapay zekâ CLI'larını algılar, sürümlerini gösterir ve Claude Code ile Codex'te giriş yapılıp yapılmadığını denetler.</p>
            <div className="cli-chips"><span className="signed">Claude Code · Signed in</span><span className="signed">Codex · Signed in</span><span>Gemini CLI</span><span>OpenCode</span><span>Qwen</span><span>Copilot</span></div>
          </article>
          <article className="card span-3" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M7 3h7l5 5v13H7z" />
                <path d="M14 3v5h5M10 13h6M10 17h4" />
              </svg>
            </span>
            <h3>Elindeki tarayıcıyla PDF'ler</h3>
            <p>career-ops, sana uyarlanmış CV'leri PDF'e basar. Chrome, Edge veya Brave yüklüyse onu kullan ve career-ops'ta zaten olan bir ayarla ~280 MB'lık indirmeyi atla.</p>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              </svg>
            </span>
            <h3>Senin dosyaların, senin klasörün</h3>
            <p>CV, takipçi, raporlar ve PDF'ler seçtiğin tek bir klasörde durur. Yedekle, eşitle, sakla.</p>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <h3>Arkada hiçbir şey çalışır bırakmaz</h3>
            <p>Çıkınca yerel sunucu da kapanır. Windows'ta bir çökme bile Job Object sayesinde temizlenir.</p>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
                <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
              </svg>
            </span>
            <h3>Küçük, yerel yükleyiciler</h3>
            <p>Yönetici hakkı gerektirmeyen 3,3 MB'lık bir Windows yükleyicisi ve Apple silicon ile Intel Mac'ler için bir DMG.</p>
          </article>
        </div>
      </div>
    </section>
    <section className="section section-ink rounded-top" aria-labelledby="how-title">
      <div className="wrap">
        <div className="steps-split">
          <div className="sticky-shot">
            <div className="section-head" style={{"marginBottom":"32px"}}>
              <p className="eyebrow">Nasıl çalışır</p>
              <h2 id="how-title" className="split"><span className="split-line"><span>İndir. Tıkla.</span></span><span className="split-line"><span><em>İş ara.</em></span></span></h2>
              <p className="lede" data-reveal="">İlk seferde yaklaşık on dakika, çoğu indirmeleri beklemekle geçer. Sonrasında saniyeler içinde açılır.</p>
            </div>
            <img src={`${BASE}/assets/img/setup-ai.jpg`} alt="Yüklü yapay zekâ CLI'larını giriş rozetleriyle listeleyen yapay zekâ asistanı adımı" loading="lazy" width="1400" height="841" data-reveal="scale" style={{"borderRadius":"16px","border":"1px solid var(--line)","boxShadow":"var(--shadow)"}} />
          </div>
          <div className="steps" data-steps="">
            <div className="steps-line" aria-hidden="true"><b /></div>
            <div className="step">
              <span className="step-n">1</span>
              <div>
                <h3>Uygulamayı kur</h3>
                <p>DMG'yi ya da Windows yükleyicisini indir. Windows'ta yalnızca senin için kurulur; bu yüzden yönetici parolası gerekmez.</p>
              </div>
            </div>
            <div className="step">
              <span className="step-n">2</span>
              <div>
                <h3>"Install everything" düğmesine tıkla</h3>
                <p>Uygulama Node.js'i indirir (SHA-256'sını denetleyerek), career-ops'u sabitlenmiş bir sürümden klonlar, paketlerini kurar, web arayüzünü derler ve bir PDF tarayıcısı hazırlar.</p>
                <div className="tags"><code>node v26.15.0</code><code>career-ops v1.41.0</code><code>playwright</code></div>
              </div>
            </div>
            <div className="step">
              <span className="step-n">3</span>
              <div>
                <h3>Dosyaların için bir klasör seç</h3>
                <p>{"Varsayılan "}<code>Documents/career-ops desk</code>. Zaten career-ops mu kullanıyorsun? Mevcut klasörünü göster, her şey karşına çıksın.</p>
              </div>
            </div>
            <div className="step">
              <span className="step-n">4</span>
              <div>
                <h3>Yapay zekâ asistanını seç</h3>
                <p>{"career-ops'un kullanmasını istediğin CLI'ı seç ve gerekiyorsa orada hemen giriş yap. Seçim career-ops'un kendi "}<code>remember-cli.mjs</code>{" betiğiyle kaydedilir."}</p>
              </div>
            </div>
            <div className="step">
              <span className="step-n">5</span>
              <div>
                <h3>Denetle, sonra career-ops'u aç</h3>
                <p>{"career-ops'un kendi "}<code>doctor.mjs</code>{" betiği çalışır ve okunaklı bir kontrol listesi gösterir. Sonra career-ops pencerede açılır, CV'ne hazır."}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="section section-ink rounded-bottom" style={{"paddingTop":"0"}} aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="section-head center">
          <p className="eyebrow">Uygulamanın içi</p>
          <h2 id="gallery-title" className="split"><span className="split-line"><span>{"Gerçek career-ops, "}<em>gerçek bir pencerede.</em></span></span></h2>
        </div>
        <div className="gallery" data-gallery="">
          <figure>
            <img src={`${BASE}/assets/img/setup-install.jpg`} alt="Kurulum sihirbazı: Install adımı" loading="lazy" width="1400" height="841" />
            <figcaption>Kurulum</figcaption>
          </figure>
          <figure>
            <img src={`${BASE}/assets/img/setup-ai.jpg`} alt="Kurulum sihirbazı: yapay zekâ asistanı adımı" loading="lazy" width="1400" height="841" />
            <figcaption>Yapay zekâ asistanı</figcaption>
          </figure>
          <figure>
            <img src={`${BASE}/assets/img/main.jpg`} alt="career-ops desk penceresinin içinde çalışan career-ops'un kendi web arayüzü" loading="lazy" width="1400" height="841" />
            <figcaption>career-ops</figcaption>
          </figure>
        </div>
      </div>
    </section>
    <section className="section" aria-labelledby="arch-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Kaputun altında</p>
          <h2 id="arch-title" className="split"><span className="split-line"><span>Gerçeğin etrafında</span></span><span className="split-line"><span><em>ince bir kabuk.</em></span></span></h2>
          <p className="lede" data-reveal="">{"Tauri 2 ve yaklaşık 1.900 satır Rust ile HTML. Kurulum sayfası, career-ops'u değiştirmeden kuran ve "}<code>127.0.0.1</code>{" üzerinde çalıştıran bir Rust çekirdeğiyle konuşur."}</p>
        </div>
        <svg className="arch" viewBox="0 0 960 400" role="img" aria-label="Mimari: uygulamanın içinde kurulum sayfası ve Rust çekirdeği; yerel sunucu olarak career-ops motoru; dışarıda veri klasörün, yapay zekâ CLI'ları ve tarayıcı.">
          <rect className="group node" x="10" y="20" width="370" height="360" rx="22" />
          <text className="glabel node" x="32" y="48">career-ops desk</text>
          <rect className="group node" x="560" y="20" width="390" height="230" rx="22" />
          <text className="glabel node" x="582" y="48">career-ops (değiştirilmemiş)</text>
          <path className="wire" data-draw="" d="M195 130 V190" />
          <path className="flow" d="M380 230 C 470 230, 470 140, 580 140" />
          <path className="flow" d="M380 290 C 470 290, 470 330, 580 330" />
          <path className="flow" d="M755 180 V 270" />
          <path className="flow" d="M890 180 C 920 220, 920 300, 880 320" />
          <path className="wire" data-draw="" d="M330 70 C 460 40, 560 70, 600 95" />
          <g className="node">
            <rect className="box soft" x="40" y="72" width="310" height="58" rx="14" />
            <text x="62" y="98">Kurulum sayfası</text>
            <text className="t-small" x="62" y="116">index.html · vanilla JS · xterm.js</text>
          </g>
          <g className="node">
            <rect className="box brand" x="40" y="190" width="310" height="160" rx="16" />
            <text className="on-brand" x="62" y="218">Rust core (Tauri 2)</text>
            <text className="t-small" x="62" y="244" style={{"fill":"var(--on-brand)","opacity":".8"}}>{"provision · kurulum ve algılama"}</text>
            <text className="t-small" x="62" y="264" style={{"fill":"var(--on-brand)","opacity":".8"}}>{"engine · sunucuyu başlat ve durdur"}</text>
            <text className="t-small" x="62" y="284" style={{"fill":"var(--on-brand)","opacity":".8"}}>pty · giriş terminali</text>
            <text className="t-small" x="62" y="304" style={{"fill":"var(--on-brand)","opacity":".8"}}>proc · günlükler, PATH, Job Object</text>
            <text className="t-small" x="62" y="324" style={{"fill":"var(--on-brand)","opacity":".8"}}>settings · settings.json</text>
          </g>
          <text className="t-small node" x="205" y="166">IPC</text>
          <g className="node">
            <rect className="box" x="590" y="80" width="330" height="100" rx="14" />
            <text x="612" y="108">web/server.mjs</text>
            <text className="t-small" x="612" y="128">career-ops'un kendi arayüzü, 127.0.0.1:port</text>
            <text className="t-small" x="612" y="148">doctor.mjs · remember-cli.mjs</text>
            <text className="t-small" x="612" y="166">generate-pdf.mjs · …</text>
          </g>
          <g className="node">
            <rect className="box" x="590" y="270" width="160" height="100" rx="14" />
            <text x="610" y="300">Senin klasörün</text>
            <text className="t-small" x="610" y="320">CAREER_OPS_ROOT</text>
            <text className="t-small" x="610" y="338">cv.md · data/ ·</text>
            <text className="t-small" x="610" y="354">reports/ · output/</text>
          </g>
          <g className="node">
            <rect className="box" x="770" y="270" width="160" height="100" rx="14" />
            <text x="790" y="300">Yapay zekâ CLI + tarayıcı</text>
            <text className="t-small" x="790" y="320">claude · codex · …</text>
            <text className="t-small" x="790" y="338">Chromium ya da senin</text>
            <text className="t-small" x="790" y="354">Chrome / Edge</text>
          </g>
          <text className="t-small node" x="440" y="62">WebView gösterir</text>
          <text className="t-small node" x="430" y="174">başlatma + watchdog</text>
          <text className="t-small node" x="430" y="322">PTY / ConPTY</text>
        </svg>
        <p data-reveal="" style={{"marginTop":"28px"}}><Link className="btn btn-ghost" href="/docs/architecture/">Mimari dokümanlarını oku →</Link></p>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}} aria-labelledby="local-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">career-ops gibi, önce yerel</p>
          <h2 id="local-title" className="split"><span className="split-line"><span>Dışarıda barındırılan bir şey yok.</span></span><span className="split-line"><span><em>Kaydolacak bir şey yok.</em></span></span></h2>
        </div>
        <div className="stats" data-stagger="">
          <div className="stat"><b data-count="0">0</b><span>oluşturulacak hesap. Zaten ücretini ödediğin yapay zekâ CLI'ına giriş yap ya da ücretsiz birini kullan.</span></div>
          <div className="stat"><b>127.0.0.1</b><span>Sunucunun dinlediği tek adres: kendi makinen.</span></div>
          <div className="stat"><b data-count="3.3" data-suffix=" MB">3.3 MB</b><span>Windows yükleyicisi için. Geri kalan her şey kurulum sırasında indirilir.</span></div>
          <div className="stat"><b data-count="0">0</b><span>career-ops dosyası değişti. career-ops'u yayımlandığı haliyle çalıştırır.</span></div>
        </div>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}} aria-labelledby="faq-title">
      <div className="wrap" style={{"maxWidth":"900px"}}>
        <div className="section-head">
          <p className="eyebrow">Sorular</p>
          <h2 id="faq-title" className="split"><span className="split-line"><span>Sık sorulanlar.</span></span></h2>
        </div>
        <div className="faq" data-stagger="">
          <details>
            <summary>Bu resmî career-ops uygulaması mı?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>{"Hayır. career-ops'u değiştirmeden saran bağımsız, MIT lisanslı bir proje. "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">career-ops geliştiricilerine önerildi</a>{" ve adı kullanmak için izin istendi."}</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Terminal kullanmayı bilmem gerekiyor mu?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>Hayır. Terminali yalnızca yapay zekâ girişi sırasında, uygulamanın içindeki yerleşik terminalde göreceksin; o da senin yerine CLI'ının normal girişini çalıştırır.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Bir maliyeti var mı?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>Uygulama ve career-ops ücretsiz. career-ops işleri puanlamak gibi şeyler için bir yapay zekâ CLI'ı kullanır ve o CLI'ın kendi maliyetleri olabilir. career-ops ayrıca ücretsiz ve yerel motorları da destekler.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Verilerim nereye gidiyor?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>Bilgisayarında, seçtiğin klasöre. Uygulamanın sunucusu, hesabı ve analitiği yok. Yapay zekâ CLI'ın, doğrudan kullandığında olduğu gibi kendi sağlayıcısıyla konuşur.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>macOS ya da Windows açarken neden uyarı veriyor?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>{"Derlemeler henüz kod imzalı değil, çünkü imzalama sertifikaları para tutuyor. "}<Link href="/docs/install-macos/">macOS</Link>{" ve "}<Link href="/docs/install-windows/">Windows</Link>{" kurulum rehberleri onu güvenle nasıl açacağını gösteriyor."}</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Kurulumdan sonra ne kadar yer kaplıyor?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>Yaklaşık 1,6 GB: Node (~222 MB), career-ops ve paketleri (~800 MB) ve Chromium (~586 MB). PDF'ler için kendi Chrome ya da Edge'ini kullanırsan yaklaşık 1 GB.</p>
              </div>
            </div>
          </details>
        </div>
        <p data-reveal="" style={{"marginTop":"28px"}}><Link href="/docs/faq/">SSS'de daha fazla yanıt →</Link></p>
      </div>
    </section>
    <section className="section cta" aria-labelledby="cta-title">
      <div className="cta-orbit" aria-hidden="true"><span style={{"--s":"520"}} /><span style={{"--s":"760"}} /><span style={{"--s":"1020"}} /></div>
      <div className="wrap">
        <p className="eyebrow" style={{"justifyContent":"center"}}>Hazır olduğunda</p>
        <h2 id="cta-title" className="split"><span className="split-line"><span>Yazmayı bırak.</span></span><span className="split-line"><span><em>Başvurmaya başla.</em></span></span></h2>
        <div className="btn-row" data-reveal=""><Link className="btn btn-brand magnetic" href="/download/">{"İndir "}<span data-os-label="">ücretsiz</span></Link>{" "}<a className="btn btn-ghost magnetic" href="https://github.com/AnkitParekh007/career-ops-desk" rel="noopener">
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
{" GitHub'da yıldızla "}</a></div>
      </div>
    </section>
    </>
  );
}
