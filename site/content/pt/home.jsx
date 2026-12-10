import Link from "@/components/LocaleLink";
import { BASE } from "@/lib/site";
import { SITE_URL, REPO, VERSION, DOWNLOADS } from "@/lib/site";
import HomeEffects from "@/components/HomeEffects";
import JsonLd from "@/components/JsonLd";

const FAQ = [
  ["Este é o app oficial do career-ops?", "Não. É um projeto independente, com licença MIT, que envolve o career-ops sem alterá-lo. Ele foi proposto aos mantenedores do career-ops, e foi solicitada permissão para usar o nome."],
  ["Preciso saber usar um terminal?", "Não. A única vez que você verá um terminal é o integrado durante o login da IA, e ele executa por você o login normal da sua CLI."],
  ["Tem algum custo?", "O app e o career-ops são gratuitos. O career-ops usa uma CLI de IA para coisas como pontuar vagas, e essa CLI pode ter custos próprios. O career-ops também suporta engines gratuitas e locais."],
  ["Para onde vão os meus dados?", "Para a pasta que você escolher, no seu computador. O app não tem servidores, contas nem analytics. Sua CLI de IA conversa com o próprio provedor, como faz quando você a usa diretamente."],
  ["Por que o macOS ou o Windows me avisa quando abro o app?", "Os builds ainda não têm assinatura de código, porque certificados de assinatura custam dinheiro. Os guias de instalação para macOS e Windows mostram como abri-lo com segurança."],
  ["Qual o tamanho depois de configurado?", "Cerca de 1.6 GB: Node (~222 MB), career-ops e seus pacotes (~800 MB) e Chromium (~586 MB). Fica em cerca de 1 GB se você usar o seu próprio Chrome ou Edge para PDFs."],
];

const LD = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "career-ops desk",
    description: "Um app de desktop gratuito para macOS e Windows que instala e executa o career-ops, o agente de busca de emprego com IA de código aberto, sem o terminal.",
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

export const meta = {"title": "career-ops desk: career-ops sem o terminal", "description": "Um app de desktop gratuito para macOS e Windows que instala o career-ops, conecta você ao seu assistente de IA e abre o career-ops em uma janela própria. Sem terminal, sem arquivos de configuração."};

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
              <a className="hero-badge" href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener" data-reveal=""><b>Novo</b>{" Proposto ao projeto career-ops → "}</a>
              <h1 id="hero-title" className="split"><span className="split-line"><span>career-ops,</span></span>{" "}<span className="split-line"><span>sem o</span></span>{" "}<span className="split-line"><span>terminal.</span></span></h1>
              <p className="lede" data-reveal="" style={{"--i":"3"}}>{" O career-ops é um agente de busca de emprego com IA, de código aberto, que roda no seu próprio computador. Para configurá-lo, você antes tinha que clonar um repositório, instalar o Node e o Playwright e digitar comandos. "}<strong>O career-ops desk transforma tudo isso em alguns cliques.</strong></p>
              <div className="btn-row" data-reveal="" style={{"--i":"4"}}><Link className="btn btn-brand magnetic" href="/download/">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 19.5h14" />
  </svg>
{" Baixar "}  <span data-os-label="">grátis</span>
</Link>{" "}<Link className="btn btn-ghost magnetic" href="/docs/">Ler a documentação</Link></div>
              <ul className="hero-meta" data-reveal="" style={{"--i":"5"}}>
                <li>{"macOS e Windows"}</li>
                <li>{"Gratuito e com licença MIT"}</li>
                <li>Seus dados ficam na sua máquina</li>
              </ul>
            </div>
            <div className="fold" data-fold="" data-reveal="scale" style={{"--i":"2"}} aria-label="Animação: um terminal cheio de comandos de configuração se dobra e vira uma janela de configuração simples">
              <span className="fold-label a">Antes</span>
              <span className="fold-label b">Depois</span>
              <div className="win term" aria-hidden="true">
                <div className="win-bar"><i /><i /><i /><span>~/career-ops: zsh</span></div>
                <div className="term-body"><span className="tl"><span className="ps">{"$ "}</span><span className="c">git clone github.com/career-ops-hq/career-ops</span></span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">{"cd career-ops && npm install"}</span></span>{" "}<span className="tl out">added 1,284 packages in 48s</span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">{"npm --prefix web ci && npm --prefix web run build"}</span></span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">npx playwright install chromium</span></span>{" "}<span className="tl out">Downloading Chromium 140 MiB ▓▓▓▓▓▓▓░░░ 71%</span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">claude auth login</span></span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">node remember-cli.mjs claude</span></span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="c">node doctor.mjs</span></span>{" "}<span className="tl err">✗ node: command not found</span>{" "}<span className="tl"><span className="ps">{"$ "}</span><span className="caret" /></span></div>
              </div>
              <div className="win appwin" aria-hidden="true">
                <div className="win-bar"><i /><i /><i /><span>career-ops desk</span></div>
                <div className="app-inner">
                  <div className="app-side">
                    <div className="app-logo"><img src={`${BASE}/assets/img/icon.svg`} alt="" />career-ops desk</div>
                    <div className="app-step"><span className="dot" />Boas-vindas</div>
                    <div className="app-step"><span className="dot" />Instalação</div>
                    <div className="app-step"><span className="dot" />Seus arquivos</div>
                    <div className="app-step"><span className="dot" />Assistente de IA</div>
                    <div className="app-step"><span className="dot" />Verificação</div>
                  </div>
                  <div className="app-main">
                    <h4>Instalação</h4>
                    <p>O career-ops desk baixa estes itens para a própria pasta. Nada mais no seu computador muda.</p>
                    <div className="app-list">
                      <div className="app-row">
                        <div>
