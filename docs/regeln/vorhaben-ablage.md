# Vorhaben-Ablage

Die Arbeit ist in **Vorhaben** geordnet. Jedes Vorhaben hat eine eigene
Nummer und nummerierte **Aufgaben**. Alles liegt als Markdown unter
`.vorhaben/`. Die Nummer vergibt die Werkstatt selbst, im Repo. Es gibt kein
Konto und keinen Dienst im Netz dafür.

Diese Datei ist für Agenten. Was hier steht, darf technisch sein. In einer
Nachricht an den Menschen gelten die Sprachregeln aus `AGENTS.md`: Wörter
wie sha, Worktree, Frontier oder `In Arbeit:` kommen dort nie vor.

## Ablauf eines Vorhabens

`vorhaben-starten` → `unklares-klaeren` → `bauplan-schreiben` →
`in-aufgaben-teilen` → `plan-pruefen` → `bauen` → Abschluss

Jeder Schritt regelt seine Einzelheiten in seinem Skill. Das lässt jeder
Schritt im Ordner des Vorhabens zurück:

- `vorhaben-starten`: `vorhaben.md` (die Idee und die Klärungen) und eine
  leere `plan-pruefung.md`; danach die Aufgaben zu allem, was unklar ist.
  Die legt `idee-beschreiben` an.
- `unklares-klaeren`: die `## Antwort` jeder dieser Aufgaben und ihre
  Probestücke unter `probestuecke/`.
- `bauplan-schreiben`: `bauplan.md`.
- `in-aufgaben-teilen`: die Aufgaben zum Bauen in `aufgaben/`.
- `plan-pruefen`: `plan-pruefung.md`; `plan-hinweise-klaeren` geht ihre
  Hinweise durch.
- `bauen`: den Code, `bautagebuch.md` und `code-pruefung.md`.
- Abschluss: die Aufgaben in `aufgaben/fertig/`, das Vorhaben in
  `.vorhaben/fertig/` (siehe „Abschluss einer Aufgabe und eines Vorhabens“).

Ein Skill des Ablaufs, den der Mensch gestartet hat, endet mit „**Fertig mit
X.** Als Nächstes käme Z.“ und der Frage „Sollen wir gleich weitermachen?“.
Ein Ja startet Z. Ist Z ein Prüf-Schritt oder ein `*-hinweise-klaeren`, bietet
er stattdessen zwei Wege als Auswahl an (siehe Skill `auswahl-frage`): einen
mit `allein` und einen ohne, mit dem Aufruf, den jede Nummer startet, und
der Frage „Welche Nummer nimmst du?“. Jede andere Antwort beendet den Lauf.
`/wie-gehts-weiter` liest die Dateien eines Vorhabens und nennt den nächsten
Schritt.

## Konventionen

- Ein Vorhaben pro Ordner: `.vorhaben/<n>-<kurzname>/`, etwa
  `.vorhaben/4-taschengeld-rechner/`. `<n>` ist die Nummer des Vorhabens
  (siehe „Nummer eines Vorhabens“). `<kurzname>` ist kurz, ASCII, klein, mit
  Bindestrichen, und sagt für sich allein etwas. Der branch des Vorhabens
  heißt `<n>-<kurzname>`. Alles wird über den Präfix `<n>-` gefunden.
- Im Ordner eines Vorhabens liegen: `vorhaben.md` (die billige Seite, die
  sich oft ändern darf: oben eine Zeile
  `Geschrieben: <ISO-Datum> von <Modell oder "mensch">`, dann `## Idee` und
  `## Klärungen`), `bauplan.md` (nur Entscheidungen, mit Verweis auf
  `vorhaben.md`, die `## Antwort`en der Aufgaben und die Probestücke; wird
  **zuletzt** geschrieben), `plan-pruefung.md`, `code-pruefung.md`,
  `bautagebuch.md` (das Log von `bauen`), `aufgaben/` und `probestuecke/`,
  dazu `landkarte.md`, sobald es eine Aufgabe mit `Art:` gibt. Ein Vorhaben
  darf eine Zeit lang nur aus `vorhaben.md` und Aufgaben bestehen, solange
  das Unklare geklärt wird. Der Bauplan ist `.vorhaben/<vorhaben>/bauplan.md`.
  Er ist **leer**, wenn er nichts außer Leerraum enthält.
- `vorhaben.md` hat keine Zeile für die Nummer: Der Ordnername reicht. Nur
  nach einem Umnummerieren kommt unter `Geschrieben:` die Zeile
  `Früher: <n> (…)` dazu (siehe „Doppelte Nummern“).
- Aufgaben sind eine Datei pro Aufgabe:
  `.vorhaben/<vorhaben>/aufgaben/<NN>-<kurzname>.md`, nummeriert ab `01`. Es
  gibt nie eine gemeinsame Datei für alle Aufgaben.
