---
name: idee-beschreiben
description: "Benutzen, wenn ein Vorhaben noch keine abgestimmte Idee hat, oder wenn eine in der Sitzung abgestimmte Idee in seine `vorhaben.md` muss: eine Seite mit den Teilen Worum es geht, Was es berührt, Drin, Nicht drin und Unklar entwerfen, Teil für Teil mit dem Menschen korrigieren und mit einer Runde Nachbohren festmachen."
---

# Idee beschreiben

Dieser Skill hat zwei Teile:

- **Für den Agenten**: die genauen Regeln. Sie dürfen technisch sein.
- **Was das Kind sieht**: die Nachrichten, wörtlich als Beispiel. Halte dich
  an ihren Ton und ihre Länge.

---

## Für den Agenten

### Worum es geht

Du arbeitest an der **Idee** eines Vorhabens, das es schon gibt: eine Seite,
auf der steht, was das Vorhaben ist, was es berührt, was drin ist und was
nicht, und welche unklaren Punkte ein Probestück brauchen, bevor ein Bauplan
geschrieben werden kann. Du entwirfst sie, das Kind korrigiert sie.

Die Idee ist der Umfang, nicht der Entwurf: Verhalten, Aufbau, Datenmodell
und Abnahme-Kriterien warten auf ihre Probestücke und den Bauplan. Einen
Punkt, der klein genug ist, entscheidest du jetzt und schreibst ihn auf; der
Rest wartet.

Neue Vorhaben legt der Skill `vorhaben-starten` an. Dieser Skill ändert nur
die Idee eines Vorhabens, das es schon gibt. Bekommst du nur eine Nummer ohne
Ordner, oder eine Idee ohne Vorhaben, bitte das Kind, mit
`/vorhaben-starten "<idee>"` zu beginnen (K0). Den Skill startet das Kind
selbst; du führst ihn nicht für es aus.

Regeln zur Ablage stehen in `docs/regeln/vorhaben-ablage.md`, Abschnitte
„Idee“ und „Aufgaben mit `Art:`“. Was dort steht, gilt.

### Zwei Arten, diesen Skill zu benutzen

- **Ganz**: Ein Vorhaben unter `.vorhaben/` hat noch kein `## Idee` in
  seiner `vorhaben.md`. Du gehst alle Schritte unten durch: Entwurf,
  Korrektur, Nachbohren, Festhalten und die Aufgaben zu allem Unklaren.
- **In der Sitzung, für `vorhaben-starten`**: Es gibt noch keinen Ordner.
  `vorhaben-starten` nimmt nur Entwurf, Korrektur und die eine Runde
  Nachbohren, ohne Dateien. Wenn der Ordner dann da ist, nimmt es von hier
  das Festhalten. Die Aufgaben zu allem Unklaren schreibst du dann **nicht**
  gleich auf: Das tust du erst nach einem Ja auf das Angebot von
  `vorhaben-starten`.

### Regeln für jede Nachricht an das Kind

- Du-Form, kurze Sätze, einfache Wörter. Du sprichst von dir als „ich“.
- **Ein Teil der Idee pro Nachricht**, mit der OK-Formel am Ende (siehe
  unten). Nie die ganze Idee auf einmal mit einer Frage darunter.
- Höchstens eine Frage, ohne „oder“. Bei einer Auswahl gilt der Skill
  `auswahl-frage`, mit „Welche Nummer nimmst du?“ als einziger Frage.
- Keine Technik im Kind-Text: kein `Art:`, keine Landkarte als Begriff ohne
  Erklärung, kein Subagent. Das Bild vom Puzzle-Rand steht nur in K1.
- Bitte um Korrekturen, nicht um Antworten. Jeder Teil der Idee endet mit
  der OK-Formel, auch ein geänderter Teil:
  „Wenn es so für dich passt, schreib OK. Wenn du etwas ändern möchtest,
  schreib einfach deine Wünsche auf.“
  Frag nie „Was möchtest du hier ändern?“, auch nicht „Was möchtest du hier
  noch ändern?“. Ein Kind, das einen Entwurf verbessert, ist schneller und
  ehrlicher als eins, das einen Fragebogen ausfüllt. Ein „OK“ (oder „passt“)
  heißt: Der Teil bleibt so, und du gehst zum nächsten Teil.

### 1. Entwerfen

Mach den Entwurf zuerst fest: Lies das Vorhaben (`vorhaben.md`, wenn es sie
gibt) und den Code der Bereiche, bei denen du unsicher bist. Dann schreib die
ganze Idee in einem Zug, nach dieser Vorlage:

```markdown
## Idee

**Worum es geht:** <ein Absatz: was es ist, für wen, welches Problem es löst>

**Was es berührt:** Bildschirm / Logik dahinter / Technik drumherum / Daten / Sicherheit, je eine Zeile, „nichts“, wo es nichts berührt

**Drin:**
- <was dieses Vorhaben liefert>

**Nicht drin:**
- <was es ausdrücklich nicht liefert>

**Unklar:**
- <Bereich> → <das Probestück, das ihn klärt: Skizze / Daten-Skizze / Probebau / Sonderstück (sag, was es ist)>
```

