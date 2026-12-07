---
name: bauplan-schreiben
description: "Macht aus der Idee eines Vorhabens und den Antworten seiner geklärten Aufgaben einen Bauplan (`bauplan.md`), ohne den Menschen auszufragen: Er fasst nur zusammen, was schon besprochen ist. Nur benutzen, wenn der Mensch darum bittet, den Bauplan eines Vorhabens zu schreiben, oder `bauplan-schreiben` aufruft; nie ungefragt starten, etwa am Ende von `nachbohren`."
---

# Bauplan schreiben

Dieser Skill hat zwei Teile:

- **Für den Agenten**: die genauen Regeln. Sie dürfen technisch sein.
- **Was das Kind sieht**: die Nachrichten, wörtlich als Beispiel. Halte dich
  an ihren Ton und ihre Länge.

---

## Für den Agenten

### Worum es geht

Du schreibst den **Bauplan** eines Vorhabens: `.vorhaben/<vorhaben>/bauplan.md`.
Er steht auf dem, was schon besprochen ist: der `## Idee` und den
`## Klärungen` in `vorhaben.md`, den `## Antwort`en der geklärten Aufgaben in
`aufgaben/fertig/` und ihren Probestücken unter `probestuecke/`, dazu dem
Gespräch dieser Sitzung und dem Code. Frag das Kind **nicht** aus. Du fasst
nur zusammen, was du schon weißt. Die einzige Frage ist die nach den
Prüfstellen (Schritt 2).

Argument: das Vorhaben (Nummer, Ordnername oder Pfad). Passt es auf kein
Vorhaben oder auf mehrere, frag mit K0 nach. Rate nie. Gibt es zu der Idee
noch kein Vorhaben, bitte das Kind, mit `/vorhaben-starten "<idee>"` zu
beginnen (K0b), und hör auf: Ein Bauplan gehört immer in ein Vorhaben.

Regeln zur Ablage stehen in `docs/regeln/vorhaben-ablage.md`, Abschnitte
„Konventionen“, „Idee“ und „Aufgaben mit `Art:`“. Was dort steht, gilt. Die
Werte für `Wer:` stehen dort auch: `Wer: agent` und `Wer: mensch`.

### Regeln für jede Nachricht an das Kind

- Du-Form, kurze Sätze, einfache Wörter. Du sprichst von dir als „ich“.
- Ein Punkt pro Nachricht. Höchstens eine Frage, am Ende, ohne „oder“.
  Nachrichten, die auf nichts warten, haben keine Frage.
- Bei einer Auswahl gilt der Skill `auswahl-frage`: Die Wahl steht davor als
  Satz, und „Welche Nummer nimmst du?“ ist die einzige Frage.
- Ein Bild nur beim ersten Mal: Das Bild vom Fahrrad steht nur in K2.
- Keine Technik im Kind-Text: kein `Art:`, kein sha, kein Subagent, keine
  Abschnittsnamen aus der Vorlage. Der Pfad zum Bauplan steht nur in K3.

### 0. Sperre: nichts Unklares mehr offen

Zähl die Aufgaben zu Unklarem, die noch offen sind: Dateien direkt in
`.vorhaben/<vorhaben>/aufgaben/` (nicht in `fertig/`) mit einer Kopfzeile
`Art:`. Gibt es eine, **halt an**: Nenn jede mit Nummer und Frage in
Kurzform und verweis auf `/unklares-klaeren` (K1). Schreib den Bauplan
nicht, solange eine offen ist.

Ein unklarer Punkt, den das Kind fallen lässt, zählt erst als erledigt, wenn
seine Aufgabe eine `## Antwort` hat, die sagt, dass er „Nicht drin“ ist, die
Zeile `Bleibt so: <Grund>` statt `Wer:` trägt und in `aufgaben/fertig/`
liegt (Abschnitt „Abschluss einer Aufgabe und eines Vorhabens“ der Ablage).
Diese Sperre hat keine andere Ausnahme.

### 1. Lesen