- **Der Zustand ist der Ordner, kein Feld in der Datei:**
  - Offene Aufgaben liegen direkt in `.vorhaben/<vorhaben>/aufgaben/`.
  - Abgeschlossene Aufgaben, ob gemacht oder nicht, kommen nach
    `.vorhaben/<vorhaben>/aufgaben/fertig/`. Es gibt keinen eigenen Ordner
    für „nicht gemacht“. Den Grund trägt die Datei selbst (siehe
    „Abschluss einer Aufgabe und eines Vorhabens“).
  - Ein ganzes Vorhaben wird genauso abgeschlossen: Ist es fertig (alle
    Aufgaben erledigt, oder das Vorhaben selbst aufgegeben), kommt der ganze
    Ordner `.vorhaben/<vorhaben>/` nach `.vorhaben/fertig/<vorhaben>/`.
- Solange eine Aufgabe offen ist, steht oben in der Datei die Zeile `Wer:`,
  mit einem von zwei Werten: `Wer: agent` (ein Agent kann sie allein
  erledigen) oder `Wer: mensch` (sie braucht den Menschen). Andere Werte
  gibt es nicht. Das ist etwas anderes als offen oder abgeschlossen, was nur
  der Ordner sagt.
- Kommentare und Gesprächsverlauf kommen ans Ende der Datei, unter die
  Überschrift `## Kommentare`.

## Wenn ein Skill sagt „in der Ablage festhalten“

Leg einen neuen Ordner unter `.vorhaben/` an (mit einer `vorhaben.md`), wenn
noch keiner diese Arbeit abdeckt, oder eine neue nummerierte Aufgabe unter
seinem `aufgaben/`, oder beides. Einen neuen Ordner legt nur
`vorhaben-starten` an (siehe „Start aus einer Idee“).

## Wenn ein Skill sagt „die Aufgabe holen“

Lies die Datei unter dem genannten Pfad. Meist nennt der Mensch den Pfad
oder die Nummern von Vorhaben und Aufgabe direkt.

## Nummer eines Vorhabens

Die Nummer eines neuen Vorhabens ist die nächste freie Nummer:

1. Such die größte Zahl `<n>` in den Ordnernamen `.vorhaben/<n>-*` und
   `.vorhaben/fertig/<n>-*` und in den Namen der lokalen branches `<n>-*`
   (`git branch --list --format='%(refname:short)'`).
2. Zähl eins dazu. Gibt es noch keine Nummer, ist es `1`.

Es gibt keine Zähler-Datei. Die lokalen branches zählen mit, damit ein
angefangenes Vorhaben, das noch nicht gespeichert ist, seine Nummer behält.

### Doppelte Nummern

Arbeiten zwei Rechner oder zwei branches zugleich, können zwei Vorhaben
dieselbe Nummer bekommen. Git merkt das nicht, denn `4-hund/` und `4-katze/`
sind verschiedene Ordner. Darum prüfen `vorhaben-starten` und der Abschluss
eines Vorhabens, ob es einen Präfix `<n>-` doppelt gibt: zwei Ordner unter
`.vorhaben/` und `.vorhaben/fertig/` mit demselben `<n>-`, oder ein lokaler
branch `<n>-*`, dessen Kurzname zu keinem Ordner mit dieser Nummer passt.

Bei einem Fund wird das Vorhaben umnummeriert, das noch nicht im
Haupt-branch ist (sein Ordner fehlt in `git ls-tree -d main .vorhaben/`).
Sind beide noch nicht dort, trifft es das jüngere. So geht es:

1. Neue Nummer nach „Nummer eines Vorhabens“.
2. Den Ordner mit `git mv` umbenennen, in `.vorhaben/` oder
   `.vorhaben/fertig/`.
3. Den branch umbenennen (`git branch -m <alt>-<kurzname>
   <neu>-<kurzname>`), ebenso noch vorhandene branches `bau/<alt>-…` und
   `probe/<alt>-…`. Worktrees mit der alten Nummer verschiebst du mit
   `git worktree move` auf den Pfad mit der neuen Nummer (siehe
   „Worktrees“).
4. In `vorhaben.md` unter `Geschrieben:` die Zeile
   `Früher: <alt> (umnummeriert am <ISO-Datum>, doppelt mit <anderer Ordner>)`
   ergänzen.
5. Verweise `<alt>-<kurzname>#<NN>` in den `Wartet auf:`-Zeilen anderer
   Vorhaben auf die neue Nummer ändern.
6. Das alles in einem Commit mit der neuen Nummer speichern. Alte Commits
   behalten ihre alte Nummer im Betreff.

