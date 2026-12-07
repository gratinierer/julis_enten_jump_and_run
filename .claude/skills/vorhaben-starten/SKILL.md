---
name: vorhaben-starten
description: "Startet ein Vorhaben aus einer Idee: Die Idee wird Teil für Teil beschrieben und mit Nachbohren festgemacht, dann bekommt das Vorhaben die nächste freie Nummer und einen Ordner unter `.vorhaben/`."
disable-model-invocation: false
---

# Vorhaben starten

Dieser Skill hat zwei Teile:

- **Für den Agenten**: die genauen Regeln. Sie dürfen technisch sein.
- **Was das Kind sieht**: die Nachrichten, wörtlich als Beispiel. Halte dich
  an ihren Ton und ihre Länge.

---

## Für den Agenten

### Worum es geht

Argument: eine Idee in eigenen Worten, etwa
`/vorhaben-starten "ein Taschengeld-Rechner"`. Pro Aufruf startest du
höchstens **ein** Vorhaben. Einen Start aus einer Nummer, die es woanders
schon gibt, gibt es nicht: Jedes Vorhaben beginnt mit einer Idee, und seine
Nummer entsteht hier.

Lies zuerst `docs/regeln/vorhaben-ablage.md`, Abschnitt „Start aus einer
Idee“, bevor du irgendetwas anderes tust. Dieser Abschnitt bestimmt, wie ein
Vorhaben angelegt wird: Führ ihn aus, statt ihn durch die Schritte dieses
Skills zu ersetzen. Die Schritte unten folgen ihm und sagen nur, wie du dabei
mit dem Kind sprichst. Fehlt der Abschnitt (oder die ganze Datei), halt laut
an: Sag, dass er fehlt (K0), und leg nichts aus dem Gedächtnis an.

### Regeln für jede Nachricht an das Kind

- Du-Form, kurze Sätze, einfache Wörter. Du sprichst von dir als „ich“.
- Ein Punkt pro Nachricht. Höchstens eine Frage, am Ende, ohne „oder“.
- Höchstens eine nummerierte Liste, und das ist die Auswahl nach dem Skill
  `auswahl-frage`, mit „Welche Nummer nimmst du?“ als einziger Frage.
- Keine Technik im Kind-Text: kein sha, kein Worktree, kein Subagent, keine
  Git-Befehle. `commit` und `branch` erklärst du beim ersten Mal mit ihrem
  Bild (Speicherpunkt, zweiter Spielstand).
- Die Nummer des Vorhabens nennst du dem Kind („Vorhaben 4“), damit es
  darüber reden kann.

### Ablauf

Die Nummern sind die Schritte aus „Start aus einer Idee“.

1. **Erst nach einem vorhandenen Ordner schauen.** Nennt das Kind eine
   Nummer statt einer Idee, such `.vorhaben/<n>-*/` und
   `.vorhaben/fertig/<n>-*/`, mit der ganzen Zahl und dem folgenden `-`
   (`4` passt nie zu `42-…`). Gibt es einen, halt an und verweise auf seine
   `vorhaben.md`, `bauplan.md` und `aufgaben/` (K1), statt neu anzufangen.
   Gibt es keinen, sag das und bitte um die Idee (K1b).
2. **Die Idee beschreiben**, in der Sitzung, mit dem Vorgehen des Skills
   `idee-beschreiben` (lade ihn mit dem Skill-Tool): Entwurf, Korrektur Teil
   für Teil, dann eine Runde `nachbohren` gegen den Entwurf. Es entstehen
   dabei noch keine Dateien. Das ist ein Gespräch, kein Alleingang:
   Beantworte die Fragen des Kindes nie für das Kind.
   - **Zu groß für ein Vorhaben**: Gib den Hinweis zum Teilen und lass das
     Kind einen kleineren Teil für diesen Lauf wählen, als Auswahl mit dem
     kleinsten Teil als Vorschlag (K2). Leg nie mehrere Vorhaben auf einmal
     an. Die anderen Teile kann das Kind später mit
     `/vorhaben-starten "<teil>"` beginnen; sag das in einem Satz, wenn es
     gewählt hat.
