---
name: in-aufgaben-teilen
description: "Teilt den Bauplan eines Vorhabens in nummerierte Aufgaben, jede ein dünner, ganzer Durchstich, mit `Wer:` und `Wartet auf:`, eine Datei pro Aufgabe. Den Zuschnitt entscheidet der Agent selbst und zeigt ihn danach. Nur benutzen, wenn der Mensch darum bittet, einen Bauplan in Aufgaben zu teilen, oder `in-aufgaben-teilen` aufruft; nie ungefragt starten, etwa bevor der Bauplan steht."
---

# In Aufgaben teilen

Dieser Skill hat zwei Teile:

- **Für den Agenten**: die genauen Regeln. Sie dürfen technisch sein.
- **Was das Kind sieht**: die Nachrichten, wörtlich als Beispiel. Halte dich
  an ihren Ton und ihre Länge.

---

## Für den Agenten

### Worum es geht

Du teilst den Bauplan eines Vorhabens in **Aufgaben**: dünne, senkrechte
Scheiben (Durchstiche), von denen jede sagt, auf welche anderen Aufgaben sie
**wartet**.

Regeln zur Ablage stehen in `docs/regeln/vorhaben-ablage.md`, Abschnitte
„Konventionen“, „Wartet auf“ und „Abschluss einer Aufgabe und eines
Vorhabens“. Was dort steht, gilt. Die Werte für `Wer:` stehen dort auch:
`Wer: agent` und `Wer: mensch`.

**Den Zuschnitt entscheidest du immer selbst**: wie groß jede Aufgabe ist,
in welcher Reihenfolge sie kommen und worauf jede wartet. Du legst die
Aufteilung dem Kind **nicht** zur Abstimmung vor und stellst dazu keine
Frage. Du zeigst sie erst danach, in einer Nachricht ohne Frage (K3). Das ist
eine feste Vorgabe dieser Werkstatt.

### Regeln für jede Nachricht an das Kind

- Du-Form, kurze Sätze, einfache Wörter. Du sprichst von dir als „ich“.
- Ein Punkt pro Nachricht. Höchstens eine Frage, am Ende, ohne „oder“.
  Nachrichten, die auf nichts warten, haben keine Frage.
- Bei einer Auswahl gilt der Skill `auswahl-frage`: Die Wahl steht davor als
  Satz, und „Welche Nummer nimmst du?“ ist die einzige Frage.
- Ein Bild nur beim ersten Mal: Das Bild von der Torte steht nur in K3.
- Die Aufgaben in K3 stehen als Aufzählung ohne Nummern-Liste: Jede Zeile
  beginnt mit `- ` und der Nummer der Aufgabe. So bleibt die Auswahl in K4
  die einzige nummerierte Liste, auch wenn das Terminal beide zusammen
  anzeigt.
- Keine Technik im Kind-Text: kein `Wer:`, kein `Wartet auf:`, kein
  Frontier, kein sha. In K3 sagst du „kommt nach 05“ statt „wartet auf 05“.

### 1. Zusammentragen

Arbeite mit dem, was schon im Gespräch steht. Nennt das Kind ein Vorhaben
(Nummer, Ordnername oder Pfad), lies seine Dateien, nach der Sperre unten.
Passt das Argument auf kein Vorhaben oder auf mehrere, frag mit K0 nach.
Rate nie. Gibt es zu der Idee noch kein Vorhaben, bitte das Kind, mit
`/vorhaben-starten "<idee>"` zu beginnen (K0b), und hör auf: Aufgaben gehören
immer in ein Vorhaben.

**Sperre: der Bauplan.** Prüf `.vorhaben/<vorhaben>/bauplan.md`. Fehlt die
Datei oder ist sie leer (so wie die Ablage „leer“ festlegt: nichts außer
Leerraum), **halt an** und frag (K1): Sag, was davon zutrifft, dass
`/bauplan-schreiben` ihn schreibt, und frag mit einer Auswahl, ob du trotzdem
ohne Bauplan teilen sollst. Mach nur weiter, wenn das Kind ausdrücklich
„trotzdem“ wählt. Dann arbeitest du mit dem Gespräch und `vorhaben.md`, und
liest nie einen fehlenden Bauplan. Die Sperre prüft nur den Bauplan, nicht
offene Aufgaben mit `Art:` (die sperrt `bauplan-schreiben`).

### 2. Den Code ansehen (wenn nötig)

Hast du den Code noch nicht angesehen, tu es jetzt, damit du weißt, wie er
gerade aussieht.

Such nach Stellen, an denen ein Umbau vorweg das Bauen leichter macht:
„Mach die Änderung leicht, dann mach die leichte Änderung.“

### 3. Die Scheiben schneiden

Teil die Arbeit in **Durchstiche**: Aufgaben, die wie ein Leuchtspur-Schuss
einmal ganz durchgehen.

