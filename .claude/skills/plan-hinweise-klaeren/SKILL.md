---
name: plan-hinweise-klaeren
description: "Geht die offenen Hinweise aus der `plan-pruefung.md` eines Vorhabens einzeln mit dem Menschen durch (oder, mit `allein`, ohne Rückfrage): bei jedem eine Entscheidung, wenn gewünscht eine Reparatur, und das Ergebnis in `plan-pruefung.md`. Benutzen, wenn der Mensch bittet, die Hinweise einer Plan-Prüfung durchzugehen, zu klären oder allein abzuarbeiten. Hinweise findet `plan-pruefen`; für Hinweise zum Code gibt es `code-hinweise-klaeren`."
---

# Plan-Hinweise klären

Dieser Skill hat zwei Teile:

- **Für den Agenten**: die genauen Regeln. Sie dürfen technisch sein.
- **Was das Kind sieht**: die Nachrichten, wörtlich als Beispiel. Halte dich
  an ihren Ton und ihre Länge.

---

## Für den Agenten

### Worum es geht

Du gehst die offenen Zeilen der `plan-pruefung.md` eines Vorhabens durch,
einen Hinweis nach dem anderen, mit dem Kind. `plan-pruefen` findet
Hinweise, dieser Skill arbeitet sie ab: ein Hinweis, eine Entscheidung,
vielleicht eine Änderung, ein Commit, dann der nächste. Das Gespräch ist der
Sinn, nicht ein Durchlauf am Stück.

Regeln zur Ablage stehen in `docs/regeln/vorhaben-ablage.md`, Abschnitt
„Plan-Prüfung“. Was dort steht, gilt.

### Arten von Lauf

- **Im Gespräch** (Standard): Alles unten gilt, wie es dasteht.
- **`allein`**: Das Kind gibt `allein` mit (etwa
  `/plan-hinweise-klaeren 4 allein`, oder sagt „allein“). Du entscheidest
  und reparierst jeden Hinweis selbst, ohne zu fragen. Die Regeln zum Fragen
  und Warten fallen *nur* dort weg, wo „Mit `allein`“ es sagt. Ein Autopilot
  der Kommandozeile ist **nicht** `allein`: Ohne das Argument `allein`
  fragst du und wartest. Wählt das Kind beim Angebot eines Skills die
  Nummer, die den Aufruf mit `allein` zeigt, zählt das wie getippt.
- **`ohne-commit`**: in beiden Arten keine Commits; jede Änderung bleibt
  ungespeichert, und das sagst du am Ende. Ohne das Wort committet der Skill
  pro Hinweis (siehe „Speichern“).
- **In einer Prüf-Schleife**: `/plan-pruefen <vorhaben> allein [X]` startet
  diesen Skill als seinen Durchgang, mit `allein`. Alles unten gilt, außer
  dem Ende in einer Schleife unter „Abschluss“.

### Das Vorhaben finden

1. Ein Argument, wenn es eins gibt: die Nummer eines Vorhabens (`4`), der
   Ordnername (`4-taschengeld-rechner`) oder ein Pfad, dazu vielleicht die
   Wörter `allein` und `ohne-commit`, die nie ein Vorhaben sind.
2. Sonst aus dem aktuellen branch: `4-taschengeld-rechner` →
   `.vorhaben/4-*/`.
3. Sonst, oder wenn mehr als ein Vorhaben passt, **frag** (K0). Rate nie
   zwischen zwei Vorhaben.

Hat das Vorhaben keine `plan-pruefung.md` oder darin keine Journal-Zeile
der Art `pruefung`, hör auf: Es gibt nichts zu klären. Empfiehl zuerst
`/plan-pruefen` (K0b).

### Regeln für jede Nachricht an das Kind

- Du-Form, kurze Sätze, einfache Wörter. Du sprichst von dir als „ich“.
- Ein Punkt pro Nachricht: ein Hinweis pro Nachricht, nie zwei.
- Höchstens eine Frage, am Ende, ohne „oder“. Bei einer Auswahl gilt der
  Skill `auswahl-frage` (lade ihn mit dem Skill-Tool): Der Hinweis steht als
  Satz da, und „Welche Nummer nimmst du?“ ist die einzige Frage. Höchstens
  eine nummerierte Liste, und das ist die Auswahl.
- Ein Bild nur beim ersten Mal: Das Bild vom Strich der Lehrerin am Rand
  steht nur in der Nachricht zum ersten Hinweis dieses Laufs (K2).
