---
name: wie-gehts-weiter
description: "Benutzen, wenn der Mensch fragt, wie es mit einem Vorhaben unter `.vorhaben/` weitergeht. Sagt, wo das Vorhaben steht und welcher eine Schritt als Nächstes kommt, ohne etwas zu schreiben, und bietet ihn dann an. Nimmt die Nummer eines Vorhabens oder seinen Ordner; ohne Argument die Nummer aus dem Präfix `<n>-` des aktuellen branches."
---

# Wie geht's weiter

Dieser Skill hat zwei Teile:

- **Für den Agenten**: die genauen Regeln. Sie dürfen technisch sein.
- **Was das Kind sieht**: die Nachrichten, wörtlich als Beispiel. Halte dich
  an ihren Ton und ihre Länge.

---

## Für den Agenten

### Worum es geht

Du liest die Dateien eines Vorhabens und seine Git-Geschichte, nennst den
Schritt, an dem es steht, und genau einen nächsten Schritt, und bietest ihn
an. Bis zum Angebot liest dieser Skill nur: Er schreibt keine Datei, macht
keinen Commit und startet keinen anderen Skill. Nach einem Ja tut er nur,
was „Nach einem Ja“ aufzählt, und speichert, was er dabei ändert.

Regeln zur Ablage stehen in `docs/regeln/vorhaben-ablage.md`, die Form der
Commits einer Aufgabe in `docs/regeln/commit-regeln.md`, Abschnitt
„Commit-Text einer Aufgabe“. Was dort steht, gilt; hier wird es nicht
wiederholt, nur angewendet.

### Regeln für jede Nachricht an das Kind

- Du-Form, kurze Sätze, einfache Wörter. Du sprichst von dir als „ich“.
- **Eine Nachricht**: wo das Vorhaben steht und was als Nächstes kommt.
  Höchstens eine Frage, am Ende, ohne „oder“. Eine Nachricht, die nichts
  anbietet (Vorhaben fertig, oder etwas sperrt), hat keine Frage. Nach
  dem Ende aus Schritt 4 kommt nichts mehr: kein Nachsatz, keine
  Bemerkung zu anderen Funden, kein „ich habe nichts geschrieben“.
- Bei zwei Wegen gilt der Skill `auswahl-frage` (lade ihn mit dem
  Skill-Tool): eine nummerierte Liste, und „Welche Nummer nimmst du?“ ist
  die einzige Frage.
- Keine Technik im Kind-Text: kein sha, kein Worktree, keine Frontier, kein
  `In Arbeit:`, kein `Art:`, keine Journal-Zeile, keine Git-Befehle. Sag
  „Speicherpunkt“ für einen Commit. Die Befehle, die das Kind tippen kann
  (`/bauen 4`), darf es sehen.
- Kein Bild: Dieser Skill ist eine kurze Auskunft.

### 1. Das Vorhaben finden

Das Argument ist eine Nummer (`4`), ein Ordnername
(`4-taschengeld-rechner`) oder ein Pfad. Lös einen Pfad zuerst vom
aktuellen Ordner aus auf, dann vom Wurzelordner des Repos
(`git rev-parse --show-toplevel`). Einen Ordnernamen suchst du unter
`.vorhaben/` und `.vorhaben/fertig/`. Eine Nummer passt auf
`.vorhaben/<n>-*/` und `.vorhaben/fertig/<n>-*/`; vergleich mit der ganzen
Zahl und dem folgenden `-`, damit `4` nie zu `42-…` passt. Ohne Argument
nimm die Nummer aus dem aktuellen branch (`git branch --show-current`, sein
Anfang `^[0-9]+-`).

Passt mehr als ein Vorhaben, zeig sie und frag, welches gemeint ist (K0).
Passt keins, sag es ohne Frage und nenn `/vorhaben-starten` (K0b). Rate
nie.

Fertig, wenn ein Ordner `<vorhaben-ordner>` feststeht. Unten ist
`<vorhaben>` sein Ordnername und `<n>` seine Nummer.

### 2. Die Tatsachen lesen

Jede Tatsache liest du bei ihrem Besitzer; hier steht nur, wo:

- **Idee**: `## Idee` und `## Klärungen` in `vorhaben.md`; die Punkte unter
  **Unklar:** in der Idee (Ablage, Abschnitt „Idee“).
- **Aufgaben zu Unklarem**: Aufgaben mit einer Kopfzeile `Art:` (Ablage,
  Abschnitt „Aufgaben mit `Art:`“), mit `Wartet auf:` (Abschnitt „Wartet
  auf“) und `In Arbeit: ja`. Die **Front** der Aufgaben zu Unklarem: offen
  in `aufgaben/`, mit `Art:`, auf nichts mehr wartend, nicht in Arbeit.
