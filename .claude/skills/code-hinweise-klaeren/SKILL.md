---
name: code-hinweise-klaeren
description: "Geht die offenen Hinweise aus der `code-pruefung.md` eines Vorhabens einzeln mit dem Menschen durch (oder, mit `allein`, ohne Rückfrage): bei jedem eine Entscheidung, wenn gewünscht eine Reparatur, und das Ergebnis in `code-pruefung.md`. Benutzen, wenn der Mensch bittet, die Hinweise einer Code-Prüfung durchzugehen, zu klären oder allein abzuarbeiten, oder bevor eine Aufgabe abgeschlossen wird, zu der noch Hinweise offen sind. Hinweise findet `code-pruefen`; für Hinweise zum Plan gibt es `plan-hinweise-klaeren`."
---

# Code-Hinweise klären

Dieser Skill hat zwei Teile:

- **Für den Agenten**: die genauen Regeln. Sie dürfen technisch sein.
- **Was das Kind sieht**: die Nachrichten, wörtlich als Beispiel. Halte dich
  an ihren Ton und ihre Länge.

---

## Für den Agenten

### Worum es geht

Du gehst die offenen Zeilen der `code-pruefung.md` eines Vorhabens durch,
einen Hinweis nach dem anderen, mit dem Kind. `code-pruefen` findet die
Hinweise, dieser Skill arbeitet sie ab. Er ist das Geschwister von
`plan-hinweise-klaeren` (dasselbe für `plan-pruefung.md`) und hat dieselbe
Form: ein Hinweis, eine Entscheidung, vielleicht eine Änderung, ein Commit,
dann der nächste.

Regeln zur Ablage stehen in `docs/regeln/vorhaben-ablage.md`, Abschnitte
„Code-Prüfung“ und „Abschluss einer Aufgabe und eines Vorhabens“. Was dort
steht, gilt.

### Arten von Lauf

- **Im Gespräch** (Standard): Alles unten gilt, wie es dasteht.
- **`allein`**: Das Kind gibt `allein` mit (etwa
  `/code-hinweise-klaeren 4 allein`, oder sagt „allein“). Du entscheidest
  und reparierst jeden Hinweis selbst, ohne zu fragen. Die Regeln zum Fragen
  und Warten fallen *nur* dort weg, wo „Mit `allein`“ es sagt. Ein Autopilot
  der Kommandozeile ist **nicht** `allein`: Ohne das Argument `allein`
  fragst du und wartest. Wählt das Kind beim Angebot eines Skills die
  Nummer, die den Aufruf mit `allein` zeigt, zählt das wie getippt.
- **`ohne-commit`**: in beiden Arten keine Commits; jede Änderung bleibt
  ungespeichert, und das sagst du am Ende. Ohne das Wort committet der Skill
  pro Hinweis (siehe „Speichern“).
- **In einer Prüf-Schleife**: `/code-pruefen <fester-punkt> allein [X]`
  startet diesen Skill als seinen Durchgang, mit `allein`. Alles unten gilt,
  außer dem Ende in einer Schleife unter „Abschluss“.

### Das Vorhaben finden

1. Ein Argument, wenn es eins gibt: die Nummer eines Vorhabens (`4`), der
   Ordnername (`4-taschengeld-rechner`) oder ein Pfad, vielleicht mit
   Aufgaben-Nummern, die das Durchgehen auf Hinweise zu diesen Aufgaben
   beschränken (`4-taschengeld-rechner 02`), und vielleicht die Wörter
   `allein` und `ohne-commit`, die nie ein Vorhaben oder eine Aufgabe sind.
2. Sonst aus dem aktuellen branch: `4-taschengeld-rechner` →
   `.vorhaben/4-*/`.
3. Sonst, oder wenn mehr als ein Vorhaben passt, **frag** (K0). Rate nie
   zwischen zwei Vorhaben.

