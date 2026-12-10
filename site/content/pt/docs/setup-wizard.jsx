import Link from "@/components/LocaleLink";
import { BASE } from "@/lib/site";

export const meta = {"title": "O assistente de configuração · career-ops desk docs", "description": "Cada etapa do assistente de configuração do career-ops desk: o que ele faz, o que baixa e o que altera."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Primeiros passos</p>
    <h1>O assistente de configuração</h1>
    <p className="lede">Cinco etapas. Cada uma baixa um arquivo fixado e verificado ou executa um dos comandos do próprio career-ops, para que você veja exatamente o que acontece.</p>
    <h2 id="1-welcome">1. Boas-vindas<a className="anchor" href="#1-welcome" aria-label="Link para esta seção">#</a></h2>
    <p>{"Uma breve introdução. Nada é baixado até você clicar em "}<strong>Install everything</strong>{" (Instalar tudo) na próxima etapa."}</p>
    <h2 id="2-install">2. Instalação<a className="anchor" href="#2-install" aria-label="Link para esta seção">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>Item</th>
          <th>O que acontece</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Node.js</td>
          <td>Baixa o Node v26.15.0 do nodejs.org para a pasta do próprio app e o confere com um SHA-256 embutido no app. O Node do seu sistema, se houver, nunca é usado nem alterado.</td>
        </tr>
        <tr>
          <td>git</td>
          <td>Detecta o git. Se estiver ausente, abre o instalador das Command Line Tools da Apple (macOS) ou o git-scm.com (Windows).</td>
        </tr>
        <tr>
          <td>career-ops</td>
          <td>{"Executa "}<code>git clone --branch career-ops-v1.41.0</code>{", depois "}<code>npm install</code>{", "}<code>npm --prefix web ci</code>{" and "}<code>npm --prefix web run build</code>.</td>
        </tr>
        <tr>
          <td>Navegador de PDF</td>
          <td>{"Executa "}<code>playwright install chromium</code>{" com uma barra de progresso, ou oferece "}<strong>Use Google Chrome</strong>{" (ou Edge, Brave, Chromium) se algum estiver instalado. Veja "}<Link href="/docs/pdfs/">{"PDFs e navegadores"}</Link>.</td>
        </tr>
      </tbody>
    </table>
    <p>{"Abra "}<strong>Details</strong>{" (Detalhes) abaixo da lista para acompanhar o log em tempo real."}</p>
    <h2 id="3-your-files">3. Seus arquivos<a className="anchor" href="#3-your-files" aria-label="Link para esta seção">#</a></h2>
    <p>{"Escolha onde o career-ops guarda seus dados. O app cria ali as pastas padrão do career-ops e grava o marcador "}<code>.career-ops-data</code>{" do próprio career-ops, para que as sessões das CLIs de IA usem a mesma pasta. Saiba mais em "}<Link href="/docs/your-files/">Seus arquivos</Link>.</p>
    <h2 id="4-ai-assistant">4. Assistente de IA<a className="anchor" href="#4-ai-assistant" aria-label="Link para esta seção">#</a></h2>
    <p>{"Lista as CLIs de IA que o career-ops suporta, com suas versões, e marca qual está em uso. Claude Code e Codex também mostram "}<strong>Signed in</strong>{" ou "}<strong>Not signed in</strong>{" (conectado ou não conectado). Escolha uma e faça login ali mesmo, se precisar. Veja "}<Link href="/docs/ai-assistants/">{"Assistentes de IA e login"}</Link>.</p>
    <img src={`${BASE}/assets/img/setup-ai.jpg`} alt="A etapa do assistente de IA com o Claude Code em uso e conectado" loading="lazy" width="1400" height="841" />
    <h2 id="5-health-check">5. Verificação de integridade<a className="anchor" href="#5-health-check" aria-label="Link para esta seção">#</a></h2>
    <p>{"Executa o "}<code>node doctor.mjs --json</code>{" do próprio career-ops e mostra o resultado como uma lista de verificação. Os itens marcados como "}<strong>To do</strong>{" (A fazer), como adicionar seu currículo, são coisas com que o career-ops vai ajudar quando abrir. Clique em "}<strong>Open career-ops</strong>{" (Abrir o career-ops) quando estiver pronto."}</p>
    <h2 id="coming-back-later">Voltando depois<a className="anchor" href="#coming-back-later" aria-label="Link para esta seção">#</a></h2>
    <p>{"Abra "}<strong>{"Setup & Health…"}</strong>{" ("}<kbd>⌘</kbd>{" "}<kbd>,</kbd>{" / "}<kbd>Ctrl</kbd>{" "}<kbd>,</kbd>{") a qualquer momento para verificar de novo, mudar sua pasta ou trocar de assistente de IA. "}<strong>Back to career-ops</strong>{" (Voltar ao career-ops) leva você de volta para onde estava."}</p>
    </>
  );
}