3. **Die Nummer vergeben**, erst wenn die Idee die Runde Nachbohren
   überstanden hat, nach „Nummer eines Vorhabens“: die größte `<n>` in
   `.vorhaben/<n>-*`, `.vorhaben/fertig/<n>-*` und in den lokalen branches
   `<n>-*` (`git branch --list --format='%(refname:short)'`), plus eins;
   gibt es keine, `1`. Es gibt keine Zähler-Datei.

   Prüf dabei auf **doppelte Nummern** nach „Doppelte Nummern“: zwei Ordner
   unter `.vorhaben/` und `.vorhaben/fertig/` mit demselben `<n>-`, oder ein
   lokaler branch `<n>-*`, dessen Kurzname zu keinem Ordner mit dieser
   Nummer passt. Bei einem Fund nummerierst du genau so um, wie es dort
   steht (`git mv` für den Ordner, den branch umbenennen, die Zeile
   `Früher: …` in `vorhaben.md`, Verweise in `Wartet auf:` anpassen, ein
   Commit mit der neuen Nummer; alte Commits behalten ihre Nummer). Dann
   vergib die Nummer für das neue Vorhaben neu. Sag dem Kind in einer
   Nachricht ohne Frage und ohne Technik, welches Vorhaben jetzt welche
   Nummer hat (K3).
4. **Den Kurznamen ableiten**: eine kurze Form der Idee, ASCII, klein, mit
   Bindestrichen (aus ä, ö, ü wird ae, oe, ue, aus ß wird ss). Zeig dem Kind
   den ganzen Namen `<n>-<kurzname>` und lass es ihn mit **einer einzigen
   Frage** bestätigen oder ändern (K4), **bevor** du
   `.vorhaben/<n>-<kurzname>/` anlegst.
   - Ein Ja (auch „passt“, „ok“): Es gilt dein Kurzname.
   - Ein anderer Name: Mach daraus einen Kurznamen nach denselben Regeln,
     sag in einer Zeile, wie du ihn verstehst (K4b), und leg den Ordner
     damit an, solange das Kind nicht widerspricht. Du fragst nicht noch
     einmal.
5. **`vorhaben.md` anlegen**, mit der Zeile
   `Geschrieben: <ISO-Datum> von <Modell oder "mensch">` oben, und daneben
   eine leere `plan-pruefung.md`. Die Vorlage dafür ist die Datei
   `plan-pruefung.md` im Ordner des Skills `plan-pruefen`
   (`.claude/skills/plan-pruefen/plan-pruefung.md`), die einzige Quelle:
   Kopier sie und setz `<n>-<kurzname>` ein. Fehlt sie, halt an: Sag dem
   Kind in einer Zeile ohne Frage, dass der Skill `plan-pruefen` fehlt, und
   leg nichts aus dem Gedächtnis an. Eine fehlende `plan-pruefung.md` heißt „nie geprüft“, darum legst du
   immer die leere Datei an.
6. **Das Ergebnis festhalten** mit dem Schritt „Festhalten“ von
   `idee-beschreiben`: die abgestimmte Idee als `## Idee` in `vorhaben.md`,
   die Korrekturen und die Fragen aus dem Nachbohren mit ihren Antworten
   als `## Klärungen` darunter. Die Idee ist schon in der Sitzung
   beschrieben: Es gibt keine zweite Runde Korrektur und Nachbohren.
7. **Speichern** nach `docs/regeln/commit-regeln.md`, ohne zu fragen.
   Leg zuerst den branch des Vorhabens selbst an:
   `git switch -c <n>-<kurzname>`. Dann die neuen Dateien einzeln mit
   Namen stagen, Betreff mit ` (#<n>)` am Ende, im letzten Absatz
   `Assisted-by: AI`. Sag dem Kind in K5 (keine Frage), dass es gespeichert
   ist. Push nie.
8. **Hier anhalten.** Der Start legt nur `vorhaben.md` und
   `plan-pruefung.md` an; `bauplan.md` kommt zuletzt, wenn das Unklare
   geklärt ist. Schreib hier **nicht** die Aufgaben zu allem Unklaren auf
   (den Schritt „Die Aufgaben zu allem Unklaren“ von `idee-beschreiben`).
   Das Anhalten ist der Normalfall; nur ein Ja auf das Angebot unten hebt
   es auf.

### Angebot am Ende

Braucht: nichts. Was als Nächstes kommt, richtet sich nach dem Teil
„Unklar“ der Idee, nicht nach den Aufgaben, die es schon gibt:

- **„Unklar“ nennt etwas**: Schick K6. Ein Ja führt den Schritt „Die
  Aufgaben zu allem Unklaren“ von `idee-beschreiben` für dieses Vorhaben
  aus (eine Aufgabe mit `Art:` pro Punkt und `landkarte.md`, dann ein
  Commit) und endet mit K7: Als Nächstes käme `/unklares-klaeren <n>`.