Hat das Vorhaben keine `code-pruefung.md` oder darin keine Journal-Zeile
der Art `code-pruefung`, hör auf: Es gibt nichts zu klären. Empfiehl zuerst
`/code-pruefen` (K0b).

### Regeln für jede Nachricht an das Kind

- Du-Form, kurze Sätze, einfache Wörter. Du sprichst von dir als „ich“.
- Ein Punkt pro Nachricht: ein Hinweis pro Nachricht, nie zwei.
- Höchstens eine Frage, am Ende, ohne „oder“. Bei einer Auswahl gilt der
  Skill `auswahl-frage` (lade ihn mit dem Skill-Tool): Der Hinweis steht als
  Satz da, und „Welche Nummer nimmst du?“ ist die einzige Frage. Höchstens
  eine nummerierte Liste, und das ist die Auswahl.
- Ein Bild nur beim ersten Mal: Das Bild vom Fahrrad-Check steht nur in der
  Nachricht zum ersten Hinweis dieses Laufs (K2).
- Keine Technik im Kind-Text: kein sha, kein Worktree, kein Subagent, keine
  Git-Befehle. Die Achse nennst du nie mit ihrem Namen, sondern als „der
  Regel-Prüfer“, „der Bauplan-Prüfer“ oder „der Sicherheits-Prüfer“.
  `commit` erklärst du beim ersten Mal als Speicherpunkt im Spiel. Die
  Regeln, nach denen ein Hinweis als „wartet noch“ gilt, stehen nur hier.
- Die Hinweis-Nummern `C<n>` darf das Kind sehen: Sie stehen auch in der
  Datei.

### Die Hinweise durchgehen

Nimm die Zeilen mit dem Status `offen`, aufsteigend nach `C<n>`, eine nach
der anderen, beschränkt auf die genannten Aufgaben, wenn es welche gibt.
Zeilen mit `erledigt`, `bleibt-so` oder `ersetzt` sind Geschichte: Übergeh
sie, außer das Kind nennt eine, um sie wieder zu öffnen.

Lies zu jedem Hinweis zuerst nach, worum es geht: Er kann Tage alt und
schon erledigt sein. Ein Hinweis, der mit „Vielleicht“ beginnt, ist eine
Abwägung; sag das. Lies nur, was der Hinweis braucht: Nennt `Betrifft`
`bauplan.md` oder eine Aufgabe, lies den Abschnitt, den die Beschreibung
nennt (Überschrift oder zitierte Zeile), plus den umschließenden Abschnitt,
und die ganze Datei nur, wenn der Hinweis keine Stelle nennt, die man
finden kann. Mit einem `:zeile` in `Betrifft` reicht ein Fenster um diese
Zeile.

Dann schreib **eine Nachricht** (K2), in der nichts etwas anderes
verdeckt, mit diesen Teilen in dieser Reihenfolge:

1. **Kopf**: „Hinweis <k> von <Anzahl offen>“, die Nummer `C<n>`, welcher
   Prüfer ihn gefunden hat, und die Dateien, die er betrifft.
2. **Hinweis**: das Problem in einfachen Worten, mit dem, was jetzt in der
   Datei steht, kurz zitiert.
3. **Warum es wichtig ist**: was es kostet, wenn man es lässt.
4. **Auswahl**: die Ausgänge nach dem Skill `auswahl-frage`, in der
   Reihenfolge der Tabelle unten, jeder nur, wenn seine Bedingung erfüllt
   ist. Dein Vorschlag steht vorn mit `(mein Vorschlag: …)`, mit der
   genauen Änderung, die du machen würdest, und warum.

Zeig vor und zwischen den Hinweisen keine Übersichtstabelle; „Hinweis 3 von
5“ ist die einzige Übersicht. Im Gespräch fragst du und wartest, auch im
Autopilot-Modus. Nach einer Entscheidung: Änderung machen, speichern, in
einer Nachricht ohne Frage in ein, zwei Zeilen sagen, was sich geändert hat
(K3), dann den nächsten Hinweis als eigene Nachricht.