Dem Menschen sagst du in einer Nachricht ohne Technik, dass das Vorhaben
jetzt eine neue Nummer hat und welche.

## Start aus einer Idee

Diesen Ablauf führt der Skill `vorhaben-starten` aus. Einen Start aus einer
Nummer, die es woanders schon gibt, gibt es nicht: Jedes Vorhaben beginnt
mit einer Idee, und seine Nummer entsteht hier.

1. **Erst nach einem vorhandenen Ordner schauen.** Nennt der Mensch eine
   Nummer und es gibt `.vorhaben/<n>-*/` oder `.vorhaben/fertig/<n>-*/`
   schon, halt hier an. Verweise auf seine `vorhaben.md`, `bauplan.md` und
   `aufgaben/`, statt neu anzufangen. Vergleich mit der ganzen Zahl und dem
   folgenden `-`, damit `4` nie zu `42-…` passt. Gibt es keinen Ordner zu
   der Nummer, sag das und bitte um die Idee.
2. **Die Idee beschreiben.** Mit dem Vorgehen des Skills
   `idee-beschreiben`: Entwurf, Korrektur durch den Menschen, dann eine
   Runde `nachbohren` gegen den Entwurf. Das ist ein Gespräch, kein
   Alleingang: Beantworte die Fragen des Menschen nie für ihn. In diesem
   Schritt entstehen noch keine Dateien. Ist die Idee zu groß für ein
   Vorhaben, gib in einer Zeile den Hinweis zum Teilen und lass den
   Menschen einen kleineren Teil für diesen Lauf wählen. Leg nie mehrere
   Vorhaben auf einmal an.
3. **Die Nummer vergeben** nach „Nummer eines Vorhabens“ und auf doppelte
   Nummern prüfen (siehe „Doppelte Nummern“).
4. **Den Kurznamen ableiten**: eine kurze Form der Idee, ASCII, klein, mit
   Bindestrichen. Zeig ihn dem Menschen und lass ihn mit einer einzigen
   Frage bestätigen oder ändern, bevor du `.vorhaben/<n>-<kurzname>/`
   anlegst.
5. **`vorhaben.md` anlegen**, mit der Zeile
   `Geschrieben: <ISO-Datum> von <Modell oder "mensch">` oben, und daneben
   eine leere `plan-pruefung.md` nach der Vorlage im Skill `plan-pruefen`
   (siehe „Plan-Prüfung“). Eine fehlende `plan-pruefung.md` heißt „nie
   geprüft“, darum legt der Start immer die leere Datei an.
   `plan-pruefen` liest die Zeile `Geschrieben:`, damit kein Modell einen
   Plan prüft, den es selbst geschrieben hat.
6. **Das Ergebnis festhalten**: die abgestimmte Idee als `## Idee` in
   `vorhaben.md`, und die Korrekturen und die Fragen aus dem Nachbohren mit
   ihren Antworten als Abschnitt `## Klärungen` darunter (nicht nur die
   Schlüsse). So sehen spätere Sitzungen den ursprünglichen Wunsch, nicht
   nur, wo er gelandet ist.
7. **Speichern** nach `docs/regeln/commit-regeln.md`, ohne zu fragen: Der
   Start legt den branch `<n>-<kurzname>` selbst an und committet dort.
8. **Hier anhalten.** Der Start legt nur `vorhaben.md` an; `bauplan.md`
   kommt zuletzt, wenn das Unklare geklärt ist. Das Anhalten ist der
   Normalfall; ein Ja auf das Angebot von `vorhaben-starten` hebt es auf.
   Als Nächstes kommen die Aufgaben zu allem, was unklar ist (die legt
   `idee-beschreiben` an), wenn die Idee welche nennt, sonst
   `/bauplan-schreiben`.

## Idee

Ein Vorhaben beginnt mit der Idee. Der Skill `idee-beschreiben` entwirft
eine Seite mit fünf Teilen: „Worum es geht“, „Was es berührt“, „Drin“,
„Nicht drin“ und „Unklar“. Der Mensch korrigiert sie, und eine Runde
`nachbohren` macht sie fest. Jeder Punkt unter „Unklar“ nennt das
Probestück, das ihn klärt: eine Skizze, eine Daten-Skizze, einen Probebau
oder ein Sonderstück. Jeder wird eine Aufgabe mit `Art:` (siehe „Aufgaben
mit `Art:`“), die geklärt ist, bevor `bauplan.md` entsteht. Der Bauplan
nennt die Probestücke, aus denen er entschieden wurde.

Das ist eine Sperre: `bauplan-schreiben` hält an, solange eine Aufgabe mit
`Art:` noch offen in `aufgaben/` liegt. Kläre sie mit `/unklares-klaeren`,
oder lass eine fallen, indem du sie als „Nicht drin“ abschließt: eine
`## Antwort` mit dem Grund, die Zeile `Bleibt so:` und die Datei nach
`aufgaben/fertig/` (siehe „Abschluss einer Aufgabe und eines Vorhabens“).

