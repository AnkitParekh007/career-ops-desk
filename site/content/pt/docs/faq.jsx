import Link from "@/components/LocaleLink";

export const meta = {"title": "FAQ · career-ops desk docs", "description": "Respostas para perguntas comuns sobre o career-ops desk."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Como usar</p>
    <h1>FAQ</h1>
    <p className="lede">{"Respostas rápidas. Se a sua não estiver aqui, "}<a href="https://github.com/AnkitParekh007/career-ops-desk/issues" rel="noopener">pergunte no GitHub</a>.</p>
    <h2 id="is-this-official-career-ops">Este é o career-ops oficial?<a className="anchor" href="#is-this-official-career-ops" aria-label="Link para esta seção">#</a></h2>
    <p>{"Não. É um projeto independente, com licença MIT, que executa o career-ops sem alterações. Ele foi "}<a href="https://github.com/career-ops-hq/career-ops/discussions/8919" rel="noopener">proposto aos mantenedores do career-ops</a>.</p>
    <h2 id="does-it-change-how-career-ops-works">Ele muda o jeito como o career-ops funciona?<a className="anchor" href="#does-it-change-how-career-ops-works" aria-label="Link para esta seção">#</a></h2>
    <p>Não. Você usa a interface web do próprio career-ops, com os mesmos recursos e os mesmos arquivos. O app só o instala, o inicia e o encerra.</p>
    <h2 id="which-career-ops-version-does-it-use">Qual versão do career-ops ele usa?<a className="anchor" href="#which-career-ops-version-does-it-use" aria-label="Link para esta seção">#</a></h2>
    <p>{"Uma versão fixa, atualmente "}<code>career-ops-v1.41.0</code>. Fixar a versão significa que toda instalação recebe uma versão testada com o app. As atualizações dentro do app são o próximo marco.</p>
    <h2 id="can-i-use-my-existing-career-ops-folder">Posso usar minha pasta existente do career-ops?<a className="anchor" href="#can-i-use-my-existing-career-ops-folder" aria-label="Link para esta seção">#</a></h2>
    <p>{"Sim. Escolha-a na etapa "}<strong>Your files</strong>{" (Seus arquivos). Veja "}<Link href="/docs/your-files/">Seus arquivos</Link>.</p>
    <h2 id="do-i-need-an-ai-subscription">Preciso de uma assinatura de IA?<a className="anchor" href="#do-i-need-an-ai-subscription" aria-label="Link para esta seção">#</a></h2>
    <p>Você precisa de alguma CLI de IA para pontuar e adaptar. Muitas têm planos gratuitos, e o career-ops também suporta modelos locais. A busca de vagas e o tracker funcionam sem uma.</p>
    <h2 id="is-my-data-sent-anywhere">Meus dados são enviados para algum lugar?<a className="anchor" href="#is-my-data-sent-anywhere" aria-label="Link para esta seção">#</a></h2>
    <p>{"Não pelo app. O career-ops busca vagas, e a sua CLI de IA conversa com o provedor dela, exatamente como fariam sem o app. Veja "}<Link href="/privacy/">Privacidade</Link>.</p>
    <h2 id="why-the-security-warning-when-i-open-it">Por que aparece um aviso de segurança quando abro o app?<a className="anchor" href="#why-the-security-warning-when-i-open-it" aria-label="Link para esta seção">#</a></h2>
    <p>{"Os builds ainda não têm assinatura de código. Siga o guia para "}<Link href="/docs/install-macos/">macOS</Link>{" ou "}<Link href="/docs/install-windows/">Windows</Link>{"."}</p>
    <h2 id="does-it-work-on-linux">Funciona no Linux?<a className="anchor" href="#does-it-work-on-linux" aria-label="Link para esta seção">#</a></h2>
    <p>Ainda não. O Tauri suporta Linux, então é possível, mas ainda não foi compilado nem testado.</p>
    <h2 id="why-is-it-1-6-gb-after-setup">Por que ele ocupa 1.6 GB depois da configuração?<a className="anchor" href="#why-is-it-1-6-gb-after-setup" aria-label="Link para esta seção">#</a></h2>
    <p>Node.js (~222 MB), career-ops com seus pacotes e a interface web compilada (~800 MB) e Chromium (~586 MB). Usar o seu próprio navegador para PDFs economiza cerca de 586 MB.</p>
    <h2 id="how-do-i-uninstall">Como desinstalo?<a className="anchor" href="#how-do-i-uninstall" aria-label="Link para esta seção">#</a></h2>
    <p>{"Veja a seção de desinstalação para "}<Link href="/docs/install-macos/#uninstall">macOS</Link>{" ou "}<Link href="/docs/install-windows/#uninstall">Windows</Link>.</p>
    </>
  );
}