Mit `allein` gibt es diese Nachrichten nicht: Entscheide nach „Mit
`allein`“ und mach weiter.

### Die sechs Ausgänge

Jeder Hinweis endet mit genau einem davon, und jeder bekommt eine Notiz mit
Datum in der Spalte `Kommentare` der Zeile:

| Ausgang | Status wird | Was du tust |
|---|---|---|
| **Jetzt reparieren** | `erledigt` | Die Änderung machen, die passende Prüfung laufen lassen, dann aufschreiben, was du geändert hast und welche Prüfung lief. |
| **Als Aufgabe aufschreiben** | `erledigt` | Nur wenn die Arbeit in eine andere Aufgabe gehört. Leg eine Aufgabe `aufgaben/NN-<kurzname>.md` des Vorhabens an, die die Arbeit trägt (nach der Ablage, mit `Wer:`); der Kommentar verweist darauf. |
| **Ist schon repariert** | `erledigt` | Nur mit einem Beleg im Stand. Erst gegen den Stand prüfen, dann den Beleg aufschreiben, etwa einen Commit. |
| **Hat sich erledigt** | `ersetzt` | Nur wenn eine festgehaltene Entscheidung den Hinweis überflüssig macht. Nenn die Entscheidung oder Änderung. |
| **So lassen** | `bleibt-so` | Nur wenn das Kind es ausdrücklich sagt; schreib seinen Grund auf, nicht deinen. |
| **Später entscheiden** | `offen` | Schreib einen Kommentar mit Datum, was den Hinweis noch aufhält, und mach weiter. |

Eine Abwägung (ein „Vielleicht“-Geruch) wird oft zu Recht so gelassen, aber
nur das Kind darf das entscheiden. **Als Aufgabe aufschreiben** passt für
Arbeit, die eine andere Aufgabe machen wird.

**So lassen braucht einen Grund.** Wählt das Kind „So lassen“, frag mit
einer offenen Frage ohne Auswahl: „Warum möchtest du es so lassen?“ (K4).
Schreib die Antwort so in den Kommentar, wie das Kind sie gibt, mit Datum.
Gibt das Kind keinen Grund, bleibt der Hinweis `offen` (Später
entscheiden), mit einem Kommentar, dass der Grund fehlt.

### Tipps

Zeilen mit `tipp` (festgehalten, nicht geschuldet; der Test steht in der
Hilfsdatei [MATERIALITY.md](../plan-pruefen/MATERIALITY.md) von
`plan-pruefen`) sind nicht `offen`. Darum übergeht sie das Durchgehen oben,
und die sechs Ausgänge bleiben gleich. Nach dem letzten wichtigen Hinweis
zeigt der Lauf im Gespräch alle Tipps **auf einmal** (K6), als kurze
Aufzählung (`C<n>`, welcher Prüfer, `Betrifft`, worum es geht, und der
Grund aus `Test nicht bestanden:`), ohne Auswahl und ohne Frage: Sie
brauchen keine Antwort. Sagt das Kind, dass ein Tipp doch wichtig ist, wird
er `offen` und dann wie ein Hinweis durchgegangen. Hinweise zur Sicherheit
sind nie Tipps.

Einen Tipp zu `offen` zu machen, oder einen `offen`en Hinweis zu `tipp`,
darf **nur das Kind**, mit einer direkten Anweisung (ein Einwand gegen die
Tipps, oder ein Befehl beim Durchgehen). Das ist ein Befehl außerhalb der
sechs Ausgänge, kein Ausgang. Schreib den Wechsel als Kommentar mit Datum
und dem Grund des Kindes auf und speichere ihn wie einen behandelten
Hinweis. Kein Agent, auch nicht mit `allein`, stuft von sich aus einen
`offen`en Hinweis herab oder einen Tipp hinauf; mit `allein` übergehst du
Tipps.

### Änderungen machen

Dieser Skill **darf** den Code, die Tests und die Dokumente des Vorhabens
ändern. Die Sperre:

- Keine Änderung ohne ein ausdrückliches Ja **zu genau diesem Hinweis**. Ein
  allgemeines „ja, repariere alles“ ist kein Ja für die nächsten acht.
- Schlag frei vor; ändere nur, wenn das Kind es sagt. Auch im
  Autopilot-Modus fragst du und wartest.
- Halte jede Änderung klein und auf den Hinweis beschränkt.
- **Lass die billigste Prüfung laufen, die die Änderung abdeckt**, etwa eine
  einzelne Test-Datei, nach jedem Hinweis, der Code geändert hat. Schlägt
  sie fehl, zeigst du im Gespräch den Fehler und fragst (K5); mit `allein`
  gilt „Mit `allein`“. Setz einen Hinweis nie über einer fehlgeschlagenen
  Prüfung auf `erledigt`.
- **Führ `scripts/pruefen` einmal am Ende** eines Durchgangs aus, der für
  sich läuft, vor dem Commit der Journal-Zeile, außer die Frische-Regel in
  Schritt 3b von `code-pruefen` sagt, dass ein grüner Lauf noch frisch ist
  (Ausgabe aufgefangen: lies nur den Exit-Code und, bei einem Fehler, die
  letzten etwa 40 Zeilen; fällt weg, wenn das Repo keinen hat). Einen
  Fehler nennst du als etwas, das das Kind braucht. In einer Prüf-Schleife
  macht das stattdessen die Schleife einmal an ihrem Ende.

### Speichern

Committe nach jedem behandelten Hinweis, ohne zu fragen, in beiden Arten,
außer `ohne-commit` wurde mitgegeben. Diesen Skill zu starten, ist die
ausdrückliche Bitte darum (siehe „Speichern ohne Rückfrage“ in
`docs/regeln/commit-regeln.md`).

- **Vor dem ersten Hinweis** prüfst du einmal:
  - den branch: Steht der Lauf nicht auf dem branch des Vorhabens, wechselt
    er selbst dorthin und legt ihn an, wenn er fehlt, nach „Der feste Weg“
    in `docs/regeln/commit-regeln.md`. Du fragst nicht danach;
  - die Dokumente des Vorhabens (`vorhaben.md`, `bauplan.md`, `aufgaben/**`,
    `code-pruefung.md`). Hat eins ungespeicherte Änderungen, speichere sie
    zuerst ohne zu fragen, jede Datei mit Namen, als
    `Dokumente von Vorhaben <n> vor der Prüfung speichern (#<n>)`, und sag
    es dem Kind (K1, keine Frage).
- **Ein Commit pro behandeltem Hinweis.** Jeder Ausgang schreibt einen
  Kommentar mit Datum, also bekommt jeder behandelte Hinweis einen Commit,
  auch einer, der nur `code-pruefung.md` ändert (aufgeschrieben, so
  gelassen, erledigt durch eine Entscheidung, später entscheiden). Ein
  Hinweis, vor dem das Kind aufgehört hat, bekommt keinen, ebenso einer,
  den `allein` als „wartet noch“ überspringt (siehe „Mit `allein`“). So
  lässt sich die Geschichte Schritt für Schritt zurückverfolgen.
- **Stage nur die Pfade, die dieser Hinweis geändert hat**, mit Namen. Nie
  `git add -A` oder `git commit -a`. Hat eine Code-Datei, die die Reparatur
  braucht, schon fremde ungespeicherte Änderungen, repariere sie nicht:
  **Später entscheiden**, mit einem Kommentar dazu, und nenn sie am Ende als
  etwas, das das Kind braucht.
- **Betreff** `C<n> klären: <Ausgang in Kurzform> (#<vorhaben-nummer>)`,
  etwa `C13 klären: unbekannter Name gibt eine klare Meldung (#4)`. Der Text
  trägt den Hinweis; die Trailer folgen den Commit-Regeln.
- **Push nie** ohne ausdrückliche Bitte.

### Abschluss

