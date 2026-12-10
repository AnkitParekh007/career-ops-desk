
export const meta = {"title": "Privacidade · career-ops desk", "description": "O que o career-ops desk e este site fazem, e não fazem, com seus dados."};

export default function Content() {
  return (
    <>
    <section className="page-hero">
      <div className="dots" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow" data-reveal="">Privacidade</p>
        <h1 className="split"><span className="split-line"><span>Curta, porque</span></span><span className="split-line"><span><em>há pouco a dizer.</em></span></span></h1>
      </div>
    </section>
    <section className="section" style={{"paddingTop":"0"}}>
      <div className="wrap prose" style={{"maxWidth":"760px"}} data-reveal="">
        <h2>O app</h2>
        <ul>
          <li><strong>Sem contas, sem analytics, sem telemetria.</strong>{" O app não tem servidores próprios."}</li>
          <li><strong>Seus arquivos ficam na pasta que você escolher</strong>, no seu computador.</li>
          <li>
            <strong>O uso de rede</strong>
{" se limita à configuração e ao que o próprio career-ops faz: "}            <ul>
              <li>durante a configuração: baixar o Node.js (nodejs.org), clonar o career-ops (GitHub), instalar pacotes (npm) e, opcionalmente, o Chromium (CDN do Playwright);</li>
              <li>durante o uso: o que o career-ops fizer, como buscar vagas, e o que a sua CLI de IA enviar ao provedor dela.</li>
            </ul>
          </li>
          <li><strong>Credenciais.</strong>{" O login da IA é o fluxo da própria CLI. O app nunca lê, armazena nem registra suas credenciais. Para mostrar \"Signed in\" (conectado), ele só verifica se o comando de status da CLI funciona."}</li>
          <li><strong>Os logs</strong>{" ficam no seu computador (Help → Show Logs Folder)."}</li>
        </ul>
        <h2>Este site</h2>
        <ul>
          <li>{"Ele é hospedado no GitHub Pages, então o GitHub processa sua visita conforme "}<a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">a declaração de privacidade dele</a>.</li>
          <li>As fontes e todos os scripts são servidos por este site. Nada é carregado do Google ou de qualquer outro terceiro.</li>
          <li>Não há cookies, analytics nem rastreadores. Sua escolha entre claro e escuro é salva apenas no armazenamento local do seu navegador.</li>
        </ul>
      </div>
    </section>
    </>
  );
}