<regeln-fuer-scheiben>

- Jede Scheibe geht schmal, aber GANZ durch jede Schicht (Daten,
  Schnittstelle, Bildschirm, Tests): senkrecht, NICHT waagerecht eine
  Schicht allein.
- Eine fertige Scheibe lässt sich für sich allein zeigen oder prüfen.
- Jede Scheibe ist so klein, dass sie in ein frisches Kontextfenster passt.
- Ein Umbau vorweg kommt zuerst.

</regeln-fuer-scheiben>

Gib jeder Aufgabe ihre **Abhängigkeiten**: die anderen Aufgaben, die fertig
sein müssen, bevor sie anfangen kann. Eine Aufgabe, die auf nichts wartet,
kann sofort anfangen.

**Ein breiter Umbau ist die Ausnahme vom senkrechten Schneiden.** Ein
breiter Umbau ist eine einzige mechanische Änderung (eine Spalte umbenennen,
den Typ eines geteilten Namens ändern), deren Reichweite durch den ganzen
Code geht: Eine Änderung bricht tausend Aufrufstellen zugleich, und keine
senkrechte Scheibe bleibt grün. Zwing ihn nicht in einen Durchstich, sondern
teil ihn in **Erweitern, Umziehen, Zurückbauen**. Zuerst erweitern: die neue
Form neben der alten anlegen, so dass nichts bricht. Dann die Aufrufstellen
in Stapeln umziehen, so groß, wie die Reichweite es erlaubt (pro Paket, pro
Ordner), jeder Stapel eine eigene Aufgabe, die auf das Erweitern wartet; die
Prüfung bleibt von Stapel zu Stapel grün, weil die alte Form noch da ist.
Zum Schluss zurückbauen: die alte Form löschen, wenn kein Aufruf sie mehr
braucht, in einer Aufgabe, die auf jeden Umzugs-Stapel wartet. Bleiben auch
die Stapel allein nicht grün, behalte die Reihenfolge, lass sie aber einen
gemeinsamen branch teilen, auf den eine letzte Aufgabe „zusammenführen und
prüfen“ wartet; grün wird erst dort versprochen.

Gib jeder Aufgabe ihr `Wer:`: `Wer: agent`, wenn ein Agent sie allein
erledigen kann (der Normalfall, denn Durchstiche sind so geschnitten), und
`Wer: mensch`, wenn sie den Menschen braucht, etwa für eine Entscheidung
oder einen Handgriff, den kein Agent machen kann.

Den Zuschnitt fragst du nicht ab (siehe „Worum es geht“). Prüf ihn selbst
gegen diese Fragen, bevor du schreibst:

- Ist jede Aufgabe weder zu grob noch zu fein?
- Wartet jede Aufgabe nur auf Aufgaben, die sie wirklich aufhalten?
- Sollten zwei Aufgaben eine werden, oder eine zwei?

### 4. Die Aufgaben anlegen

Schreib eine Datei pro Aufgabe nach
`.vorhaben/<vorhaben>/aufgaben/<NN>-<kurzname>.md`, wie die Ablage sie
festlegt, nie eine gemeinsame Datei für alle.

- **Reihenfolge**: nach Abhängigkeiten, wer aufhält, kommt zuerst. Für eine
  reine Kette heißt das von oben nach unten.
- **Nummern**: nach der höchsten Nummer in `aufgaben/` **und**
  `aufgaben/fertig/`, so dass die Nummer einer abgeschlossenen Aufgabe nie
  wieder vergeben wird. Zwei Stellen, mit führender Null.
- **Kopfzeilen**: `Wer: agent` oder `Wer: mensch`, und eine Zeile
  `Wartet auf: NN, NN` für jede Aufgabe, die auf andere wartet. Eine Aufgabe
  aus einem anderen Vorhaben heißt `<vorhaben>#<NN>`, siehe „Wartet auf“ in
  der Ablage. Jede Abhängigkeit steht in dieser Zeile, nie nur im Text.
- Diese Aufgaben haben **keine** Zeile `Art:`: Sie sind Aufgaben zum Bauen
  und gehören `/bauen`.

<aufgaben-vorlage>

```markdown
# NN: <Titel der Aufgabe>

Wer: agent
Wartet auf: NN, NN (weglassen, wenn die Aufgabe auf nichts wartet)

## Was gebaut wird

Das Verhalten, das diese Aufgabe von Anfang bis Ende zum Laufen bringt, aus
der Sicht des Menschen, keine Liste Schicht für Schicht.

## Abnahme

- [ ] Kriterium 1
- [ ] Kriterium 2
```

</aufgaben-vorlage>

