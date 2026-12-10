
export const meta = {"title": "PDFs & Browser · career-ops desk docs", "description": "Wie career-ops desk die PDF-Erzeugung einrichtet und wie du statt Chromium deinen eigenen Chrome, Edge oder Brave nutzt."};

export default function Content() {
  return (
    <>
    <p className="eyebrow">Nutzung</p>
    <h1>{"PDFs & Browser"}</h1>
    <p className="lede">career-ops druckt angepasste Lebensläufe und Anschreiben mit einem Headless-Browser als PDF. Du kannst einen herunterladen oder den Browser nutzen, den du schon hast.</p>
    <h2 id="option-a-download-chromium">Option A: Chromium herunterladen<a className="anchor" href="#option-a-download-chromium" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Die Standardeinstellung. Die App führt "}<code>playwright install chromium</code>{" im üblichen benutzerbezogenen Cache von Playwright aus, mit Fortschrittsbalken. Chromium, seine Headless-Shell und ffmpeg ergeben zusammen rund 586 MB."}</p>
    <h2 id="option-b-use-your-browser">Option B: deinen Browser nutzen<a className="anchor" href="#option-b-use-your-browser" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"Wenn Brave, Google Chrome, Microsoft Edge oder Chromium installiert ist, zeigt die Zeile für den PDF-Browser "}<strong>{"Use <browser>"}</strong>{". Ein Klick darauf:"}</p>
    <ul>
      <li>{"schreibt "}<code>CAREER_OPS_BROWSER_AUTODETECT=1</code>{" in die "}<code>.env</code>{" deines Ordners, die eigene Einstellung von career-ops dafür;"}</li>
      <li>markiert die Zeile als bereit, ohne etwas herunterzuladen.</li>
    </ul>
    <p>{"career-ops findet den Browser dann selbst und prüft dabei Brave, Chrome, Edge und Chromium in dieser Reihenfolge. "}<strong>Download instead</strong>{" entfernt die Zeile und kehrt zu Option A zurück."}</p>
    <h2 id="job-sites-open-in-your-chrome">Jobseiten öffnen sich in deinem Chrome<a className="anchor" href="#job-sites-open-in-your-chrome" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>{"career-ops öffnet Jobseiten von Drittanbietern in deinem installierten, automatisch aktualisierten Google Chrome. Die App setzt "}<code>PLAYWRIGHT_BROWSERS_PATH</code>{" bewusst nicht, weil dieses Verhalten damit abgeschaltet würde."}</p>
    <h2 id="the-pdf-helper-process">Der PDF-Hilfsprozess<a className="anchor" href="#the-pdf-helper-process" aria-label="Link zu diesem Abschnitt">#</a></h2>
    <p>career-ops startet einen kleinen PDF-Prozess im Hintergrund (<code>generate-pdf.mjs --pdf-server</code>), damit wiederholte PDFs schnell gehen. Er beendet sich nach 30 Minuten Leerlauf von selbst. Das ist so von career-ops vorgesehen, daher siehst du ihn unter macOS nach dem Beenden der App eventuell kurz noch.</p>
    </>
  );
}
