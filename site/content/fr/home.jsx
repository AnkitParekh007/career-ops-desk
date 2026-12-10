import Link from "@/components/LocaleLink";
import { BASE } from "@/lib/site";
import { SITE_URL, REPO, VERSION, DOWNLOADS } from "@/lib/site";
import HomeEffects from "@/components/HomeEffects";
import JsonLd from "@/components/JsonLd";

const FAQ = [
  ["Est-ce l'application officielle de career-ops ?", "Non. C'est un projet indépendant, sous licence MIT, qui enveloppe career-ops sans le modifier. Il a été proposé aux mainteneurs de career-ops, et l'autorisation d'utiliser le nom a été demandée."],
  ["Dois-je savoir utiliser un terminal ?", "Non. La seule fois où vous verrez un terminal, c'est celui intégré pendant la connexion à l'IA, et il lance à votre place la connexion habituelle de votre CLI."],
  ["Est-ce que ça coûte quelque chose ?", "L'application et career-ops sont gratuits. career-ops utilise un CLI d'IA pour des tâches comme l'évaluation des offres, et ce CLI peut avoir ses propres coûts. career-ops prend aussi en charge des moteurs gratuits et locaux."],
  ["Où vont mes données ?", "Dans le dossier que vous choisissez, sur votre ordinateur. L'application n'a ni serveurs, ni comptes, ni outils d'analyse. Votre CLI d'IA communique avec son propre fournisseur, comme lorsque vous l'utilisez directement."],
  ["Pourquoi macOS ou Windows m'avertit-il à l'ouverture ?", "Les versions ne sont pas encore signées numériquement, car les certificats de signature coûtent de l'argent. Les guides d'installation pour macOS et Windows expliquent comment l'ouvrir en toute sécurité."],
  ["Quelle taille fait-elle une fois installée ?", "Environ 1,6 Go : Node (~222 Mo), career-ops et ses paquets (~800 Mo) et Chromium (~586 Mo). Comptez environ 1 Go si vous utilisez votre propre Chrome ou Edge pour les PDF."],
];

const LD = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "career-ops desk",
    description: "Une application de bureau gratuite pour macOS et Windows qui installe et lance career-ops, l'agent IA open source de recherche d'emploi, sans passer par le terminal.",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Job search",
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

export const meta = {"title": "career-ops desk : career-ops sans le terminal", "description": "Une application de bureau gratuite pour macOS et Windows qui installe career-ops, vous connecte à votre assistant IA et ouvre career-ops dans sa propre fenêtre. Sans terminal, sans fichiers de configuration."};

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
              <a className="hero-badge" href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener" data-reveal=""><b>Nouveau</b>{" Proposé au projet career-ops → "}</a>
              <h1 id="hero-title" className="split"><span className="split-line"><span>career-ops,</span></span>{" "}<span className="split-line"><span>sans le</span></span>{" "}<span className="split-line"><span>terminal.</span></span></h1>
              <p className="lede" data-reveal="" style={{"--i":"3"}}>{" career-ops est un agent IA open source de recherche d'emploi qui tourne sur votre propre ordinateur. Pour l'installer, il fallait cloner un dépôt, installer Node et Playwright, puis taper des commandes. "}<strong>career-ops desk transforme tout cela en quelques clics.</strong></p>
              <div className="btn-row" data-reveal="" style={{"--i":"4"}}><Link className="btn btn-brand magnetic" href="/download/">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 19.5h14" />
  </svg>
{" Télécharger "}  <span data-os-label="">gratuit</span>
</Link>{" "}<Link className="btn btn-ghost magnetic" href="/docs/">Lire la documentation</Link></div>
              <ul className="hero-meta" data-reveal="" style={{"--i":"5"}}>
                <li>{"macOS & Windows"}</li>
                <li>{"Gratuit & sous licence MIT"}</li>
                <li>Vos données restent sur votre machine</li>
              </ul>
            </div>
            <div className="fold" data-fold="" data-reveal="scale" style={{"--i":"2"}} aria-label="Animation : un terminal plein de commandes d'installation se replie en une simple fenêtre de configuration">
              <span className="fold-label a">Avant</span>
              <span className="fold-label b">Après</span>
              <div className="win term" aria-hidden="true">
                <div className="win-bar"><i /><i /><i /><span>~/career-ops: zsh</span></div>
                <div className="term-body"><span className="tl"><span className="ps">{"$ "}</span><span className="c">git clone github.com/career-ops-hq/career-ops</span></span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">{"cd career-ops && npm install"}</span></span>{" "}<span className="tl out">added 1,284 packages in 48s</span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">{"npm --prefix web ci && npm --prefix web run build"}</span></span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">npx playwright install chromium</span></span>{" "}<span className="tl out">Downloading Chromium 140 MiB ▓▓▓▓▓▓▓░░░ 71%</span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">claude auth login</span></span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">node remember-cli.mjs claude</span></span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">node doctor.mjs</span></span>{" "}<span className="tl err">✗ node: command not found</span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="caret" /></span></div>
              </div>
              <div className="win appwin" aria-hidden="true">
                <div className="win-bar"><i /><i /><i /><span>career-ops desk</span></div>
                <div className="app-inner">
                  <div className="app-side">
                    <div className="app-logo"><img src={`${BASE}/assets/img/icon.svg`} alt="" />career-ops desk</div>
                    <div className="app-step"><span className="dot" />Bienvenue</div>
                    <div className="app-step"><span className="dot" />Installation</div>
                    <div className="app-step"><span className="dot" />Vos fichiers</div>
                    <div className="app-step"><span className="dot" />Assistant IA</div>
                    <div className="app-step"><span className="dot" />Vérification</div>
                  </div>
                  <div className="app-main">
                    <h4>Installation</h4>
                    <p>career-ops desk télécharge ces éléments dans son propre dossier. Rien d'autre ne change sur votre ordinateur.</p>
                    <div className="app-list">
                      <div className="app-row">
                        <div>