- **Aufgaben zum Bauen**: Aufgaben ohne Kopfzeile `Art:`, in `aufgaben/`
  (offen) oder `aufgaben/fertig/` (abgeschlossen).
- **Bauplan**: `bauplan.md`; er ist leer, wenn er nur Leerraum enthält
  (Ablage, „Konventionen“). Er nennt jede abgeschlossene Aufgabe mit `Art:`
  mit ihrer Nummer `NN` (Skill `bauplan-schreiben`).
- **Plan-Prüfung**: `plan-pruefung.md`, Journal-Zeilen der Art `pruefung`,
  Zeilen mit dem Status `offen`, und ob die Prüfung **veraltet** ist: der
  Test in „Vor dem Bauen“ der Ablage (sha-Test, ungespeicherte
  Änderungen, sha kein Vorfahr, ohne sha der Datums-Test), gemessen an der
  neuesten Zeile der Art `pruefung`; Zeilen der Art `durchgang` zählen
  nicht.
- **Code-Prüfung**: `code-pruefung.md`, Journal-Zeilen der Art
  `code-pruefung` (ihr `Geprueft` nennt Aufgaben und einen Bereich, etwa
  `04, 05 @ 862ddba..e2b740c`) und Zeilen mit dem Status `offen`.
- **Eine Aufgabe, die Code ändert**, und die **Sperre vor dem Abschluss**:
  Ablage, „Abschluss einer Aufgabe und eines Vorhabens“.
- **Die Commits einer Aufgabe**:
  `git log --format=%h --grep='^Aufgabe <NN> von Vorhaben <n>$' HEAD`.
  Führ das nur aus, wenn ein Test in Schritt 3 es braucht, nie vorweg. Nur
  `HEAD` zählt, die Tatsachen über Commits sind also die des branches, auf
  dem du läufst: Der branch des Vorhabens steht nirgends verlässlich fest.
  Schritt 4 nennt diesen branch. Ein Commit ist von einer Zeile der Art
  `code-pruefung` **erreicht**, wenn er ein Vorfahr des Endes ihres
  Bereichs ist oder dieses Ende selbst.

Prüf jede Tatsache ganz. Schlägt ein Teil fehl, greift die Zeile dieses
Schritts in Schritt 3, damit der Vorschlag nie über eine offene Lücke
hinwegspringt.

### 3. Die Zeile wählen

Die erste Zeile, die passt, gilt, von oben nach unten. Angefangene
Aufgaben werden erst fertig gemacht (geprüft, Hinweise geklärt,
abgeschlossen), bevor `/bauen` für neue angeboten wird. Die Spalte **Ende**
wählt das Ende der Nachricht in Schritt 4.

