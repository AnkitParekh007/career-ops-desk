import { BASE } from "@/lib/site";

export const meta = {"title": "Assistentes de IA e login · career-ops desk docs", "description": "Quais CLIs de IA o career-ops desk detecta, como funciona o status de login e como o terminal de login integrado mantém suas credenciais com a CLI."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Como usar</p>
    <h1>{"Assistentes de IA e login"}</h1>
    <p className="lede">O career-ops usa uma CLI de IA para pontuar vagas, adaptar currículos e redigir respostas. O app encontra as que você tem, mostra se você está conectado e permite fazer login sem abrir um terminal.</p>
    <h2 id="supported-clis">CLIs compatíveis<a className="anchor" href="#supported-clis" aria-label="Link para esta seção">#</a></h2>
    <p>O app detecta as CLIs do registro do próprio career-ops, usando as mesmas pastas de busca da interface web do career-ops. Entre elas:</p>
    <p>Claude Code · Codex · Gemini CLI · Kimi Code CLI · OpenCode · Pi · GitHub Copilot CLI · Qwen CLI · Antigravity CLI · Grok Build CLI.</p>
    <p>{"Uma CLI que não está instalada mostra um link "}<strong>Get it</strong>{" (Obter) para a página oficial dela. Instale-a e depois clique em "}<strong>Check again</strong>{" (Verificar novamente)."}</p>
    <h2 id="signed-in-status">Status de login<a className="anchor" href="#signed-in-status" aria-label="Link para esta seção">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>CLI</th>
          <th>Como o app verifica</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Claude Code</td>
          <td><code>claude auth status</code></td>
        </tr>
        <tr>
          <td>Codex</td>
          <td><code>codex login status</code></td>
        </tr>
        <tr>
          <td>Outras</td>
          <td>Ainda sem selo. O login continua funcionando pelo terminal abaixo.</td>
        </tr>
      </tbody>
    </table>
    <p>Só o resultado é usado (conectado ou não). A saída do comando nunca é exibida nem registrada.</p>
    <h2 id="signing-in">Fazendo login<a className="anchor" href="#signing-in" aria-label="Link para esta seção">#</a></h2>
    <ol className="step-list">
      <li>{"Clique em "}<strong>Sign in…</strong>{" (Entrar…) ao lado da CLI."}</li>
      <li>{"Um painel de terminal abre dentro do app e executa o login da própria CLI, por exemplo "}<code>claude auth login</code>{" ou "}<code>codex login</code>. As outras CLIs iniciam normalmente e mostram o próprio prompt de login.</li>
      <li>{"Se ele abrir o navegador, conclua lá e volte. Quando a CLI terminar, o painel mostra "}<strong>Finished</strong>{" (Concluído) e a lista é atualizada."}</li>
    </ol>
    <img src={`${BASE}/assets/img/signin-terminal.jpg`} alt="O terminal de login integrado em execução dentro da página de configuração" loading="lazy" width="640" height="382" />
    <div className="callout note">
      <p><strong>Suas credenciais ficam com a CLI.</strong>{" O terminal é um pseudo-terminal de verdade (ConPTY no Windows) conectado direto à CLI. O career-ops desk não lê, salva nem encaminha o que você digita."}</p>
    </div>
    <h2 id="choosing-one">Escolhendo uma<a className="anchor" href="#choosing-one" aria-label="Link para esta seção">#</a></h2>
    <p>{"Selecione uma CLI e clique em "}<strong>Use this assistant</strong>{" (Usar este assistente). A escolha é salva com o próprio "}<code>{"node remember-cli.mjs <id>"}</code>{", então é a mesma configuração que o career-ops usa em todo lugar. Você também pode escolher "}<strong>Skip for now</strong>{" (Pular por agora): a busca em sites de vagas e o tracker funcionam sem IA."}</p>
    </>
  );
}
