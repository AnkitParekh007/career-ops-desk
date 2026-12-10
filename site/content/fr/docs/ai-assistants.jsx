import { BASE } from "@/lib/site";

export const meta = {"title": "Assistants IA et connexion · career-ops desk docs", "description": "Quels CLI d'IA career-ops desk détecte, comment fonctionne l'état de connexion et comment le terminal de connexion intégré laisse vos identifiants au CLI."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Utilisation</p>
    <h1>{"Assistants IA et connexion"}</h1>
    <p className="lede">career-ops utilise un CLI d'IA pour évaluer les offres, adapter les CV et rédiger des réponses. L'application trouve ceux que vous avez, indique si vous êtes connecté et vous permet de vous connecter sans ouvrir de terminal.</p>
    <h2 id="supported-clis">CLI pris en charge<a className="anchor" href="#supported-clis" aria-label="Lien vers cette section">#</a></h2>
    <p>L'application détecte les CLI du registre propre à career-ops, en utilisant les mêmes dossiers de recherche que l'interface web de career-ops. Parmi eux :</p>
    <p>Claude Code · Codex · Gemini CLI · Kimi Code CLI · OpenCode · Pi · GitHub Copilot CLI · Qwen CLI · Antigravity CLI · Grok Build CLI.</p>
    <p>{"Un CLI qui n'est pas installé affiche un lien "}<strong>Get it</strong>{" (Obtenir) vers sa page officielle. Installez-le, puis cliquez sur "}<strong>Check again</strong>{" (Vérifier à nouveau)."}</p>
    <h2 id="signed-in-status">État de connexion<a className="anchor" href="#signed-in-status" aria-label="Lien vers cette section">#</a></h2>
    <table>
      <thead>
        <tr>
          <th>CLI</th>
          <th>Comment l'application vérifie</th>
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
          <td>Autres</td>
          <td>Pas encore de badge. La connexion fonctionne quand même via le terminal ci-dessous.</td>
        </tr>
      </tbody>
    </table>
    <p>Seul le résultat est utilisé (connecté ou non). La sortie de la commande n'est jamais affichée ni enregistrée.</p>
    <h2 id="signing-in">Se connecter<a className="anchor" href="#signing-in" aria-label="Lien vers cette section">#</a></h2>
    <ol className="step-list">
      <li>{"Cliquez sur "}<strong>Sign in…</strong>{" (Se connecter…) à côté du CLI."}</li>
      <li>{"Un panneau de terminal s'ouvre dans l'application et exécute la connexion propre au CLI, par exemple "}<code>claude auth login</code>{" ou "}<code>codex login</code>. Les autres CLI démarrent normalement et affichent leur propre invite de connexion.</li>
      <li>{"Si votre navigateur s'ouvre, terminez-y la connexion puis revenez. Quand le CLI se termine, le panneau affiche "}<strong>Finished</strong>{" (Terminé) et la liste se met à jour."}</li>
    </ol>
    <img src={`${BASE}/assets/img/signin-terminal.jpg`} alt="Le terminal de connexion intégré, qui s'exécute dans la page de configuration" loading="lazy" width="640" height="382" />
    <div className="callout note">
      <p><strong>Vos identifiants restent au CLI.</strong>{" Le terminal est un vrai pseudo-terminal (ConPTY sous Windows) relié directement au CLI. career-ops desk ne lit, n'enregistre ni ne transmet ce que vous saisissez."}</p>
    </div>
    <h2 id="choosing-one">En choisir un<a className="anchor" href="#choosing-one" aria-label="Lien vers cette section">#</a></h2>
    <p>{"Sélectionnez un CLI et cliquez sur "}<strong>Use this assistant</strong>{" (Utiliser cet assistant). Le choix est enregistré avec le "}<code>{"node remember-cli.mjs <id>"}</code>{" propre à career-ops, c'est donc le même réglage que career-ops utilise partout. Vous pouvez aussi cliquer sur "}<strong>Skip for now</strong>{" (Passer pour l'instant) : l'exploration des sites d'emploi et le suivi fonctionnent sans IA."}</p>
    </>
  );
}
