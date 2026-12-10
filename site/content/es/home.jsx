import Link from "@/components/LocaleLink";
import { BASE } from "@/lib/site";
import { SITE_URL, REPO, VERSION, DOWNLOADS } from "@/lib/site";
import HomeEffects from "@/components/HomeEffects";
import JsonLd from "@/components/JsonLd";

const FAQ = [
  ["¿Es la app oficial de career-ops?", "No. Es un proyecto independiente con licencia MIT que envuelve career-ops sin modificarlo. Se ha propuesto a los mantenedores de career-ops y se ha solicitado permiso para usar el nombre."],
  ["¿Necesito saber usar una terminal?", "No. La única vez que verás una terminal es la integrada durante el inicio de sesión de la IA, y ejecuta por ti el inicio de sesión normal de tu CLI."],
  ["¿Cuesta algo?", "La app y career-ops son gratuitos. career-ops usa un CLI de IA para cosas como puntuar ofertas, y ese CLI puede tener sus propios costes. career-ops también admite motores gratuitos y locales."],
  ["¿Adónde van mis datos?", "A la carpeta que elijas, en tu ordenador. La app no tiene servidores, ni cuentas, ni analítica. Tu CLI de IA habla con su propio proveedor, igual que cuando lo usas directamente."],
  ["¿Por qué me avisa macOS o Windows al abrirla?", "Las compilaciones aún no están firmadas, porque los certificados de firma cuestan dinero. Las guías de instalación de macOS y Windows explican cómo abrirla con seguridad."],
  ["¿Cuánto ocupa una vez configurada?", "Unos 1.6 GB: Node (~222 MB), career-ops y sus paquetes (~800 MB) y Chromium (~586 MB). Son unos 1 GB si usas tu propio Chrome o Edge para los PDFs."],
];

const LD = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "career-ops desk",
    description: "Una app de escritorio gratuita para macOS y Windows que instala y ejecuta career-ops, el agente de búsqueda de empleo con IA de código abierto, sin usar la terminal.",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Búsqueda de empleo",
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

export const meta = {"title": "career-ops desk: career-ops sin la terminal", "description": "Una app de escritorio gratuita para macOS y Windows que instala career-ops, te inicia sesión en tu asistente de IA y abre career-ops en su propia ventana. Sin terminal, sin archivos de configuración."};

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
              <a className="hero-badge" href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener" data-reveal=""><b>Nuevo</b>{" Propuesto al proyecto career-ops → "}</a>
              <h1 id="hero-title" className="split"><span className="split-line"><span>career-ops,</span></span>{" "}<span className="split-line"><span>sin la</span></span>{" "}<span className="split-line"><span>terminal.</span></span></h1>
              <p className="lede" data-reveal="" style={{"--i":"3"}}>{" career-ops es un agente de búsqueda de empleo con IA de código abierto que se ejecuta en tu propio ordenador. Para configurarlo antes había que clonar un repositorio, instalar Node y Playwright, y escribir comandos. "}<strong>career-ops desk convierte todo eso en unos pocos clics.</strong></p>
              <div className="btn-row" data-reveal="" style={{"--i":"4"}}><Link className="btn btn-brand magnetic" href="/download/">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 19.5h14" />
  </svg>
{" Descargar "}  <span data-os-label="">gratis</span>
</Link>{" "}<Link className="btn btn-ghost magnetic" href="/docs/">Leer la documentación</Link></div>
              <ul className="hero-meta" data-reveal="" style={{"--i":"5"}}>
                <li>{"macOS y Windows"}</li>
                <li>{"Gratis y con licencia MIT"}</li>
                <li>Tus datos se quedan en tu equipo</li>
              </ul>
            </div>
            <div className="fold" data-fold="" data-reveal="scale" style={{"--i":"2"}} aria-label="Animación: una terminal llena de comandos de configuración se pliega hasta convertirse en una sencilla ventana de configuración">
              <span className="fold-label a">Antes</span>
              <span className="fold-label b">Después</span>
              <div className="win term" aria-hidden="true">
                <div className="win-bar"><i /><i /><i /><span>~/career-ops: zsh</span></div>
                <div className="term-body"><span className="tl"><span className="ps">{"$ "}</span><span className="c">git clone github.com/career-ops-hq/career-ops</span></span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">{"cd career-ops && npm install"}</span></span>{" "}<span className="tl out">added 1,284 packages in 48s</span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">{"npm --prefix web ci && npm --prefix web run build"}</span></span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">npx playwright install chromium</span></span>{" "}<span className="tl out">Downloading Chromium 140 MiB ▓▓▓▓▓▓▓░░░ 71%</span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">claude auth login</span></span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">node remember-cli.mjs claude</span></span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">node doctor.mjs</span></span>{" "}<span className="tl err">✗ node: command not found</span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="caret" /></span></div>
              </div>
              <div className="win appwin" aria-hidden="true">
                <div className="win-bar"><i /><i /><i /><span>career-ops desk</span></div>
                <div className="app-inner">
                  <div className="app-side">
                    <div className="app-logo"><img src={`${BASE}/assets/img/icon.svg`} alt="" />career-ops desk</div>
                    <div className="app-step"><span className="dot" />Welcome</div>
                    <div className="app-step"><span className="dot" />Install</div>
                    <div className="app-step"><span className="dot" />Your files</div>
                    <div className="app-step"><span className="dot" />AI assistant</div>
                    <div className="app-step"><span className="dot" />Health check</div>
                  </div>
                  <div className="app-main">
                    <h4>Install</h4>
                    <p>career-ops desk downloads these into its own folder. Nothing else on your computer changes.</p>
                    <div className="app-list">
                      <div className="app-row">
                        <div>