- Keine Technik im Kind-Text: kein sha, kein Worktree, kein Subagent, keine
  Achsen-Namen, keine Git-Befehle. `commit` erklärst du beim ersten Mal als
  Speicherpunkt im Spiel. Die Regeln, nach denen ein Hinweis als „wartet
  noch“ gilt oder ein Bauplan veraltet ist, stehen nur hier.
- Die Hinweis-Nummern `P<n>` darf das Kind sehen: Sie stehen auch in der
  Datei.

### Die Hinweise durchgehen

Nimm die Zeilen mit dem Status `offen`, aufsteigend nach `#`, eine nach der
anderen. Zeilen mit `erledigt`, `bleibt-so` oder `ersetzt` sind Geschichte:
Übergeh sie, außer das Kind nennt eine, um sie wieder zu öffnen.

Lies zu jedem Hinweis zuerst nach, worum es geht: Er kann Tage alt und
schon erledigt sein. Ist er als Vermutung formuliert, ist er eine
Abwägung; sag das. Lies nur, was der Hinweis braucht: Nennt `Betrifft`
`bauplan.md` oder eine Aufgabe, lies den Abschnitt, den die Beschreibung
nennt (Überschrift oder zitierte Zeile), plus den umschließenden Abschnitt,
und die ganze Datei nur, wenn der Hinweis keine Stelle nennt, die man
finden kann.

Dann schreib **eine Nachricht** (K2), in der nichts etwas anderes
verdeckt, mit diesen Teilen in dieser Reihenfolge:

1. **Kopf**: „Hinweis <k> von <Anzahl offen>“, die Nummer `P<n>` und die
   Datei, die er betrifft, in Kinderworten („zum Bauplan“, „zu Aufgabe
   03“). Die Achse nennst du nicht.
2. **Hinweis**: das Problem in einfachen Worten, mit dem, was jetzt in der
   Datei steht, kurz zitiert.
3. **Warum es wichtig ist**: was es kostet, wenn man es lässt.
4. **Auswahl**: die Ausgänge nach dem Skill `auswahl-frage`, in der
   Reihenfolge der Tabelle unten, jeder nur, wenn seine Bedingung erfüllt
   ist. Dein Vorschlag steht vorn mit `(mein Vorschlag: …)` und der
   genauen Änderung, die du machen würdest.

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
| **Jetzt reparieren** | `erledigt` | Die Änderung machen, dann aufschreiben, was du geändert hast. |
| **Als Aufgabe aufschreiben** | `erledigt` | Nur wenn die Arbeit in eine andere Aufgabe gehört. Leg eine Aufgabe `aufgaben/NN-<kurzname>.md` des Vorhabens an, die die Arbeit trägt (nach der Ablage, mit `Wer:`); der Kommentar verweist darauf. |
| **Ist schon repariert** | `erledigt` | Nur mit einem Beleg im Stand. Erst gegen den Stand prüfen, dann den Beleg aufschreiben. |
| **Hat sich erledigt** | `ersetzt` | Nur wenn eine festgehaltene Entscheidung den Hinweis überflüssig macht. Nenn die Entscheidung. |
| **So lassen** | `bleibt-so` | Nur wenn das Kind es ausdrücklich sagt; schreib seinen Grund auf, nicht deinen. |
| **Später entscheiden** | `offen` | Schreib einen Kommentar mit Datum, was den Hinweis noch aufhält, und mach weiter. |

**Als Aufgabe aufschreiben** schiebt einen Hinweis zur Umsetzung (etwa „die
Schleife muss leere Felder überspringen“) in die Aufgabe, die die Arbeit
machen wird; das ist eine Lösung, kein Ausweichen.

**So lassen braucht einen Grund.** Wählt das Kind „So lassen“, frag mit
einer offenen Frage ohne Auswahl: „Warum möchtest du es so lassen?“ (K4).
Schreib die Antwort so in den Kommentar, wie das Kind sie gibt, mit Datum.
Gibt das Kind keinen Grund, bleibt der Hinweis `offen` (Später
entscheiden), mit einem Kommentar, dass der Grund fehlt.