| # | Was du findest | Schritt | Vorschlag | Ende |
|---|---|---|---|---|
| 1 | `<vorhaben-ordner>` liegt unter `.vorhaben/fertig/` | fertig | fertig, nichts mehr zu tun | keins |
| 2 | kein `## Idee` oder kein `## Klärungen` in `vorhaben.md` (oder keine `vorhaben.md`) | idee-beschreiben | `/idee-beschreiben <n>`: beschreibt die Idee mit dem Kind und schreibt beides | befehl |
| 3 | ein Punkt unter **Unklar:** hat keine Aufgabe mit `Art:` (offen oder abgeschlossen) | unklares-klaeren | die fehlenden Aufgaben zu Unklarem anlegen, dann `/unklares-klaeren` | handlung |
| 4 | eine offene Aufgabe mit `Art:` an der Front, oder eine Aufgabe mit `Art: ausprobieren` und `In Arbeit: ja`, deren Probestück auf die Entscheidung des Kindes wartet | unklares-klaeren | `/unklares-klaeren <n>` | befehl |
| 5 | offene Aufgaben mit `Art:`, keine davon an der Front (eine Aufgabe mit `Art: nachschlagen` und `In Arbeit: ja` aus einem abgebrochenen Lauf, oder eine, die wartet) | unklares-klaeren | jede wartende Aufgabe nennen: eine, die wartet, mit der offenen Aufgabe, auf die sie wartet; eine angefangene, die auf nichts wartet, kann wieder frei werden (ihre Zeile `In Arbeit: ja` löschen), dann nimmt `/unklares-klaeren` sie neu | keins |
| 6 | `bauplan.md` fehlt oder ist leer, oder nennt nicht jede abgeschlossene Aufgabe mit `Art:` | bauplan-schreiben | `/bauplan-schreiben <n>` | befehl |
| 7 | keine Aufgabe zum Bauen, weder in `aufgaben/` noch in `aufgaben/fertig/` | in-aufgaben-teilen | `/in-aufgaben-teilen <n>` | befehl |
| 8 | keine Journal-Zeile der Art `pruefung` in `plan-pruefung.md` (oder keine `plan-pruefung.md`), oder die Prüfung ist veraltet | plan-pruefen | `/plan-pruefen <n>` | zwei-wege |
| 9 | eine Zeile `offen` in `plan-pruefung.md` | plan-pruefen | `/plan-hinweise-klaeren <n>` | zwei-wege |
| 10 | eine offene Aufgabe, die Code ändert, deren letzten Code-Commit keine Zeile der Art `code-pruefung` erreicht, die diese Aufgabe nennt | bauen | `/code-pruefen <fester-punkt>` für Aufgabe `<NN>` von Vorhaben `<n>`; `<fester-punkt>` ist der Eltern-Commit des ältesten Commits dieser Aufgabe, den keine solche Zeile erreicht. Eine Aufgabe, die nur `.vorhaben/` und `docs/` ändert, braucht das nie | zwei-wege |
| 11 | eine Zeile `offen` in `code-pruefung.md` | bauen | `/code-hinweise-klaeren <n>` | zwei-wege |
| 12 | eine Aufgabe zum Bauen, noch in `aufgaben/`, mit eigenen Commits, die die Sperre vor dem Abschluss besteht | bauen | sie abschließen: erst `scripts/pruefen`, dann nach `aufgaben/fertig/`. Nie `/bauen`: Es übergeht eine Aufgabe ohne neue Commits | handlung |
| 13 | eine offene Aufgabe zum Bauen ohne eigene Commits, und mindestens eine davon hat `Wer: agent` und wartet auf nichts mehr (so wählt `bauen` seine Front) | bauen | `/bauen <n>` | befehl |
| 14 | offene Aufgaben zum Bauen ohne Commits, keine davon baubar | bauen | das nennen, was sperrt: `Wer: mensch`, oder ein `Wartet auf:` auf eine offene Aufgabe (auch in einem anderen Vorhaben) | keins |
| 15 | alles oben erledigt, der Ordner liegt nicht unter `.vorhaben/fertig/` | Abschluss | das Vorhaben nach `.vorhaben/fertig/` verschieben | handlung |

Fertig, wenn die erste passende Zeile gewählt ist.

### 4. Die Antwort

Schick **eine Nachricht** (K1 bis K6). Im Agenten-Teil hältst du dafür vier
Dinge fest, die die Nachricht in einfachen Worten sagt:

- **Vorhaben**: Nummer und Kurzname, etwa „Vorhaben 4, taschengeld-rechner“.
- **Schritt**: die Spalte „Schritt“ der Zeile, für das Kind als Satz („ist
  beim Bauplan“).
- **Gefunden**: was du gelesen und gefunden hast, in einem Satz ohne
  Technik („Alles Unklare ist geklärt.“).
- **Es fehlt**: die Tatsache, die fehlschlägt, in einem Satz („Es gibt noch
  keinen Bauplan.“).

Hat dieser Lauf die Commits einer Aufgabe gesucht (Schritt 2), sagt eine
Zeile, auf welchem branch du sie gelesen hast („Die Speicherpunkte habe ich
auf dem branch 4-taschengeld-rechner gelesen.“), oder „auf keinem branch“,
wenn `HEAD` losgelöst ist. Hat dieser branch nicht den Präfix `<n>-`, ist es
ein branch `bau/` oder `probe/` (Ablage, „Worktrees“) oder ist `HEAD`
losgelöst, kommt dazu: „Genau stimmt das nur auf dem branch des
Vorhabens.“

Dann endet die Nachricht mit genau einem dieser Enden, nach der Spalte
**Ende**, mit diesem Wortlaut:

- **befehl**: „Als Nächstes käme: `/<Z> <n>` (<Grund in einem kurzen
  Satz>)“ und „Sollen wir gleich weitermachen?“ (K2).