Wenn jeder offene Hinweis behandelt ist, oder das Kind aufhört:

1. Häng **eine** Journal-Zeile an `code-pruefung.md` an, mit `Art` =
   `durchgang`: `Hinweise` = `0 neu, 3 erledigt, 2 noch offen`; `Notizen` =
   `durchgang, keine Prüfung`. Ein Durchgang ändert Code, ohne ihn neu zu
   prüfen, also zählt er nie als Zeile der Art `code-pruefung`. Committe die
   Zeile allein, als
   `Durchgang durch die Code-Hinweise von Vorhaben <n> festhalten (#<n>)`,
   außer `ohne-commit`.
2. **K7, der Rückblick**, ohne Frage: was erledigt ist, was als Aufgabe
   aufgeschrieben wurde, was noch offen ist und warum, als Aufzählung.
   Schlug `scripts/pruefen` am Ende fehl, sag es hier.
3. **K8, was der Abschluss der Aufgabe noch braucht**, ohne Frage: Eine
   Aufgabe schließt erst, wenn kein Hinweis zu ihr offen ist und der
   Bereich einer Zeile der Art `code-pruefung` bis zu ihrem letzten Commit
   außerhalb von `.vorhaben/` und `docs/` reicht. Reparaturen hier sind neue
   Commits. Im Agenten-Teil heißt das: Der Bereich, den ein neues
   `/code-pruefen` abdecken muss, ist `<Ende des Bereichs der neuesten Zeile der Art code-pruefung>..HEAD`;
   dem Kind sagst du nur, dass der geänderte Code noch einmal geprüft
   werden muss. Hat der Durchgang keinen Code geändert, fällt K8 weg.
4. **K9, neue Aufgaben**, eine Nachricht pro neu aufgeschriebener Aufgabe,
   ohne Frage: Sie ist selbst noch nicht geprüft. Hat der Durchgang
   `bauplan.md` oder `aufgaben/` geändert, sag in derselben Art von
   Nachricht, dass die Plan-Prüfung jetzt veraltet ist und ein
   `/plan-pruefen` braucht.
5. **K10, das Angebot**, als eigene Nachricht, das erste, das passt:
   - Der Durchgang hat Code geändert: „**Fertig mit
     code-hinweise-klaeren.** Als Nächstes käme eine neue Prüfung des
     Codes.“ und die zwei Wege als Auswahl, jeder mit dem Aufruf, den seine
     Nummer startet:
     1. `/code-pruefen allein 3` (mein Vorschlag);
     2. `/code-pruefen`;
     3. Jetzt nicht.

     Den festen Punkt (das Ende des Bereichs der neuesten Zeile der Art
     `code-pruefung`) setzt du beim Start selbst ein; dem Kind zeigst du ihn
     nicht. Nummer 1 oder ein einfaches Ja startet den ersten Weg, Nummer 2
     den zweiten.
   - Sonst, wenn keine Zeile mehr `offen` ist: „**Fertig mit
     code-hinweise-klaeren.** Als Nächstes käme `/wie-gehts-weiter
     <vorhaben>`“ und „Sollen wir gleich weitermachen?“ (K10b).
   - Sonst (es ist noch etwas offen, und kein Code wurde geändert): eine
     Zeile ohne Frage, mit welchem Befehl es weitergeht, wenn das Kind so
     weit ist (K10c).

   Der gewählte Schritt läuft in dieser Sitzung, als Aufruf durch das Kind.
   Jede andere Antwort beendet den Lauf.

**In einer Prüf-Schleife** machst du nur Schritt 1 und gibst dann an
`/code-pruefen` zurück: den Ausgang jedes Hinweises mit Grund, welche
Hinweise das Kind brauchen (übersprungene „wartet noch“-Zeilen
eingeschlossen), welche Aufgaben aufgeschrieben wurden, ob `bauplan.md`
oder `aufgaben/` geändert wurden, und ob der Durchgang **Fortschritt**
gemacht hat, also eine andere Datei als `code-pruefung.md` geändert und die
Änderung behalten hat. Die Schleife macht die nächste Prüfung und nennt den
Bereich selbst; schick dem Kind keine Nachricht und empfiehl keine.