**Ein Hinweis der Achse `regeln`** (siehe die Hilfsdatei
[rules-axis.md](../plan-pruefen/rules-axis.md) von `plan-pruefen`) bekommt
nie den Ausgang **Als Aufgabe aufschreiben** und endet nie darin, in keiner
Art von Lauf: Annehmen lässt er sich nur, indem der Text geändert wird, oder
mit einer Ausnahme. Sein **So lassen** schreibt außerdem die Zeile des
Hinweises in die Liste „Ausnahmen“ unter `## Weitere Notizen` in
`bauplan.md`, wie rules-axis.md im Abschnitt „Ausnahmen“ es festlegt, und
gibt dem `bleibt-so`-Kommentar ein Datum; beide Änderungen kommen in
denselben Commit (mit `ohne-commit` bleiben beide zusammen ungespeichert).

### Tipps

Zeilen mit `tipp` (festgehalten, nicht geschuldet; der Test steht in der
Hilfsdatei [MATERIALITY.md](../plan-pruefen/MATERIALITY.md) von
`plan-pruefen`) sind nicht `offen`. Darum übergeht sie das Durchgehen oben,
und die sechs Ausgänge bleiben gleich. Nach dem letzten wichtigen Hinweis
zeigt der Lauf im Gespräch alle Tipps **auf einmal** (K6), als kurze
Aufzählung (`P<n>`, worum es geht, und der Grund aus
`Test nicht bestanden:`), ohne Auswahl und ohne Frage: Sie brauchen keine
Antwort. Sagt das Kind, dass ein Tipp doch wichtig ist, wird er `offen` und
dann wie ein Hinweis durchgegangen.

Einen Tipp zu `offen` zu machen, oder einen `offen`en Hinweis zu `tipp`,
darf **nur das Kind**, mit einer direkten Anweisung (ein Einwand gegen die
Tipps, oder ein Befehl beim Durchgehen). Das ist ein Befehl außerhalb der
sechs Ausgänge, kein Ausgang: Ein Hinweis der Achse `regeln` wird nie zu
`tipp`. Schreib den Wechsel als Kommentar mit Datum und dem Grund des Kindes
auf und speichere ihn wie einen behandelten Hinweis. Kein Agent, auch nicht
mit `allein`, stuft von sich aus einen `offen`en Hinweis herab oder einen
Tipp hinauf; mit `allein` übergehst du Tipps.

### Änderungen machen

Anders als `plan-pruefen` **darf** dieser Skill die Dokumente des Vorhabens
und den Code ändern: Die meisten Hinweise sind von der Art „Abschnitt 2 in
`bauplan.md` widerspricht der Entscheidung“ oder „in Aufgabe `02` fehlt ein
Schritt“.

Die Sperre:

- Keine Änderung ohne ein ausdrückliches Ja **zu genau diesem Hinweis**. Ein
  allgemeines „ja, repariere alles“ ist kein Ja für die nächsten acht.
- Schlag frei vor; ändere nur, wenn das Kind es sagt. Auch im
  Autopilot-Modus fragst du und wartest.
- Halte jede Änderung klein und auf den Hinweis beschränkt.
- **Führ `scripts/pruefen` aus**, wenn es das gibt, nach jedem Hinweis, der
  Code geändert hat. Schlägt es fehl, zeigst du im Gespräch den Fehler und
  fragst (K5); mit `allein` gilt „Mit `allein`“. Setz einen Hinweis nie
  über einem fehlgeschlagenen Prüfbefehl auf `erledigt`.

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
    `plan-pruefung.md`). Hat eins ungespeicherte Änderungen, speichere sie
    zuerst ohne zu fragen, jede Datei mit Namen, als
    `Dokumente von Vorhaben <n> vor der Prüfung speichern (#<n>)`, und sag
    es dem Kind (K1, keine Frage).
- **Ein Commit pro behandeltem Hinweis.** Jeder Ausgang schreibt einen
  Kommentar mit Datum, also bekommt jeder behandelte Hinweis einen Commit,
  auch einer, der nur `plan-pruefung.md` ändert (aufgeschrieben, so
  gelassen, erledigt durch eine Entscheidung, später entscheiden). Ein
  Hinweis, vor dem das Kind aufgehört hat, bekommt keinen, ebenso einer,
  den `allein` als „wartet noch“ überspringt (siehe „Mit `allein`“). So
  lässt sich die Geschichte Schritt für Schritt zurückverfolgen.
