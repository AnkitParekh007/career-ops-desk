
export const meta = {"title": "Modelo de segurança e privacidade · career-ops desk docs", "description": "Como o career-ops desk limita o que o conteúdo web pode fazer, trata as credenciais e verifica os downloads."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Por dentro</p>
    <h1>{"Modelo de segurança e privacidade"}</h1>
    <p className="lede">O app executa um servidor web local e exibe conteúdo web, então traça uma linha rígida entre a própria página de configuração e todo o resto.</p>
    <h2 id="only-the-setup-page-can-call-rust">Só a página de configuração pode chamar o Rust<a className="anchor" href="#only-the-setup-page-can-call-rust" aria-label="Link para esta seção">#</a></h2>
    <p>{"As permissões de IPC do Tauri se aplicam apenas ao "}<code>index.html</code>{" incluído no app e se limitam a "}<code>core</code>{", "}<code>dialog:allow-open</code>{" e "}<code>opener:default</code>{". A página do career-ops, servida a partir de "}<code>127.0.0.1</code>{", "}<strong>não</strong>{" tem acesso aos comandos do app."}</p>
    <h2 id="navigation-guard">Proteção de navegação<a className="anchor" href="#navigation-guard" aria-label="Link para esta seção">#</a></h2>
    <p>{"A janela só pode exibir as páginas do próprio app e o servidor de loopback. Qualquer outro link, incluindo "}<code>target="_blank"</code>{" e "}<code>window.open</code>, abre no seu navegador padrão.</p>
    <h2 id="local-only">Somente local<a className="anchor" href="#local-only" aria-label="Link para esta seção">#</a></h2>
    <p>{"O servidor se vincula a "}<code>127.0.0.1</code>{" em uma porta livre aleatória. Nada escuta na sua rede e nada é hospedado."}</p>
    <h2 id="credentials">Credenciais<a className="anchor" href="#credentials" aria-label="Link para esta seção">#</a></h2>
    <ul>
      <li>O login é o fluxo da própria CLI, em um terminal de verdade. O app não lê, armazena nem encaminha o que você digita.</li>
      <li>As verificações de login usam apenas o código de saída e o resultado interpretado. A saída delas nunca é registrada.</li>
      <li>O app nunca pede senhas, chaves de API ou tokens.</li>
    </ul>
    <h2 id="verified-pinned-downloads">Downloads verificados e fixados<a className="anchor" href="#verified-pinned-downloads" aria-label="Link para esta seção">#</a></h2>
    <ul>
      <li>Os arquivos do Node.js são conferidos com valores SHA-256 embutidos no app antes de serem descompactados.</li>
      <li>O career-ops é clonado em uma tag de versão fixa, não em uma branch que muda.</li>
    </ul>
    <h2 id="builds">Builds<a className="anchor" href="#builds" aria-label="Link para esta seção">#</a></h2>
    <p>Os instaladores são compilados a partir deste repositório público pelo GitHub Actions, então qualquer pessoa pode ler o workflow. A assinatura de código (notarização da Apple e Authenticode do Windows) já está integrada e será ativada assim que os certificados forem adicionados.</p>
    <h2 id="reporting-a-problem">Reportando um problema<a className="anchor" href="#reporting-a-problem" aria-label="Link para esta seção">#</a></h2>
    <p>{"Encontrou um problema de segurança? Use o "}<a href="https://github.com/AnkitParekh007/career-ops-desk/security/advisories/new" rel="noopener">relatório privado de vulnerabilidade</a>{" do GitHub em vez de uma issue pública."}</p>
    </>
  );
}