- **„Unklar“ ist leer**: Schick K6b. Als Nächstes käme
  `/bauplan-schreiben <n>`, denn es gibt nichts Unklares zu klären.

Ein Ja startet den genannten Schritt in dieser Sitzung, als Aufruf durch das
Kind. Jede andere Antwort beendet den Lauf; sag dann in einer Zeile ohne
Frage, mit welchem Befehl es später weitergeht.

---

## Was das Kind sieht

Beispiel: Das Kind tippt `/vorhaben-starten "ein Taschengeld-Rechner"`. Es
gibt schon drei Vorhaben, also wird es Vorhaben 4. Die Idee beschreibe ich
mit den Nachrichten von `idee-beschreiben` und `nachbohren`; hier stehen nur
die Nachrichten, die dieser Skill selbst schickt.

### K0: Die Regeln fehlen (keine Frage)

```text
Ich finde die Regeln für deine Vorhaben nicht.
Ohne sie lege ich lieber nichts an.
Richte zuerst die Werkstatt ein: /werkstatt-einrichten
```

### K1: Das Vorhaben gibt es schon (keine Frage)

Das Kind tippt: `/vorhaben-starten 4`

```text
Vorhaben 4 gibt es schon: der Taschengeld-Rechner.
Du findest es im Ordner .vorhaben/4-taschengeld-rechner.
Dort steht, was wir schon besprochen haben.
```

### K1b: Zu der Nummer gibt es nichts

```text
Ein Vorhaben 9 gibt es noch nicht.
Erzähl mir deine Idee in ein paar Worten.
Was möchtest du bauen?
```

### K2: Die Idee ist zu groß

```text
Deine Idee ist zu groß für ein Vorhaben.
Das ist wie ein Teig, der nicht auf ein Blech passt: Wir backen zwei Bleche nacheinander.
Heute fangen wir mit einem Teil an.

1. Der Taschengeld-Rechner (mein Vorschlag: Er ist der kleinste Teil.)
2. Das Sparbuch mit allen Einnahmen
3. Die Erinnerung am Zahltag

Welche Nummer nimmst du?
```

### K3: Eine Nummer war doppelt (keine Frage)

Ein anderer Fall als oben: Zwei Vorhaben tragen die Nummer 3, und ich nummeriere eins davon um. Das neue Vorhaben bekommt dann die Nummer 5.

```text
Zwei Vorhaben hatten dieselbe Nummer 3.
Das Vorhaben „Hund füttern“ heißt jetzt Vorhaben 4.
Sonst ändert sich nichts daran.
```

### K4: Der Kurzname (die eine Frage dazu)

```text
Dein Vorhaben bekommt die Nummer 4 und einen kurzen Namen.
Das ist wie ein Namensschild auf einer Bastelkiste: So findest du sie später wieder.

Mein Vorschlag: 4-taschengeld-rechner
Soll dein Vorhaben so heißen?
```

### K4b: Das Kind will einen anderen Namen

Das Kind schreibt: „lieber Spar-Rechner“

```text
Ich verstehe das so: Dein Vorhaben heißt 4-spar-rechner.
```

Danach geht es ohne Frage weiter.

### K5: Gespeichert (keine Frage)

```text
Ich habe dein Vorhaben gespeichert. Das ist wie ein Speicherpunkt im Spiel: Du kannst immer dorthin zurück.
Es liegt auf einem eigenen branch 4-taschengeld-rechner. Ein branch ist wie ein zweiter Spielstand: Du probierst etwas aus, und der erste bleibt heil.
```

### K6: Fertig, und es ist noch etwas unklar

```text
**Fertig mit vorhaben-starten.** Dein Vorhaben 4 ist angelegt und gespeichert.
Als Nächstes käme: Ich schreibe für jeden unklaren Punkt eine Aufgabe auf.
Sollen wir gleich weitermachen?
```

### K6b: Fertig, und nichts ist unklar

```text
**Fertig mit vorhaben-starten.** Dein Vorhaben 4 ist angelegt und gespeichert.
Als Nächstes käme der Bauplan: /bauplan-schreiben 4
Sollen wir gleich weitermachen?
```

### K7: Die Aufgaben sind aufgeschrieben

```text
**Die Aufgaben zu allem Unklaren sind aufgeschrieben.** Es ist eine Aufgabe: wie der Rechner aussieht.
Als Nächstes käme: Wir klären sie mit einem Probestück. Das ist /unklares-klaeren 4
Sollen wir gleich weitermachen?
```
