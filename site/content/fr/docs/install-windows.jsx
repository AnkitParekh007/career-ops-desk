import Link from "@/components/LocaleLink";

export const meta = {"title": "Installer sur Windows · career-ops desk docs", "description": "Installez career-ops desk sur Windows 10 ou 11, sans droits administrateur."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Pour commencer</p>
    <h1>Installer sur Windows</h1>
    <p className="lede">Un installateur de 3,3 Mo pour Windows 10 et 11 en 64 bits. Il s'installe uniquement pour votre compte utilisateur, donc aucun mot de passe administrateur n'est nécessaire.</p>
    <div className="callout note">
      <p><strong>État de Windows :</strong>{" l'installateur est compilé et testé automatiquement sur les machines Windows de GitHub : installation, lancement et sortie propre. Un test complet à la main de la configuration, de la connexion et des PDF sur un vrai PC reste à venir. Si quelque chose se passe mal, merci d'"}<a href="https://github.com/AnkitParekh007/career-ops-desk/issues/new" rel="noopener">ouvrir un ticket</a>.</p>
    </div>
    <h2 id="install">Installation<a className="anchor" href="#install" aria-label="Lien vers cette section">#</a></h2>
    <ol className="step-list">
      <li><strong>Téléchargez</strong>{" "}<code>career-ops-desk-windows-x64-setup.exe</code>{" depuis la "}<Link href="/download/">page de téléchargement</Link>.</li>
      <li><strong>Exécutez-le.</strong>{" Si SmartScreen affiche « Windows a protégé votre ordinateur », cliquez sur "}<strong>More info</strong>{" (Informations complémentaires), puis sur "}<strong>Run anyway</strong>{" (Exécuter quand même). Ce message apparaît parce que l'installateur n'est pas encore signé numériquement."}</li>
      <li><strong>Terminez l'installateur.</strong>{" Il s'installe dans votre dossier utilisateur et ajoute une entrée au menu Démarrer."}</li>
      <li><strong>Ouvrez career-ops desk</strong>{" depuis le menu Démarrer et suivez l'"}<Link href="/docs/setup-wizard/">assistant de configuration</Link>.</li>
    </ol>
    <h2 id="webview2">WebView2<a className="anchor" href="#webview2" aria-label="Lien vers cette section">#</a></h2>
    <p>L'application affiche sa fenêtre avec Microsoft Edge WebView2, déjà inclus dans Windows 11 et dans la plupart des PC Windows 10 à jour. S'il est absent, l'installateur le télécharge automatiquement depuis Microsoft.</p>
    <h2 id="git-on-windows">git sur Windows<a className="anchor" href="#git-on-windows" aria-label="Lien vers cette section">#</a></h2>
    <p>{"Si git n'est pas installé, l'étape d'installation ouvre "}<a href="https://git-scm.com/download/win" rel="noopener">git-scm.com</a>{". Installez git avec les options par défaut, puis cliquez sur "}<strong>Check again</strong>{" (Vérifier à nouveau) dans l'application."}</p>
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
          <td><code>%LOCALAPPDATA%\career-ops desk\</code></td>
        </tr>
        <tr>
          <td>Node.js et career-ops</td>
          <td><code>%APPDATA%\app.careerdesk.desktop\</code></td>
        </tr>
        <tr>
          <td>Vos fichiers (par défaut)</td>
          <td><code>Documents\career-ops desk\</code></td>
        </tr>
        <tr>
          <td>Journaux</td>
          <td><code>%LOCALAPPDATA%\app.careerdesk.desktop\logs\</code></td>
        </tr>
      </tbody>
    </table>
    <h2 id="uninstall">Désinstallation<a className="anchor" href="#uninstall" aria-label="Lien vers cette section">#</a></h2>
    <p>{"Utilisez "}<strong>Paramètres → Applications → Applications installées → career-ops desk → Désinstaller</strong>{". Pour supprimer aussi Node.js et career-ops téléchargés, supprimez "}<code>%APPDATA%\app.careerdesk.desktop</code>. Votre dossier de fichiers n'est pas touché.</p>
    </>
  );
}