Node.js                          <small>v26.15.0 · checksum verified</small>
                          <div className="bar"><b /></div>
                        </div>
                        <span className="pill">Waiting</span>
                      </div>
                      <div className="app-row">
                        <div>
git                          <small>found on this computer</small>
                          <div className="bar"><b /></div>
                        </div>
                        <span className="pill">Waiting</span>
                      </div>
                      <div className="app-row">
                        <div>
career-ops                          <small>v1.41.0</small>
                          <div className="bar"><b /></div>
                        </div>
                        <span className="pill">Waiting</span>
                      </div>
                      <div className="app-row">
                        <div>
PDF browser                          <small>uses your Chrome</small>
                          <div className="bar"><b /></div>
                        </div>
                        <span className="pill">Waiting</span>
                      </div>
                    </div>
                    <span className="app-cta">Open career-ops →</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="scroll-cue" aria-hidden="true">Desplázate<i /></div>
        </div>
      </div>
    </section>
    <section className="marquee" aria-label="Funciona con los asistentes de IA que admite career-ops">
      <p className="marquee-label">Funciona con el CLI de IA que ya usas</p>
      <div className="marquee-track" aria-hidden="true"><span>Claude Code</span><span>Codex</span><span>Gemini CLI</span><span>Kimi Code</span><span>OpenCode</span><span>GitHub Copilot CLI</span><span>Qwen CLI</span><span>Pi</span><span>Antigravity CLI</span><span>Grok Build</span>{" "}<span>Claude Code</span><span>Codex</span><span>Gemini CLI</span><span>Kimi Code</span><span>OpenCode</span><span>GitHub Copilot CLI</span><span>Qwen CLI</span><span>Pi</span><span>Antigravity CLI</span><span>Grok Build</span></div>
    </section>
    <section className="chores" aria-labelledby="chores-title">
      <div className="chores-track" data-chores-track="">
        <div className="chores-stage">
          <div className="wrap section-head" style={{"marginBottom":"0"}}>
            <p className="eyebrow">Lo que te ahorras</p>
            <h2 id="chores-title" className="split"><span className="split-line"><span>{"Seis tareas. "}<em>Cero</em>{" comandos."}</span></span></h2>
          </div>
          <div className="chores-row" data-chores-row="">
            <article className="chore">
              <span className="n">01</span>
              <pre>{"brew install node@22"}</pre>
              <div>
                <h3>Instalar el Node correcto</h3>
                <p>Un Node privado, verificado con suma de comprobación, que nunca toca tu sistema.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">02</span>
              <pre>{"git clone … && npm install"}</pre>
              <div>
                <h3>Obtener career-ops</h3>
                <p>Clonado en una versión fijada, con las dependencias instaladas y la interfaz web compilada.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">03</span>
              <pre>{"npx playwright install chromium"}</pre>
              <div>
                <h3>Configurar un navegador para PDF</h3>
                <p>O sáltate la descarga por completo y usa el Chrome, Edge o Brave que ya tienes.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">04</span>
              <pre>{"mkdir ~/career-data && export CAREER_OPS_ROOT=…"}</pre>
              <div>
                <h3>Elegir dónde viven tus archivos</h3>
                <p>Elige una carpeta una sola vez. Las actualizaciones de career-ops nunca la tocan.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">05</span>
              <pre>{"claude auth login"}</pre>
              <div>
                <h3>Iniciar sesión en tu IA</h3>
                <p>El inicio de sesión propio de tu CLI, en una terminal integrada en la app. Tus credenciales se quedan en el CLI.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">06</span>
              <pre>{"node web/server.mjs start"}</pre>
              <div>
                <h3>Iniciar el servidor, cada vez</h3>
                <p>La app lo inicia, lo muestra y lo apaga cuando sales.</p>
              </div>
            </article>
            <article className="chore chore-final">
              <span className="n">→</span>
              <div>
                <p className="big">Una sola ventana.</p>
                <p>Abre la app y career-ops ya está ahí.</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
    <section className="section" id="features" aria-labelledby="features-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Funciones</p>
          <h2 id="features-title" className="split"><span className="split-line"><span>Una app pequeña que</span></span><span className="split-line"><span>{"se encarga de lo "}<em>aburrido</em>{"."}</span></span></h2>
          <p className="lede" data-reveal="">No cambia ni una sola función de career-ops. Instala el original, ejecuta los propios comandos de career-ops y abre la interfaz propia de career-ops.</p>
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
              <h3>Un asistente de configuración, no un README</h3>
              <p>Cinco pasos sencillos te llevan de una descarga nueva a career-ops en marcha. Cada paso muestra lo que hace, con barras de progreso y un registro de detalles si tienes curiosidad.</p>
            </div>
            <div className="shot"><img src={`${BASE}/assets/img/setup-install.jpg`} alt="El paso de instalación del asistente de configuración, con Node.js, git, career-ops y el navegador para PDF listos" loading="lazy" width="1400" height="841" /></div>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="16" rx="3" />
                <path d="m7 10 3 2-3 2M12 15h5" />
              </svg>
            </span>
            <h3>Inicia sesión sin terminal</h3>
            <p>"Sign in…" abre el inicio de sesión propio de tu CLI de IA dentro de la app, en una terminal real (ConPTY en Windows).</p>
            <div className="mini-term"><span className="ps">$</span>{" claude auth login"}<br /><span className="ok">✓ Signed in</span></div>
          </article>
          <article className="card span-3" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" />
                <path d="M8 12.5 11 15l5-6" />
              </svg>
            </span>
            <h3>Sabe si has iniciado sesión</h3>
            <p>Detecta los CLI de IA que admite career-ops, muestra sus versiones y comprueba si Claude Code y Codex tienen la sesión iniciada.</p>
            <div className="cli-chips"><span className="signed">Claude Code · Signed in</span><span className="signed">Codex · Signed in</span><span>Gemini CLI</span><span>OpenCode</span><span>Qwen</span><span>Copilot</span></div>
          </article>
          <article className="card span-3" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M7 3h7l5 5v13H7z" />
                <path d="M14 3v5h5M10 13h6M10 17h4" />
              </svg>
            </span>
            <h3>PDFs con el navegador que tienes</h3>
            <p>career-ops imprime a PDF los CV adaptados. Si tienes Chrome, Edge o Brave instalado, úsalo y evita la descarga de ~280 MB, mediante un ajuste que career-ops ya tiene.</p>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              </svg>
            </span>
            <h3>Tus archivos, tu carpeta</h3>
            <p>El CV, el seguimiento, los informes y los PDFs viven en una carpeta que eliges. Haz copia de seguridad, sincronízala, quédatela.</p>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <h3>No deja nada en ejecución</h3>
            <p>Cierras la app y el servidor local se va con ella. En Windows, incluso un fallo se limpia, gracias a un Job Object.</p>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
                <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
              </svg>
            </span>
            <h3>Instaladores pequeños y nativos</h3>
            <p>Un instalador de Windows de 3.3 MB sin permisos de administrador, y un DMG para Mac con Apple silicon e Intel.</p>
          </article>
        </div>
      </div>
    </section>
    <section className="section section-ink rounded-top" aria-labelledby="how-title">
      <div className="wrap">
        <div className="steps-split">
          <div className="sticky-shot">
            <div className="section-head" style={{"marginBottom":"32px"}}>
              <p className="eyebrow">Cómo funciona</p>
              <h2 id="how-title" className="split"><span className="split-line"><span>Descarga. Clic.</span></span><span className="split-line"><span><em>Búsqueda de empleo.</em></span></span></h2>
              <p className="lede" data-reveal="">Unos diez minutos la primera vez, casi todo esperando descargas. Después se abre en segundos.</p>
            </div>
            <img src={`${BASE}/assets/img/setup-ai.jpg`} alt="El paso del asistente de IA con la lista de CLI de IA instalados y sus insignias de sesión iniciada" loading="lazy" width="1400" height="841" data-reveal="scale" style={{"borderRadius":"16px","border":"1px solid var(--line)","boxShadow":"var(--shadow)"}} />
          </div>
          <div className="steps" data-steps="">
            <div className="steps-line" aria-hidden="true"><b /></div>
            <div className="step">
              <span className="step-n">1</span>
              <div>
                <h3>Instala la app</h3>
                <p>Descarga el DMG o el instalador de Windows. En Windows se instala solo para ti, así que no hace falta contraseña de administrador.</p>
              </div>
            </div>
            <div className="step">
              <span className="step-n">2</span>
              <div>
                <h3>Haz clic en "Install everything"</h3>
                <p>La app descarga Node.js (comprobando su SHA-256), clona career-ops en una versión fijada, instala sus paquetes, compila la interfaz web y configura un navegador para PDF.</p>
                <div className="tags"><code>node v26.15.0</code><code>career-ops v1.41.0</code><code>playwright</code></div>
              </div>
            </div>
            <div className="step">
              <span className="step-n">3</span>
              <div>
                <h3>Elige una carpeta para tus archivos</h3>
                <p>{"La predeterminada es "}<code>Documents/career-ops desk</code>. ¿Ya usas career-ops? Apúntala a tu carpeta existente y todo aparece.</p>
              </div>
            </div>
            <div className="step">
              <span className="step-n">4</span>
              <div>
                <h3>Elige tu asistente de IA</h3>
                <p>{"Elige el CLI que quieres que use career-ops e inicia sesión ahí mismo si hace falta. La elección se guarda con el propio "}<code>remember-cli.mjs</code>{" de career-ops."}</p>
              </div>
            </div>
            <div className="step">
              <span className="step-n">5</span>
              <div>
                <h3>Comprueba y abre career-ops</h3>
                <p>{"Se ejecuta el "}<code>doctor.mjs</code>{" propio de career-ops y muestra una lista de comprobación legible. Después career-ops se abre en la ventana, listo para tu CV."}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="section section-ink rounded-bottom" style={{"paddingTop":"0"}} aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="section-head center">
          <p className="eyebrow">Dentro de la app</p>
          <h2 id="gallery-title" className="split"><span className="split-line"><span>{"El career-ops de verdad, "}<em>en una ventana de verdad.</em></span></span></h2>
        </div>
        <div className="gallery" data-gallery="">
          <figure>
            <img src={`${BASE}/assets/img/setup-install.jpg`} alt="Asistente de configuración: paso de instalación" loading="lazy" width="1400" height="841" />
            <figcaption>Configuración</figcaption>
          </figure>
          <figure>
            <img src={`${BASE}/assets/img/setup-ai.jpg`} alt="Asistente de configuración: paso del asistente de IA" loading="lazy" width="1400" height="841" />
            <figcaption>Asistente de IA</figcaption>
          </figure>
          <figure>
            <img src={`${BASE}/assets/img/main.jpg`} alt="La interfaz web propia de career-ops ejecutándose dentro de la ventana de career-ops desk" loading="lazy" width="1400" height="841" />
            <figcaption>career-ops</figcaption>
          </figure>
        </div>
      </div>
    </section>
    <section className="section" aria-labelledby="arch-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Por dentro</p>
          <h2 id="arch-title" className="split"><span className="split-line"><span>Una capa fina alrededor</span></span><span className="split-line"><span><em>del original.</em></span></span></h2>
          <p className="lede" data-reveal="">{"Tauri 2 y unas 1,900 líneas de Rust y HTML. La página de configuración habla con un núcleo en Rust, que instala y ejecuta career-ops, sin modificar, en "}<code>127.0.0.1</code>.</p>
        </div>
        <svg className="arch" viewBox="0 0 960 400" role="img" aria-label="Arquitectura: página de configuración y núcleo en Rust dentro de la app; motor de career-ops como servidor local; tu carpeta de datos, los CLI de IA y el navegador fuera.">
          <rect className="group node" x="10" y="20" width="370" height="360" rx="22" />
          <text className="glabel node" x="32" y="48">career-ops desk</text>
          <rect className="group node" x="560" y="20" width="390" height="230" rx="22" />
          <text className="glabel node" x="582" y="48">career-ops (sin modificar)</text>
          <path className="wire" data-draw="" d="M195 130 V190" />
          <path className="flow" d="M380 230 C 470 230, 470 140, 580 140" />
          <path className="flow" d="M380 290 C 470 290, 470 330, 580 330" />
          <path className="flow" d="M755 180 V 270" />
          <path className="flow" d="M890 180 C 920 220, 920 300, 880 320" />
          <path className="wire" data-draw="" d="M330 70 C 460 40, 560 70, 600 95" />
          <g className="node">
            <rect className="box soft" x="40" y="72" width="310" height="58" rx="14" />
            <text x="62" y="98">Página de configuración</text>
            <text className="t-small" x="62" y="116">index.html · vanilla JS · xterm.js</text>
          </g>
          <g className="node">
            <rect className="box brand" x="40" y="190" width="310" height="160" rx="16" />
            <text className="on-brand" x="62" y="218">Rust core (Tauri 2)</text>
            <text className="t-small" x="62" y="244" style={{"fill":"var(--on-brand)","opacity":".8"}}>{"provision · instalar y detectar"}</text>
            <text className="t-small" x="62" y="264" style={{"fill":"var(--on-brand)","opacity":".8"}}>{"engine · iniciar y detener el servidor"}</text>
            <text className="t-small" x="62" y="284" style={{"fill":"var(--on-brand)","opacity":".8"}}>pty · terminal de inicio de sesión</text>
            <text className="t-small" x="62" y="304" style={{"fill":"var(--on-brand)","opacity":".8"}}>proc · registros, PATH, Job Object</text>
            <text className="t-small" x="62" y="324" style={{"fill":"var(--on-brand)","opacity":".8"}}>settings · settings.json</text>
          </g>
          <text className="t-small node" x="205" y="166">IPC</text>
          <g className="node">
            <rect className="box" x="590" y="80" width="330" height="100" rx="14" />
            <text x="612" y="108">web/server.mjs</text>
            <text className="t-small" x="612" y="128">interfaz propia de career-ops en 127.0.0.1:puerto</text>
            <text className="t-small" x="612" y="148">doctor.mjs · remember-cli.mjs</text>
            <text className="t-small" x="612" y="166">generate-pdf.mjs · …</text>
          </g>
          <g className="node">
            <rect className="box" x="590" y="270" width="160" height="100" rx="14" />
            <text x="610" y="300">Tu carpeta</text>
            <text className="t-small" x="610" y="320">CAREER_OPS_ROOT</text>
            <text className="t-small" x="610" y="338">cv.md · data/ ·</text>
            <text className="t-small" x="610" y="354">reports/ · output/</text>
          </g>
          <g className="node">
            <rect className="box" x="770" y="270" width="160" height="100" rx="14" />
            <text x="790" y="300">CLI de IA + navegador</text>
            <text className="t-small" x="790" y="320">claude · codex · …</text>
            <text className="t-small" x="790" y="338">Chromium o tu</text>
            <text className="t-small" x="790" y="354">Chrome / Edge</text>
          </g>
          <text className="t-small node" x="440" y="62">WebView muestra</text>
          <text className="t-small node" x="430" y="174">lanzar + watchdog</text>
          <text className="t-small node" x="430" y="322">PTY / ConPTY</text>
        </svg>
        <p data-reveal="" style={{"marginTop":"28px"}}><Link className="btn btn-ghost" href="/docs/architecture/">Leer la documentación de arquitectura →</Link></p>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}} aria-labelledby="local-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Primero en local, como career-ops</p>
          <h2 id="local-title" className="split"><span className="split-line"><span>Nada alojado.</span></span><span className="split-line"><span><em>Nada a lo que registrarse.</em></span></span></h2>
        </div>
        <div className="stats" data-stagger="">
          <div className="stat"><b data-count="0">0</b><span>cuentas que crear. Inicia sesión en el CLI de IA por el que ya pagas, o usa uno gratuito.</span></div>
          <div className="stat"><b>127.0.0.1</b><span>La única dirección en la que escucha el servidor: tu propio equipo.</span></div>
          <div className="stat"><b data-count="3.3" data-suffix=" MB">3.3 MB</b><span>el instalador de Windows. Todo lo demás se descarga durante la configuración.</span></div>
          <div className="stat"><b data-count="0">0</b><span>archivos de career-ops modificados. Ejecuta career-ops exactamente como se publicó.</span></div>
        </div>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}} aria-labelledby="faq-title">
      <div className="wrap" style={{"maxWidth":"900px"}}>
        <div className="section-head">
          <p className="eyebrow">Preguntas</p>
          <h2 id="faq-title" className="split"><span className="split-line"><span>Preguntas frecuentes.</span></span></h2>
        </div>
        <div className="faq" data-stagger="">
          <details>
            <summary>¿Es la app oficial de career-ops?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>{"No. Es un proyecto independiente con licencia MIT que envuelve career-ops sin modificarlo. Se ha "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">propuesto a los mantenedores de career-ops</a>{" y se ha solicitado permiso para usar el nombre."}</p>
              </div>
            </div>
          </details>
          <details>
            <summary>¿Necesito saber usar una terminal?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>No. La única vez que verás una terminal es la integrada durante el inicio de sesión de la IA, y ejecuta por ti el inicio de sesión normal de tu CLI.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>¿Cuesta algo?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>La app y career-ops son gratuitos. career-ops usa un CLI de IA para cosas como puntuar ofertas, y ese CLI puede tener sus propios costes. career-ops también admite motores gratuitos y locales.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>¿Adónde van mis datos?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>A la carpeta que elijas, en tu ordenador. La app no tiene servidores, ni cuentas, ni analítica. Tu CLI de IA habla con su propio proveedor, igual que cuando lo usas directamente.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>¿Por qué me avisa macOS o Windows al abrirla?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>{"Las compilaciones aún no están firmadas, porque los certificados de firma cuestan dinero. Las guías de "}<Link href="/docs/install-macos/">macOS</Link>{" y "}<Link href="/docs/install-windows/">Windows</Link>{" explican cómo abrirla con seguridad."}</p>
              </div>
            </div>
          </details>
          <details>
            <summary>¿Cuánto ocupa una vez configurada?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>Unos 1.6 GB: Node (~222 MB), career-ops y sus paquetes (~800 MB) y Chromium (~586 MB). Son unos 1 GB si usas tu propio Chrome o Edge para los PDFs.</p>
              </div>
            </div>
          </details>
        </div>
        <p data-reveal="" style={{"marginTop":"28px"}}><Link href="/docs/faq/">Más respuestas en las preguntas frecuentes →</Link></p>
      </div>
    </section>
    <section className="section cta" aria-labelledby="cta-title">
      <div className="cta-orbit" aria-hidden="true"><span style={{"--s":"520"}} /><span style={{"--s":"760"}} /><span style={{"--s":"1020"}} /></div>
      <div className="wrap">
        <p className="eyebrow" style={{"justifyContent":"center"}}>Listo cuando tú lo estés</p>
        <h2 id="cta-title" className="split"><span className="split-line"><span>Deja de teclear.</span></span><span className="split-line"><span><em>Empieza a postularte.</em></span></span></h2>
        <div className="btn-row" data-reveal=""><Link className="btn btn-brand magnetic" href="/download/">{"Descargar "}<span data-os-label="">gratis</span></Link>{" "}<a className="btn btn-ghost magnetic" href="https://github.com/AnkitParekh007/career-ops-desk" rel="noopener">
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
{" Dale una estrella en GitHub "}</a></div>
      </div>
    </section>
    </>
  );
}
