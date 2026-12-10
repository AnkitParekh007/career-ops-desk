
export const meta = {"title": "PDF et navigateurs · career-ops desk docs", "description": "Comment career-ops desk configure la génération de PDF, et comment utiliser votre propre Chrome, Edge ou Brave au lieu de télécharger Chromium."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Utilisation</p>
    <h1>{"PDF et navigateurs"}</h1>
    <p className="lede">career-ops génère en PDF des CV et des lettres de motivation sur mesure à l'aide d'un navigateur sans interface. Vous pouvez en télécharger un, ou utiliser celui que vous avez déjà.</p>
    <h2 id="option-a-download-chromium">Option A : télécharger Chromium<a className="anchor" href="#option-a-download-chromium" aria-label="Lien vers cette section">#</a></h2>
    <p>{"C'est l'option par défaut. L'application exécute "}<code>playwright install chromium</code>{" dans le cache habituel de Playwright, propre à l'utilisateur, avec une barre de progression. Chromium, son shell sans interface et ffmpeg représentent environ 586 Mo."}</p>
    <h2 id="option-b-use-your-browser">Option B : utiliser votre navigateur<a className="anchor" href="#option-b-use-your-browser" aria-label="Lien vers cette section">#</a></h2>
    <p>{"Si Brave, Google Chrome, Microsoft Edge ou Chromium est installé, la ligne du navigateur PDF affiche "}<strong>{"Use <browser>"}</strong>{" (Utiliser <navigateur>). En cliquant dessus :"}</p>
    <ul>
      <li>{"l'application écrit "}<code>CAREER_OPS_BROWSER_AUTODETECT=1</code>{" dans le fichier "}<code>.env</code>{" de votre dossier, le réglage propre à career-ops pour cela ;"}</li>
      <li>la ligne est marquée comme prête, sans rien télécharger.</li>
    </ul>
    <p>{"career-ops trouve ensuite le navigateur lui-même, en vérifiant dans l'ordre Brave, Chrome, Edge et Chromium. "}<strong>Download instead</strong>{" (Télécharger à la place) supprime la ligne et revient à l'option A."}</p>
    <h2 id="job-sites-open-in-your-chrome">Les sites d'emploi s'ouvrent dans votre Chrome<a className="anchor" href="#job-sites-open-in-your-chrome" aria-label="Lien vers cette section">#</a></h2>
    <p>{"career-ops ouvre les pages d'offres de sites tiers dans votre Google Chrome installé et mis à jour automatiquement. L'application ne définit volontairement pas "}<code>PLAYWRIGHT_BROWSERS_PATH</code>, car le définir désactiverait ce comportement.</p>
    <h2 id="the-pdf-helper-process">Le processus auxiliaire PDF<a className="anchor" href="#the-pdf-helper-process" aria-label="Lien vers cette section">#</a></h2>
    <p>career-ops démarre un petit processus PDF en arrière-plan (<code>generate-pdf.mjs --pdf-server</code>) pour accélérer les PDF répétés. Il s'arrête de lui-même après 30 minutes d'inactivité. C'est un choix de conception de career-ops, donc sous macOS vous pouvez le voir brièvement après avoir quitté l'application.</p>
    </>
  );
}
