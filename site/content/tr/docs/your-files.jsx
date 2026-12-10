export const meta = {"title": "Dosyaların · career-ops desk docs", "description": "career-ops desk CV'ni, takipçini, raporlarını ve PDF'lerini nerede tutar ve bu klasörü nasıl taşır, yedekler veya yeniden kullanırsın."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Kullanım</p>
    <h1>Dosyaların</h1>
    <p className="lede">Sana ait olan her şey, seçtiğin tek bir klasörde durur. Uygulama ve career-ops güncellemeleri ona asla dokunmaz.</p>
    <h2 id="two-kinds-of-files">İki tür dosya<a className="anchor" href="#two-kinds-of-files" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"career-ops, "}<strong>senin verilerini</strong>{" "}<strong>kendi kodundan</strong>{" ayırır ("}<a href="https://github.com/career-ops-hq/career-ops/blob/main/DATA_CONTRACT.md" rel="noopener">veri sözleşmesi</a>{"). Uygulama bunları diskte ayrı tutar:"}</p>
    <table>
      <thead>
        <tr>
          <th>Senin klasörün</th>
          <th>Uygulama klasörü</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>cv.md</code>{", "}<code>config/</code>{", "}<code>data/</code>{", "}<code>reports/</code>{", "}<code>output/</code>{", "}<code>.env</code>{" …"}</td>
          <td>{"Node.js, career-ops checkout'u ve paketleri, "}<code>settings.json</code></td>
        </tr>
        <tr>
          <td>Bunu yedekle</td>
          <td>İstediğin zaman silinip yeniden kurulabilir</td>
        </tr>
      </tbody>
    </table>
    <h2 id="how-it-works">Nasıl çalışır<a className="anchor" href="#how-it-works" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"Uygulamanın başlattığı her career-ops sürecinde "}<code>CAREER_OPS_ROOT</code>{" senin klasörüne ayarlanır; bu, career-ops'un bunun için sunduğu anahtardır. Uygulama ayrıca career-ops'un işaretçi dosyasını checkout'a yazar; böylece orada başlatılan bir yapay zekâ CLI oturumu aynı klasörü kullanır."}</p>
    <h2 id="already-using-career-ops">Zaten career-ops kullanıyor musun?<a className="anchor" href="#already-using-career-ops" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{""}<strong>Your files</strong>{" adımında "}<strong>Choose another folder…</strong>{" düğmesine tıkla ve zaten kullandığın klasörü seç. İçindeki her şey uygulamada görünür."}</p>
    <div className="callout">
      <p>{"Uygulamanın kendi career-ops kopyasının "}<em>dışında</em>{" bir klasör seç. Uygulama o konumu reddeder; böylece güncellemeler verilerinin üzerine asla yazamaz."}</p>
    </div>
    <h2 id="back-up-sync">{"Yedekleme ve eşitleme"}<a className="anchor" href="#back-up-sync" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>Normal bir klasör olduğu için Time Machine, File History, iCloud Drive, OneDrive ya da git hepsi işe yarar. Makineler arasında eşitliyorsan career-ops'u aynı anda iki makinede çalıştırmaktan kaçın.</p>
    <h2 id="the-env-file">{""}<code>.env</code>{" dosyası"}<a className="anchor" href="#the-env-file" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>{"Uygulama klasöründeki "}<code>.env</code>{" dosyasına yalnızca career-ops'un kendi ayarlarını yazar:"}</p>
    <ul>
      <li><code>CAREER_OPS_CLI</code>{": seçtiğin yapay zekâ asistanı ("}<code>remember-cli.mjs</code> tarafından yazılır).</li>
      <li><code>CAREER_OPS_BROWSER_AUTODETECT=1</code>: yalnızca PDF'ler için kendi tarayıcını seçtiysen.</li>
    </ul>
    </>
  );
}
