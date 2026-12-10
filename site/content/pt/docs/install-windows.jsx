import Link from "@/components/LocaleLink";

export const meta = {"title": "Instalar no Windows · career-ops desk docs", "description": "Instale o career-ops desk no Windows 10 ou 11, sem precisar de direitos de administrador."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Primeiros passos</p>
    <h1>Instalar no Windows</h1>
    <p className="lede">Um instalador de 3.3 MB para Windows 10 e 11 de 64 bits. Ele instala apenas para a sua conta de usuário, então não é preciso senha de administrador.</p>
    <div className="callout note">
      <p><strong>Status no Windows:</strong>{" o instalador é compilado e testado automaticamente nas máquinas Windows do GitHub: instalação, abertura e encerramento limpo. Um teste manual completo de configuração, login e PDFs em um PC de verdade ainda está por vir. Se algo der errado, por favor "}<a href="https://github.com/AnkitParekh007/career-ops-desk/issues/new" rel="noopener">abra uma issue</a>.</p>
    </div>
    <h2 id="install">Instalar<a className="anchor" href="#install" aria-label="Link para esta seção">#</a></h2>
    <ol className="step-list">
      <li><strong>Baixe</strong>{" "}<code>career-ops-desk-windows-x64-setup.exe</code>{" na "}<Link href="/download/">página de download</Link>.</li>
      <li><strong>Execute-o.</strong>{" Se o SmartScreen disser \"Windows protected your PC\", clique em "}<strong>More info</strong>{" e depois em "}<strong>Run anyway</strong>. Isso aparece porque o instalador ainda não tem assinatura de código.</li>
      <li><strong>Conclua o instalador.</strong>{" Ele instala na sua pasta de usuário e adiciona uma entrada no menu Iniciar."}</li>
      <li><strong>Abra o career-ops desk</strong>{" pelo menu Iniciar e siga o "}<Link href="/docs/setup-wizard/">assistente de configuração</Link>.</li>
    </ol>
    <h2 id="webview2">WebView2<a className="anchor" href="#webview2" aria-label="Link para esta seção">#</a></h2>
    <p>O app desenha a janela com o Microsoft Edge WebView2, que já faz parte do Windows 11 e da maioria dos PCs Windows 10 atualizados. Se estiver ausente, o instalador o baixa da Microsoft automaticamente.</p>
    <h2 id="git-on-windows">git no Windows<a className="anchor" href="#git-on-windows" aria-label="Link para esta seção">#</a></h2>
    <p>{"Se o git não estiver instalado, a etapa de instalação abre "}<a href="https://git-scm.com/download/win" rel="noopener">git-scm.com</a>{". Instale o git com as opções padrão e depois clique em "}<strong>Check again</strong>{" (Verificar novamente) no app."}</p>
    <h2 id="where-things-go">Onde as coisas ficam<a className="anchor" href="#where-things-go" aria-label="Link para esta seção">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>O quê</th>
          <th>Local</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>O app</td>
          <td><code>%LOCALAPPDATA%\career-ops desk\</code></td>
        </tr>
        <tr>
          <td>Node.js e career-ops</td>
          <td><code>%APPDATA%\app.careerdesk.desktop\</code></td>
        </tr>
        <tr>
          <td>Seus arquivos (padrão)</td>
          <td><code>Documents\career-ops desk\</code></td>
        </tr>
        <tr>
          <td>Logs</td>
          <td><code>%LOCALAPPDATA%\app.careerdesk.desktop\logs\</code></td>
        </tr>
      </tbody>
    </table>
    <h2 id="uninstall">Desinstalar<a className="anchor" href="#uninstall" aria-label="Link para esta seção">#</a></h2>
    <p>{"Use "}<strong>Settings → Apps → Installed apps → career-ops desk → Uninstall</strong>{" (Configurações → Aplicativos → Aplicativos instalados). Para remover também o Node.js e o career-ops baixados, exclua "}<code>%APPDATA%\app.careerdesk.desktop</code>. A sua pasta de arquivos não é tocada.</p>
    </>
  );
}
