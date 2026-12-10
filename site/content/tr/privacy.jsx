
export const meta = {"title": "Gizlilik · career-ops desk", "description": "career-ops desk ve bu web sitesinin verilerinle neler yaptığı, neler yapmadığı."};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">Gizlilik</p>
        <h1 className="split"><span className="split-line"><span>Kısa, çünkü</span></span><span className="split-line"><span><em>anlatacak pek bir şey yok.</em></span></span></h1>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap prose" style={{"maxWidth":"760px"}} data-reveal="">
        <h2>Uygulama</h2>
        <ul>
          <li><strong>Hesap yok, analitik yok, telemetri yok.</strong>{" Uygulamanın kendine ait sunucuları yok."}</li>
          <li><strong>Dosyaların seçtiğin klasörde kalır</strong>, kendi bilgisayarında.</li>
          <li>
            <strong>Ağ kullanımı</strong>
{" kurulumla ve career-ops'un kendi yaptığı işlerle sınırlıdır: "}            <ul>
              <li>kurulum sırasında: Node.js'i indirme (nodejs.org), career-ops'u klonlama (GitHub), paketleri yükleme (npm) ve isteğe bağlı olarak Chromium (Playwright'ın CDN'i);</li>
              <li>kullanırken: career-ops'un yaptığı her şey, örneğin iş ilanlarını çekmek, ve yapay zekâ CLI'ının sağlayıcısına gönderdiği her şey.</li>
            </ul>
          </li>
          <li><strong>Kimlik bilgileri.</strong>{" Yapay zekâ girişi, CLI'ının kendi akışıdır. Uygulama kimlik bilgilerini asla okumaz, saklamaz ya da günlüğe yazmaz. \"Signed in\" (giriş yapıldı) durumunu göstermek için yalnızca CLI'ın durum komutunun başarılı olup olmadığına bakar."}</li>
          <li><strong>Günlükler</strong>{" bilgisayarında kalır (Help → Show Logs Folder)."}</li>
        </ul>
        <h2>Bu web sitesi</h2>
        <ul>
          <li>{"GitHub Pages üzerinde barındırılıyor; bu yüzden ziyaretini GitHub, "}<a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">gizlilik bildirimi</a> kapsamında işler.</li>
          <li>Yazı tipleri ve tüm betikler bu siteden sunulur. Google'dan ya da başka bir üçüncü taraftan hiçbir şey yüklenmez.</li>
          <li>Çerez, analitik ya da izleyici yok. Açık/koyu tema tercihin yalnızca tarayıcının yerel depolamasında saklanır.</li>
        </ul>
      </div>
    </section>
    </>
  );
}