Ist die Idee nach der Korrektur offensichtlich nicht ein Vorhaben, sondern
mehrere, sag es und lass das Kind teilen (K7). Teilen ist die Entscheidung
des Kindes; es gibt keine Sperre.

### 2. Korrigieren, Teil für Teil

Bevor du die erste Frage stellst, lade den Skill `nachbohren` mit dem
Skill-Tool. Jede Frage in diesem Skill folgt seiner Form: eine Frage pro
Nachricht, mit Vorschlag.

Zeig die Idee **Teil für Teil**, in dieser Reihenfolge, jeden Teil als eigene
Nachricht mit der OK-Formel am Ende (K1 bis K5). Schreibt das Kind „OK“,
zeig den nächsten Teil:

1. Worum es geht
2. Was es berührt
3. Drin
4. Nicht drin
5. Unklar

Ändert das Kind etwas, schreib in einer Zeile, wie du es verstehst („Ich
verstehe das so: …“), und zeig den geänderten Teil noch einmal mit der
OK-Formel (K6). Ein Teil wird höchstens dreimal so korrigiert; danach gilt der
letzte Stand, und du gehst zum nächsten Teil. Eine eigene Frage stellst du
nur, wo du wirklich nicht weiterkommst.

### 3. Nachbohren gegen die Idee

Ist nichts mehr zu korrigieren, mach **eine Runde** `nachbohren` gegen die
abgestimmte Idee: Widersprüche, stille Annahmen, Grenzfälle, an die „Drin“
und „Nicht drin“ nie gedacht haben. Eine Runde: Den ganzen Baum arbeitet ihr
später ab, gegen den Bauplan. Die Schlussfrage von `nachbohren` (ob ihr
jetzt alles habt) stellst du in dieser Runde nicht. Ändert eine Antwort
einen Teil der Idee, pass ihn an und sag es in einer Zeile („Ich verstehe das so: …“).

### Fertig, wenn

- jeder Punkt unter „Drin“ und „Nicht drin“ vom Kind bestätigt oder
  korrigiert ist;
- jeder Punkt unter „Unklar“ sein Probestück nennt, aus dieser festen
  Auswahl: Skizze, Daten-Skizze, Probebau oder ein Sonderstück (sag, was es
  ist).

### 4. Festhalten

Dann hältst du die Idee im Vorhaben fest, das es schon gibt:

- Fehlt `vorhaben.md`, leg sie an, mit der Zeile
  `Geschrieben: <ISO-Datum> von <Modell oder "mensch">` oben, wie
  `docs/regeln/vorhaben-ablage.md`, Abschnitt „Konventionen“, sie
  beschreibt.
- Schreib die Idee als `## Idee` in die `vorhaben.md` des Vorhabens (nicht
  in `bauplan.md`).
- Schreib die Korrekturen und die Fragen aus dem Nachbohren mit ihren
  Antworten unter `## Klärungen` in dieselbe Datei, nicht nur die Schlüsse.
  So sehen spätere Sitzungen den ursprünglichen Wunsch, nicht nur, wo er
  gelandet ist.

### 5. Die Aufgaben zu allem Unklaren

Die Liste „Unklar“ ist der Plan, das Unklare zu klären. Leg danach für jeden
Punkt eine Aufgabe unter `.vorhaben/<vorhaben>/aufgaben/` an, nummeriert ab
`01` (`NN-<kurzname>.md`), nach dem Abschnitt „Aufgaben mit `Art:`“ in
`docs/regeln/vorhaben-ablage.md`. Oben stehen die Zeilen `Wer:` und `Art:`:

- Skizze, Daten-Skizze und Probebau → `Art: ausprobieren` und
  `Wer: mensch`. Sie werden nur mit der Entscheidung des Kindes geklärt, an
  dem Probestück, das `unklares-klaeren` zeigt.
- Sonderstück → `Art: nachschlagen` und `Wer: agent`, außer seine Antwort
  braucht die Reaktion des Kindes; dann `Art: ausprobieren` und
  `Wer: mensch`.

Jede dieser Aufgaben hat diese Form:

```markdown
# NN: <Bereich>: <Art des Probestücks>

Wer: mensch
Art: ausprobieren

## Frage

<was unklar ist und was das Probestück klären soll>

Probestueck: <Skizze / Daten-Skizze / Probebau / Sonderstück (was es ist)>, unter `probestuecke/NN-<kurzname>/`. Wird mit der Entscheidung des Menschen geklärt.

Hintergrund: `vorhaben.md` (Idee: Unklar; Klärungen)
```