### Mit `allein`

`allein` ist die stehende Bitte des Kindes, Hinweise ohne Frage zu
reparieren. Damit sind die Sperre „ausdrückliches Ja zu genau diesem
Hinweis“ und die Regeln zum Fragen und Warten (Entscheidung, Änderung) für
die Ausgänge unten erfüllt. Alles andere behält seine Sperre.

Für jeden offenen Hinweis, der Reihe nach, wieder erst den aktuellen Stand
lesen:

- **Jetzt reparieren / Als Aufgabe aufschreiben / Ist schon repariert**:
  Wähl den Ausgang, den du vorschlagen würdest, und führ ihn selbst aus,
  jede Änderung klein und auf den Hinweis beschränkt. Nimm lieber **Als
  Aufgabe aufschreiben**, wenn die Arbeit in eine andere Aufgabe gehört, und
  **Ist schon repariert** nur mit einem Beleg im Stand.
- **Hat sich erledigt**: wenn eine festgehaltene Entscheidung oder eine
  spätere Änderung den Hinweis klar überflüssig macht; nenn sie.
- **Nie So lassen.** `bleibt-so` braucht immer das ausdrückliche Wort des
  Kindes und seinen Grund, auch bei einer Abwägung. Einen Hinweis, den du
  so lassen würdest, lässt du mit `allein` offen (**Später entscheiden**),
  mit einem Kommentar mit Datum, warum.
- **Lass offen**, was unklar ist, was eine Entscheidung zum Bauen oder zum
  Inhalt braucht, die das Vorhaben nicht schon festhält, und alles, dessen
  Reparatur zerstörend wäre oder über das Vorhaben und den Code, den es
  nennt, hinausreicht.
- **Lass wichtige Hinweise offen**, auch wenn die Reparatur klar aussieht:
  ein Risiko für Sicherheit oder Kosten, oder eine Reparatur, die den Umfang
  eines Vorhabens umschreiben würde. Der Kommentar sagt, was davon, und
  warum das Kind entscheiden soll.
- **Markier, was auf das Kind wartet.** Ein Kommentar, der einen Hinweis
  für das Kind offen lässt (Unklares, eine Entscheidung, ein So lassen, ein
  wichtiger Hinweis), beginnt nach dem Datum mit
  `braucht den Menschen (<kurzer sha von HEAD>):`, etwa
  `2026-12-06: braucht den Menschen (e4356e6a1b): …`. Einer, der offen bleibt,
  weil seine Datei fremde Änderungen hatte oder die Prüfung fehlschlug,
  beginnt stattdessen mit `blockiert:`: Das kann sich lösen, ohne dass
  jemand die Zeile anfasst.
- **Überspring, was noch wartet.** Eine Zeile, deren neuester Kommentar eine
  Notiz `braucht den Menschen (<sha>):` ist und deren Dateien aus
  `Betrifft` seit `<sha>` keinen Commit haben (`git log <sha>..HEAD --
  <dateien>` ist leer), behandelst du nicht noch einmal: kein Kommentar,
  kein Commit. Nenn sie als „wartet noch“. Im Gespräch wird nie
  übersprungen: Dort klärt das Kind diese Zeilen.
  - **Die Dateien**: Teil `Betrifft` an den Kommas und lass jedes `:zeile`
    weg. Lies eine Aufgaben-Nummer als die Datei dieser Aufgabe in
    `.vorhaben/<vorhaben>/aufgaben/` oder `aufgaben/fertig/`, und
    `bauplan.md` als `.vorhaben/<vorhaben>/bauplan.md`. Lies jeden anderen
    Teil als Pfad und lös ihn zu der einen Datei im Repo auf, die er nennt,
    ganz oder als Ende eines Pfads (`git ls-files`, passend auf
    `*<teil>`). Jeder Teil muss unverändert sein, damit die Zeile
    übersprungen wird.
  - **Ausweg**: Ein Teil, der zu keiner Datei im Repo oder zu mehreren
    führt (Text, ein Muster, ein mehrdeutiger Teilpfad), zählt als
    geändert, also wird die Zeile wie sonst behandelt.
