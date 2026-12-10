import Link from "@/components/LocaleLink";

export const meta = {"title": "Installer sur macOS · career-ops desk docs", "description": "Installez career-ops desk sur un Mac et ouvrez-le pour la première fois, même s'il n'est pas encore signé."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Pour commencer</p>
    <h1>Installer sur macOS</h1>
    <p className="lede">Fonctionne sous macOS 12 Monterey et versions ultérieures, sur les Mac Apple silicon et Intel.</p>
    <h2 id="install">Installation<a className="anchor" href="#install" aria-label="Lien vers cette section">#</a></h2>
    <ol className="step-list">
      <li><strong>Téléchargez le DMG</strong>{" correspondant à votre Mac depuis la "}<Link href="/download/">page de téléchargement</Link>{". Les Mac Apple silicon (M1 et ultérieurs) utilisent "}<code>career-ops-desk-macos-apple-silicon.dmg</code>{" ; les Mac Intel utilisent "}<code>career-ops-desk-macos-intel.dmg</code>.</li>
      <li><strong>Ouvrez le DMG</strong>{" et faites glisser "}<strong>career-ops desk</strong>{" dans "}<strong>Applications</strong>.</li>
      <li><strong>Ouvrez-le depuis Applications.</strong>{" La première fois, consultez la section suivante."}</li>
    </ol>
    <h2 id="opening-an-unsigned-app">Ouvrir une application non signée<a className="anchor" href="#opening-an-unsigned-app" aria-label="Lien vers cette section">#</a></h2>
    <p>L'application n'est pas encore signée avec un certificat Apple Developer, donc macOS la bloque au premier lancement avec un message indiquant qu'elle « ne peut pas être ouverte » ou que son « intégrité n'a pas pu être vérifiée ».</p>
    <ol className="step-list">
      <li>Essayez d'ouvrir l'application une fois, puis fermez l'avertissement.</li>
      <li>{"Ouvrez "}<strong>{"System Settings → Privacy & Security"}</strong>{" (Réglages Système → Confidentialité et sécurité)."}</li>
      <li>{"Faites défiler jusqu'au message concernant career-ops desk et cliquez sur "}<strong>Open Anyway</strong>{" (Ouvrir quand même), puis confirmez."}</li>
    </ol>
    <p>{"Vous ne devez le faire qu'une fois. Sur les anciennes versions de macOS, vous pouvez aussi faire Contrôle-clic sur l'application et choisir "}<strong>Open</strong>{" (Ouvrir)."}</p>
    <div className="callout">
      <p>{"Ne le faites que pour une copie téléchargée depuis les "}<a href="https://github.com/AnkitParekh007/career-ops-desk/releases" rel="noopener">GitHub Releases</a>{" de ce projet ou compilée par vous-même."}</p>
    </div>
    <h2 id="git-on-macos">git sur macOS<a className="anchor" href="#git-on-macos" aria-label="Lien vers cette section">#</a></h2>
    <p>{"career-ops est téléchargé avec git. Si git n'est pas installé, l'étape d'installation propose d'installer les "}<strong>Command Line Tools</strong>{" d'Apple (outils en ligne de commande), qui l'incluent. Une fenêtre système s'ouvre ; cliquez sur "}<strong>Install</strong>{" et patientez quelques minutes, puis cliquez sur "}<strong>Check again</strong>{" (Vérifier à nouveau)."}</p>
    <p>{"L'application n'exécute jamais le substitut "}<code>/usr/bin/git</code>{" avant l'installation des outils, de sorte que la fenêtre système n'apparaît que lorsque vous le demandez."}</p>
    <h2 id="where-things-go">Où vont les fichiers<a className="anchor" href="#where-things-go" aria-label="Lien vers cette section">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>Quoi</th>
          <th>Emplacement</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>L'application</td>
          <td><code>/Applications/career-ops desk.app</code></td>
        </tr>
        <tr>
          <td>Node.js et career-ops</td>
          <td><code>~/Library/Application Support/app.careerdesk.desktop/</code></td>
        </tr>
        <tr>
          <td>Vos fichiers (par défaut)</td>
          <td><code>~/Documents/career-ops desk/</code></td>
        </tr>
        <tr>
          <td>Journaux</td>
          <td><code>~/Library/Logs/app.careerdesk.desktop/</code></td>
        </tr>
      </tbody>
    </table>
    <h2 id="uninstall">Désinstallation<a className="anchor" href="#uninstall" aria-label="Lien vers cette section">#</a></h2>
    <p>{"Quittez l'application, puis faites-la glisser d'Applications vers la Corbeille. Pour supprimer Node.js et career-ops téléchargés, supprimez "}<code>~/Library/Application Support/app.careerdesk.desktop</code>. Conservez votre dossier de fichiers, sauf si vous voulez aussi supprimer vos données.</p>
    </>
  );
}
