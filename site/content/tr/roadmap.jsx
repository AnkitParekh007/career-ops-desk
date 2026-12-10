
export const meta = {"title": "Yol haritası ve değişiklik günlüğü · career-ops desk", "description": "career-ops desk'te nelerin yapıldığı, sırada ne olduğu ve nelerin değiştiği."};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">{"Yol haritası ve değişiklik günlüğü"}</p>
        <h1 className="split"><span className="split-line"><span>Herkesin gözü önünde,</span></span><span className="split-line"><span><em>her seferinde bir kilometre taşı.</em></span></span></h1>
        <p className="lede" data-reveal="" style={{"--i":"2"}}>{"Projenin bugün nerede olduğu ve sırada neyin olduğu burada. Ayrıntılı günlük ve test kanıtları için "}<a href="https://github.com/AnkitParekh007/career-ops-desk/blob/main/docs/status/LEAN-CHECKPOINT.md" rel="noopener">GitHub'daki kontrol noktasına</a> bak.</p>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap" style={{"maxWidth":"860px"}}>
        <div className="timeline" data-stagger="">
          <article className="tl-item next">
            <span className="tl-tag">Sırada · M3</span>
            <h3>Uygulamanın içinden güncellemeler</h3>
            <p>{"career-ops'un kendi "}<code>update-system.mjs</code>{" betiği üzerinden tek tıkla career-ops güncellemeleri ve uygulamanın kendisi için güncelleme denetimi."}</p>
          </article>
          <article className="tl-item next">
            <span className="tl-tag">Devam ediyor</span>
            <h3>Windows, baştan sona</h3>
            <p>Windows yükleyicisi GitHub'ın sunucularında derleniyor ve otomatik kurulum, başlatma ve temizlik testini geçiyor. Sırada, gerçek bir Windows bilgisayarda kurulumun, girişin ve PDF'lerin elle baştan sona denenmesi var.</p>
          </article>
          <article className="tl-item next">
            <span className="tl-tag">Bekliyor</span>
            <h3>İmzalı yükleyiciler</h3>
            <p>İmzalama zaten derlemeye bağlandı. macOS ve Windows'un ilk açılışta uyarı vermeyi bırakması için Apple ve Windows imzalama sertifikaları gerekiyor.</p>
          </article>
          <article className="tl-item next">
            <span className="tl-tag">Bekliyor</span>
            <h3>Bir yuva ve bir ad</h3>
            <p>{"career-ops geliştiricilerine "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">Discussion #8919</a>{" içinde önerildi: bu proje career-ops'un içinde mi, eklenti olarak mı yoksa kendi başına bir proje olarak mı yer almalı? Adı kullanmak için izin istendi."}</p>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Yayımlandı · 0.1.0</span>
            <h3>İlk önizleme sürümü</h3>
            <ul>
              <li>{"macOS (Apple silicon ve Intel) ve Windows yükleyicileri "}<a href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest" rel="noopener">GitHub Releases</a>{" üzerinde, SHA-256 sağlama toplamlarıyla birlikte"}</li>
              <li>{"CI tarafından bir "}<code>desk-v*</code>{" etiketinden derlenip yayımlanıyor"}</li>
              <li>Şimdilik imzasız: kurulum rehberleri ilk seferde nasıl açılacağını gösteriyor</li>
            </ul>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Tamamlandı · M2</span>
            <h3>Giriş, PDF'ler, temizlik, yükleyiciler</h3>
            <ul>
              <li>Yapay zekâ CLI girişi için yerleşik terminal (xterm.js + PTY, Windows'ta ConPTY)</li>
              <li>Claude Code ve Codex için "Signed in / Not signed in" (giriş yapıldı / yapılmadı) durumu</li>
              <li>PDF'ler için Chromium indirmek yerine kendi Chrome, Edge ya da Brave tarayıcını kullanma</li>
              <li>Bir çökme sunucuyu asla açık bırakmasın diye Windows Job Object</li>
              <li>Tek bir GitHub Actions iş akışından DMG ve NSIS yükleyicileri, isteğe bağlı imzalamayla</li>
              <li>Adı career-ops desk olarak değiştirildi, career-ops'un turuncu tasarım değerleri kullanıldı</li>
            </ul>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Tamamlandı · M1</span>
            <h3>Kurulum sihirbazı</h3>
            <ul>
              <li>SHA-256 denetimli Node.js indirme, git algılama, career-ops'u sabitlenmiş bir etiketten klonlama</li>
              <li>Veri klasörünü seçme, career-ops'un kendi klasör düzeni ve işaretçisiyle</li>
              <li>{"career-ops'un desteklediği yapay zekâ CLI'larını algılama ve seçimini "}<code>remember-cli.mjs</code>{" ile kaydetme"}</li>
              <li>{"Sağlık denetimi: "}<code>doctor.mjs --json</code></li>
            </ul>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Tamamlandı · M0</span>
            <h3>Çalıştığını kanıtlayan bir prototip</h3>
            <p>{"Bir Tauri penceresi, career-ops'un kendi web sunucusunu boş bir yerel portta başlatıyor, gösteriyor ve temiz biçimde kapatıyor; "}<code>kill -9</code>{" sonrasında bile."}</p>
          </article>
        </div>
      </div>
    </section>
    </>
  );
}