Die Idee steht in `vorhaben.md` (siehe „Konventionen“). Änderungen an der
Idee machen eine Plan-Prüfung nie veraltet (der Test in „Vor dem Bauen“
übergeht `vorhaben.md`). Lies vor dem Bauplan `vorhaben.md` und die
`## Antwort`en der Aufgaben. Ein Vorhaben ohne `## Idee` in `vorhaben.md`
wurde nie beschrieben: Beschreib die Idee, bevor du tief nachbohrst oder
einen Bauplan schreibst.

## Aufgaben mit `Art:`

So arbeiten `idee-beschreiben` und `unklares-klaeren` mit den Aufgaben zu
allem, was unklar ist, und mit der **Landkarte** des Vorhabens.

- **Landkarte**: `.vorhaben/<vorhaben>/landkarte.md`, mit den Abschnitten
  `## Notizen`, `## Bisher entschieden` und `## Im Nebel`. Sie entsteht mit
  der ersten Aufgabe mit `Art:`.
- **Aufgabe mit `Art:`**: `.vorhaben/<vorhaben>/aufgaben/NN-<kurzname>.md`,
  nummeriert ab `01`. Eine Zeile `Art:` oben bei `Wer:` sagt, welche Art sie
  ist: `Art: ausprobieren` (der Mensch entscheidet danach an einem
  Probestück) oder `Art: nachschlagen` (wird ohne den Menschen erledigt).
  Skizze, Daten-Skizze und Probebau sind immer `ausprobieren`; ein
  Sonderstück ist `nachschlagen`, außer seine Antwort braucht die Reaktion
  des Menschen.
- **Die nächsten freien Aufgaben** (Frontier): Such in
  `.vorhaben/<vorhaben>/aufgaben/` (ohne `fertig/`) nach Dateien, die oben
  eine Zeile `Art:` **als Kopfzeile** haben (wie `Wer:`, nicht nur im Text),
  auf nichts mehr warten (siehe „Wartet auf“) und nicht in Arbeit sind. Die
  kleinste Nummer kommt zuerst. Aufgaben ohne `Art:` sind Aufgaben zum
  Bauen und gehören `bauen`, das umgekehrt die Aufgaben mit `Art:`
  überspringt.
- **In Arbeit nehmen**: Setz oben die Zeile `In Arbeit: ja` und speichere,
  bevor die Arbeit beginnt.
- **Klären**: Schreib die Antwort unter die Überschrift `## Antwort`,
  verschieb die Datei nach `aufgaben/fertig/` und häng danach in
  `landkarte.md` unter `## Bisher entschieden` einen Verweis an: das
  Wichtigste in einem Satz und ein Link auf die Aufgabe.

## Wartet auf

Jede Abhängigkeit zwischen Aufgaben steht in einer Zeile `Wartet auf: NN, NN`
oben in der Aufgabe. Eine Aufgabe ist frei, wenn jede Aufgabe, die dort
steht, in `aufgaben/fertig/` liegt. Hängt eine Aufgabe an einer Aufgabe in
einem anderen Vorhaben, nennt sie diese als `<vorhaben>#<NN>`, etwa
`Wartet auf: 01, 2-hund#13`. Die gilt als erledigt, sobald
`.vorhaben/<vorhaben>/aufgaben/fertig/<NN>-*.md` da ist, oder
`.vorhaben/fertig/<vorhaben>/aufgaben/fertig/<NN>-*.md`, wenn das ganze
Vorhaben fertig ist. Jede Abhängigkeit steht in dieser Zeile, nie nur im
Text, damit die Suche nach freien Aufgaben sie prüfen kann.

## Plan-Prüfung

Jeder Ordner eines Vorhabens hat neben `vorhaben.md` und `bauplan.md` eine
`plan-pruefung.md`. Der Start legt sie leer an. Der Skill `plan-pruefen`
(`/plan-pruefen`) schreibt sie. Sie hat zwei Tabellen:

- ein **Prüf-Journal** (`Datum`, `Art`, `Geprueft`, `Von`, `Hinweise`,
  `Notizen`), eine Zeile pro Durchlauf, die neueste unten. `Art` ist
  `pruefung` oder `durchgang`. `Geprueft` ist der Commit-sha, den der
  Durchlauf geprüft hat (`HEAD` bei seinem Start, mindestens 10 Zeichen).
  Er ist die Grundlage für den nächsten Durchlauf, der nur die Änderungen
  seitdem liest, und für die Sperre vor dem Bauen; nie `Arbeitsstand`;