- **Schreib jeden Ausgang auf**, mit einem Kommentar mit Datum, und lass
  die billigste passende Prüfung laufen, wenn du Code geändert hast. Ein
  Kommentar, der die Zeile entscheidet (`erledigt`, `ersetzt`), beginnt
  nach dem Datum mit `allein:`, etwa `2026-12-06: allein: …`, damit ein
  Leser eine Entscheidung mit `allein` von einer des Kindes unterscheiden
  kann.
- **Eine fehlgeschlagene Prüfung**: Nimm die Änderung dieses Hinweises
  zurück, indem du nur die Pfade wiederherstellst, die er geändert hat
  (`git restore -- <pfade>`, und Dateien löschen, die er angelegt hat), nie
  ein Zurücksetzen von allem. Lass den Hinweis offen, mit einem Kommentar,
  der den Fehler zitiert, committe nur diesen Kommentar und nenn ihn als
  etwas, das das Kind braucht. Eine zurückgenommene Änderung ist kein
  Fortschritt. Ist `scripts/pruefen` schon bei der Grundlage der Schleife
  fehlgeschlagen und hat das Kind gewählt, ohne ihn weiterzumachen, nimm
  nichts zurück für einen Fehler, den die Grundlage schon zeigte.
- **Commits**: wie unter „Speichern“, einer pro behandeltem Hinweis, außer
  `ohne-commit`. Push nie.

Schließ ab wie unter „Abschluss“, mit `Notizen` =
`durchgang allein, keine Prüfung`. Der Rückblick (K11 statt K7) nennt
zuerst die Hinweise, die offen geblieben sind, jeden mit dem Grund, warum
er das Kind braucht, und dann jede Entscheidung, die du allein getroffen
hast (Hinweis, Ausgang, Grund). In einer Prüf-Schleife gibst du stattdessen
zurück, wie „Abschluss“ es sagt.

---

## Was das Kind sieht

Beispiel: Vorhaben `4-taschengeld-rechner`, zwei offene Hinweise und ein
Tipp in der `code-pruefung.md`.

### K0: Welches Vorhaben

```text
Ich habe zwei Vorhaben gefunden, die passen könnten.

1. 4-taschengeld-rechner
2. 5-taschenlampe

Welche Nummer nimmst du?
```

### K0b: Der Code wurde noch nicht geprüft (keine Frage)

```text
Der Code von Vorhaben 4 wurde noch nicht geprüft.
Darum gibt es noch keine Hinweise zum Klären.
Zuerst kommt die Prüfung: /code-pruefen
```

### K1: Erst gespeichert (keine Frage)

```text
Im Vorhaben „Taschengeld-Rechner“ gab es Änderungen, die noch nicht gespeichert waren.
Ich habe sie zuerst gespeichert. Das ist wie ein Speicherpunkt im Spiel: Du kannst immer dorthin zurück.
```

### K2: Der erste Hinweis (mit Bild)

```text
Hinweis 1 von 2 (C1, vom Bauplan-Prüfer, rechner.py): Bei einem leeren Feld stürzt der Rechner ab.
Das ist wie beim Fahrrad-Check: Der Prüfer sagt, das Rücklicht geht nicht. Du entscheidest, was damit passiert.

Im Bauplan steht: „Ein leeres Feld heißt 0 Euro.“
Im Code steht aber: betrag = int(feld)
Ein Kind, das nichts eintippt, sieht dann nur eine Fehlermeldung.

1. Jetzt reparieren (mein Vorschlag: Ein leeres Feld wird zu 0, wie im Bauplan.)
2. Als Aufgabe aufschreiben
3. So lassen
4. Später entscheiden

Welche Nummer nimmst du?
```

