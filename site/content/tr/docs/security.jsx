
export const meta = {"title": "Güvenlik ve gizlilik modeli · career-ops desk docs", "description": "career-ops desk web içeriğinin neler yapabileceğini nasıl sınırlar, kimlik bilgilerini nasıl ele alır ve indirmeleri nasıl doğrular."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Kaputun altında</p>
    <h1>{"Güvenlik ve gizlilik modeli"}</h1>
    <p className="lede">Uygulama yerel bir web sunucusu çalıştırır ve web içeriği gösterir; bu yüzden kendi kurulum sayfası ile geri kalan her şey arasına net bir sınır çizer.</p>
    <h2 id="only-the-setup-page-can-call-rust">Rust'ı yalnızca kurulum sayfası çağırabilir<a className="anchor" href="#only-the-setup-page-can-call-rust" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"Tauri'nin IPC izinleri yalnızca pakete dahil "}<code>index.html</code>{" için geçerlidir ve "}<code>core</code>{", "}<code>dialog:allow-open</code>{" ile "}<code>opener:default</code>{" ile sınırlıdır. "}<code>127.0.0.1</code>{" adresinden sunulan career-ops sayfası, uygulamanın komutlarına "}<strong>hiçbir</strong>{" erişim alamaz."}</p>
    <h2 id="navigation-guard">Gezinme koruması<a className="anchor" href="#navigation-guard" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"Pencere yalnızca uygulamanın kendi sayfalarını ve döngü adresindeki (loopback) sunucuyu gösterebilir. "}<code>target="_blank"</code>{" ve "}<code>window.open</code>{" dahil diğer tüm bağlantılar bunun yerine varsayılan tarayıcında açılır."}</p>
    <h2 id="local-only">Yalnızca yerel<a className="anchor" href="#local-only" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"Sunucu, rastgele boş bir portta "}<code>127.0.0.1</code>{" adresine bağlanır. Ağında hiçbir şey dinlemez ve hiçbir şey dışarıda barındırılmaz."}</p>
    <h2 id="credentials">Kimlik bilgileri<a className="anchor" href="#credentials" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <ul>
      <li>Giriş, CLI'ının kendi akışıdır ve gerçek bir terminalde yapılır. Uygulama yazdıklarını okumaz, saklamaz ya da iletmez.</li>
      <li>Giriş yapıldı denetimleri yalnızca çıkış kodunu ve ayrıştırılmış sonucu kullanır. Çıktıları asla günlüğe yazılmaz.</li>
      <li>Uygulama asla parola, API anahtarı ya da token istemez.</li>
    </ul>
    <h2 id="verified-pinned-downloads">Doğrulanmış, sabitlenmiş indirmeler<a className="anchor" href="#verified-pinned-downloads" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <ul>
      <li>Node.js arşivleri, açılmadan önce uygulamaya gömülü SHA-256 değerleriyle doğrulanır.</li>
      <li>career-ops, hareketli bir dal yerine sabit bir sürüm etiketinden klonlanır.</li>
    </ul>
    <h2 id="builds">Derlemeler<a className="anchor" href="#builds" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>Yükleyiciler bu herkese açık depodan GitHub Actions ile derlenir; bu yüzden iş akışını herkes okuyabilir. Kod imzalama (Apple notarizasyonu ve Windows Authenticode) zaten bağlandı ve sertifikalar eklenince devreye girecek.</p>
    <h2 id="reporting-a-problem">Sorun bildirmek<a className="anchor" href="#reporting-a-problem" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"Bir güvenlik sorunu mu buldun? Lütfen herkese açık bir issue yerine GitHub'ın "}<a href="https://github.com/AnkitParekh007/career-ops-desk/security/advisories/new" rel="noopener">özel güvenlik açığı bildirimini</a>{" kullan."}</p>
    </>
  );
}