- **Stage nur die Pfade, die dieser Hinweis geändert hat**, mit Namen. Nie
  `git add -A` oder `git commit -a`. Hat eine Code-Datei, die die Reparatur
  braucht, schon fremde ungespeicherte Änderungen, repariere sie nicht:
  **Später entscheiden**, mit einem Kommentar dazu, und nenn sie am Ende als
  etwas, das das Kind braucht.
- **Betreff** `P<n> klären: <Ausgang in Kurzform> (#<vorhaben-nummer>)`, etwa
  `P4 klären: leeres Feld als Aufgabe 05 aufgeschrieben (#4)`. Der Text
  trägt den Hinweis; die Trailer folgen den Commit-Regeln.
- **Push nie** ohne ausdrückliche Bitte.

### Abschluss

Wenn jeder offene Hinweis behandelt ist, oder das Kind aufhört:

1. Häng **eine** Journal-Zeile an `plan-pruefung.md` an, mit `Art` =
   `durchgang`: `Hinweise` = `0 neu, 3 erledigt, 6 noch offen`; `Notizen` =
   `durchgang, keine Prüfung`. Mach das deutlich: Ein späteres
   `/plan-pruefen` darf einen Durchgang nie für eine Prüfung des aktuellen
   Stands halten, und die Sperre vor dem Bauen übergeht Zeilen der Art
   `durchgang`, wenn sie entscheidet, ob eine Prüfung veraltet ist. Ein
   Durchgang ändert die Dokumente, ohne sie neu zu prüfen; er darf ein
   Vorhaben nie frisch geprüft aussehen lassen. Committe die Zeile allein,
   als `Durchgang durch die Hinweise von Vorhaben <n> festhalten (#<n>)`,
   außer `ohne-commit`.
2. **K7, der Rückblick**, ohne Frage: was erledigt ist, was als Aufgabe
   aufgeschrieben wurde, was noch offen ist und warum, als Aufzählung.
3. **K8, neue Aufgaben**, eine Nachricht pro neu aufgeschriebener Aufgabe,
   ohne Frage: Sie ist selbst noch nicht geprüft.
4. **K9, das Angebot**, als eigene Nachricht, das erste, das passt:
   - Der Durchgang hat `bauplan.md` oder `aufgaben/` geändert: Die Prüfung
     ist jetzt veraltet. „**Fertig mit plan-hinweise-klaeren.** Als
     Nächstes käme eine neue Prüfung des Plans.“ und die zwei Wege als
     Auswahl, jeder mit dem Aufruf, den seine Nummer startet:
     1. `/plan-pruefen <vorhaben> allein 3` (mein Vorschlag);
     2. `/plan-pruefen <vorhaben>`;
     3. Jetzt nicht.

     Nummer 1 oder ein einfaches Ja startet den ersten Weg, Nummer 2 den
     zweiten.
   - Sonst, wenn keine Zeile mehr `offen` ist: „**Fertig mit
     plan-hinweise-klaeren.** Als Nächstes käme `/bauen <vorhaben>`“ und
     „Sollen wir gleich weitermachen?“ (K9b).
   - Sonst (es ist noch etwas offen, und nichts wurde geändert): eine Zeile
     ohne Frage, mit welchem Befehl es weitergeht, wenn das Kind so weit
     ist (K9c).

   Der gewählte Schritt läuft in dieser Sitzung, als Aufruf durch das Kind.
   Jede andere Antwort beendet den Lauf.

**In einer Prüf-Schleife** machst du nur Schritt 1 und gibst dann an
`/plan-pruefen` zurück: den Ausgang jedes Hinweises mit Grund, welche
Hinweise das Kind brauchen (übersprungene „wartet noch“-Zeilen
eingeschlossen), welche Aufgaben aufgeschrieben wurden, und ob der Durchgang
**Fortschritt** gemacht hat, also eine andere Datei als `plan-pruefung.md`
geändert und die Änderung behalten hat. Die Schleife macht die nächste
Prüfung selbst; schick dem Kind keine Nachricht und empfiehl keine.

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
  Aufgabe aufschreiben**, wenn der Hinweis ein Hinweis zur Umsetzung für
  eine Aufgabe ist, und **Ist schon repariert** nur mit einem Beleg im
  Stand.
- **Hat sich erledigt**: wenn eine festgehaltene Entscheidung den Hinweis
  klar überflüssig macht; nenn die Entscheidung.
