import Link from "@/components/LocaleLink";
import { BASE } from "@/lib/site";

export const meta = {"title": "Démarrage rapide · career-ops desk docs", "description": "Installez career-ops desk, suivez la configuration et ouvrez career-ops en une dizaine de minutes."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Pour commencer</p>
    <h1>Démarrage rapide</h1>
    <p className="lede">D'un téléchargement tout neuf à career-ops en marche, en une dizaine de minutes. Le plus gros du temps est consacré aux téléchargements.</p>
    <h2 id="before-you-begin">Avant de commencer<a className="anchor" href="#before-you-begin" aria-label="Lien vers cette section">#</a></h2>
    <ul>
      <li><strong>Un Mac</strong>{" sous macOS 12 ou version ultérieure, ou "}<strong>un PC Windows</strong>{" sous Windows 10 ou 11 (64 bits)."}</li>
      <li><strong>Environ 1,6 Go d'espace libre</strong>{" (environ 1 Go si vous utilisez votre propre Chrome ou Edge pour les PDF)."}</li>
      <li><strong>Un CLI d'IA</strong>{" comme "}<a href="https://claude.ai/code" rel="noopener">Claude Code</a>, Codex ou Gemini CLI. Vous pouvez aussi en ajouter un plus tard : l'exploration des sites d'emploi et le suivi fonctionnent sans.</li>
    </ul>
    <h2 id="five-steps">Cinq étapes<a className="anchor" href="#five-steps" aria-label="Lien vers cette section">#</a></h2>
    <ol className="step-list">
      <li><strong>Téléchargez et installez l'application.</strong>{" Récupérez-la sur la "}<Link href="/download/">page de téléchargement</Link>{", puis suivez le guide pour "}<Link href="/docs/install-macos/">macOS</Link>{" ou "}<Link href="/docs/install-windows/">Windows</Link>.</li>
      <li><strong>Cliquez sur « Tout installer ».</strong>{" L'application télécharge Node.js, career-ops et un navigateur pour les PDF dans son propre dossier. Rien d'autre ne change sur votre ordinateur."}</li>
      <li><strong>Choisissez un dossier pour vos fichiers.</strong>{" Votre CV, votre suivi, vos rapports et vos PDF vont ici. Par défaut, c'est "}<code>Documents/career-ops desk</code>.</li>
      <li><strong>Choisissez votre assistant IA</strong>{" et connectez-vous si nécessaire, le tout dans l'application."}</li>
      <li><strong>Lancez la vérification, puis ouvrez career-ops.</strong>{" Collez ou déposez votre CV et c'est parti."}</li>
    </ol>
    <img src={`${BASE}/assets/img/setup-install.jpg`} alt="L'étape d'installation avec chaque élément marqué Prêt" loading="lazy" width="1400" height="841" />
    <h2 id="after-setup">Après la configuration<a className="anchor" href="#after-setup" aria-label="Lien vers cette section">#</a></h2>
    <p>{"La prochaine fois que vous ouvrez l'application, elle va directement à career-ops. Pour modifier quoi que ce soit plus tard, ouvrez "}<strong>{"Setup & Health…"}</strong> (Configuration et vérification…) :</p>
    <table>
      <thead>
        <tr>
          <th>Action</th>
          <th>macOS</th>
          <th>Windows</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{"Configuration et vérification"}</td>
          <td><kbd>⌘</kbd>{" "}<kbd>,</kbd>{" ou le menu career-ops desk"}</td>
          <td><kbd>Ctrl</kbd>{" "}<kbd>,</kbd>{" ou le menu de l'application"}</td>
        </tr>
        <tr>
          <td>Recharger career-ops</td>
          <td><kbd>⌘</kbd>{" "}<kbd>R</kbd></td>
          <td><kbd>Ctrl</kbd>{" "}<kbd>R</kbd></td>
        </tr>
        <tr>
          <td>Afficher les journaux</td>
          <td>Aide → Show Logs Folder</td>
          <td>Menu de l'application → Show Logs Folder</td>
        </tr>
      </tbody>
    </table>
    <div className="callout note">
      <p>{"Vous découvrez career-ops lui-même ? Sa propre "}<a href="https://career-ops.org/docs" rel="noopener">documentation</a>{" explique les modes, les portails, l'évaluation et le suivi. Tout ce qui y est décrit fonctionne de la même façon dans l'application."}</p>
    </div>
    </>
  );
}
