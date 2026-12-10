
export const meta = {"title": "PDFs e navegadores · career-ops desk docs", "description": "Como o career-ops desk configura a geração de PDF e como usar o seu próprio Chrome, Edge ou Brave em vez de baixar o Chromium."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Como usar</p>
    <h1>{"PDFs e navegadores"}</h1>
    <p className="lede">O career-ops gera em PDF os currículos e cartas de apresentação adaptados usando um navegador headless. Você pode baixar um ou usar o navegador que já tem.</p>
    <h2 id="option-a-download-chromium">Opção A: baixar o Chromium<a className="anchor" href="#option-a-download-chromium" aria-label="Link para esta seção">#</a></h2>
    <p>{"O padrão. O app executa "}<code>playwright install chromium</code>{" no cache habitual por usuário do Playwright, com uma barra de progresso. O Chromium, seu headless shell e o ffmpeg somam cerca de 586 MB."}</p>
    <h2 id="option-b-use-your-browser">Opção B: usar o seu navegador<a className="anchor" href="#option-b-use-your-browser" aria-label="Link para esta seção">#</a></h2>
    <p>{"Se Brave, Google Chrome, Microsoft Edge ou Chromium estiver instalado, a linha do navegador de PDF mostra "}<strong>{"Use <browser>"}</strong>. Ao clicar nele:</p>
    <ul>
      <li>{"grava "}<code>CAREER_OPS_BROWSER_AUTODETECT=1</code>{" no "}<code>.env</code>{" da sua pasta, a configuração do próprio career-ops para isso;"}</li>
      <li>marca a linha como pronta, sem baixar nada.</li>
    </ul>
    <p>{"O career-ops então encontra o navegador sozinho, verificando Brave, Chrome, Edge e Chromium nessa ordem. "}<strong>Download instead</strong>{" (Baixar em vez disso) remove a linha e volta para a opção A."}</p>
    <h2 id="job-sites-open-in-your-chrome">Sites de vagas abrem no seu Chrome<a className="anchor" href="#job-sites-open-in-your-chrome" aria-label="Link para esta seção">#</a></h2>
    <p>{"O career-ops abre páginas de vagas de terceiros no seu Google Chrome instalado e atualizado automaticamente. O app deliberadamente não define "}<code>PLAYWRIGHT_BROWSERS_PATH</code>, porque defini-la desativaria esse comportamento.</p>
    <h2 id="the-pdf-helper-process">O processo auxiliar de PDF<a className="anchor" href="#the-pdf-helper-process" aria-label="Link para esta seção">#</a></h2>
    <p>O career-ops inicia um pequeno processo de PDF em segundo plano (<code>generate-pdf.mjs --pdf-server</code>) para gerar PDFs repetidos rapidamente. Ele encerra sozinho após 30 minutos ocioso. Esse é o design do career-ops, então no macOS você pode vê-lo por pouco tempo depois de fechar o app.</p>
    </>
  );
}