Lies `vorhaben.md`, jede Aufgabe mit `Art:` in `aufgaben/fertig/` mit ihrer
`## Antwort`, die Probestücke, auf die sie verweisen, und den Code der
Bereiche, die das Vorhaben berührt. Lies auch `SICHERHEITS_REGELN.md` im
Wurzelordner, wenn es die Datei gibt. Berührt eine Entscheidung eine ihrer
Regeln, nenn die Regel in dieser Entscheidung mit ihrer Nummer (etwa
„Regel 12“) oder, wo die Datei nicht nummeriert, mit ihrer Überschrift, ohne
ihren Text zu wiederholen. Der Bauplan nennt nur die Regeln, die seine
Entscheidungen berühren, und schweigt über die Datei, wenn keine berührt
ist oder es sie nicht gibt.

### 2. Die Prüfstellen

Eine **Prüfstelle** ist die Stelle, an der ein Test von außen nachschaut, ob
das Gebaute tut, was es soll (im Englischen „seam“). Skizzier die
Prüfstellen für dieses Vorhaben:

- Nimm lieber eine, die es schon gibt, als eine neue.
- Nimm die höchste mögliche Stelle, also die, die am meisten von außen
  sieht.
- Braucht es eine neue, setz sie so hoch wie möglich an.
- Je weniger Prüfstellen im ganzen Code, desto besser. Am besten ist eine.

Dann frag das Kind, ob die Prüfstellen passen: **eine eigene Nachricht, mit
einer Auswahl** (K2, Skill `auswahl-frage`). Nenn die Prüfstellen davor als
Satz, in Alltagswörtern, je eine Zeile, und was dort geprüft wird. Nummer 1
ist „So passt es“ mit `(mein Vorschlag)`. Wählt das Kind eine andere
Prüfstelle, schreib in einer Zeile, wie du es verstehst („Ich verstehe das
so: …“), und zeig die geänderte Auswahl noch einmal. Erst dann schreibst du.

### 3. Schreiben

Schreib `.vorhaben/<vorhaben>/bauplan.md` nach der Vorlage unten.

Lies die `## Antwort` jeder geklärten Aufgabe mit `Art:` in
`aufgaben/fertig/` und übernimm **jede** Zeile `Folge fuer die Idee:` in den
Abschnitt „Weitere Notizen“, mit der Nummer der Aufgabe. Keine darf fehlen.

Der Bauplan nennt die Probestücke, aus denen er entschieden wurde, mit ihrem
Pfad unter `probestuecke/` oder ihrem branch.

Schreib den ganzen Bauplan auf Deutsch, auch die Abschnittsnamen.

<bauplan-vorlage>

```markdown
# <vorhaben>: Bauplan

Entschieden aus `vorhaben.md` (Idee und Klärungen) und aus den Antworten der
Aufgaben <NN, NN> mit ihren Probestücken: <Pfade oder branches>.

## Das Problem

Das Problem, das der Mensch hat, aus seiner Sicht.

## Die Lösung

Die Lösung des Problems, aus der Sicht des Menschen.

## Wünsche

Eine LANGE, nummerierte Liste von Wünschen. Jeder Wunsch hat diese Form:

1. Als <wer> möchte ich <was>, damit <wozu>.

Beispiel: 1. Als Kind möchte ich sehen, wie viel Geld ich gespart habe,
damit ich weiß, wie lange ich noch sparen muss.

Die Liste ist sehr ausführlich und deckt alle Seiten des Vorhabens ab.

## Entscheidungen zum Bauen

Eine Liste der Entscheidungen, die gefallen sind. Dazu können gehören:

- die Teile, die gebaut oder geändert werden,
- die Schnittstellen dieser Teile, die sich ändern,
- technische Klärungen,
- Entscheidungen zum Aufbau,
- Änderungen an den Daten,
- Absprachen zwischen Programmteilen,
- genaue Abläufe.

KEINE genauen Dateipfade und kein Code: Sie veralten schnell.

Ausnahme: Hat ein Probestück ein Stück Code ergeben, das eine Entscheidung
genauer festhält als Worte (ein Zustandsautomat, ein Datenschema, die Form
eines Typs), setz es in die passende Entscheidung und schreib kurz dazu, dass
es aus einem Probestück stammt. Kürz es auf das, was die Entscheidung trägt;
kein lauffähiges Beispiel, nur das Wichtige.

## Entscheidungen zum Testen

Eine Liste der Entscheidungen zum Testen:

- was einen guten Test ausmacht (nur das Verhalten von außen prüfen, nicht
  wie es innen gebaut ist),
- die Prüfstellen aus Schritt 2 und welche Teile dort geprüft werden,
- Vorbilder für die Tests (ähnliche Tests, die es im Code schon gibt).

## Nicht drin

Was dieses Vorhaben ausdrücklich nicht liefert.

## Weitere Notizen

Alles Weitere zum Vorhaben, darunter jede Zeile `Folge fuer die Idee:` aus
den Antworten der Aufgaben, mit der Nummer ihrer Aufgabe.
```