Node.js                          <small>v26.15.0 · checksum verificado</small>
                          <div className="bar"><b /></div>
                        </div>
                        <span className="pill">Aguardando</span>
                      </div>
                      <div className="app-row">
                        <div>
git                          <small>encontrado neste computador</small>
                          <div className="bar"><b /></div>
                        </div>
                        <span className="pill">Aguardando</span>
                      </div>
                      <div className="app-row">
                        <div>
career-ops                          <small>v1.41.0</small>
                          <div className="bar"><b /></div>
                        </div>
                        <span className="pill">Aguardando</span>
                      </div>
                      <div className="app-row">
                        <div>
Navegador de PDF                          <small>usa o seu Chrome</small>
                          <div className="bar"><b /></div>
                        </div>
                        <span className="pill">Aguardando</span>
                      </div>
                    </div>
                    <span className="app-cta">Abrir o career-ops →</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="scroll-cue" aria-hidden="true">Role<i /></div>
        </div>
      </div>
    </section>
    <section className="marquee" aria-label="Funciona com os assistentes de IA que o career-ops suporta">
      <p className="marquee-label">Funciona com a CLI de IA que você já usa</p>
      <div className="marquee-track" aria-hidden="true"><span>Claude Code</span><span>Codex</span><span>Gemini CLI</span><span>Kimi Code</span><span>OpenCode</span><span>GitHub Copilot CLI</span><span>Qwen CLI</span><span>Pi</span><span>Antigravity CLI</span><span>Grok Build</span>{" "}<span>Claude Code</span><span>Codex</span><span>Gemini CLI</span><span>Kimi Code</span><span>OpenCode</span><span>GitHub Copilot CLI</span><span>Qwen CLI</span><span>Pi</span><span>Antigravity CLI</span><span>Grok Build</span></div>
    </section>
    <section className="chores" aria-labelledby="chores-title">
      <div className="chores-track" data-chores-track="">
        <div className="chores-stage">
          <div className="wrap section-head" style={{"marginBottom":"0"}}>
            <p className="eyebrow">O que você dispensa</p>
            <h2 id="chores-title" className="split"><span className="split-line"><span>{"Seis tarefas. "}<em>Zero</em>{" comandos."}</span></span></h2>
          </div>
          <div className="chores-row" data-chores-row="">
            <article className="chore">
              <span className="n">01</span>
              <pre>{"brew install node@22"}</pre>
              <div>
                <h3>Instalar o Node certo</h3>
                <p>Um Node privado, com checksum verificado, que nunca mexe no seu sistema.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">02</span>
              <pre>{"git clone … && npm install"}</pre>
              <div>
                <h3>Obter o career-ops</h3>
                <p>Clonado em uma versão fixa, com as dependências instaladas e a interface web compilada.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">03</span>
              <pre>{"npx playwright install chromium"}</pre>
              <div>
                <h3>Configurar um navegador de PDF</h3>
                <p>Ou dispense totalmente o download e use o Chrome, Edge ou Brave que você já tem.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">04</span>
              <pre>{"mkdir ~/career-data && export CAREER_OPS_ROOT=…"}</pre>
              <div>
                <h3>Escolher onde ficam seus arquivos</h3>
                <p>Escolha uma pasta uma vez. As atualizações do career-ops nunca mexem nela.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">05</span>
              <pre>{"claude auth login"}</pre>
              <div>
                <h3>Fazer login na sua IA</h3>
                <p>O login da própria CLI, em um terminal integrado ao app. Suas credenciais ficam com a CLI.</p>
              </div>
            </article>
            <article className="chore">
              <span className="n">06</span>
              <pre>{"node web/server.mjs start"}</pre>
              <div>
                <h3>Iniciar o servidor, sempre</h3>
                <p>O app o inicia, o exibe e o encerra quando você sai.</p>
              </div>
            </article>
            <article className="chore chore-final">
              <span className="n">→</span>
              <div>
                <p className="big">Uma janela.</p>
                <p>Abra o app e o career-ops está lá.</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
    <section className="section" id="features" aria-labelledby="features-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Recursos</p>
          <h2 id="features-title" className="split"><span className="split-line"><span>Um app pequeno que</span></span><span className="split-line"><span>{"cuida das partes "}<em>chatas</em>{"."}</span></span></h2>
          <p className="lede" data-reveal="">Ele não muda nenhum recurso do career-ops. Instala o original, executa os próprios comandos do career-ops e abre a interface do próprio career-ops.</p>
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
              <h3>Um assistente de configuração, não um README</h3>
              <p>Cinco etapas amigáveis levam você do download ao career-ops funcionando. Cada etapa mostra o que está fazendo, com barras de progresso e um log de detalhes se você tiver curiosidade.</p>
            </div>
            <div className="shot"><img src={`${BASE}/assets/img/setup-install.jpg`} alt="A etapa de instalação do assistente de configuração mostrando Node.js, git, career-ops e navegador de PDF, todos prontos" loading="lazy" width="1400" height="841" /></div>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="16" rx="3" />
                <path d="m7 10 3 2-3 2M12 15h5" />
              </svg>
            </span>
            <h3>Faça login sem terminal</h3>
            <p>"Sign in…" (Entrar…) abre o login da sua CLI de IA dentro do app, em um terminal de verdade (ConPTY no Windows).</p>
            <div className="mini-term"><span className="ps">$</span>{" claude auth login"}<br /><span className="ok">✓ Signed in</span></div>
          </article>
          <article className="card span-3" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" />
                <path d="M8 12.5 11 15l5-6" />
              </svg>
            </span>
            <h3>Sabe se você está conectado</h3>
            <p>Detecta as CLIs de IA que o career-ops suporta, mostra as versões e verifica se o Claude Code e o Codex estão conectados.</p>
            <div className="cli-chips"><span className="signed">Claude Code · Signed in</span><span className="signed">Codex · Signed in</span><span>Gemini CLI</span><span>OpenCode</span><span>Qwen</span><span>Copilot</span></div>
          </article>
          <article className="card span-3" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M7 3h7l5 5v13H7z" />
                <path d="M14 3v5h5M10 13h6M10 17h4" />
              </svg>
            </span>
            <h3>PDFs com o navegador que você tem</h3>
            <p>O career-ops gera em PDF os currículos adaptados. Se o Chrome, Edge ou Brave estiver instalado, use-o e dispense o download de ~280 MB, usando uma configuração que o career-ops já tem.</p>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              </svg>
            </span>
            <h3>Seus arquivos, sua pasta</h3>
            <p>Currículo, tracker, relatórios e PDFs ficam em uma única pasta que você escolhe. Faça backup, sincronize, guarde.</p>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <h3>Não deixa nada em execução</h3>
            <p>Ao sair, o servidor local sai junto. No Windows, até uma falha é limpa, usando um Job Object.</p>
          </article>
          <article className="card span-2" data-tilt="">
            <span className="ico">
              <svg viewBox="0 0 24 24">
                <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
                <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
              </svg>
            </span>
            <h3>Instaladores pequenos e nativos</h3>
            <p>Um instalador de 3.3 MB para Windows, sem precisar de direitos de administrador, e um DMG para Macs com Apple silicon e Intel.</p>
          </article>
        </div>
      </div>
    </section>
    <section className="section section-ink rounded-top" aria-labelledby="how-title">
      <div className="wrap">
        <div className="steps-split">
          <div className="sticky-shot">
            <div className="section-head" style={{"marginBottom":"32px"}}>
              <p className="eyebrow">Como funciona</p>
              <h2 id="how-title" className="split"><span className="split-line"><span>Baixe. Clique.</span></span><span className="split-line"><span><em>Busque emprego.</em></span></span></h2>
              <p className="lede" data-reveal="">Cerca de dez minutos na primeira vez, a maior parte esperando downloads. Depois disso, abre em segundos.</p>
            </div>
            <img src={`${BASE}/assets/img/setup-ai.jpg`} alt="A etapa do assistente de IA listando as CLIs de IA instaladas com selos de conectado" loading="lazy" width="1400" height="841" data-reveal="scale" style={{"borderRadius":"16px","border":"1px solid var(--line)","boxShadow":"var(--shadow)"}} />
          </div>
          <div className="steps" data-steps="">
            <div className="steps-line" aria-hidden="true"><b /></div>
            <div className="step">
              <span className="step-n">1</span>
              <div>
                <h3>Instale o app</h3>
                <p>Baixe o DMG ou o instalador do Windows. No Windows, ele instala só para você, então não é preciso senha de administrador.</p>
              </div>
            </div>
            <div className="step">
              <span className="step-n">2</span>
              <div>
                <h3>Clique em "Install everything" (Instalar tudo)</h3>
                <p>O app baixa o Node.js (verificando o SHA-256), clona o career-ops em uma versão fixa, instala os pacotes, compila a interface web e configura um navegador de PDF.</p>
                <div className="tags"><code>node v26.15.0</code><code>career-ops v1.41.0</code><code>playwright</code></div>
              </div>
            </div>
            <div className="step">
              <span className="step-n">3</span>
              <div>
                <h3>Escolha uma pasta para os seus arquivos</h3>
                <p>{"O padrão é "}<code>Documents/career-ops desk</code>. Já usa o career-ops? Aponte para a sua pasta existente e tudo aparece.</p>
              </div>
            </div>
            <div className="step">
              <span className="step-n">4</span>
              <div>
                <h3>Escolha seu assistente de IA</h3>
                <p>{"Escolha a CLI que você quer que o career-ops use e faça login ali mesmo, se precisar. A escolha é salva com o próprio "}<code>remember-cli.mjs</code>{" do career-ops."}</p>
              </div>
            </div>
            <div className="step">
              <span className="step-n">5</span>
              <div>
                <h3>Verifique e abra o career-ops</h3>
                <p>{"O "}<code>doctor.mjs</code>{" do próprio career-ops roda e mostra uma lista de verificação legível. Depois o career-ops abre na janela, pronto para o seu currículo."}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="section section-ink rounded-bottom" style={{"paddingTop":"0"}} aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="section-head center">
          <p className="eyebrow">Dentro do app</p>
          <h2 id="gallery-title" className="split"><span className="split-line"><span>{"O career-ops de verdade, "}<em>em uma janela de verdade.</em></span></span></h2>
        </div>
        <div className="gallery" data-gallery="">
          <figure>
            <img src={`${BASE}/assets/img/setup-install.jpg`} alt="Assistente de configuração: etapa de instalação" loading="lazy" width="1400" height="841" />
            <figcaption>Configuração</figcaption>
          </figure>
          <figure>
            <img src={`${BASE}/assets/img/setup-ai.jpg`} alt="Assistente de configuração: etapa do assistente de IA" loading="lazy" width="1400" height="841" />
            <figcaption>Assistente de IA</figcaption>
          </figure>
          <figure>
            <img src={`${BASE}/assets/img/main.jpg`} alt="A interface web do próprio career-ops rodando dentro da janela do career-ops desk" loading="lazy" width="1400" height="841" />
            <figcaption>career-ops</figcaption>
          </figure>
        </div>
      </div>
    </section>
    <section className="section" aria-labelledby="arch-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Por dentro</p>
          <h2 id="arch-title" className="split"><span className="split-line"><span>Uma casca fina em volta</span></span><span className="split-line"><span><em>da coisa de verdade.</em></span></span></h2>
          <p className="lede" data-reveal="">{"Tauri 2 e cerca de 1,900 linhas de Rust e HTML. A página de configuração conversa com um núcleo em Rust, que instala e executa o career-ops, sem modificações, em "}<code>127.0.0.1</code>.</p>
        </div>
        <svg className="arch" viewBox="0 0 960 400" role="img" aria-label="Arquitetura: página de configuração e núcleo em Rust dentro do app; engine do career-ops como servidor local; sua pasta de dados, CLIs de IA e navegador fora.">
          <rect className="group node" x="10" y="20" width="370" height="360" rx="22" />
          <text className="glabel node" x="32" y="48">career-ops desk</text>
          <rect className="group node" x="560" y="20" width="390" height="230" rx="22" />
          <text className="glabel node" x="582" y="48">career-ops (sem modificações)</text>
          <path className="wire" data-draw="" d="M195 130 V190" />
          <path className="flow" d="M380 230 C 470 230, 470 140, 580 140" />
          <path className="flow" d="M380 290 C 470 290, 470 330, 580 330" />
          <path className="flow" d="M755 180 V 270" />
          <path className="flow" d="M890 180 C 920 220, 920 300, 880 320" />
          <path className="wire" data-draw="" d="M330 70 C 460 40, 560 70, 600 95" />
          <g className="node">
            <rect className="box soft" x="40" y="72" width="310" height="58" rx="14" />
            <text x="62" y="98">Página de configuração</text>
            <text className="t-small" x="62" y="116">index.html · vanilla JS · xterm.js</text>
          </g>
          <g className="node">
            <rect className="box brand" x="40" y="190" width="310" height="160" rx="16" />
            <text className="on-brand" x="62" y="218">Rust core (Tauri 2)</text>
            <text className="t-small" x="62" y="244" style={{"fill":"var(--on-brand)","opacity":".8"}}>{"provision · instalar e detectar"}</text>
            <text className="t-small" x="62" y="264" style={{"fill":"var(--on-brand)","opacity":".8"}}>{"engine · iniciar e parar o servidor"}</text>
            <text className="t-small" x="62" y="284" style={{"fill":"var(--on-brand)","opacity":".8"}}>pty · terminal de login</text>
            <text className="t-small" x="62" y="304" style={{"fill":"var(--on-brand)","opacity":".8"}}>proc · logs, PATH, Job Object</text>
            <text className="t-small" x="62" y="324" style={{"fill":"var(--on-brand)","opacity":".8"}}>settings · settings.json</text>
          </g>
          <text className="t-small node" x="205" y="166">IPC</text>
          <g className="node">
            <rect className="box" x="590" y="80" width="330" height="100" rx="14" />
            <text x="612" y="108">web/server.mjs</text>
            <text className="t-small" x="612" y="128">interface própria do career-ops em 127.0.0.1:porta</text>
            <text className="t-small" x="612" y="148">doctor.mjs · remember-cli.mjs</text>
            <text className="t-small" x="612" y="166">generate-pdf.mjs · …</text>
          </g>
          <g className="node">
            <rect className="box" x="590" y="270" width="160" height="100" rx="14" />
            <text x="610" y="300">Sua pasta</text>
            <text className="t-small" x="610" y="320">CAREER_OPS_ROOT</text>
            <text className="t-small" x="610" y="338">cv.md · data/ ·</text>
            <text className="t-small" x="610" y="354">reports/ · output/</text>
          </g>
          <g className="node">
            <rect className="box" x="770" y="270" width="160" height="100" rx="14" />
            <text x="790" y="300">CLI de IA + navegador</text>
            <text className="t-small" x="790" y="320">claude · codex · …</text>
            <text className="t-small" x="790" y="338">Chromium ou o seu</text>
            <text className="t-small" x="790" y="354">Chrome / Edge</text>
          </g>
          <text className="t-small node" x="440" y="62">WebView exibe</text>
          <text className="t-small node" x="430" y="174">spawn + watchdog</text>
          <text className="t-small node" x="430" y="322">PTY / ConPTY</text>
        </svg>
        <p data-reveal="" style={{"marginTop":"28px"}}><Link className="btn btn-ghost" href="/docs/architecture/">Ler a documentação da arquitetura →</Link></p>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}} aria-labelledby="local-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Local-first, como o career-ops</p>
          <h2 id="local-title" className="split"><span className="split-line"><span>Nada hospedado.</span></span><span className="split-line"><span><em>Nada para se cadastrar.</em></span></span></h2>
        </div>
        <div className="stats" data-stagger="">
          <div className="stat"><b data-count="0">0</b><span>contas para criar. Faça login na CLI de IA que você já paga, ou use uma gratuita.</span></div>
          <div className="stat"><b>127.0.0.1</b><span>O único endereço em que o servidor escuta: a sua própria máquina.</span></div>
          <div className="stat"><b data-count="3.3" data-suffix=" MB">3.3 MB</b><span>para o instalador do Windows. Todo o resto é baixado durante a configuração.</span></div>
          <div className="stat"><b data-count="0">0</b><span>arquivos do career-ops alterados. Ele executa o career-ops exatamente como foi lançado.</span></div>
        </div>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}} aria-labelledby="faq-title">
      <div className="wrap" style={{"maxWidth":"900px"}}>
        <div className="section-head">
          <p className="eyebrow">Perguntas</p>
          <h2 id="faq-title" className="split"><span className="split-line"><span>Perguntas frequentes.</span></span></h2>
        </div>
        <div className="faq" data-stagger="">
          <details>
            <summary>Este é o app oficial do career-ops?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>{"Não. É um projeto independente, com licença MIT, que envolve o career-ops sem alterá-lo. Ele foi "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">proposto aos mantenedores do career-ops</a>{", e foi solicitada permissão para usar o nome."}</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Preciso saber usar um terminal?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>Não. A única vez que você verá um terminal é o integrado durante o login da IA, e ele executa por você o login normal da sua CLI.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Tem algum custo?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>O app e o career-ops são gratuitos. O career-ops usa uma CLI de IA para coisas como pontuar vagas, e essa CLI pode ter custos próprios. O career-ops também suporta engines gratuitas e locais.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Para onde vão os meus dados?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>Para a pasta que você escolher, no seu computador. O app não tem servidores, contas nem analytics. Sua CLI de IA conversa com o próprio provedor, como faz quando você a usa diretamente.</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Por que o macOS ou o Windows me avisa quando abro o app?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>{"Os builds ainda não têm assinatura de código, porque certificados de assinatura custam dinheiro. Os guias de instalação para "}<Link href="/docs/install-macos/">macOS</Link>{" e "}<Link href="/docs/install-windows/">Windows</Link>{" mostram como abri-lo com segurança."}</p>
              </div>
            </div>
          </details>
          <details>
            <summary>Qual o tamanho depois de configurado?<i aria-hidden="true" /></summary>
            <div className="ans">
              <div>
                <p>Cerca de 1.6 GB: Node (~222 MB), career-ops e seus pacotes (~800 MB) e Chromium (~586 MB). Fica em cerca de 1 GB se você usar o seu próprio Chrome ou Edge para PDFs.</p>
              </div>
            </div>
          </details>
        </div>
        <p data-reveal="" style={{"marginTop":"28px"}}><Link href="/docs/faq/">Mais respostas no FAQ →</Link></p>
      </div>
    </section>
    <section className="section cta" aria-labelledby="cta-title">
      <div className="cta-orbit" aria-hidden="true"><span style={{"--s":"520"}} /><span style={{"--s":"760"}} /><span style={{"--s":"1020"}} /></div>
      <div className="wrap">
        <p className="eyebrow" style={{"justifyContent":"center"}}>Pronto quando você estiver</p>
        <h2 id="cta-title" className="split"><span className="split-line"><span>Pare de digitar.</span></span><span className="split-line"><span><em>Comece a se candidatar.</em></span></span></h2>
        <div className="btn-row" data-reveal=""><Link className="btn btn-brand magnetic" href="/download/">{"Baixar "}<span data-os-label="">grátis</span></Link>{" "}<a className="btn btn-ghost magnetic" href="https://github.com/AnkitParekh007/career-ops-desk" rel="noopener">
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
{" Dar uma estrela no GitHub "}</a></div>
      </div>
    </section>
    </>
  );
}