- eine **Hinweis-Tabelle** (`#`, `Status`, `Achse`, `Betrifft`,
  `Beschreibung`, `Kommentare`), eine Zeile pro Hinweis, mit den Nummern
  `P1`, `P2` und so weiter.

Erfüllt eine Entscheidung im Bauplan die drei Bedingungen für einen
Merkzettel (schwer rückgängig zu machen, ohne Erklärung überraschend, eine
echte Abwägung), schreibt `/plan-pruefen` außerdem einen Merkzettel nach
`docs/entscheidungen/NNNN-<kurzname>.md`. Ein Merkzettel wird nie geändert;
ein umgeworfener bekommt nur die Zeile `Ersetzt durch: NNNN`.

Regeln:

- **Zeilen werden nie gelöscht und nie umnummeriert.** Ein reparierter
  Hinweis wechselt auf `erledigt`, mit einem Kommentar mit Datum; er
  verschwindet nicht. Die Tabelle ist das Protokoll, das Journal die
  Geschichte der Durchläufe.
- **Status**: `offen`, `erledigt`, `bleibt-so` (bewusst so gelassen, nur
  wenn der Mensch es sagt), `ersetzt` (durch eine spätere Entscheidung
  überflüssig, nicht repariert), `tipp` (festgehalten, aber nichts, was
  erledigt werden muss: ein Hinweis, der den Beleg-Test in
  `.claude/skills/plan-pruefen/MATERIALITY.md` nicht besteht; er ist nicht
  `offen`, also zählt ihn keine Sperre, und er braucht kein Wort des
  Menschen). Nur der Prüfer stuft einen neuen Hinweis als `tipp` ein, mit
  einem Grund in einer Zeile in der Tabelle; nur der Mensch macht einen
  `tipp` zu `offen` oder einen `offen`en Hinweis zu `tipp` (nie einen
  Hinweis der Achse `regeln`, siehe Skill `plan-pruefen`), und der Agent
  schreibt den Wechsel mit dem Grund des Menschen auf. Hinweise zur
  Sicherheit sind nie `tipp`.
- **Achsen**: `fakten`, `stimmigkeit`, `vollstaendigkeit`, `ablage`,
  `veraltet`, `regeln` (eine Entscheidung, die eine Regel aus
  `SICHERHEITS_REGELN.md` bricht). Was jede abdeckt, steht im Skill
  `plan-pruefen`.
- **Jeder darf eine Zeile auf `erledigt` setzen.** Ein Agent, der Hinweis
  `P4` beim Bauen von Aufgabe `02` repariert, ändert `P4` sofort, mit
  Datum. `/plan-pruefen` prüft solche Wechsel beim nächsten Durchlauf
  nach: Es prüft jedes Erledigt seit der letzten Zeile der Art `pruefung`
  noch einmal und öffnet die Zeile wieder, wenn der Beleg nicht hält. Es
  ist aber nicht das Einzige, das sie ändern darf.
- Nur `/plan-pruefen` schreibt Hinweise; seine Prüf-Schritte ändern nie
  `vorhaben.md`, `bauplan.md` oder die Aufgaben. Ein falscher
  `bauplan.md` wird ein Hinweis, und ihn zu reparieren ist ein eigener
  Schritt: `/plan-hinweise-klaeren`, gestartet vom Menschen oder von der
  Schleife mit `allein` unten.
- **Hinweise abarbeiten** ist `/plan-hinweise-klaeren`: Es geht die offenen
  Zeilen einzeln mit dem Menschen durch. Jeder Hinweis endet als
  repariert, als neue Aufgabe aufgeschrieben, so gelassen, ersetzt oder
  ausdrücklich offen gelassen, nie stillschweigend. Der Skill *darf* das
  Vorhaben und den Code ändern, im Gespräch aber nur mit einem Ja zu genau
  diesem Hinweis: Ein allgemeines „ja, repariere alles“ ist kein Ja für die
  nächsten acht Hinweise. Er committet jeden behandelten Hinweis ohne zu
  fragen, und `/plan-pruefen` committet `plan-pruefung.md` nach jedem
  Durchlauf, außer der Mensch sagt `ohne-commit`; siehe „Speichern ohne Rückfrage“ in
  `commit-regeln.md`.
  - **Ausnahme `allein`**: Gibt der Mensch ausdrücklich `allein` mit, ist
    das sein Ja für den ganzen Lauf, und der Skill arbeitet die Hinweise
    ohne Rückfrage ab. Die Grenzen bleiben: Er lässt nie etwas so (ein
    `bleibt-so` braucht immer den eigenen Grund des Menschen, also bleibt
    ein Hinweis, den er so lassen würde, offen), pusht nie und lässt alles
    offen, was unklar, zerstörend oder wichtig ist (ein Risiko für
    Sicherheit oder Kosten, eine Änderung am Umfang), statt zu raten. Eine
    Zeile, die seit einem früheren Durchlauf auf den Menschen wartet und
    sich nicht geändert hat, wird nicht noch einmal behandelt: kein
    Kommentar, kein Commit. Ein Autopilot der Kommandozeile ist **nicht**
    `allein`, nur das getippte Argument. Wählt der Mensch beim Angebot des
    nächsten Schritts die Nummer, die den Aufruf mit `allein` zeigt, zählt
    das wie getippt; jede Grenze oben bleibt. Die genauen Regeln stehen im
    Skill.
  - **Die Schleife mit `allein`**: `/plan-pruefen <vorhaben> allein [X]`
    prüft, macht den Durchgang mit `allein` und prüft wieder, bis zu X
    Durchgänge (Standard 3), und endet immer mit einer Prüfung. Sie fragt
    alles am Anfang und sagt am Ende, was den Menschen braucht. Siehe im
    Skill den Abschnitt zu `allein`.
