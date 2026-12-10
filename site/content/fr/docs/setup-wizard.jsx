import Link from "@/components/LocaleLink";
import { BASE } from "@/lib/site";

export const meta = {"title": "L'assistant de configuration · career-ops desk docs", "description": "Chaque étape de l'assistant de configuration de career-ops desk : ce qu'elle fait, ce qu'elle télécharge et ce qu'elle modifie."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Pour commencer</p>
    <h1>L'assistant de configuration</h1>
    <p className="lede">Cinq étapes. Chacune télécharge un fichier figé et vérifié, ou exécute l'une des commandes propres à career-ops, pour que vous voyiez exactement ce qui se passe.</p>
    <h2 id="1-welcome">1. Bienvenue<a className="anchor" href="#1-welcome" aria-label="Lien vers cette section">#</a></h2>
    <p>{"Une courte introduction. Rien n'est téléchargé tant que vous ne cliquez pas sur "}<strong>Install everything</strong>{" (Tout installer) à l'étape suivante."}</p>
    <h2 id="2-install">2. Installation<a className="anchor" href="#2-install" aria-label="Lien vers cette section">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>Élément</th>
          <th>Ce qui se passe</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Node.js</td>
          <td>Télécharge Node v26.15.0 depuis nodejs.org dans le dossier propre à l'application et le vérifie par rapport à un SHA-256 intégré à l'application. Le Node de votre système, s'il y en a un, n'est jamais utilisé ni modifié.</td>
        </tr>
        <tr>
          <td>git</td>
          <td>Détecte git. S'il est absent, ouvre l'installateur des outils en ligne de commande d'Apple (macOS) ou git-scm.com (Windows).</td>
        </tr>
        <tr>
          <td>career-ops</td>
          <td>{"Exécute "}<code>git clone --branch career-ops-v1.41.0</code>{", puis "}<code>npm install</code>{", "}<code>npm --prefix web ci</code>{" et "}<code>npm --prefix web run build</code>.</td>
        </tr>
        <tr>
          <td>Navigateur PDF</td>
          <td>{"Exécute "}<code>playwright install chromium</code>{" avec une barre de progression, ou propose "}<strong>Use Google Chrome</strong>{" (Utiliser Google Chrome, ou Edge, Brave, Chromium) si l'un d'eux est installé. Voir "}<Link href="/docs/pdfs/">{"PDF et navigateurs"}</Link>.</td>
        </tr>
      </tbody>
    </table>
    <p>{"Ouvrez "}<strong>Details</strong>{" (Détails) sous la liste pour suivre le journal en direct."}</p>
    <h2 id="3-your-files">3. Vos fichiers<a className="anchor" href="#3-your-files" aria-label="Lien vers cette section">#</a></h2>
    <p>{"Choisissez où career-ops conserve vos données. L'application y crée les dossiers standard de career-ops et écrit le marqueur "}<code>.career-ops-data</code>{" propre à career-ops, de sorte que les sessions de CLI d'IA utilisent le même dossier. Pour en savoir plus, consultez "}<Link href="/docs/your-files/">Vos fichiers</Link>.</p>
    <h2 id="4-ai-assistant">4. Assistant IA<a className="anchor" href="#4-ai-assistant" aria-label="Lien vers cette section">#</a></h2>
    <p>{"Liste les CLI d'IA pris en charge par career-ops, avec leurs versions, et indique lequel est utilisé. Claude Code et Codex affichent aussi "}<strong>Signed in</strong>{" (Connecté) ou "}<strong>Not signed in</strong>{" (Non connecté). Choisissez-en un et connectez-vous directement si nécessaire. Voir "}<Link href="/docs/ai-assistants/">{"Assistants IA et connexion"}</Link>.</p>
    <img src={`${BASE}/assets/img/setup-ai.jpg`} alt="L'étape de l'assistant IA, avec Claude Code utilisé et connecté" loading="lazy" width="1400" height="841" />
    <h2 id="5-health-check">5. Vérification<a className="anchor" href="#5-health-check" aria-label="Lien vers cette section">#</a></h2>
    <p>{"Exécute le "}<code>node doctor.mjs --json</code>{" propre à career-ops et affiche le résultat sous forme de liste de contrôle. Les éléments marqués "}<strong>To do</strong>{" (À faire), comme l'ajout de votre CV, sont des tâches où career-ops vous aidera une fois ouvert. Cliquez sur "}<strong>Open career-ops</strong>{" (Ouvrir career-ops) quand vous êtes prêt."}</p>
    <h2 id="coming-back-later">Revenir plus tard<a className="anchor" href="#coming-back-later" aria-label="Lien vers cette section">#</a></h2>
    <p>{"Ouvrez "}<strong>{"Setup & Health…"}</strong>{" ("}<kbd>⌘</kbd>{" "}<kbd>,</kbd>{" / "}<kbd>Ctrl</kbd>{" "}<kbd>,</kbd>{") à tout moment pour revérifier, changer de dossier ou changer d'assistant IA. "}<strong>Back to career-ops</strong>{" (Retour à career-ops) vous ramène là où vous étiez."}</p>
    </>
  );
}
