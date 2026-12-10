
export const meta = {"title": "Roadmap e changelog · career-ops desk", "description": "O que já foi feito, o que vem a seguir e o que mudou no career-ops desk."};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">{"Roadmap e changelog"}</p>
        <h1 className="split"><span className="split-line"><span>Construído às claras,</span></span><span className="split-line"><span><em>um marco de cada vez.</em></span></span></h1>
        <p className="lede" data-reveal="" style={{"--i":"2"}}>{"Veja onde o projeto está hoje e o que vem a seguir. Para o registro detalhado e as evidências de teste, consulte o "}<a href="https://github.com/AnkitParekh007/career-ops-desk/blob/main/docs/status/LEAN-CHECKPOINT.md" rel="noopener">checkpoint no GitHub</a>.</p>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap" style={{"maxWidth":"860px"}}>
        <div className="timeline" data-stagger="">
          <article className="tl-item next">
            <span className="tl-tag">Próximo · M3</span>
            <h3>Atualizações de dentro do app</h3>
            <p>{"Atualizações do career-ops com um clique, pelo próprio "}<code>update-system.mjs</code>, além de uma verificação de atualização do próprio app.</p>
          </article>
          <article className="tl-item next">
            <span className="tl-tag">Em andamento</span>
            <h3>Windows, de ponta a ponta</h3>
            <p>O instalador do Windows é compilado nos servidores do GitHub e passa em um teste automatizado de instalação, abertura e limpeza. Falta uma execução manual completa de configuração, login e PDFs em um PC Windows de verdade.</p>
          </article>
          <article className="tl-item next">
            <span className="tl-tag">Aguardando</span>
            <h3>Instaladores assinados</h3>
            <p>A assinatura já está integrada ao build. Ela depende de certificados de assinatura da Apple e do Windows, para que o macOS e o Windows parem de exibir avisos na primeira abertura.</p>
          </article>
          <article className="tl-item next">
            <span className="tl-tag">Aguardando</span>
            <h3>Um lar e um nome</h3>
            <p>{"Proposto aos mantenedores do career-ops na "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">Discussion #8919</a>: isto deve viver dentro do career-ops, como plugin ou como um projeto próprio? Foi solicitada permissão para usar o nome.</p>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Lançado · 0.1.0</span>
            <h3>Primeira versão de prévia</h3>
            <ul>
              <li>{"Instaladores para macOS (Apple silicon e Intel) e Windows no "}<a href="https://github.com/AnkitParekh007/career-ops-desk/releases/latest" rel="noopener">GitHub Releases</a>, com checksums SHA-256</li>
              <li>{"Compilado e publicado pela CI a partir de uma tag "}<code>desk-v*</code></li>
              <li>Sem assinatura por enquanto: os guias de instalação mostram como abrir na primeira vez</li>
            </ul>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Concluído · M2</span>
            <h3>Login, PDFs, limpeza, instaladores</h3>
            <ul>
              <li>Terminal integrado para o login das CLIs de IA (xterm.js + PTY, ConPTY no Windows)</li>
              <li>"Signed in / Not signed in" (conectado / não conectado) para Claude Code e Codex</li>
              <li>Use seu próprio Chrome, Edge ou Brave para PDFs em vez de baixar o Chromium</li>
              <li>Job Object do Windows para que uma falha nunca deixe o servidor em execução</li>
              <li>Instaladores DMG e NSIS a partir de um único workflow do GitHub Actions, com assinatura opcional</li>
              <li>Renomeado para career-ops desk, com os design tokens laranja do career-ops</li>
            </ul>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Concluído · M1</span>
            <h3>O assistente de configuração</h3>
            <ul>
              <li>Download do Node.js com verificação SHA-256, detecção do git, clone do career-ops em uma tag fixa</li>
              <li>Escolha sua pasta de dados, com a estrutura de pastas e o marcador do próprio career-ops</li>
              <li>{"Detecta as CLIs de IA que o career-ops suporta e salva sua escolha com "}<code>remember-cli.mjs</code></li>
              <li>{"Verificação de integridade com "}<code>doctor.mjs --json</code></li>
            </ul>
          </article>
          <article className="tl-item done">
            <span className="tl-tag">Concluído · M0</span>
            <h3>Um protótipo que provou que funciona</h3>
            <p>{"Uma janela Tauri inicia o servidor web do próprio career-ops em uma porta local livre, exibe-o e o encerra de forma limpa, inclusive após um "}<code>kill -9</code>.</p>
          </article>
        </div>
      </div>
    </section>
    </>
  );
}