- **Nie So lassen.** `bleibt-so` braucht immer das ausdrückliche Wort des
  Kindes und seinen Grund. Einen Hinweis, den du so lassen würdest, lässt du
  mit `allein` offen (**Später entscheiden**), mit einem Kommentar mit
  Datum, warum.
- **Lass offen**, was unklar ist, was eine Entscheidung zum Bauen oder zum
  Inhalt braucht, die das Vorhaben nicht schon festhält, und alles, dessen
  Reparatur zerstörend wäre oder über das Vorhaben und den Code, den es
  nennt, hinausreicht. Rate nicht, nur damit der Lauf weitergeht.
- **Lass wichtige Hinweise offen**, auch wenn die Reparatur klar aussieht:
  ein Risiko für Sicherheit oder Kosten, oder eine Reparatur, die den Umfang
  eines Vorhabens umschreiben würde. Der Kommentar sagt, was davon, und
  warum das Kind entscheiden soll.
- **Markier, was auf das Kind wartet.** Ein Kommentar, der einen Hinweis
  für das Kind offen lässt (Unklares, eine Entscheidung, ein So lassen, ein
  wichtiger Hinweis), beginnt nach dem Datum mit
  `braucht den Menschen (<kurzer sha von HEAD>):`, etwa
  `2026-12-06: braucht den Menschen (e4356e6a1b): …`. Einer, der offen bleibt,
  weil seine Datei fremde Änderungen hatte oder der Prüfbefehl fehlschlug,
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
- **Schreib jeden Ausgang auf**, mit einem Kommentar mit Datum genau wie im
  Gespräch. Ein Kommentar, der die Zeile entscheidet (`erledigt`,
  `ersetzt`), beginnt nach dem Datum mit `allein:`, etwa
  `2026-12-06: allein: …`, damit ein Leser eine
  Entscheidung mit `allein` von einer des Kindes unterscheiden kann. Führ
  danach `scripts/pruefen` aus, wenn du Code geändert hast.
- **Ein fehlgeschlagener Prüfbefehl**: Nimm die Änderung dieses Hinweises
  zurück, indem du nur die Pfade wiederherstellst, die er geändert hat
  (`git restore -- <pfade>`, und Dateien löschen, die er angelegt hat), nie
  ein Zurücksetzen von allem. Lass den Hinweis offen, mit einem Kommentar,
  der den Fehler zitiert, committe nur diesen Kommentar und nenn ihn als
  etwas, das das Kind braucht. Eine zurückgenommene Änderung ist kein
  Fortschritt. Ist der Prüfbefehl schon bei der Grundlage der Schleife
  fehlgeschlagen und hat das Kind gewählt, ohne ihn weiterzumachen, nimm
  nichts zurück für einen Fehler, den die Grundlage schon zeigte.
- **Commits**: wie unter „Speichern“, einer pro behandeltem Hinweis, außer
  `ohne-commit`. Push nie.

Schließ ab wie unter „Abschluss“, mit `Notizen` =
`durchgang allein, keine Prüfung`. Der Rückblick (K10 statt K7) nennt
zuerst die Hinweise, die offen geblieben sind, jeden mit dem Grund, warum
er das Kind braucht, und dann jede Entscheidung, die du allein getroffen
hast (Hinweis, Ausgang, Grund). In einer Prüf-Schleife gibst du stattdessen
zurück, wie „Abschluss“ es sagt.

---

## Was das Kind sieht

Beispiel: Vorhaben `4-taschengeld-rechner`, zwei offene Hinweise und ein
Tipp in der `plan-pruefung.md`.

### K0: Welches Vorhaben

```text
Ich habe zwei Vorhaben gefunden, die passen könnten.

1. 4-taschengeld-rechner
2. 5-taschenlampe

Welche Nummer nimmst du?
```

### K0b: Der Plan wurde noch nicht geprüft (keine Frage)

```text
Der Plan von Vorhaben 4 wurde noch nicht geprüft.
Darum gibt es noch keine Hinweise zum Klären.
Zuerst kommt die Prüfung: /plan-pruefen 4
```

### K1: Erst gespeichert (keine Frage)

```text
Im Vorhaben „Taschengeld-Rechner“ gab es Änderungen, die noch nicht gespeichert waren.
Ich habe sie zuerst gespeichert. Das ist wie ein Speicherpunkt im Spiel: Du kannst immer dorthin zurück.
```

### K2: Der erste Hinweis (mit Bild)

