
export const meta = {"title": "Sobre · career-ops desk", "description": "Por que o career-ops desk existe, como ele se relaciona com o career-ops e as regras que segue."};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">Sobre</p>
        <h1 className="split"><span className="split-line"><span>Uma mesa para uma ferramenta</span></span><span className="split-line"><span><em>que merece mais gente.</em></span></span></h1>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap prose" style={{"maxWidth":"760px"}} data-reveal="">
        <p className="lede">O career-ops é uma das ferramentas de busca de emprego mais bem pensadas que existem. Ele é local-first, mantém uma pessoa no controle e é gratuito. Mas, para usá-lo, você precisa se sentir à vontade no terminal, e a maioria de quem procura emprego não se sente.</p>
        <p>O career-ops desk existe para fechar essa lacuna. É um pequeno app nativo que instala o career-ops, o mantém funcionando e sai da sua frente. Tudo o que você realmente faz, como buscar vagas, pontuar, adaptar currículos e acompanhar candidaturas, acontece na interface do próprio career-ops.</p>
        <h2>Como ele se relaciona com o career-ops</h2>
        <p>{"O career-ops desk é um "}<strong>projeto independente da comunidade</strong>. Não é um produto oficial do career-ops e não tem o aval de seus mantenedores. Ele não faz fork nem aplica patches no career-ops. Ele baixa uma versão lançada e a executa sem alterações.</p>
        <p>{"Um app de desktop é algo que o mantenedor do career-ops já chamou de "}<em>direção real</em>, e existe um RFC aberto sobre uma interface estável para isso (<a href="https://github.com/career-ops-hq/career-ops/issues/1029" rel="noopener">#1029</a>{"). Este app foi proposto na "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">Discussion #8919</a>, perguntando onde ele deveria viver.</p>
        <h2>As regras que ele segue</h2>
        <ol className="step-list">
          <li><strong>Nunca alterar o career-ops.</strong>{" Sem patches e sem novos formatos de dados. Ele respeita o "}<a href="https://github.com/career-ops-hq/career-ops/blob/main/DATA_CONTRACT.md" rel="noopener">contrato das camadas User/System</a> do career-ops.</li>
          <li><strong>Usar os próprios botões do career-ops</strong>{", como "}<code>CAREER_OPS_ROOT</code>{", "}<code>CAREER_OPS_BROWSER_AUTODETECT</code>{", "}<code>remember-cli.mjs</code>{" e "}<code>doctor.mjs --json</code>.</li>
          <li><strong>Ficar local.</strong>{" Nada é hospedado, e o servidor escuta somente em "}<code>127.0.0.1</code>.</li>
          <li><strong>Não deixar rastros.</strong>{" Todo processo que o app inicia é encerrado quando ele é encerrado."}</li>
          <li><strong>Ter a cara do career-ops.</strong>{" Seus design tokens, seu laranja e nenhuma outra cor de destaque."}</li>
        </ol>
        <h2>{"Nome e marca"}</h2>
        <p>{"O nome \"career-ops\" e sua identidade visual pertencem ao mantenedor do career-ops, sob a "}<a href="https://github.com/career-ops-hq/career-ops/blob/main/TRADEMARK.md" rel="noopener">política de marca</a>{" dele. Foi solicitada permissão por escrito para usar \"career-ops desk\" e o laranja. Se não for concedida, o app será renomeado e receberá outra cor."}</p>
        <h2>Créditos</h2>
        <ul>
          <li><a href="https://github.com/career-ops-hq/career-ops" rel="noopener">career-ops</a>{" por Santiago Fernández de Valderrama e seus colaboradores (MIT)"}</li>
          <li><a href="https://tauri.app" rel="noopener">Tauri</a>{", "}<a href="https://xtermjs.org" rel="noopener">xterm.js</a>{" e "}<a href="https://github.com/wez/wezterm/tree/main/pty" rel="noopener">portable-pty</a></li>
          <li>Criado por Ankit Parekh com a ajuda do Claude Code. Licença MIT.</li>
        </ul>
        <p><a className="btn btn-brand" href="https://github.com/AnkitParekh007/career-ops-desk" rel="noopener">Ver o código-fonte no GitHub</a></p>
      </div>
    </section>
    </>
  );
}
