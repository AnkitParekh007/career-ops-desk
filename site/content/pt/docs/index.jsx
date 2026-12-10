import Link from "@/components/LocaleLink";
import { BASE } from "@/lib/site";

export const meta = {"title": "Início rápido · career-ops desk docs", "description": "Instale o career-ops desk, percorra a configuração e abra o career-ops em cerca de dez minutos."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Primeiros passos</p>
    <h1>Início rápido</h1>
    <p className="lede">Do download ao career-ops funcionando, em cerca de dez minutos. A maior parte disso é tempo de download.</p>
    <h2 id="before-you-begin">Antes de começar<a className="anchor" href="#before-you-begin" aria-label="Link para esta seção">#</a></h2>
    <ul>
      <li><strong>Um Mac</strong>{" com macOS 12 ou mais recente, ou "}<strong>um PC com Windows</strong>{" 10 ou 11 (64 bits)."}</li>
      <li><strong>Cerca de 1.6 GB de espaço livre</strong>{" (cerca de 1 GB se você usar o seu próprio Chrome ou Edge para PDFs)."}</li>
      <li><strong>Uma CLI de IA</strong>{" como "}<a href="https://claude.ai/code" rel="noopener">Claude Code</a>, Codex ou Gemini CLI. Você também pode adicionar uma depois: a busca em sites de vagas e o tracker funcionam sem uma.</li>
    </ul>
    <h2 id="five-steps">Cinco passos<a className="anchor" href="#five-steps" aria-label="Link para esta seção">#</a></h2>
    <ol className="step-list">
      <li><strong>Baixe e instale o app.</strong>{" Pegue-o na "}<Link href="/download/">página de download</Link>{" e siga o guia para "}<Link href="/docs/install-macos/">macOS</Link>{" ou "}<Link href="/docs/install-windows/">Windows</Link>.</li>
      <li><strong>Clique em "Install everything" (Instalar tudo).</strong>{" O app baixa o Node.js, o career-ops e um navegador para PDFs na própria pasta dele. Nada mais no seu computador muda."}</li>
      <li><strong>Escolha uma pasta para os seus arquivos.</strong>{" Seu currículo, tracker, relatórios e PDFs ficam aqui. O padrão é "}<code>Documents/career-ops desk</code>.</li>
      <li><strong>Escolha seu assistente de IA</strong>{" e faça login se precisar, tudo dentro do app."}</li>
      <li><strong>Rode a verificação de integridade e depois abra o career-ops.</strong>{" Cole ou solte seu currículo e pronto."}</li>
    </ol>
    <img src={`${BASE}/assets/img/setup-install.jpg`} alt="A etapa de instalação com todos os itens marcados como Ready (Pronto)" loading="lazy" width="1400" height="841" />
    <h2 id="after-setup">Depois da configuração<a className="anchor" href="#after-setup" aria-label="Link para esta seção">#</a></h2>
    <p>{"Na próxima vez que você abrir o app, ele vai direto para o career-ops. Para mudar qualquer coisa depois, abra "}<strong>{"Setup & Health…"}</strong>:</p>
    <table>
      <thead>
        <tr>
          <th>Ação</th>
          <th>macOS</th>
          <th>Windows</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{"Setup & Health"}</td>
          <td><kbd>⌘</kbd>{" "}<kbd>,</kbd>{" ou o menu career-ops desk"}</td>
          <td><kbd>Ctrl</kbd>{" "}<kbd>,</kbd>{" ou o menu do app"}</td>
        </tr>
        <tr>
          <td>Recarregar o career-ops</td>
          <td><kbd>⌘</kbd>{" "}<kbd>R</kbd></td>
          <td><kbd>Ctrl</kbd>{" "}<kbd>R</kbd></td>
        </tr>
        <tr>
          <td>Mostrar logs</td>
          <td>Help → Show Logs Folder</td>
          <td>App menu → Show Logs Folder</td>
        </tr>
      </tbody>
    </table>
    <div className="callout note">
      <p>{"É novo no próprio career-ops? A "}<a href="https://career-ops.org/docs" rel="noopener">documentação</a>{" dele explica os modos, portais, pontuação e o tracker. Tudo o que está lá funciona igual dentro do app."}</p>
    </div>
    </>
  );
}