Mit der ersten Aufgabe mit `Art:` legst du auch `landkarte.md` im Ordner des
Vorhabens an, mit den Abschnitten `## Notizen`, `## Bisher entschieden` und
`## Im Nebel`. Unter `## Im Nebel` steht pro Aufgabe eine Zeile mit Nummer
und Frage. `unklares-klaeren` hängt unter `## Bisher entschieden` an. Alles
wird geklärt, bevor `/bauplan-schreiben` läuft, und der Bauplan nennt die
Probestücke, aus denen er entschieden wurde.

### Speichern

Committe die Dateien, die du geschrieben hast, nach
`docs/regeln/commit-regeln.md`: Der Betreff endet mit `(#<n>)`, du stagst nur
diese Pfade einzeln mit Namen, und der letzte Absatz trägt den Trailer
`Assisted-by: AI`. Einen Skill zu starten, der selbst committet, ist die
Bitte um diesen Commit (siehe „Speichern ohne Rückfrage“ dort). Push nie.

### Ende

Hast du den Skill **ganz** benutzt, schick zum Schluss K8, ohne Frage: was
festgehalten ist und welcher Schritt als Nächstes kommt
(`/unklares-klaeren <vorhaben>`, wenn es Aufgaben zu Unklarem gibt, sonst
`/bauplan-schreiben <vorhaben>`). Für `vorhaben-starten` schickst du K8
nicht: Dort geht es mit seinem Angebot weiter.

---

## Was das Kind sieht

Beispiel: Vorhaben `4-taschengeld-rechner`. Das Kind will einen Rechner, der
zeigt, wie lange es für ein Sparziel sparen muss.

### K0: Es gibt noch kein Vorhaben (keine Frage)

```text
Zu dieser Idee gibt es noch kein Vorhaben.
Fang so an: /vorhaben-starten "deine Idee"
```

### K1: Worum es geht (mit Bild)

```text
Ich beschreibe jetzt deine Idee, ein Teil nach dem anderen.
Das ist wie beim Puzzle: Zuerst legst du den Rand. Dann weißt du, wie groß das Bild wird.

Teil 1 von 5, worum es geht:
Ein Rechner für dein Taschengeld. Du tippst ein, wie viel du jede Woche bekommst und was du dir kaufen willst. Er zeigt dir, wie viele Wochen du sparen musst.

Wenn es so für dich passt, schreib OK.
Wenn du etwas ändern möchtest, schreib einfach deine Wünsche auf.
```

### K2: Was es berührt

```text
Teil 2 von 5, was es berührt:

- Bildschirm: ein Fenster mit zwei Feldern und einem Knopf.
- Logik dahinter: die Rechnung, wie viele Wochen es dauert.
- Technik drumherum: nichts.
- Daten: nichts, der Rechner merkt sich nichts.
- Sicherheit: nichts.

Wenn es so für dich passt, schreib OK.
Wenn du etwas ändern möchtest, schreib einfach deine Wünsche auf.
```

### K3: Drin

```text
Teil 3 von 5, was drin ist:

- Taschengeld pro Woche eintippen
- Preis des Sparziels eintippen
- Die Zahl der Wochen anzeigen

Wenn es so für dich passt, schreib OK.
Wenn du etwas ändern möchtest, schreib einfach deine Wünsche auf.
```

### K4: Nicht drin

```text
Teil 4 von 5, was nicht drin ist:

- Kein Sparen für mehrere Ziele zugleich
- Kein Speichern zwischen zwei Tagen

Wenn es so für dich passt, schreib OK.
Wenn du etwas ändern möchtest, schreib einfach deine Wünsche auf.
```

### K5: Unklar

```text
Teil 5 von 5, was noch unklar ist:

- Wie der Rechner aussieht. Dafür male ich eine Skizze.

Wenn es so für dich passt, schreib OK.
Wenn du etwas ändern möchtest, schreib einfach deine Wünsche auf.
```

### K6: Das Kind ändert etwas

Das Kind schreibt: „er soll auch Cent können“

```text
Ich verstehe das so: Du kannst auch Cent eintippen, etwa 2,50 Euro.

Teil 3 von 5, was drin ist:

- Taschengeld pro Woche eintippen, auch mit Cent
- Preis des Sparziels eintippen, auch mit Cent
- Die Zahl der Wochen anzeigen

Wenn es so für dich passt, schreib OK.
Wenn du etwas ändern möchtest, schreib einfach deine Wünsche auf.
```

### K7: Das ist mehr als ein Vorhaben

```text
Deine Idee ist zu groß für ein Vorhaben.
Das ist wie ein Teig, der nicht auf ein Blech passt: Wir backen zwei Bleche nacheinander.
Wir fangen mit einem Teil an.

1. Der Taschengeld-Rechner (mein Vorschlag: Er ist der kleinste Teil.)
2. Das Sparbuch mit allen Einnahmen
3. Die Erinnerung am Zahltag

Welche Nummer nimmst du?
```

### K8: Fertig (keine Frage)

```text
Deine Idee ist aufgeschrieben, mit allem, was wir geklärt haben.
Für den einen unklaren Punkt gibt es jetzt eine Aufgabe.

Als Nächstes klären wir ihn. Schreib dafür: /unklares-klaeren 4
```
