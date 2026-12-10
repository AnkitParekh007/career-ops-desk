import Link from "@/components/LocaleLink";

export const meta = {"title": "Solução de problemas · career-ops desk docs", "description": "Correções para problemas comuns do career-ops desk: falhas de instalação, servidor que não inicia, login e PDFs."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Como usar</p>
    <h1>Solução de problemas</h1>
    <p className="lede">A maioria dos problemas aparece no log. Comece por ele e depois encontre seu sintoma abaixo.</p>
    <h2 id="find-the-logs">Encontrar os logs<a className="anchor" href="#find-the-logs" aria-label="Link para esta seção">#</a></h2>
    <ul>
      <li><strong>No app:</strong>{" Help → Show Logs Folder (macOS) ou o menu do app → Show Logs Folder (Windows)."}</li>
      <li><strong>Na configuração:</strong>{" abra "}<strong>Details</strong>{" (Detalhes) em qualquer etapa para ver o log em tempo real."}</li>
      <li><strong>No disco:</strong>{" "}<code>engine.log</code>{" em "}<code>~/Library/Logs/app.careerdesk.desktop/</code>{" (macOS) ou "}<code>%LOCALAPPDATA%\app.careerdesk.desktop\logs\</code>{" (Windows)."}</li>
    </ul>
    <h2 id="install-step">Etapa de instalação<a className="anchor" href="#install-step" aria-label="Link para esta seção">#</a></h2>
    <h3 id="node-js-download-fails-or-checksum-mismatch">O download do Node.js falha ou dá "checksum mismatch"<a className="anchor" href="#node-js-download-fails-or-checksum-mismatch" aria-label="Link para esta seção">#</a></h3>
    <p>{"O download foi interrompido ou alterado no caminho. Clique em "}<strong>Install everything</strong>{" novamente. Se você estiver atrás de um proxy corporativo, tente outra rede."}</p>
    <h3 id="git-isn-t-found-after-installing-it">O git não é encontrado depois de instalado<a className="anchor" href="#git-isn-t-found-after-installing-it" aria-label="Link para esta seção">#</a></h3>
    <p>{"Clique em "}<strong>Check again</strong>{" (Verificar novamente). No Windows, se ainda não for encontrado, feche e reabra o app para que ele pegue o novo "}<code>PATH</code>{"."}</p>
    <h3 id="career-ops-install-fails-during-npm">{"A instalação do career-ops falha durante o "}<code>npm</code><a className="anchor" href="#career-ops-install-fails-during-npm" aria-label="Link para esta seção">#</a></h3>
    <p>{"Geralmente é uma instabilidade de rede. Clique em "}<strong>Install everything</strong>{" novamente: as etapas concluídas são puladas. Confira se você tem cerca de 1.6 GB livres."}</p>
    <h3 id="chromium-download-is-slow-or-fails">O download do Chromium é lento ou falha<a className="anchor" href="#chromium-download-is-slow-or-fails" aria-label="Link para esta seção">#</a></h3>
    <p>{"Use o seu próprio navegador (veja "}<Link href="/docs/pdfs/">{"PDFs e navegadores"}</Link>).</p>
    <h2 id="opening-career-ops">Abrindo o career-ops<a className="anchor" href="#opening-career-ops" aria-label="Link para esta seção">#</a></h2>
    <h3 id="the-web-server-exited-before-it-was-ready">"The web server exited before it was ready" (O servidor web encerrou antes de ficar pronto)<a className="anchor" href="#the-web-server-exited-before-it-was-ready" aria-label="Link para esta seção">#</a></h3>
    <p>{"Abra os logs e veja as últimas linhas. As causas comuns são uma instalação incompleta (execute "}<strong>Install everything</strong>{" novamente) ou falta de espaço em disco."}</p>
    <h3 id="the-web-server-did-not-become-ready-within-2-minutes">"The web server did not become ready within 2 minutes" (O servidor web não ficou pronto em 2 minutos)<a className="anchor" href="#the-web-server-did-not-become-ready-within-2-minutes" aria-label="Link para esta seção">#</a></h3>
    <p>{"A primeira inicialização depois de uma instalação pode ser lenta em máquinas mais antigas. Clique em "}<strong>Open career-ops</strong>{" novamente. Se continuar acontecendo, anexe o log a uma issue."}</p>
    <h3 id="the-window-is-blank">A janela está em branco<a className="anchor" href="#the-window-is-blank" aria-label="Link para esta seção">#</a></h3>
    <p>{"Pressione "}<kbd>⌘</kbd>{" "}<kbd>R</kbd>{" / "}<kbd>Ctrl</kbd>{" "}<kbd>R</kbd>{" para recarregar. No Windows, confira se o WebView2 está instalado (veja "}<Link href="/docs/install-windows/">Instalar no Windows</Link>).</p>
    <h2 id="sign-in">Login<a className="anchor" href="#sign-in" aria-label="Link para esta seção">#</a></h2>
    <h3 id="not-signed-in-even-though-i-signed-in">"Not signed in" mesmo depois de eu fazer login<a className="anchor" href="#not-signed-in-even-though-i-signed-in" aria-label="Link para esta seção">#</a></h3>
    <p>{"Clique em "}<strong>Check again</strong>{". Algumas CLIs só salvam as credenciais quando o comando de login termina. Se você fez login pelo navegador, confira se o painel do terminal mostra "}<strong>Finished</strong>{" (Concluído)."}</p>
    <h3 id="my-cli-isn-t-listed-as-installed">Minha CLI não aparece como instalada<a className="anchor" href="#my-cli-isn-t-listed-as-installed" aria-label="Link para esta seção">#</a></h3>
    <p>{"O app procura nas mesmas pastas que o career-ops. Se você instalou a CLI em um lugar incomum, reinstale-a com o instalador oficial e depois clique em "}<strong>Check again</strong>{"."}</p>
    <h2 id="start-fresh">Começar do zero<a className="anchor" href="#start-fresh" aria-label="Link para esta seção">#</a></h2>
    <p>Feche o app e exclua a pasta de dados dele (<code>~/Library/Application Support/app.careerdesk.desktop</code>{" ou "}<code>%APPDATA%\app.careerdesk.desktop</code>). A configuração roda de novo na próxima vez. A sua pasta de arquivos não é tocada.</p>
    <h2 id="still-stuck">Ainda travado?<a className="anchor" href="#still-stuck" aria-label="Link para esta seção">#</a></h2>
    <p><a href="https://github.com/AnkitParekh007/career-ops-desk/issues/new" rel="noopener">Abra uma issue</a>{" com o seu sistema operacional, o que você clicou e as últimas 30 linhas do "}<code>engine.log</code>. Remova antes qualquer informação pessoal.</p>
    </>
  );
}