Node.js                          <small>v26.15.0 · somme de contrôle vérifiée</small>
                          <div className="bar"><b /></div>
                        </div>
                        <span className="pill">En attente</span>
                      </div>
                      <div className="app-row">
                        <div>
git                          <small>trouvé sur cet ordinateur</small>
                          <div className="bar"><b /></div>
                        </div>
                        <span className="pill">En attente</span>
                      </div>
                      <div className="app-row">
                        <div>
career-ops                          <small>v1.41.0</small>
                          <div className="bar"><b /></div>
                        </div>
                        <span className="pill">En attente</span>
                      </div>
                      <div className="app-row">
                        <div>
Navigateur PDF                          <small>utilise votre Chrome</small>
                          <div className="bar"><b /></div>
                        </div>
                        <span className="pill">En attente</span>
                      </div>
                    </div>
                    <span className="app-cta">Ouvrir career-ops →</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="scroll-cue" aria-hidden="true">Défiler<i /></div>
        </div>
      </div>
    </section>
    <section className="marquee" aria-label="Compatible avec les assistants IA pris en charge par career-ops">
      <p className="marquee-label">Compatible avec le CLI d'IA que vous utilisez déjà</p>
      <div className="marquee-track" aria-hidden="true"><span>Claude Code</span><span>Codex</span><span>Gemini CLI</span><span>Kimi Code</span><span>OpenCode</span><span>GitHub Copilot CLI</span><span>Qwen CLI</span><span>Pi</span><span>Antigravity CLI</span><span>Grok Build</span>{" "}<span>Claude Code</span><span>Codex</span><span>Gemini CLI</span><span>Kimi Code</span><span>OpenCode</span><span>GitHub Copilot CLI</span><span>Qwen CLI</span><span>Pi</span><span>Antigravity CLI</span><span>Grok Build</span></div>
    </section>
    <section className="chores" aria-labelledby="chores-title">
      <div className="chores-track" data-chores-track="">
        <div className="chores-stage">
          <div className="wrap section-head" style={{"marginBottom":"0"}}>
            <p className="eyebrow">Ce que vous évitez</p>
            <h2 id="chores-title" className="split"><span className="split-line"><span>{"Six corvées. "}<em>Zéro</em>{" commande."}</span></span></h2>
          </div>
          <div className="chores-row" data-chores-row="">
            <article className="chore">
              <span className="n">01</span>
              <pre>{"brew install node@22"}</pre>
              <div>
                <h3>Installer la bonne version de Node</h3>
                <p>Un Node privé, vérifié par somme de contrôle, qui ne touche jamais à votre système.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">02</span>
              <pre>{"git clone … && npm install"}</pre>
              <div>
                <h3>Récupérer career-ops</h3>
                <p>Cloné à une version figée, avec les dépendances installées et l'interface web compilée.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">03</span>
              <pre>{"npx playwright install chromium"}</pre>
              <div>
                <h3>Configurer un navigateur pour les PDF</h3>
                <p>Ou évitez complètement le téléchargement et utilisez le Chrome, Edge ou Brave que vous avez déjà.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">04</span>
              <pre>{"mkdir ~/career-data && export CAREER_OPS_ROOT=…"}</pre>
              <div>
                <h3>Choisir où vivent vos fichiers</h3>
                <p>Choisissez un dossier une seule fois. Les mises à jour de career-ops n'y touchent jamais.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">05</span>
              <pre>{"claude auth login"}</pre>
              <div>
                <h3>Se connecter à son IA</h3>
                <p>La connexion propre à votre CLI, dans un terminal intégré à l'application. Vos identifiants restent gérés par le CLI.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">06</span>
              <pre>{"node web/server.mjs start"}</pre>
              <div>
                <h3>Démarrer le serveur, à chaque fois</h3>
                <p>L'application le démarre, l'affiche et l'arrête quand vous quittez.</p>
              </div>
            </article>
            <article className="chore chore-final">
              <span className="n">→</span>
              <div>
                <p className="big">Une seule fenêtre.</p>
                <p>Ouvrez l'application et career-ops est là.</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
    <section className="section" id="features" aria-labelledby="features-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Fonctionnalités</p>
          <h2 id="features-title" className="split"><span className="split-line"><span>Une petite application qui</span></span><span className="split-line"><span>{"s'occupe des tâches "}<em>ennuyeuses.</em></span></span></h2>
          <p className="lede" data-reveal="">Elle ne modifie pas une seule fonctionnalité de career-ops. Elle installe la vraie version, exécute les propres commandes de career-ops et ouvre l'interface propre à career-ops.</p>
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
              <h3>Un assistant de configuration, pas un README</h3>
              <p>Cinq étapes simples vous mènent d'un téléchargement tout neuf à career-ops en marche. Chaque étape montre ce qu'elle fait, avec des barres de progression et un journal détaillé si vous êtes curieux.</p>
            </div>
            <div className="shot"><img src={`${BASE}/assets/img/setup-install.jpg`} alt="L'étape d'installation de l'assistant de configuration, avec Node.js, git, career-ops et le navigateur PDF tous prêts" loading="lazy" width="1400" height="841" /></div>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="16" rx="3" />
                <path d="m7 10 3 2-3 2M12 15h5" />
              </svg>
            </span>
            <h3>Se connecter sans terminal</h3>
            <p>« Se connecter… » ouvre la connexion propre à votre CLI d'IA dans l'application, sur un vrai terminal (ConPTY sous Windows).</p>
            <div className="mini-term"><span className="ps">$</span>{" claude auth login"}<br /><span className="ok">✓ Connecté</span></div>
          </article>
          <article className="card span-3" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" />
                <path d="M8 12.5 11 15l5-6" />
              </svg>
            </span>
            <h3>Sait si vous êtes connecté</h3>
            <p>Détecte les CLI d'IA pris en charge par career-ops, affiche leurs versions et vérifie si Claude Code et Codex sont connectés.</p>
            <div className="cli-chips"><span className="signed">Claude Code · Connecté</span><span className="signed">Codex · Connecté</span><span>Gemini CLI</span><span>OpenCode</span><span>Qwen</span><span>Copilot</span></div>
          </article>
          <article className="card span-3" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M7 3h7l5 5v13H7z" />
                <path d="M14 3v5h5M10 13h6M10 17h4" />
              </svg>
            </span>
            <h3>Des PDF avec le navigateur que vous avez</h3>
            <p>career-ops génère des CV sur mesure en PDF. Si Chrome, Edge ou Brave est installé, utilisez-le et évitez le téléchargement de ~280 Mo, grâce à un réglage que career-ops propose déjà.</p>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              </svg>
            </span>
            <h3>Vos fichiers, votre dossier</h3>
            <p>CV, suivi, rapports et PDF vivent dans un seul dossier que vous choisissez. Sauvegardez-le, synchronisez-le, gardez-le.</p>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <h3>Ne laisse rien tourner en arrière-plan</h3>
            <p>Quittez et le serveur local s'arrête avec l'application. Sous Windows, même un plantage est nettoyé, grâce à un Job Object.</p>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
                <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
              </svg>
            </span>
            <h3>Des installateurs natifs et légers</h3>
            <p>Un installateur Windows de 3,3 Mo qui ne demande aucun droit administrateur, et un DMG pour les Mac Apple silicon et Intel.</p>
          </article>
        </div>
      </div>
    </section>
    <section className="section section-ink rounded-top" aria-labelledby="how-title">
      <div className="wrap">
        <div className="steps-split">
          <div className="sticky-shot">
            <div className="section-head" style={{"marginBottom":"32px"}}>
              <p className="eyebrow">Comment ça marche</p>
              <h2 id="how-title" className="split"><span className="split-line"><span>Téléchargez. Cliquez.</span></span><span className="split-line"><span><em>Cherchez un emploi.</em></span></span></h2>
              <p className="lede" data-reveal="">Environ dix minutes la première fois, surtout à attendre les téléchargements. Ensuite, l'application s'ouvre en quelques secondes.</p>
            </div>
            <img src={`${BASE}/assets/img/setup-ai.jpg`} alt="L'étape de l'assistant IA, listant les CLI d'IA installés avec des badges de connexion" loading="lazy" width="1400" height="841" data-reveal="scale" style={{"borderRadius":"16px","border":"1px solid var(--line)","boxShadow":"var(--shadow)"}} />
          </div>
          <div className="steps" data-steps="">
            <div className="steps-line" aria-hidden="true"><b /></div>
            <div className="step">
              <span className="step-n">1</span>
              <div>
                <h3>Installez l'application</h3>
                <p>Téléchargez le DMG ou l'installateur Windows. Sous Windows, l'installation se fait pour vous seul, donc aucun mot de passe administrateur n'est nécessaire.</p>
              </div>
            </div>
            <div className="step">
              <span className="step-n">2</span>
              <div>
                <h3>Cliquez sur « Tout installer »</h3>
                <p>L'application récupère Node.js (en vérifiant son SHA-256), clone career-ops à une version figée, installe ses paquets, compile l'interface web et configure un navigateur pour les PDF.</p>
                <div className="tags"><code>node v26.15.0</code><code>career-ops v1.41.0</code><code>playwright</code></div>
              </div>
            </div>
            <div className="step">
              <span className="step-n">3</span>
              <div>
                <h3>Choisissez un dossier pour vos fichiers</h3>
                <p>{"Par défaut, c'est "}<code>Documents/career-ops desk</code>. Vous utilisez déjà career-ops ? Indiquez votre dossier existant et tout apparaît.</p>
              </div>
            </div>
            <div className="step">
              <span className="step-n">4</span>
              <div>
                <h3>Choisissez votre assistant IA</h3>
                <p>{"Choisissez le CLI que career-ops doit utiliser et connectez-vous directement si nécessaire. Le choix est enregistré avec le "}<code>remember-cli.mjs</code>{" propre à career-ops."}</p>
              </div>
            </div>
            <div className="step">
              <span className="step-n">5</span>
              <div>
                <h3>Vérifiez, puis ouvrez career-ops</h3>
                <p>{"Le "}<code>doctor.mjs</code>{" propre à career-ops s'exécute et affiche une liste de contrôle lisible. Ensuite, career-ops s'ouvre dans la fenêtre, prêt pour votre CV."}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="section section-ink rounded-bottom" style={{"paddingTop":"0"}} aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="section-head center">
          <p className="eyebrow">Dans l'application</p>
          <h2 id="gallery-title" className="split"><span className="split-line"><span>{"Le vrai career-ops, "}<em>dans une vraie fenêtre.</em></span></span></h2>
        </div>
        <div className="gallery" data-gallery="">
          <figure>
            <img src={`${BASE}/assets/img/setup-install.jpg`} alt="Assistant de configuration : étape d'installation" loading="lazy" width="1400" height="841" />
            <figcaption>Configuration</figcaption>
          </figure>
          <figure>
            <img src={`${BASE}/assets/img/setup-ai.jpg`} alt="Assistant de configuration : étape de l'assistant IA" loading="lazy" width="1400" height="841" />
            <figcaption>Assistant IA</figcaption>
          </figure>
          <figure>
            <img src={`${BASE}/assets/img/main.jpg`} alt="L'interface web propre à career-ops, exécutée dans la fenêtre de career-ops desk" loading="lazy" width="1400" height="841" />
            <figcaption>career-ops</figcaption>
          </figure>
        </div>
      </div>
    </section>
    <section className="section" aria-labelledby="arch-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Sous le capot</p>
          <h2 id="arch-title" className="split"><span className="split-line"><span>Une fine enveloppe autour</span></span><span className="split-line"><span><em>du vrai programme.</em></span></span></h2>
          <p className="lede" data-reveal="">{"Tauri 2 et environ 1 900 lignes de Rust et de HTML. La page de configuration dialogue avec un cœur Rust, qui installe et exécute career-ops, sans modification, sur "}<code>127.0.0.1</code>.</p>
        </div>
        <svg className="arch" viewBox="0 0 960 400" role="img" aria-label="Architecture : la page de configuration et le cœur Rust dans l'application ; le moteur career-ops sous forme de serveur local ; votre dossier de données, les CLI d'IA et le navigateur à l'extérieur.">
          <rect className="group node" x="10" y="20" width="370" height="360" rx="22" />
          <text className="glabel node" x="32" y="48">career-ops desk</text>
          <rect className="group node" x="560" y="20" width="390" height="230" rx="22" />
          <text className="glabel node" x="582" y="48">career-ops (non modifié)</text>
          <path className="wire" data-draw="" d="M195 130 V190" />
          <path className="flow" d="M380 230 C 470 230, 470 140, 580 140" />
          <path className="flow" d="M380 290 C 470 290, 470 330, 580 330" />
          <path className="flow" d="M755 180 V 270" />
          <path className="flow" d="M890 180 C 920 220, 920 300, 880 320" />
          <path className="wire" data-draw="" d="M330 70 C 460 40, 560 70, 600 95" />
          <g className="node">
            <rect className="box soft" x="40" y="72" width="310" height="58" rx="14" />
            <text x="62" y="98">Page de configuration</text>
            <text className="t-small" x="62" y="116">index.html · vanilla JS · xterm.js</text>
          </g>
          <g className="node">
            <rect className="box brand" x="40" y="190" width="310" height="160" rx="16" />
            <text className="on-brand" x="62" y="218">Cœur Rust (Tauri 2)</text>
            <text className="t-small" x="62" y="244" style={{"fill":"var(--on-brand)","opacity":".8"}}>{"provision · installation et détection"}</text>
            <text className="t-small" x="62" y="264" style={{"fill":"var(--on-brand)","opacity":".8"}}>{"engine · démarrage et arrêt du serveur"}</text>
            <text className="t-small" x="62" y="284" style={{"fill":"var(--on-brand)","opacity":".8"}}>pty · terminal de connexion</text>
            <text className="t-small" x="62" y="304" style={{"fill":"var(--on-brand)","opacity":".8"}}>proc · journaux, PATH, Job Object</text>
            <text className="t-small" x="62" y="324" style={{"fill":"var(--on-brand)","opacity":".8"}}>settings · settings.json</text>
          </g>
          <text className="t-small node" x="205" y="166">IPC</text>
          <g className="node">
            <rect className="box" x="590" y="80" width="330" height="100" rx="14" />
            <text x="612" y="108">web/server.mjs</text>
            <text className="t-small" x="612" y="128">l'interface propre à career-ops sur 127.0.0.1:port</text>
            <text className="t-small" x="612" y="148">doctor.mjs · remember-cli.mjs</text>
            <text className="t-small" x="612" y="166">generate-pdf.mjs · …</text>
          </g>
          <g className="node">
            <rect className="box" x="590" y="270" width="160" height="100" rx="14" />
            <text x="610" y="300">Votre dossier</text>
            <text className="t-small" x="610" y="320">CAREER_OPS_ROOT</text>
            <text className="t-small" x="610" y="338">cv.md · data/ ·</text>
            <text className="t-small" x="610" y="354">reports/ · output/</text>
          </g>
          <g className="node">
            <rect className="box" x="770" y="270" width="160" height="100" rx="14" />
            <text x="790" y="300">CLI d'IA + navigateur</text>
            <text className="t-small" x="790" y="320">claude · codex · …</text>
            <text className="t-small" x="790" y="338">Chromium ou votre</text>
            <text className="t-small" x="790" y="354">Chrome / Edge</text>
          </g>
          <text className="t-small node" x="440" y="62">La WebView affiche</text>
          <text className="t-small node" x="430" y="174">lancement + surveillance</text>
          <text className="t-small node" x="430" y="322">PTY / ConPTY</text>
        </svg>
        <p data-reveal="" style={{"marginTop":"28px"}}><Link className="btn btn-ghost" href="/docs/architecture/">Lire la documentation d'architecture →</Link></p>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}} aria-labelledby="local-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Local d'abord, comme career-ops</p>
          <h2 id="local-title" className="split"><span className="split-line"><span>Rien d'hébergé.</span></span><span className="split-line"><span><em>Aucune inscription.</em></span></span></h2>
        </div>
        <div className="stats" data-stagger="">
          <div className="stat"><b data-count="0">0</b><span>compte à créer. Connectez-vous au CLI d'IA que vous payez déjà, ou utilisez-en un gratuit.</span></div>
          <div className="stat"><b>127.0.0.1</b><span>La seule adresse sur laquelle le serveur écoute : votre propre machine.</span></div>
          <div className="stat"><b data-count="3.3" data-suffix=" MB">3.3 MB</b><span>pour l'installateur Windows. Tout le reste est téléchargé pendant la configuration.</span></div>
          <div className="stat"><b data-count="0">0</b><span>fichier de career-ops modifié. L'application exécute career-ops exactement tel qu'il est publié.</span></div>
        </div>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}} aria-labelledby="faq-title">
      <div className="wrap" style={{"maxWidth":"900px"}}>
        <div className="section-head">
          <p className="eyebrow">Questions</p>
          <h2 id="faq-title" className="split"><span className="split-line"><span>Questions fréquentes.</span></span></h2>
        </div>
        <div className="faq" data-stagger="">
          <details>
            <summary>Est-ce l'application officielle de career-ops ?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>{"Non. C'est un projet indépendant, sous licence MIT, qui enveloppe career-ops sans le modifier. Il a été "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">proposé aux mainteneurs de career-ops</a>, et l'autorisation d'utiliser le nom a été demandée.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Dois-je savoir utiliser un terminal ?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>Non. La seule fois où vous verrez un terminal, c'est celui intégré pendant la connexion à l'IA, et il lance à votre place la connexion habituelle de votre CLI.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Est-ce que ça coûte quelque chose ?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>L'application et career-ops sont gratuits. career-ops utilise un CLI d'IA pour des tâches comme l'évaluation des offres, et ce CLI peut avoir ses propres coûts. career-ops prend aussi en charge des moteurs gratuits et locaux.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Où vont mes données ?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>Dans le dossier que vous choisissez, sur votre ordinateur. L'application n'a ni serveurs, ni comptes, ni outils d'analyse. Votre CLI d'IA communique avec son propre fournisseur, comme lorsque vous l'utilisez directement.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Pourquoi macOS ou Windows m'avertit-il à l'ouverture ?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>{"Les versions ne sont pas encore signées numériquement, car les certificats de signature coûtent de l'argent. Les guides d'installation pour "}<Link href="/docs/install-macos/">macOS</Link>{" et "}<Link href="/docs/install-windows/">Windows</Link>{" expliquent comment l'ouvrir en toute sécurité."}</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Quelle taille fait-elle une fois installée ?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>Environ 1,6 Go : Node (~222 Mo), career-ops et ses paquets (~800 Mo) et Chromium (~586 Mo). Comptez environ 1 Go si vous utilisez votre propre Chrome ou Edge pour les PDF.</p>
              </div>
            </div>
          </details>
        </div>
        <p data-reveal="" style={{"marginTop":"28px"}}><Link href="/docs/faq/">Plus de réponses dans la FAQ →</Link></p>
      </div>
    </section>
    <section className="section cta" aria-labelledby="cta-title">
      <div className="cta-orbit" aria-hidden="true"><span style={{"--s":"520"}} /><span style={{"--s":"760"}} /><span style={{"--s":"1020"}} /></div>
      <div className="wrap">
        <p className="eyebrow" style={{"justifyContent":"center"}}>Prêt quand vous l'êtes</p>
        <h2 id="cta-title" className="split"><span className="split-line"><span>Arrêtez de taper.</span></span><span className="split-line"><span><em>Commencez à postuler.</em></span></span></h2>
        <div className="btn-row" data-reveal=""><Link className="btn btn-brand magnetic" href="/download/">{"Télécharger "}<span data-os-label="">gratuit</span></Link>{" "}<a className="btn btn-ghost magnetic" href="https://github.com/AnkitParekh007/career-ops-desk" rel="noopener">
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
{" Mettre une étoile sur GitHub "}</a></div>
      </div>
    </section>
    </>
  );
}