- **Wer schreibt, prüft nicht selbst**: `vorhaben.md` hat eine Zeile
  `Geschrieben: <ISO-Datum> von <Modell oder "mensch">`. Ein Modell darf
  kein Vorhaben prüfen, das es selbst geschrieben hat: `/plan-pruefen` gibt
  den Durchlauf dann an ein anderes Modell und schreibt beide in die Spalte
  `Von`. Vom Menschen geschriebene Vorhaben sind davon frei, außer in der
  Schleife mit `allein`: Dort läuft jede Prüfung auf einem Modell, das
  weder das Vorhaben geschrieben hat noch die Schleife steuert. Ein Modell
  eines anderen Herstellers ist besser; ein anderes Modell desselben
  Herstellers ist der Ausweg.

## Code-Prüfung

Die Code-Prüfungen eines Vorhabens stehen in
`.vorhaben/<vorhaben>/code-pruefung.md`, neben `plan-pruefung.md`. Der Skill
`code-pruefen` (`/code-pruefen`) legt die Datei bei seinem ersten Lauf an
und schreibt die Hinweise jedes Laufs hinein, damit sie das Gespräch
überdauern. Sie hat dieselben zwei Tabellen wie `plan-pruefung.md`:

- ein **Prüf-Journal**, eine Zeile pro Durchlauf, die neueste unten. `Art`
  ist `code-pruefung` für einen Lauf von `/code-pruefen`, `durchgang` für
  einen Durchgang von `/code-hinweise-klaeren` oder `pruefbefehl` für den
  Lauf von `scripts/pruefen` vor einer Prüfung (eine Tatsache über den
  Stand: die Sperren lesen nur Zeilen der Art `code-pruefung`). `Geprueft`
  nennt die Aufgaben und den Commit-Bereich, etwa
  `04, 05 @ 862ddba..e2b740c`, und `Von` nennt das Modell der Prüfer und den
  Autor des Codes. Die beiden sind verschieden: `/code-pruefen` lässt seine
  Prüfer auf einem anderen Modell laufen als dem, das den Code geschrieben
  hat.
- eine **Hinweis-Tabelle**, mit den Nummern `C1`, `C2` und so weiter, nie
  zweimal vergeben, und der `Achse` `code-regeln`, `bauplan` oder
  `sicherheit`. Die drei Achsen bleiben getrennt und werden nicht
  gegeneinander gewichtet.

Status und Zeilen-Regeln sind die der Plan-Prüfung, `tipp` eingeschlossen:
Zeilen werden nie gelöscht oder umnummeriert, `bleibt-so` braucht den
eigenen Grund des Menschen, und jeder darf eine Zeile mit einem Kommentar
mit Datum auf `erledigt` setzen. Hinweise abarbeiten ist
`/code-hinweise-klaeren`: Es geht die offenen Zeilen einzeln mit dem
Menschen durch, oder ohne Rückfrage mit `allein`. Beide Skills committen
ihre eigene Arbeit ohne zu fragen, außer sie bekommen `ohne-commit`:
`/code-pruefen` die Datei mit den Hinweisen, der Durchgang jeden behandelten
Hinweis. `/code-pruefen <startpunkt> allein [X]` wiederholt Prüfung und
Durchgang mit `allein` bis zu X Mal (Standard 3), prüft dabei nur die
Commits mit den Reparaturen neu und endet immer mit einer Prüfung; siehe im
Skill den Abschnitt zu `allein`.

## Vor dem Bauen

Bevor du Code für eine Aufgabe eines Vorhabens schreibst, lies die
`plan-pruefung.md` des Vorhabens und **halt an**: Nenn das Problem und warte
auf das ausdrückliche Ja des Menschen, in jedem dieser drei Fälle:

