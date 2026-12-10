
export const meta = {"title": "Vos fichiers · career-ops desk docs", "description": "Où career-ops desk conserve votre CV, votre suivi, vos rapports et vos PDF, et comment déplacer, sauvegarder ou réutiliser ce dossier."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Utilisation</p>
    <h1>Vos fichiers</h1>
    <p className="lede">Tout ce qui vous appartient vit dans un seul dossier que vous choisissez. L'application et les mises à jour de career-ops n'y touchent jamais.</p>
    <h2 id="two-kinds-of-files">Deux sortes de fichiers<a className="anchor" href="#two-kinds-of-files" aria-label="Lien vers cette section">#</a></h2>
    <p>{"career-ops sépare "}<strong>vos données</strong>{" de "}<strong>son propre code</strong>{" (son "}<a href="https://github.com/career-ops-hq/career-ops/blob/main/DATA_CONTRACT.md" rel="noopener">contrat de données</a>). L'application les garde séparés sur le disque :</p>
    <table>
      <thead>
        <tr>
          <th>Votre dossier</th>
          <th>Dossier de l'application</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>cv.md</code>{", "}<code>config/</code>{", "}<code>data/</code>{", "}<code>reports/</code>{", "}<code>output/</code>{", "}<code>.env</code>{" …"}</td>
          <td>{"Node.js, la copie de career-ops et ses paquets, "}<code>settings.json</code></td>
        </tr>
        <tr>
          <td>À sauvegarder</td>
          <td>Peut être supprimé et réinstallé à tout moment</td>
        </tr>
      </tbody>
    </table>
    <h2 id="how-it-works">Comment ça marche<a className="anchor" href="#how-it-works" aria-label="Lien vers cette section">#</a></h2>
    <p>{"Chaque processus career-ops lancé par l'application reçoit "}<code>CAREER_OPS_ROOT</code>{" défini sur votre dossier, le réglage que career-ops fournit pour cela. L'application écrit aussi le fichier marqueur de career-ops dans la copie, de sorte qu'une session de CLI d'IA lancée à cet endroit utilise le même dossier."}</p>
    <h2 id="already-using-career-ops">Vous utilisez déjà career-ops ?<a className="anchor" href="#already-using-career-ops" aria-label="Lien vers cette section">#</a></h2>
    <p>{"À l'étape "}<strong>Your files</strong>{" (Vos fichiers), cliquez sur "}<strong>Choose another folder…</strong>{" (Choisir un autre dossier…) et sélectionnez le dossier que vous utilisez déjà. Tout ce qu'il contient apparaît dans l'application."}</p>
    <div className="callout">
      <p>{"Choisissez un dossier "}<em>en dehors</em>{" de la copie de career-ops propre à l'application. L'application refuse cet emplacement, afin que les mises à jour ne puissent jamais écraser vos données."}</p>
    </div>
    <h2 id="back-up-sync">{"Sauvegarde et synchronisation"}<a className="anchor" href="#back-up-sync" aria-label="Lien vers cette section">#</a></h2>
    <p>C'est un dossier ordinaire : Time Machine, l'Historique des fichiers, iCloud Drive, OneDrive ou git fonctionnent tous. Si vous le synchronisez entre plusieurs machines, évitez d'exécuter career-ops sur deux machines en même temps.</p>
    <h2 id="the-env-file">{"Le fichier "}<code>.env</code><a className="anchor" href="#the-env-file" aria-label="Lien vers cette section">#</a></h2>
    <p>{"L'application n'écrit dans le fichier "}<code>.env</code>{" de votre dossier que les réglages propres à career-ops :"}</p>
    <ul>
      <li><code>CAREER_OPS_CLI</code>{" : l'assistant IA que vous avez choisi (écrit par "}<code>remember-cli.mjs</code>).</li>
      <li><code>CAREER_OPS_BROWSER_AUTODETECT=1</code> : uniquement si vous avez choisi votre propre navigateur pour les PDF.</li>
    </ul>
    </>
  );
}
