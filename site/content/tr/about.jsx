
export const meta = {"title": "Hakkında · career-ops desk", "description": "career-ops desk neden var, career-ops ile nasıl bir ilişkisi var ve hangi kurallara uyuyor."};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">Hakkında</p>
        <h1 className="split"><span className="split-line"><span>Daha fazla insanı hak eden</span></span><span className="split-line"><span><em>bir araç için bir masa.</em></span></span></h1>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap prose" style={{"maxWidth":"760px"}} data-reveal="">
        <p className="lede">career-ops, ortalıktaki en özenle tasarlanmış iş arama araçlarından biri. Önce yerel çalışıyor, süreçte insanı bırakıyor ve ücretsiz. Ama kullanmak için terminalde rahat olman gerekiyor, iş arayanların çoğu da değil.</p>
        <p>career-ops desk bu açığı kapatmak için var. career-ops'u kuran, çalışır durumda tutan ve sonra yoldan çekilen küçük bir yerel uygulama. Gerçekten yaptığın her şey, yani tarama, puanlama, uyarlama ve takip, career-ops'un kendi arayüzünde gerçekleşir.</p>
        <h2>career-ops ile ilişkisi</h2>
        <p>{"career-ops desk, "}<strong>bağımsız bir topluluk projesidir</strong>. Resmî bir career-ops ürünü değildir ve geliştiricileri tarafından onaylanmış değildir. career-ops'u fork'lamaz ya da yamalamaz. Yayımlanmış bir sürümü indirir ve olduğu gibi çalıştırır.</p>
        <p>{"Masaüstü uygulaması, career-ops geliştiricisinin "}<em>gerçek bir yön</em>{" olarak nitelendirdiği bir şey ve bunun için kararlı bir arayüz öneren açık bir RFC var ("}<a href="https://github.com/career-ops-hq/career-ops/issues/1029" rel="noopener">#1029</a>{"). Bu uygulama, nerede yer alması gerektiği sorularak "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">Discussion #8919</a>{" içinde önerildi."}</p>
        <h2>Uyduğu kurallar</h2>
        <ol className="step-list">
          <li><strong>career-ops'u asla değiştirme.</strong>{" Yama yok, yeni veri biçimi yok. career-ops'un "}<a href="https://github.com/career-ops-hq/career-ops/blob/main/DATA_CONTRACT.md" rel="noopener">Kullanıcı/Sistem katmanı sözleşmesine</a> uyar.</li>
          <li><strong>career-ops'un kendi anahtarlarını kullan</strong>{", örneğin "}<code>CAREER_OPS_ROOT</code>{", "}<code>CAREER_OPS_BROWSER_AUTODETECT</code>{", "}<code>remember-cli.mjs</code>{" ve "}<code>doctor.mjs --json</code>.</li>
          <li><strong>Yerel kal.</strong>{" Hiçbir şey dışarıda barındırılmaz ve sunucu yalnızca "}<code>127.0.0.1</code>{" adresini dinler."}</li>
          <li><strong>Geride hiçbir şey bırakma.</strong>{" Uygulamanın başlattığı her süreç, uygulama durunca durur."}</li>
          <li><strong>career-ops gibi görün.</strong>{" Onun tasarım değerleri, onun turuncusu ve başka vurgu rengi yok."}</li>
        </ol>
        <h2>{"Ad ve marka"}</h2>
        <p>{"\"career-ops\" adı ve görsel kimliği, "}<a href="https://github.com/career-ops-hq/career-ops/blob/main/TRADEMARK.md" rel="noopener">ticari marka politikası</a>{" uyarınca career-ops geliştiricisine aittir. \"career-ops desk\" adını ve turuncuyu kullanmak için yazılı izin istendi. İzin verilmezse uygulamanın adı ve rengi değiştirilecek."}</p>
        <h2>Emeği geçenler</h2>
        <ul>
          <li><a href="https://github.com/career-ops-hq/career-ops" rel="noopener">career-ops</a>{", Santiago Fernández de Valderrama ve katkıda bulunanlar (MIT)"}</li>
          <li><a href="https://tauri.app" rel="noopener">Tauri</a>{", "}<a href="https://xtermjs.org" rel="noopener">xterm.js</a>{" ve "}<a href="https://github.com/wez/wezterm/tree/main/pty" rel="noopener">portable-pty</a></li>
          <li>Ankit Parekh tarafından, Claude Code'un yardımıyla geliştirildi. MIT lisanslı.</li>
        </ul>
        <p><a className="btn btn-brand" href="https://github.com/AnkitParekh007/career-ops-desk" rel="noopener">Kaynak kodu GitHub'da gör</a></p>
      </div>
    </section>
    </>
  );
}
