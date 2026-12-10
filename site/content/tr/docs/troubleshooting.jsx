import Link from "@/components/LocaleLink";

export const meta = {"title": "Sorun giderme · career-ops desk docs", "description": "Sık karşılaşılan career-ops desk sorunları için çözümler: kurulum hataları, sunucunun başlamaması, giriş ve PDF'ler."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Kullanım</p>
    <h1>Sorun giderme</h1>
    <p className="lede">Sorunların çoğu günlükte görünür. Önce oraya bak, sonra aşağıda belirtini bul.</p>
    <h2 id="find-the-logs">Günlükleri bul<a className="anchor" href="#find-the-logs" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <ul>
      <li><strong>Uygulamada:</strong>{" Help → Show Logs Folder (macOS) ya da uygulama menüsü → Show Logs Folder (Windows)."}</li>
      <li><strong>Kurulumda:</strong>{" canlı günlüğü görmek için herhangi bir adımın altındaki "}<strong>Details</strong>{" bölümünü aç."}</li>
      <li><strong>Diskte:</strong>{" "}<code>engine.log</code>{", "}<code>~/Library/Logs/app.careerdesk.desktop/</code>{" (macOS) veya "}<code>%LOCALAPPDATA%\app.careerdesk.desktop\logs\</code>{" (Windows) içindedir."}</li>
    </ul>
    <h2 id="install-step">Kurulum adımı<a className="anchor" href="#install-step" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <h3 id="node-js-download-fails-or-checksum-mismatch">Node.js indirilemiyor ya da "checksum mismatch" hatası<a className="anchor" href="#node-js-download-fails-or-checksum-mismatch" aria-label="Bu bölümün bağlantısı">#</a></h3>
    <p>{"İndirme yarıda kesilmiş ya da yolda değişmiş. "}<strong>Install everything</strong>{" düğmesine yeniden tıkla. Kurumsal bir proxy'nin arkasındaysan başka bir ağ dene."}</p>
    <h3 id="git-isn-t-found-after-installing-it">git yüklendikten sonra bulunamıyor<a className="anchor" href="#git-isn-t-found-after-installing-it" aria-label="Bu bölümün bağlantısı">#</a></h3>
    <p>{""}<strong>Check again</strong>{" düğmesine tıkla. Windows'ta hâlâ bulunamıyorsa uygulamadan çıkıp yeniden aç ki yeni "}<code>PATH</code>{" değerini alsın."}</p>
    <h3 id="career-ops-install-fails-during-npm">{"career-ops kurulumu "}<code>npm</code>{" sırasında başarısız oluyor"}<a className="anchor" href="#career-ops-install-fails-during-npm" aria-label="Bu bölümün bağlantısı">#</a></h3>
    <p>{"Genelde geçici bir ağ sorunudur. "}<strong>Install everything</strong>{" düğmesine yeniden tıkla: tamamlanan adımlar atlanır. Yaklaşık 1,6 GB boş yerin olduğundan emin ol."}</p>
    <h3 id="chromium-download-is-slow-or-fails">Chromium indirmesi yavaş ya da başarısız<a className="anchor" href="#chromium-download-is-slow-or-fails" aria-label="Bu bölümün bağlantısı">#</a></h3>
    <p>{"Bunun yerine kendi tarayıcını kullan ("}<Link href="/docs/pdfs/">{"PDF'ler ve tarayıcılar"}</Link>{" sayfasına bak)."}</p>
    <h2 id="opening-career-ops">career-ops'u açmak<a className="anchor" href="#opening-career-ops" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <h3 id="the-web-server-exited-before-it-was-ready">"The web server exited before it was ready"<a className="anchor" href="#the-web-server-exited-before-it-was-ready" aria-label="Bu bölümün bağlantısı">#</a></h3>
    <p>{"Günlükleri aç ve son satırlara bak. Yaygın nedenler eksik bir kurulum ("}<strong>Install everything</strong>{" adımını yeniden çalıştır) ya da yetersiz disk alanıdır."}</p>
    <h3 id="the-web-server-did-not-become-ready-within-2-minutes">"The web server did not become ready within 2 minutes"<a className="anchor" href="#the-web-server-did-not-become-ready-within-2-minutes" aria-label="Bu bölümün bağlantısı">#</a></h3>
    <p>{"Kurulumdan sonraki ilk başlatma eski makinelerde yavaş olabilir. "}<strong>Open career-ops</strong>{" düğmesine yeniden tıkla. Sürekli oluyorsa günlüğü bir issue'ya ekle."}</p>
    <h3 id="the-window-is-blank">Pencere boş<a className="anchor" href="#the-window-is-blank" aria-label="Bu bölümün bağlantısı">#</a></h3>
    <p>{"Yeniden yüklemek için "}<kbd>⌘</kbd>{" "}<kbd>R</kbd>{" / "}<kbd>Ctrl</kbd>{" "}<kbd>R</kbd>{" tuşlarına bas. Windows'ta WebView2'nin yüklü olduğundan emin ol ("}<Link href="/docs/install-windows/">Windows'ta kurulum</Link>{" sayfasına bak)."}</p>
    <h2 id="sign-in">Giriş<a className="anchor" href="#sign-in" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <h3 id="not-signed-in-even-though-i-signed-in">Giriş yaptığım hâlde "Not signed in" görünüyor<a className="anchor" href="#not-signed-in-even-though-i-signed-in" aria-label="Bu bölümün bağlantısı">#</a></h3>
    <p>{""}<strong>Check again</strong>{" düğmesine tıkla. Bazı CLI'lar kimlik bilgilerini yalnızca giriş komutları bittiğinde kaydeder. Tarayıcı üzerinden giriş yaptıysan terminal panelinde "}<strong>Finished</strong>{" yazdığından emin ol."}</p>
    <h3 id="my-cli-isn-t-listed-as-installed">CLI'ım yüklü olarak listelenmiyor<a className="anchor" href="#my-cli-isn-t-listed-as-installed" aria-label="Bu bölümün bağlantısı">#</a></h3>
    <p>{"Uygulama, career-ops ile aynı klasörlerde arar. CLI'ı alışılmadık bir yere kurduysan resmî yükleyicisiyle yeniden kur, sonra "}<strong>Check again</strong>{" düğmesine tıkla."}</p>
    <h2 id="start-fresh">Sıfırdan başla<a className="anchor" href="#start-fresh" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>Uygulamadan çık ve uygulama verisi klasörünü sil (<code>~/Library/Application Support/app.careerdesk.desktop</code>{" veya "}<code>%APPDATA%\app.careerdesk.desktop</code>). Kurulum bir sonraki sefer yeniden çalışır. Dosyalarının klasörüne dokunulmaz.</p>
    <h2 id="still-stuck">Hâlâ takıldın mı?<a className="anchor" href="#still-stuck" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p><a href="https://github.com/AnkitParekh007/career-ops-desk/issues/new" rel="noopener">Bir issue aç</a>{"; işletim sistemini, nelere tıkladığını ve "}<code>engine.log</code>{" dosyasının son 30 satırını ekle. Önce kişisel olan her şeyi sil."}</p>
    </>
  );
}