Schreib keine genauen Dateipfade und keinen Code in die Aufgaben: Sie
veralten schnell. Ausnahme: Hat ein Probestück ein Stück Code ergeben, das
eine Entscheidung genauer festhält als Worte (ein Zustandsautomat, ein
Datenschema, die Form eines Typs), setz es ein und schreib kurz dazu, dass
es aus einem Probestück stammt. Kürz es auf das, was die Entscheidung trägt;
kein lauffähiges Beispiel, nur das Wichtige.

Die nächsten freien Aufgaben (die Frontier) sind die, deren Abhängigkeiten
alle in `aufgaben/fertig/` liegen. Bei einer reinen Kette ist das immer die
oberste.

Ändere `vorhaben.md` und `bauplan.md` nicht, und schließ keine Aufgabe ab.

### Speichern

Speichere die neuen Aufgaben ohne zu fragen nach „Speichern ohne
Rückfrage“ in `docs/regeln/commit-regeln.md`, auf dem branch des
Vorhabens: nur die Dateien, die du angelegt hast, einzeln mit Namen,
Betreff `Bauplan von Vorhaben <n> in Aufgaben teilen (#<n>)`, im letzten
Absatz `Assisted-by: AI`. K3 sagt dem Kind, dass sie gespeichert sind.
Push nie.

### Ende

Braucht: `bauplan.md` des Vorhabens, von `/bauplan-schreiben`. Danach:
`/plan-pruefen`.

Schick zum Schluss zwei Nachrichten:

1. **K3, die Aufteilung**, ohne Frage: eine Zeile pro neuer Aufgabe, als
   Aufzählung ohne Nummern-Liste: Nummer, Titel in Kurzform, und wonach sie
   kommt („kommt nach 05“), oder „kann gleich anfangen“. Aufgaben mit
   `Wer: mensch` bekommen den Zusatz „dafür brauche ich dich“. Zum Schluss
   der Pfad des Ordners `aufgaben/` als Code.
2. **K4, das Angebot**: „**Fertig mit in-aufgaben-teilen.** Als Nächstes käme
   die Prüfung des Plans.“ und die zwei Wege als Auswahl (Skill
   `auswahl-frage`), jeder mit dem Aufruf, den seine Nummer startet:
   1. `/plan-pruefen <vorhaben> allein 3` (mein Vorschlag): prüft und
      repariert die Hinweise bis zu drei Runden lang, speichert dabei und
      fragt das Kind nur, was es selbst entscheiden muss;
   2. `/plan-pruefen <vorhaben>`: eine Prüfung.

   Dazu eine dritte Nummer „Jetzt nicht“. Nummer 1 oder ein einfaches Ja
   startet den ersten Weg, Nummer 2 den zweiten, in dieser Sitzung als
   Aufruf des Kindes. Jede andere Antwort beendet den Lauf.

---

## Was das Kind sieht

Beispiel: Vorhaben `4-taschengeld-rechner`. Aufgabe 01 (wie der Rechner
aussieht) liegt schon in `aufgaben/fertig/`, also beginnen die neuen
Aufgaben bei 02.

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

### K1: Es gibt noch keinen Bauplan

```text
Im Vorhaben „Taschengeld-Rechner“ gibt es noch keinen Bauplan.
Ohne Bauplan weiß ich nicht genau, was gebaut wird.
Den Bauplan schreibt: /bauplan-schreiben 4

1. Ich höre hier auf, du schreibst zuerst den Bauplan (mein Vorschlag)
2. Ich teile trotzdem, nur mit deiner Idee

Welche Nummer nimmst du?
```

### K2: Ich fange an (keine Frage)

```text
Ich teile jetzt den Bauplan in kleine Aufgaben.
Das dauert einen Moment.
```

### K3: So habe ich geteilt (mit Bild, keine Frage)

```text
Ich habe den Bauplan in 3 Aufgaben geteilt.
Jede ist wie ein Stück Torte: Es geht von oben bis unten durch alle Schichten.
So kann man jedes Stück für sich probieren.

- 02 Taschengeld eintippen und Wochen anzeigen. Kann gleich anfangen.
- 03 Auch mit Cent rechnen. Kommt nach 02.
- 04 Die Zinsen dazurechnen. Kommt nach 02.

Ich habe sie gespeichert. Das ist wie ein Speicherpunkt im Spiel: Du kannst immer dorthin zurück.
Du findest sie hier: `.vorhaben/4-taschengeld-rechner/aufgaben/`
```

### K4: Weiter

```text
**Fertig mit in-aufgaben-teilen.** Als Nächstes käme die Prüfung des Plans.
Ein anderer Prüfer liest ihn, bevor gebaut wird.

1. /plan-pruefen 4 allein 3 (mein Vorschlag: Er prüft und repariert bis zu dreimal. Dich fragt er nur, was du entscheiden musst.)
2. /plan-pruefen 4 (eine Prüfung)
3. Jetzt nicht

Welche Nummer nimmst du?
```
