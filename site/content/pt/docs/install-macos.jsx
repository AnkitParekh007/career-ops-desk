import Link from "@/components/LocaleLink";

export const meta = {"title": "Instalar no macOS · career-ops desk docs", "description": "Instale o career-ops desk em um Mac e abra-o pela primeira vez, mesmo sem assinatura ainda."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Primeiros passos</p>
    <h1>Instalar no macOS</h1>
    <p className="lede">Funciona no macOS 12 Monterey e mais recentes, em Macs com Apple silicon e Intel.</p>
    <h2 id="install">Instalar<a className="anchor" href="#install" aria-label="Link para esta seção">#</a></h2>
    <ol className="step-list">
      <li><strong>Baixe o DMG</strong>{" para o seu Mac na "}<Link href="/download/">página de download</Link>{". Macs com Apple silicon (M1 e posteriores) usam "}<code>career-ops-desk-macos-apple-silicon.dmg</code>{"; Macs Intel usam "}<code>career-ops-desk-macos-intel.dmg</code>.</li>
      <li><strong>Abra o DMG</strong>{" e arraste "}<strong>career-ops desk</strong>{" para "}<strong>Applications</strong>{" (Aplicativos)."}</li>
      <li><strong>Abra-o a partir de Aplicativos.</strong>{" Na primeira vez, veja a próxima seção."}</li>
    </ol>
    <h2 id="opening-an-unsigned-app">Abrindo um app sem assinatura<a className="anchor" href="#opening-an-unsigned-app" aria-label="Link para esta seção">#</a></h2>
    <p>O app ainda não foi assinado com um certificado Apple Developer, então o macOS o bloqueia na primeira abertura com uma mensagem dizendo que ele "cannot be opened" (não pode ser aberto) ou que "could not verify" (não foi possível verificar).</p>
    <ol className="step-list">
      <li>Tente abrir o app uma vez e feche o aviso.</li>
      <li>{"Abra "}<strong>{"System Settings → Privacy & Security"}</strong>{" (Ajustes do Sistema → Privacidade e Segurança)."}</li>
      <li>{"Role até a mensagem sobre o career-ops desk e clique em "}<strong>Open Anyway</strong>{" (Abrir mesmo assim), depois confirme."}</li>
    </ol>
    <p>{"Você só precisa fazer isso uma vez. Em versões mais antigas do macOS, você também pode clicar no app com a tecla Control pressionada e escolher "}<strong>Open</strong>{" (Abrir)."}</p>
    <div className="callout">
      <p>{"Faça isso apenas com uma cópia baixada do "}<a href="https://github.com/AnkitParekh007/career-ops-desk/releases" rel="noopener">GitHub Releases</a>{" deste projeto ou compilada por você."}</p>
    </div>
    <h2 id="git-on-macos">git no macOS<a className="anchor" href="#git-on-macos" aria-label="Link para esta seção">#</a></h2>
    <p>{"O career-ops é baixado com o git. Se o git não estiver instalado, a etapa de instalação oferece instalar as "}<strong>Command Line Tools</strong>{" da Apple, que o incluem. Uma janela do sistema se abre; clique em "}<strong>Install</strong>{" (Instalar), espere alguns minutos e depois clique em "}<strong>Check again</strong>{" (Verificar novamente)."}</p>
    <p>{"O app nunca executa o placeholder "}<code>/usr/bin/git</code>{" antes de as ferramentas serem instaladas, então o pop-up do sistema só aparece quando você pedir."}</p>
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
          <td><code>/Applications/career-ops desk.app</code></td>
        </tr>
        <tr>
          <td>Node.js e career-ops</td>
          <td><code>~/Library/Application Support/app.careerdesk.desktop/</code></td>
        </tr>
        <tr>
          <td>Seus arquivos (padrão)</td>
          <td><code>~/Documents/career-ops desk/</code></td>
        </tr>
        <tr>
          <td>Logs</td>
          <td><code>~/Library/Logs/app.careerdesk.desktop/</code></td>
        </tr>
      </tbody>
    </table>
    <h2 id="uninstall">Desinstalar<a className="anchor" href="#uninstall" aria-label="Link para esta seção">#</a></h2>
    <p>{"Feche o app e arraste-o de Aplicativos para o Lixo. Para remover o Node.js e o career-ops baixados, exclua "}<code>~/Library/Application Support/app.careerdesk.desktop</code>. Mantenha a pasta de arquivos, a menos que queira excluir seus dados também.</p>
    </>
  );
}