- **zwei-wege**: „Als Nächstes käme <der Schritt>.“ und die Auswahl nach
  `auswahl-frage` (K3, K4):
  1. der Vorschlag der Zeile, ergänzt wie in der Tabelle unten, mit
     `(mein Vorschlag: <Erklärung>)`;
  2. der Vorschlag der Zeile ohne Ergänzung, mit seiner Erklärung in
     Klammern;
  3. Jetzt nicht.

  Danach „Welche Nummer nimmst du?“.

  | Vorschlag | 1. ergänzt | Erklärung zu 1. | Erklärung zu 2. |
  |---|---|---|---|
  | `/plan-pruefen`, `/code-pruefen` | ` allein 3` | Meine Prüfer prüfen und ich repariere, bis zu dreimal. Dich frage ich nur, was du entscheiden musst. | eine Prüfung |
  | `/plan-hinweise-klaeren`, `/code-hinweise-klaeren` | ` allein` | Ich repariere, was ich allein kann. Dich frage ich nur, was du entscheiden musst. | wir gehen jeden Hinweis zusammen durch |

  Jeder Aufruf steht mit allen Argumenten da (`/plan-pruefen 4`, nie ein
  nacktes `/plan-pruefen`). Nur bei `/code-pruefen` zeigst du dem Kind den
  festen Punkt nicht (er ist ein sha): Es sieht `/code-pruefen allein 3`
  und `/code-pruefen`. Den festen Punkt und „Aufgabe <NN> von Vorhaben
  <n>“ gibst du beim Start selbst mit.
- **handlung**: „Als Nächstes käme <die Handlung in einfachen Worten>.“ und
  „Sollen wir gleich weitermachen?“ (K5).
- **keins**, ohne Frage:
  - Zeile 1: „Vorhaben <n> ist fertig. Hier gibt es nichts mehr zu tun.“
    (K6)
  - Zeilen 5 und 14: „Gerade sperrt etwas: <was sperrt>. Bis sich das
    ändert, gibt es nichts zu starten.“ (K7)

### 5. Nach einem Ja

Jede andere Antwort als die unten beendet den Lauf; das Angebot steht dann
als Auskunft da.

- **befehl**: Ein Ja startet Z in dieser Sitzung, als Aufruf durch das Kind.
- **zwei-wege**: Nummer 1 oder ein einfaches Ja startet Weg 1, Nummer 2
  startet Weg 2, in dieser Sitzung, als Aufruf durch das Kind. Nummer 1 zählt
  wie ein getipptes `allein` (Ablage, „Plan-Prüfung“, Ausnahme `allein`);
  jede Grenze von `allein` bleibt. Nummer 3 beendet den Lauf.
- **handlung**, und nur das:
  - Zeile 3: Führ Schritt 5 „Die Aufgaben zu allem Unklaren“ des Skills
    `idee-beschreiben` aus, nur für die Punkte ohne Aufgabe (mit
    `landkarte.md`, wenn sie noch fehlt), mit seinem Commit. Ende mit K8: „**Die Aufgaben zu
    allem Unklaren sind angelegt.** Als Nächstes käme: /unklares-klaeren
    <n>“ und „Sollen wir gleich weitermachen?“. Ein Ja startet ihn.
  - Zeile 12: Führ zuerst `scripts/pruefen` aus, wenn das Repo eins hat
    (Ausgabe aufgefangen: lies nur den Exit-Code und, bei einem Fehler, die
    letzten etwa 40 Zeilen). Schlägt es fehl, sag in einer Nachricht ohne
    Frage, was fehlschlägt (K9), verschieb nichts und biete nichts an. Läuft
    es durch, oder gibt es keins, verschieb die Aufgabe nach „Abschluss
    einer Aufgabe und eines Vorhabens“ der Ablage (`git mv` nach
    `aufgaben/fertig/`, die Zeile `Wer:` löschen) und sonst nichts.
  - Zeile 15: Prüf zuerst auf doppelte Nummern und nummerier bei einem Fund
    um, wie „Doppelte Nummern“ in der Ablage es sagt, und sag dem Kind die
    neue Nummer in einer Nachricht ohne Frage. Dann
    `git mv .vorhaben/<vorhaben> .vorhaben/fertig/<vorhaben>`, und sonst
    nichts. Es gibt keinen Dienst im Netz, bei dem etwas geschlossen wird.

  Nach Zeile 12 und 15 speicherst du, was du verschoben hast, ohne zu
  fragen, nach „Speichern ohne Rückfrage“ in `docs/regeln/commit-regeln.md`
  (vor der Handlung auf dem branch des Vorhabens, nach „Der feste Weg“
  dort), mit dem Betreff `Aufgabe <NN> von Vorhaben <n> abschließen (#<n>)`
  oder `Vorhaben <n> abschließen (#<n>)`. Dann sagst du in einer Nachricht
  ohne Frage, was du verschoben und gespeichert hast (K10).