### K2b: Der nächste Hinweis (ohne Bild)

```text
Hinweis 2 von 2 (C2, vom Regel-Prüfer, rechner.py): Vielleicht ist der Name „mach“ unklar.
Das ist eine Abwägung, kein fester Fehler.

Die Funktion heißt „mach“, sie rechnet aber das Sparziel aus.
Wer den Code später liest, muss erst raten, was sie tut.

1. Jetzt reparieren (mein Vorschlag: Ich nenne sie „sparziel_rechnen“.)
2. So lassen
3. Später entscheiden

Welche Nummer nimmst du?
```

### K3: Erledigt (keine Frage)

```text
Erledigt: Ein leeres Feld wird jetzt zu 0. Der Prüfbefehl ist grün.
Ich habe das gespeichert.
```

### K4: So lassen

Das Kind schreibt: „2“

```text
Gut, Hinweis C2 bleibt so.
Warum möchtest du es so lassen?
```

Das Kind schreibt: „mach ist kurz, das mag ich.“

```text
Ich habe deinen Grund aufgeschrieben: Der Name „mach“ ist dir kurz genug.
```

### K5: Die Prüfung meldet einen Fehler

```text
Nach meiner Reparatur meldet die Prüfung einen Fehler.
Sie sagt: „Rechner: leeres Feld gibt keine Zahl zurück.“
Darum setze ich den Hinweis noch nicht auf erledigt.

1. Meine Änderung zurücknehmen, der Hinweis bleibt offen (mein Vorschlag)
2. Ich versuche eine andere Reparatur

Welche Nummer nimmst du?
```

### K6: Die Tipps (keine Frage)

```text
Dazu gibt es einen Tipp. Er muss nicht erledigt werden.

- C3 (vom Regel-Prüfer, rechner.py): Zwei Zeilen könnten kürzer sein. Es gibt keine Regel dazu.

Wenn du ihn doch wichtig findest, sag es mir.
```

### K7: Rückblick (keine Frage)

```text
Das haben wir heute geklärt:

- C1 repariert: Ein leeres Feld wird zu 0.
- C2 bleibt so: Der Name „mach“ ist dir kurz genug.

Offen ist nichts mehr.
```

### K8: Der Code muss noch einmal geprüft werden (keine Frage)

```text
Ich habe Code geändert. Darum muss er noch einmal geprüft werden.
Erst dann ist Aufgabe 02 wirklich fertig.
```

### K9: Eine neue Aufgabe (keine Frage)

```text
Ich habe eine neue Aufgabe aufgeschrieben: 05 Leere Felder abfangen.
Sie ist selbst noch nicht geprüft. Das macht die nächste Prüfung des Plans.
```

### K10: Weiter, wenn sich Code geändert hat

```text
**Fertig mit code-hinweise-klaeren.** Als Nächstes käme eine neue Prüfung des Codes.

1. /code-pruefen allein 3 (mein Vorschlag: Meine Prüfer prüfen und ich repariere, bis zu dreimal. Dich frage ich nur, was du entscheiden musst.)
2. /code-pruefen (eine Prüfung)
3. Jetzt nicht

Welche Nummer nimmst du?
```

### K10b: Weiter, wenn alles geklärt ist

```text
**Fertig mit code-hinweise-klaeren.** Als Nächstes käme: /wie-gehts-weiter 4
Sollen wir gleich weitermachen?
```

### K10c: Es ist noch etwas offen (keine Frage)

```text
C2 ist noch offen. Wenn du so weit bist, schreib: /code-hinweise-klaeren 4
```

### K11: Mit `allein`: Rückblick (keine Frage)

```text
Das habe ich allein gemacht.

Offen geblieben, das musst du entscheiden:
- C2: Ob der Name „mach“ bleiben darf, kannst nur du sagen.

Allein entschieden:
- C1 repariert: Ein leeres Feld wird zu 0. So steht es im Bauplan.
```