1. **Keine `plan-pruefung.md`, oder eine leere** (keine Journal-Zeile der
   Art `pruefung`): Das Vorhaben wurde nie geprüft. Sag es und empfiehl
   zuerst `/plan-pruefen`.
2. **Eine Zeile mit dem Status `offen`**: Zähl sie auf und frag, ob sie
   zuerst abgearbeitet, so gelassen oder übergangen werden sollen.
3. **Veraltete Prüfung**: Das Vorhaben hat sich seit der neuesten
   Journal-Zeile der Art `pruefung` geändert. Übergeh Zeilen der Art
   `durchgang`: Ein Durchgang ändert die Dateien, ohne sie neu zu prüfen;
   zählte er, würden seine eigenen Änderungen sich selbst bestätigen.
   Empfiehl einen neuen Durchlauf von `/plan-pruefen`, wenn eines davon
   zutrifft:
   - Die Zeile hat einen sha in `Geprueft`, und dieser Befehl gibt eine
     Zeile aus:
     `git diff -M --name-status <sha>..HEAD -- .vorhaben/<vorhaben> ':!.vorhaben/<vorhaben>/plan-pruefung.md' ':!.vorhaben/<vorhaben>/vorhaben.md' ':!.vorhaben/<vorhaben>/bautagebuch.md' ':!.vorhaben/<vorhaben>/code-pruefung.md' | grep -vP '^R\d+\t[^\t]+\t.*/aufgaben/fertig/'`.
     `plan-pruefung.md` ist ausgenommen, damit die Commits der Prüfung
     selbst nicht zählen; `vorhaben.md`, weil Änderungen an der Idee eine
     Prüfung des Bauplans nicht veraltet machen dürfen; und die Logs
     (`bautagebuch.md`, `code-pruefung.md`), damit die eigenen
     Log-Commits eines Laufs auch nicht zählen. Änderungen an `bauplan.md`
     und `aufgaben/**` zählen. Umbenennungen nach `aufgaben/fertig/` werden
     bei jeder Ähnlichkeit herausgefiltert, weil der Abschluss einer
     Aufgabe sie umbenennt und ihre Zeile `Wer:` löscht; der Abschluss
     einer Aufgabe macht eine Prüfung nicht veraltet, jede andere Änderung
     schon, auch eine Umbenennung woanders. Nimm nicht `git diff --quiet`:
     Es endet bei einer Umbenennung mit 1. Bekannte Grenze: Eine Änderung
     im selben Commit wie der Abschluss sieht die Sperre nicht; die nächste
     Prüfung liest sie über die Änderungen seit ihrem sha.
   - Das Vorhaben hat nicht gespeicherte oder neue, Git noch unbekannte
     Änderungen: `git status --porcelain -- .vorhaben/<vorhaben>` zeigt
     etwas anderes als `plan-pruefung.md`, `vorhaben.md` und die Logs
     (`bautagebuch.md`, `code-pruefung.md`). Der sha-Test sieht nur
     Commits, und `git diff` sieht keine neuen Dateien.
   - Der sha der Zeile ist kein Vorfahr von `HEAD`
     (`git merge-base --is-ancestor <sha> HEAD` schlägt fehl, etwa nach
     einem Rebase): Die Sperre kann nicht zeigen, dass das Vorhaben gleich
     geblieben ist. Abhilfe ist ein ganzer Durchlauf von `/plan-pruefen`.
   - Die Zeile hat keinen sha: Nimm den Datums-Test. `bauplan.md` oder eine
     Datei unter `aufgaben/` (nicht `vorhaben.md`) wurde nach dem Datum der
     Zeile geändert.

Das ist ein Halt, kein Eintrag im Log. Nimm nicht an, dass eine Warnung, die
der Mensch vielleicht nie liest, ein Ja ist. Mach aber sofort weiter, sobald
er Ja sagt, auch bei einem allgemeinen „mach trotzdem weiter“.

`/bauen <n>` baut ein ganzes Vorhaben in einem Lauf: Es geht zuerst durch
diese Sperre, baut dann die Aufgaben mit `Wer: agent` eine nach der anderen,
prüft, was es zusammengeführt hat, mit `/code-pruefen ... allein`, und
schließt nur ab, was diese Prüfung sauber lässt.

## Abschluss einer Aufgabe und eines Vorhabens

Verschieb die Datei (bei einem Vorhaben den ganzen Ordner) in den Ordner
`fertig/` daneben. Das Verschieben selbst ist der Nachweis; schreib kein
Feld für den Status dazu.

