
export const meta = {"title": "Seus arquivos · career-ops desk docs", "description": "Onde o career-ops desk guarda seu currículo, tracker, relatórios e PDFs, e como mover, fazer backup ou reutilizar essa pasta."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Como usar</p>
    <h1>Seus arquivos</h1>
    <p className="lede">Tudo o que é seu fica em uma única pasta que você escolhe. O app e as atualizações do career-ops nunca mexem nela.</p>
    <h2 id="two-kinds-of-files">Dois tipos de arquivos<a className="anchor" href="#two-kinds-of-files" aria-label="Link para esta seção">#</a></h2>
    <p>{"O career-ops separa "}<strong>os seus dados</strong>{" do "}<strong>próprio código</strong>{" (o "}<a href="https://github.com/career-ops-hq/career-ops/blob/main/DATA_CONTRACT.md" rel="noopener">contrato de dados</a> dele). O app os mantém separados no disco:</p>
    <table>
      <thead>
        <tr>
          <th>Sua pasta</th>
          <th>Pasta do app</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>cv.md</code>{", "}<code>config/</code>{", "}<code>data/</code>{", "}<code>reports/</code>{", "}<code>output/</code>{", "}<code>.env</code>{" …"}</td>
          <td>{"Node.js, o checkout do career-ops e seus pacotes, "}<code>settings.json</code></td>
        </tr>
        <tr>
          <td>Faça backup desta</td>
          <td>Pode ser excluída e reinstalada a qualquer momento</td>
        </tr>
      </tbody>
    </table>
    <h2 id="how-it-works">Como funciona<a className="anchor" href="#how-it-works" aria-label="Link para esta seção">#</a></h2>
    <p>{"Todo processo do career-ops que o app inicia recebe "}<code>CAREER_OPS_ROOT</code>{" apontando para a sua pasta, o botão que o career-ops oferece para isso. O app também grava o arquivo marcador do career-ops no checkout, para que uma sessão de CLI de IA iniciada ali use a mesma pasta."}</p>
    <h2 id="already-using-career-ops">Já usa o career-ops?<a className="anchor" href="#already-using-career-ops" aria-label="Link para esta seção">#</a></h2>
    <p>{"Na etapa "}<strong>Your files</strong>{" (Seus arquivos), clique em "}<strong>Choose another folder…</strong>{" (Escolher outra pasta…) e selecione a pasta que você já usa. Tudo o que há nela aparece no app."}</p>
    <div className="callout">
      <p>{"Escolha uma pasta "}<em>fora</em>{" da cópia do career-ops do próprio app. O app recusa esse local, então as atualizações nunca podem sobrescrever seus dados."}</p>
    </div>
    <h2 id="back-up-sync">{"Backup e sincronização"}<a className="anchor" href="#back-up-sync" aria-label="Link para esta seção">#</a></h2>
    <p>É uma pasta normal, então Time Machine, File History, iCloud Drive, OneDrive ou git funcionam. Se você a sincroniza entre máquinas, evite executar o career-ops em duas máquinas ao mesmo tempo.</p>
    <h2 id="the-env-file">{"O arquivo "}<code>.env</code><a className="anchor" href="#the-env-file" aria-label="Link para esta seção">#</a></h2>
    <p>{"O app grava no "}<code>.env</code>{" da sua pasta apenas as configurações do próprio career-ops:"}</p>
    <ul>
      <li><code>CAREER_OPS_CLI</code>{": o assistente de IA que você escolheu (gravado pelo "}<code>remember-cli.mjs</code>).</li>
      <li><code>CAREER_OPS_BROWSER_AUTODETECT=1</code>: somente se você escolheu o seu próprio navegador para PDFs.</li>
    </ul>
    </>
  );
}