---

## Was das Kind sieht

Beispiel: Vorhaben `4-taschengeld-rechner`. Jede Nachricht unten ist eine
ganze Antwort; ein Lauf schickt nur eine davon.

### K0: Welches Vorhaben

```text
Ich habe zwei Vorhaben gefunden, die passen könnten.

1. 4-taschengeld-rechner
2. 5-taschenlampe

Welche Nummer nimmst du?
```

### K0b: Kein Vorhaben gefunden (keine Frage)

```text
Ich habe kein Vorhaben mit der Nummer 9 gefunden.
Ein neues Vorhaben beginnst du mit: /vorhaben-starten "deine Idee"
```

### K1: Die Idee fehlt noch

```text
Vorhaben 4, taschengeld-rechner, ist noch am Anfang.
Ich habe nachgesehen: Die Idee ist noch nicht beschrieben.
Als Nächstes käme: /idee-beschreiben 4 (wir beschreiben zusammen, was dein Vorhaben können soll)
Sollen wir gleich weitermachen?
```

### K2: Ein Befehl kommt als Nächstes

```text
Vorhaben 4, taschengeld-rechner, ist beim Bauplan.
Ich habe nachgesehen: Alles Unklare ist geklärt. Es gibt aber noch keinen Bauplan.
Als Nächstes käme: /bauplan-schreiben 4 (ich schreibe auf, was gebaut wird)
Sollen wir gleich weitermachen?
```

### K3: Der Plan wurde noch nicht geprüft

```text
Vorhaben 4, taschengeld-rechner, ist bei der Prüfung des Plans.
Ich habe nachgesehen: Bauplan und Aufgaben sind fertig. Geprüft hat sie noch niemand.
Als Nächstes käme die Prüfung des Plans.

1. /plan-pruefen 4 allein 3 (mein Vorschlag: Meine Prüfer prüfen und ich repariere, bis zu dreimal. Dich frage ich nur, was du entscheiden musst.)
2. /plan-pruefen 4 (eine Prüfung)
3. Jetzt nicht

Welche Nummer nimmst du?
```

### K4: Hinweise sind offen

```text
Vorhaben 4, taschengeld-rechner, ist beim Bauen.
Ich habe nachgesehen: Die Prüfer haben im Code zwei Hinweise gefunden, die noch offen sind.
Als Nächstes käme, die Hinweise zu klären.

1. /code-hinweise-klaeren 4 allein (mein Vorschlag: Ich repariere, was ich allein kann. Dich frage ich nur, was du entscheiden musst.)
2. /code-hinweise-klaeren 4 (wir gehen jeden Hinweis zusammen durch)
3. Jetzt nicht

Welche Nummer nimmst du?
```

### K5: Eine Aufgabe ist gebaut und geprüft

```text
Vorhaben 4, taschengeld-rechner, ist beim Bauen.
Ich habe nachgesehen: Aufgabe 02 ist gebaut und geprüft. Kein Hinweis ist mehr offen.
Die Speicherpunkte habe ich auf dem branch 4-taschengeld-rechner gelesen.
Als Nächstes käme, Aufgabe 02 abzuschließen. Vorher lasse ich den Prüfbefehl laufen.
Sollen wir gleich weitermachen?
```

### K6: Das Vorhaben ist fertig (keine Frage)

```text
Vorhaben 4 ist fertig. Hier gibt es nichts mehr zu tun.
```

### K7: Etwas sperrt (keine Frage)

```text
Vorhaben 4, taschengeld-rechner, ist beim Bauen.
Ich habe nachgesehen: Aufgabe 03 braucht dich. Aufgabe 04 wartet auf Aufgabe 03.
Gerade sperrt etwas: Aufgabe 03 kann ich nicht allein bauen. Bis sich das ändert, gibt es nichts zu starten.
```

### K8: Die Aufgaben zu allem Unklaren sind angelegt

```text
**Die Aufgaben zu allem Unklaren sind angelegt.** Als Nächstes käme: /unklares-klaeren 4
Sollen wir gleich weitermachen?
```

### K9: Der Prüfbefehl ist rot (keine Frage)

```text
Der Prüfbefehl meldet einen Fehler: „Rechner: leeres Feld gibt keine Zahl zurück.“
Darum schließe ich Aufgabe 02 noch nicht ab.
```

### K10: Verschoben (keine Frage)

```text
Ich habe Aufgabe 02 in den Ordner fertig gelegt.
Ich habe das gespeichert. Das ist wie ein Speicherpunkt im Spiel: Du kannst immer dorthin zurück.
```
