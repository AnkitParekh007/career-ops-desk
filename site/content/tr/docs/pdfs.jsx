
export const meta = {"title": "PDF'ler ve tarayıcılar · career-ops desk docs", "description": "career-ops desk PDF oluşturmayı nasıl kurar ve Chromium indirmek yerine kendi Chrome, Edge veya Brave tarayıcını nasıl kullanırsın."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Kullanım</p>
    <h1>{"PDF'ler ve tarayıcılar"}</h1>
    <p className="lede">career-ops, sana uyarlanmış CV'leri ve ön yazıları başsız (headless) bir tarayıcıyla PDF'e basar. Birini indirebilir ya da zaten sahip olduğun tarayıcıyı kullanabilirsin.</p>
    <h2 id="option-a-download-chromium">Seçenek A: Chromium indir<a className="anchor" href="#option-a-download-chromium" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"Varsayılan yol. Uygulama, bir ilerleme çubuğuyla "}<code>playwright install chromium</code>{" komutunu Playwright'ın her kullanıcı için kullandığı olağan önbelleğe çalıştırır. Chromium, başsız kabuğu ve ffmpeg birlikte yaklaşık 586 MB tutar."}</p>
    <h2 id="option-b-use-your-browser">Seçenek B: kendi tarayıcını kullan<a className="anchor" href="#option-b-use-your-browser" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"Brave, Google Chrome, Microsoft Edge ya da Chromium yüklüyse PDF tarayıcısı satırında "}<strong>{"Use <browser>"}</strong>{" (tarayıcıyı kullan) görünür. Buna tıklamak:"}</p>
    <ul>
      <li>{"klasöründeki "}<code>.env</code>{" dosyasına "}<code>CAREER_OPS_BROWSER_AUTODETECT=1</code>{" satırını yazar; bu, career-ops'un bunun için kendi ayarıdır;"}</li>
      <li>hiçbir şey indirmeden satırı hazır olarak işaretler.</li>
    </ul>
    <p>{"career-ops sonra tarayıcıyı kendi bulur; Brave, Chrome, Edge ve Chromium'u bu sırayla kontrol eder. "}<strong>Download instead</strong>{" (bunun yerine indir) satırı kaldırır ve A seçeneğine döner."}</p>
    <h2 id="job-sites-open-in-your-chrome">İş siteleri Chrome'unda açılır<a className="anchor" href="#job-sites-open-in-your-chrome" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"career-ops, üçüncü taraf iş sayfalarını yüklü ve otomatik güncellenen Google Chrome'unda açar. Uygulama "}<code>PLAYWRIGHT_BROWSERS_PATH</code>{" değişkenini bilerek ayarlamaz, çünkü ayarlamak bu davranışı kapatırdı."}</p>
    <h2 id="the-pdf-helper-process">PDF yardımcı süreci<a className="anchor" href="#the-pdf-helper-process" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>career-ops, tekrarlanan PDF'leri hızlı yapmak için arka planda küçük bir PDF süreci (<code>generate-pdf.mjs --pdf-server</code>) başlatır. 30 dakika boşta kalınca kendiliğinden çıkar. Bu career-ops'un tasarımı; bu yüzden macOS'ta uygulamadan çıktıktan sonra bir süre görebilirsin.</p>
    </>
  );
}
