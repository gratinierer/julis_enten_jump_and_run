# Die Achse `regeln`

Diese Datei ist für Agenten. Sie gehört zu Schritt 3 von `plan-pruefen`,
als sechste Achse. Sie prüft `bauplan.md` und jede Aufgabe (offen und in
`aufgaben/fertig/`) gegen `SICHERHEITS_REGELN.md` im Hauptordner des Repos,
die ganze Datei. Der Prüfer entscheidet selbst, welche Regeln passen; es
gibt keine feste Auswahl. Sie meldet jede Entscheidung, die verlangt oder
mit sich bringt, dass eine dieser Regeln gebrochen wird.

**Grenzen.** Ein Regelbruch ist `regeln`. Ein Verstoß gegen die
Vorhaben-Ablage bleibt `ablage`. Die Code-Regeln (`CODE_REGELN.md`) gehören
zu keiner Achse dieses Skills: `code-pruefen` prüft sie gegen den Code.

## Prüfung der Regel-Datei

Läuft in Schritt 0, bevor du zwischen ganzem und teilweisem Durchlauf
wählst. Prüf `SICHERHEITS_REGELN.md` im Hauptordner (fester Pfad, keine
Suche). Die Datei hat eine Kopfzeile `Zuletzt geprueft: JJJJ-MM-TT`. Nur der
Mensch setzt sie, selbst oder mit seinem Wort (siehe „Das Datum auf das Wort
des Menschen“ unten); sonst ändert dieser Skill weder die Zeile noch die
Datei. Eine „Prüfung“ der Datei heißt: Der Mensch liest sie, verbessert sie,
wenn nötig, und setzt das Datum auf heute.

1. **Fehlt**: Die Datei gibt es nicht.
2. **Leer**: Nichts darin außer Überschriften, Leerzeilen, HTML-Kommentaren
   und der Kopfzeile; eine Mindestzahl an Regeln gibt es nicht. Test:
   `perl -0pe 's/<!--.*?-->//gs' SICHERHEITS_REGELN.md | grep -vE '^\s*(#.*|Zuletzt geprueft:.*)?$' | grep -q .`
   schlägt fehl.
3. **Kopfzeile**: Lies sie mit dieser einen Zeile, nie mit der ganzen Datei:
   `d=$(grep -m1 -oP '^Zuletzt geprueft:\s*\K\d{4}-\d{2}-\d{2}(?=\s*$)' SICHERHEITS_REGELN.md)`.
   Sie fällt durch, wenn nichts passt (Text nach dem Datum zählt als nichts),
   wenn das Datum kein echtes Datum ist (`[ "$(date -d "$d" +%F)" = "$d" ]`
   schlägt fehl: `2026-02-31` und `JJJJ-MM-TT` sind keins) oder wenn es in
   der Zukunft liegt. Commit-Daten zählen nicht.
4. **Alter** in ganzen Tagen bis heute:
   `alter=$(( ($(date -u -d "$(date +%F)" +%s) - $(date -u -d "$d" +%s)) / 86400 ))`.
   - 0 bis 30 Tage: in Ordnung.
   - 31 bis 40 Tage: Warnung, die Regeln gelten trotzdem.
   - 41 Tage oder mehr: fällt durch.

Anders als bei `code-pruefen` hält dieser Skill wegen der Regel-Datei **nie
an**:

- **Fällt sie bei 1 bis 4 durch** (fehlt, leer, Kopfzeile, älter als 40
  Tage), ist das eine Warnung, und der Teil Sicherheit der Achse fällt für
  diesen Durchlauf weg. Der Durchlauf macht keine Hinweise zur Sicherheit
  und geht weiter. Da es keine andere Quelle für die Achse gibt, läuft die
  Achse `regeln` dann gar nicht.
- **31 bis 40 Tage**: Warnung mit dem Zusatz, dass der Teil Sicherheit nach
  40 Tagen wegfällt; die Regeln gelten.
- **In Ordnung**: Die Regeln gelten.

Jede Warnung kommt in den Rückblick an den Menschen (in einfachen Worten:
welche Datei, was fehlt, und dass er sie lesen und das heutige Datum
eintragen soll, mit dem Angebot unten) und in die Spalte `Notizen` der
Journal-Zeile. Fällt der
Teil weg, steht dort `sicherheit uebersprungen: <fehlt | leer | kopfzeile | alter>`;
danach sucht Schritt 0.

### Das Datum auf das Wort des Menschen

Gilt für `plan-pruefen`, `code-pruefen` und `bauen`. Jede Nachricht, die den
Menschen bittet, das heutige Datum in eine Regel-Datei einzutragen, endet
mit dem Satz „Oder sag mir, dass ich das Datum eintragen soll.“ Sie bleibt
ohne Frage. Sagt der Mensch das (auch in eigenen Worten, etwa „trag du das
Datum ein“), dann:

1. Setz in jeder Regel-Datei, um die es in der Nachricht ging, nur die Zeile
   `Zuletzt geprueft:` auf das heutige Datum (`date +%F`). Ändere sonst
   nichts an der Datei. Das zählt als Prüfung durch den Menschen.
2. Speichere die Datei ohne Rückfrage, nach „Speichern ohne Rückfrage“ und
   „Der feste Weg“ in `docs/regeln/commit-regeln.md`, mit Namen, Betreff
   `Datum der Regeln eintragen (#<n>)`. Gehört die Arbeit zu keinem
   Vorhaben, bleibt die Datei ungespeichert.
3. Sag in einer Nachricht ohne Frage, dass das Datum drin ist.
4. Prüf die Datei noch einmal mit den Prüfungen 1 bis 4. Fehlt dann noch
   etwas (etwa weil sie leer ist), meldest du es wie vorher, ohne das
   Angebot für das Datum.

Der Skill sagt selbst, wie es danach weitergeht.

## Was ein Durchlauf prüft

Die Regel-Datei ist der Maßstab, nicht der geprüfte Text: Lies sie in
jedem Durchlauf ganz, ob ganz oder teilweise, außer die Prüfung oben hat
sie übersprungen.

Ein Vorhaben verstößt gegen eine Regel, wenn es tut, was die Regel
verbietet, oder weglässt, was sie verlangt. Text, der nur einen Zustand,
ein Risiko oder einen geplanten Weg beschreibt, bindet nichts.

Ein **ganzer** Durchlauf prüft jeden Abschnitt von `bauplan.md` und jeder
Aufgabe. Ein **teilweiser** Durchlauf prüft nur die geänderten Stellen und
die Abschnitte, die Schritt 1 vorschreibt, jede gegen die ganze Regel-Datei.
Hat sich die Regel-Datei seit der letzten Prüfung geändert, macht das einen
teilweisen Durchlauf nicht größer; dafür gibt es den Hinweis auf einen
ganzen Durchlauf in Schritt 0.

## Hinweise

- **Form**: `Achse` = `regeln`. Die `Beschreibung` nennt den **Regel-Verweis**
  und den Abschnitt im Bauplan oder in der Aufgabe, der den Bruch mit sich
  bringt. Der Regel-Verweis ist die Nummer der Regel (`Regel 5`), bei einer
  Regel ohne Nummer ihre Überschrift und ihre Stelle darunter, wenn dort
  mehrere stehen (`Geheimnisse, 2. Regel`).
- **Immer `offen`, nie `tipp`.** Ein Regelbruch nennt die Regel, die er
  bricht, also besteht er den Beleg-Test von `MATERIALITY.md` immer (die
  Untergrenze Sicherheit). Niemand, auch der Mensch nicht, stuft einen
  Hinweis der Achse `regeln` zu `tipp` herab: Annehmen lässt er sich nur
  mit einer Ausnahme (unten).
- Ein Bauplan, der eine Ausnahme aufschreibt, zu der es keine Zeile mit
  `bleibt-so` gibt, ist selbst ein Hinweis der Achse `regeln`.

## Ausnahmen

Ein Hinweis der Achse `regeln` lässt sich nur so annehmen, mit beidem:

1. **Die Zeile**: Der Mensch setzt sie auf `bleibt-so`, mit einem Kommentar
   mit Datum und dem Grund des Menschen.
2. **Der Eintrag im Bauplan**: eine Zeile in einer Liste „Ausnahmen“ unter
   `## Weitere Notizen` in `bauplan.md`, eine pro so gelassenem Hinweis:
   `- P<n>: <Regel-Verweis>, <JJJJ-MM-TT>, <Grund des Menschen>`.

Der Ausgang „So lassen“ von `plan-hinweise-klaeren` schreibt beides.

**Nachprüfen**, in Schritt 2, bei einem Hinweis der Achse `regeln` mit
`bleibt-so`: Der Kommentar hat ein Datum und den Grund des Menschen, und
die Liste „Ausnahmen“ im Bauplan hat eine Zeile mit demselben `P<n>` und
demselben Regel-Verweis. Fehlt etwas davon, öffne die Zeile wieder, mit
Datum, und sag, was fehlt.

**Wieder nachprüfen**, wie bei einem Tipp: Ein ganzer Durchlauf prüft jede
Ausnahme der Achse `regeln` neu, ein teilweiser die, deren Zeile unter
„Ausnahmen“ oder deren Abschnitt aus `Betrifft` sich geändert hat. Ist der
Eintrag im Bauplan weg, wird die Zeile wieder geöffnet.

**Als Aufgabe aufschreiben ist kein Abschluss**: Ein Hinweis der Achse
`regeln`, der als Aufgabe aufgeschrieben wurde, wird wieder geöffnet. Die
Abhilfe ist, den Bauplan oder die Aufgabe zu ändern, oder eine Ausnahme.