- **Aufgabe erledigt**: Lösch die Zeile `Wer:` beim Verschieben.
- **Aufgabe nicht gemacht** (als „Nicht drin“ fallen gelassen, oder der
  Mensch hat entschieden, sie so zu lassen): Ersetz die Zeile `Wer:` durch
  `Bleibt so: <Grund in einem Satz>`. Diese Zeile hält fest, warum sie
  abgeschlossen wurde.

Eine Datei in `fertig/` ohne Zeile `Bleibt so:` ist darum erledigt.

**Eine Aufgabe, die Code ändert, braucht vor dem Abschluss ein
`/code-pruefen`.** Sie ändert Code, wenn einer ihrer Commits Dateien
außerhalb von `.vorhaben/` und `docs/` ändert. Bevor sie nach `fertig/`
kommt:

- hat `code-pruefung.md` eine Journal-Zeile der Art `code-pruefung`, die
  die Aufgabe nennt und deren Bereich bis zum letzten solchen Commit der
  Aufgabe reicht; Code, der nach einer Prüfung dazukommt, braucht also
  einen neuen Lauf; und
- ist kein Hinweis zu der Aufgabe `offen`. Ihn auf `bleibt-so` zu setzen,
  wenn der Mensch es sagt, oder ihn als Aufgabe aufzuschreiben, gibt sie
  frei.

Das sperrt den Abschluss, nicht den Anfang: Für den Anfang gilt die Sperre
„Vor dem Bauen“.

**Abschluss eines Vorhabens**: Prüf zuerst auf doppelte Nummern (siehe
„Doppelte Nummern“) und nummerier bei einem Fund um, bevor du den Ordner
verschiebst. Dann kommt `.vorhaben/<vorhaben>/` nach
`.vorhaben/fertig/<vorhaben>/`. Biete das an, wenn die letzte offene
Aufgabe abgeschlossen ist, und tu es nur nach einem Ja.

## Worktrees

Das ist die eine Stelle, die die Pfade der Worktrees und die Namen der
branches festlegt; die Skills verweisen hierher, statt sie zu wiederholen.
Jeder Pfad trägt die Nummer des Vorhabens, damit zwei Vorhaben nie
zusammenstoßen. `<repo>` ist der Name des Repo-Ordners. Ein neues Vorhaben
beginnt mit `/vorhaben-starten`; seine Pfade und branches stehen in dieser
Tabelle.

| Zweck | Pfad | branch | Wer legt an | Wer räumt weg | branch danach |
|---|---|---|---|---|---|
| `vorhaben` | `../<repo>-<n>` | der branch des Vorhabens | der Mensch | der Mensch, nachdem das Vorhaben zusammengeführt ist | entscheidet der Mensch |
| `bau` | `../<repo>-bau-<n>-<NN>` | `bau/<n>-<NN>-<kurzname>` | `bauen`, einer pro Aufgabe | wer zusammenführt, nach dem Zusammenführen | gelöscht, sobald zusammengeführt; bleibt mit seinem Worktree, wenn die Aufgabe angehalten wurde |
| `probe` | `../<repo>-probe-<n>-<NN>` | `probe/<n>-<NN>-<kurzname>` | `probestueck-bauen`, direkt gestartet oder von `unklares-klaeren` | `probestueck-bauen`, nach dem Festhalten | bleibt, lokal; gepusht nur, wenn der Mensch es verlangt |

**Wege für `ausprobieren`-Aufgaben**: Ein Probestück zu einer Aufgabe mit
`Art: ausprobieren` entsteht im Worktree `probe` aus der Tabelle, mit der
Nummer des Vorhabens und der Aufgabe, so dass der Haupt-branch nie berührt
wird. Festhalten heißt: auf diesem branch committen, den Worktree
entfernen, und in der Aufgabe einen Verweis auf den branch hinterlassen.
Ein `/probestueck-bauen` ohne Vorhaben und ohne Aufgabe nimmt
`../<repo>-probe-<kurzname>` auf `probe/<kurzname>`, mit demselben Ablauf.

- Ein Worktree pro Aufgabe. Innerhalb eines Vorhabens wird nacheinander
  gebaut: Parallele Worktrees würden jeder kalt bauen und prüfen und sich
  Rechenzeit und Platte streitig machen. Helfer-Agenten, die nur Text
  schreiben (ohne Bauen), dürfen parallel laufen.
- Der Worktree `vorhaben` ist der Weg, an zwei Vorhaben zugleich zu
  arbeiten: eine Sitzung pro Worktree, jede mit ihrem eigenen `/bauen`.
- **Vorsicht bei parallelen Vorhaben**: Jedes baut kalt und teilt sich
  Rechenzeit, Platte und jeden festen Port oder jede lokale Datenbank, die
  sein `scripts/pruefen` braucht. Zwei laufen zu lassen, entscheidet der
  Mensch. Konflikte zwischen ihnen zeigen sich beim Zusammenführen.