</bauplan-vorlage>

Ändere dabei `vorhaben.md` und die Aufgaben nicht.

### Speichern

Speichere `bauplan.md` ohne zu fragen nach „Speichern ohne Rückfrage“ in
`docs/regeln/commit-regeln.md`, auf dem branch des Vorhabens: nur diese
Datei, mit Namen, Betreff `Bauplan von Vorhaben <n> schreiben (#<n>)`, im
letzten Absatz `Assisted-by: AI`. K3 sagt dem Kind, dass er gespeichert
ist. Push nie.

### Ende

Braucht: keine offene Aufgabe mit `Art:` (die Sperre in Schritt 0). Danach:
`/in-aufgaben-teilen`.

Schick zum Schluss zwei Nachrichten: K3 ohne Frage (was im Bauplan steht,
jede übernommene Folge für die Idee in einem Satz mit ihrem echten Inhalt,
und wo er liegt), dann K4: „**Fertig mit bauplan-schreiben.** Als Nächstes käme
…“ mit `/in-aufgaben-teilen <vorhaben>` und der Frage „Sollen wir gleich
weitermachen?“. Ein Ja startet `in-aufgaben-teilen` in dieser Sitzung als
Aufruf des Kindes; jede andere Antwort beendet den Lauf.

---

## Was das Kind sieht

Beispiel: Vorhaben `4-taschengeld-rechner`. Aufgabe 01 (wie der Rechner
aussieht) ist geklärt; ihre Antwort hat die Zeile
`Folge fuer die Idee: Der Rechner zeigt auch Zinsen.`

### K0: Welches Vorhaben

```text
Ich habe zwei Vorhaben gefunden, die passen könnten.

1. 4-taschengeld-rechner
2. 5-taschenlampe

Welche Nummer nimmst du?
```

### K0b: Es gibt noch kein Vorhaben (keine Frage)

```text
Zu dieser Idee gibt es noch kein Vorhaben.
Fang so an: /vorhaben-starten "deine Idee"
```

### K1: Es ist noch etwas unklar (keine Frage)

```text
Für den Bauplan ist es noch zu früh.
Ein Punkt ist noch unklar:

- 01 Wie der Rechner aussieht

Wir klären ihn zuerst. Schreib dafür: /unklares-klaeren 4
```

### K2: Die Prüfstellen (mit Bild)

```text
Bevor ich den Bauplan schreibe, lege ich fest, wo wir später prüfen.
Das ist wie beim Fahrrad: Du prüfst die Bremse am Hebel, nicht innen im Kabel.

Mein Vorschlag ist eine Prüfstelle: die Zahl, die der Rechner anzeigt.
Dort sehen wir, ob er richtig rechnet.

1. So passt es (mein Vorschlag)
2. Ich will noch eine Prüfstelle, ich sage dir, welche

Welche Nummer nimmst du?
```

### K3: Der Bauplan steht (keine Frage)

```text
Der Bauplan ist fertig.
Darin steht, was gebaut wird und wie wir es prüfen.
Auch die Zinsen aus dem Probestück stehen jetzt drin.

Ich habe ihn gespeichert. Das ist wie ein Speicherpunkt im Spiel: Du kannst immer dorthin zurück.
Du findest ihn hier: `.vorhaben/4-taschengeld-rechner/bauplan.md`
```

### K4: Weiter

```text
**Fertig mit bauplan-schreiben.** Als Nächstes käme: /in-aufgaben-teilen 4
Dann teile ich den Bauplan in kleine Aufgaben.
Sollen wir gleich weitermachen?
```