```text
Hinweis 1 von 2 (P1, zum Bauplan): Es fehlt, was bei einem leeren Feld passiert.
Ein Hinweis ist wie ein Strich, den die Lehrerin an den Rand macht. Du entscheidest, was damit passiert.

Im Bauplan steht nur: „Das Kind tippt sein Taschengeld ein.“
Ist das Feld leer, weiß der Rechner nicht, womit er rechnen soll.

1. Jetzt reparieren (mein Vorschlag: Ich schreibe in den Bauplan, dass ein leeres Feld 0 Euro heißt.)
2. Als Aufgabe aufschreiben
3. So lassen
4. Später entscheiden

Welche Nummer nimmst du?
```

### K2b: Der nächste Hinweis (ohne Bild)

```text
Hinweis 2 von 2 (P2, zu Aufgabe 03): Aufgabe 03 wartet auf Aufgabe 06, aber die gibt es nicht.

In Aufgabe 03 steht: „Wartet auf: 02, 06“
So fängt Aufgabe 03 nie an.

1. Jetzt reparieren (mein Vorschlag: Ich streiche die 06, Aufgabe 03 wartet dann nur auf 02.)
2. Ist schon repariert
3. So lassen
4. Später entscheiden

Welche Nummer nimmst du?
```

### K3: Erledigt (keine Frage)

```text
Erledigt: Im Bauplan steht jetzt, dass ein leeres Feld 0 Euro heißt.
Ich habe das gespeichert.
```

### K4: So lassen

Das Kind schreibt: „3“

```text
Gut, Hinweis P2 bleibt so.
Warum möchtest du es so lassen?
```

Das Kind schreibt: „Aufgabe 06 schreibe ich morgen noch.“

```text
Ich habe deinen Grund aufgeschrieben: Aufgabe 06 schreibst du morgen noch.
```

### K5: Der Prüfbefehl meldet einen Fehler

```text
Nach meiner Reparatur meldet der Prüfbefehl einen Fehler.
Er sagt: „Rechner: leeres Feld gibt keine Zahl zurück.“
Darum setze ich den Hinweis noch nicht auf erledigt.

1. Meine Änderung zurücknehmen, der Hinweis bleibt offen (mein Vorschlag)
2. Ich versuche eine andere Reparatur

Welche Nummer nimmst du?
```

### K6: Die Tipps (keine Frage)

```text
Dazu gibt es einen Tipp. Er muss nicht erledigt werden.

- P3: Der Name „Rechne“ für den Knopf könnte klarer sein. Es gibt keine Regel dazu.

Wenn du ihn doch wichtig findest, sag es mir.
```

### K7: Rückblick (keine Frage)

```text
Das haben wir heute geklärt:

- P1 repariert: Ein leeres Feld heißt 0 Euro.
- P2 bleibt so: Aufgabe 06 schreibst du morgen noch.

Offen ist nichts mehr.
```

### K8: Eine neue Aufgabe (keine Frage)

```text
Ich habe eine neue Aufgabe aufgeschrieben: 05 Leere Felder abfangen.
Sie ist selbst noch nicht geprüft. Das macht die nächste Prüfung.
```

### K9: Weiter, wenn sich der Plan geändert hat

```text
**Fertig mit plan-hinweise-klaeren.** Als Nächstes käme eine neue Prüfung des Plans.
Der Plan hat sich geändert, darum schaut der Prüfer noch einmal.

1. /plan-pruefen 4 allein 3 (mein Vorschlag: Er prüft und repariert bis zu dreimal. Dich fragt er nur, was du entscheiden musst.)
2. /plan-pruefen 4 (eine Prüfung)
3. Jetzt nicht

Welche Nummer nimmst du?
```

### K9b: Weiter, wenn alles geklärt ist

```text
**Fertig mit plan-hinweise-klaeren.** Als Nächstes käme das Bauen: /bauen 4
Sollen wir gleich weitermachen?
```

### K9c: Es ist noch etwas offen (keine Frage)

```text
P2 ist noch offen. Wenn du so weit bist, schreib: /plan-hinweise-klaeren 4
```

### K10: Mit `allein`: Rückblick (keine Frage)

```text
Das habe ich allein gemacht.

Offen geblieben, das musst du entscheiden:
- P2: Ob die Zinsen in dieses Vorhaben gehören, kannst nur du sagen.

Allein entschieden:
- P1 repariert: Ein leeres Feld heißt 0 Euro. Das stand schon so in deiner Idee.
```
