import Link from "@/components/LocaleLink";
import Mermaid from "@/components/Mermaid";

export const meta = {"title": "Mimari · career-ops desk docs", "description": "career-ops desk nasıl yapılmış: bir Tauri 2 kabuğu, bir Rust çekirdeği ve yerel sunucu olarak değiştirilmeden çalışan career-ops."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Kaputun altında</p>
    <h1>Mimari</h1>
    <p className="lede">Üç parça: tek bir HTML kurulum sayfası, Tauri 2 ile yapılmış bir Rust çekirdeği ve değiştirilmeden yerel bir Node sunucusu olarak çalışan, arayüzü pencerede gösterilen career-ops.</p>
    <h2 id="system-overview">Sisteme genel bakış<a className="anchor" href="#system-overview" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <Mermaid chart={"flowchart LR\n  subgraph APP[\"career-ops desk (Tauri 2)\"]\n    direction TB\n    UI[\"Setup UIapp/ui/index.html\"]\n    subgraph CORE[\"Rust core\"]\n      direction TB\n      LIB[\"lib.rs · window, menu, nav guard\"]\n      PROV[\"provision.rs · install & detect\"]\n      ENG[\"engine.rs · start / stop server\"]\n      PTY[\"pty.rs · sign-in terminal\"]\n      PROC[\"proc.rs · spawn, logs, Job Object\"]\n    end\n    UI <-- \"IPC\" --> CORE\n  end\n  subgraph ENGINE[\"career-ops (pinned tag)\"]\n    WD[\"Node watchdog\"] --> WEB[\"web/server.mjs on 127.0.0.1\"]\n    DOC[\"doctor.mjs · remember-cli.mjs · generate-pdf.mjs\"]\n  end\n  DATA[(\"Your folderCAREER_OPS_ROOT\")]\n  CLIS[\"AI CLIs\"]\n  BR[\"Chromium or your Chrome/Edge\"]\n  PROV -- \"download · git clone · npm\" --> ENGINE\n  ENG -- spawn --> WD\n  PTY -- \"PTY / ConPTY\" --> CLIS\n  LIB -- \"WebView shows\" --> WEB\n  ENGINE --> DATA\n  ENGINE --> CLIS\n  ENGINE --> BR\n"} />
    <h2 id="every-launch">Her başlatma<a className="anchor" href="#every-launch" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <Mermaid chart={"flowchart TD\n  A([App starts]) --> B{Setup complete?}\n  B -- no --> S[Setup wizard]\n  B -- yes --> C{Node, engine and folder present?}\n  C -- no --> S\n  C -- yes --> D[Pick a free loopback port]\n  D --> E[\"Spawn watchdog → web/server.mjs start -p PORT\"]\n  E --> F{HTTP below 500 within 2 min?}\n  F -- no --> X[Show error and logs]\n  F -- yes --> G[\"Show http://127.0.0.1:PORT/\"]\n"} />
    <h2 id="process-lifecycle">Süreç yaşam döngüsü<a className="anchor" href="#process-lifecycle" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>Hiçbir süreç uygulamadan uzun yaşamamalı. İki koruma katmanı var:</p>
    <ul>
      <li><strong>Normal çıkış:</strong>{" çıkarken uygulama sunucunun süreç grubuna "}<code>SIGTERM</code>{" gönderir, 5 saniye bekler, sonra "}<code>SIGKILL</code>{" gönderir. Windows'ta "}<code>taskkill /T /F</code>{" kullanır. Giriş terminali de durdurulur."}</li>
      <li><strong>Çökme ya da zorla kapatma:</strong>{" macOS'ta sunucu, uygulamanın borusu kapanınca tüm grubunu öldüren küçük bir Node watchdog'u altında çalışır ("}<code>kill -9</code>{" ile doğrulandı). Windows'ta sunucu ve terminal "}<code>KILL_ON_JOB_CLOSE</code>{" ile bir "}<strong>Job Object</strong>{" içinde durur; böylece uygulamanın süreci ortadan kalkınca Windows onları sonlandırır."}</li>
    </ul>
    <h2 id="rust-ui-commands">Rust ↔ UI komutları<a className="anchor" href="#rust-ui-commands" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>Komut</th>
          <th>Amaç</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>get_status</code></td>
          <td>Node / git / motor / tarayıcı durumu</td>
        </tr>
        <tr>
          <td><code>detect_clis</code></td>
          <td>Yüklü yapay zekâ CLI'ları, sürümler, giriş durumu</td>
        </tr>
        <tr>
          <td><code>run_task</code></td>
          <td>{"Tek bir kurulum görevini çalıştırır: "}<code>node</code>{", "}<code>git</code>{", "}<code>engine</code>{" or "}<code>chromium</code></td>
        </tr>
        <tr>
          <td><code>set_data_dir</code></td>
          <td>Klasörünü ayarlar ve hazırlar</td>
        </tr>
        <tr>
          <td><code>use_system_browser</code></td>
          <td>{"Şunu açıp kapatır: "}<code>CAREER_OPS_BROWSER_AUTODETECT</code></td>
        </tr>
        <tr>
          <td><code>choose_cli</code></td>
          <td>{"Yapay zekâ CLI'ını şununla kaydeder: "}<code>remember-cli.mjs</code></td>
        </tr>
        <tr>
          <td><code>run_doctor</code></td>
          <td>{"Şunu döndürür: "}<code>doctor.mjs --json</code></td>
        </tr>
        <tr>
          <td><code>finish_setup</code>{", "}<code>open_career_ops</code></td>
          <td>Sunucuyu başlatır ve gösterir</td>
        </tr>
        <tr>
          <td><code>term_start</code>{", "}<code>term_write</code>{", "}<code>term_resize</code>{", "}<code>term_stop</code></td>
          <td>Giriş terminali</td>
        </tr>
      </tbody>
    </table>
    <p>{"Rust'tan sayfaya olaylar: "}<code>progress</code>{", "}<code>log</code>{", "}<code>task-done</code>{", "}<code>engine-error</code>{", "}<code>term-data</code>{" ve "}<code>term-exit</code>.</p>
    <h2 id="environment-for-career-ops">career-ops için ortam<a className="anchor" href="#environment-for-career-ops" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <ul>
      <li><code>CAREER_OPS_ROOT</code>: senin klasörün.</li>
      <li><code>PATH</code>: önce yönetilen Node.</li>
      <li><code>PLAYWRIGHT_SKIP_BROWSER_GC=1</code>.</li>
      <li><code>PLAYWRIGHT_BROWSERS_PATH</code>{" bilerek "}<strong>ayarlanmaz</strong>{" ("}<Link href="/docs/pdfs/#job-sites-open-in-your-chrome">PDF'ler</Link>{" sayfasına bak)."}</li>
    </ul>
    <h2 id="tech-stack">Teknoloji yığını<a className="anchor" href="#tech-stack" aria-label="Bu bölümün bağlantısı">#</a></h2>
    <p>Tauri 2.13, Rust (stable), portable-pty 0.9, windows-sys 0.60, base64 0.22, @xterm/xterm 5.5.0 and @xterm/addon-fit 0.10.0. Kurulum sayfası, çerçevesiz düz HTML, CSS ve JavaScript'tir.</p>
    </>
  );
}
