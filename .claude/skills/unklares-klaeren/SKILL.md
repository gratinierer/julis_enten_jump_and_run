---
name: unklares-klaeren
description: "Klärt die unklaren Punkte in der Idee eines Vorhabens mit Probestücken (Skizze, Daten-Skizze, Probebau, Nachschlagen), bevor der Bauplan geschrieben wird. Nur benutzen, wenn der Mensch darum bittet, die unklaren Punkte eines Vorhabens zu klären, oder `unklares-klaeren` aufruft; nie ungefragt starten, etwa wenn offene Fragen nur nebenbei erwähnt werden."
---

# Unklares klären

Dieser Skill hat zwei Teile:

- **Für den Agenten**: die genauen Regeln. Sie dürfen technisch sein.
- **Was das Kind sieht**: die Nachrichten, wörtlich als Beispiel. Halte dich
  an ihren Ton und ihre Länge.

---

## Für den Agenten

### Worum es geht

Jeder Punkt unter **Unklar:** in der `## Idee` in `vorhaben.md` ist schon
eine Aufgabe unter `.vorhaben/<vorhaben>/aufgaben/`, mit einer Kopfzeile
`Art:` und dem Probestück, das sie braucht (siehe `idee-beschreiben`). Dieser
Skill baut die Probestücke und holt die Entscheidung des Menschen dazu. So
wird der Bauplan aus Antworten geschrieben, nicht aus Vermutungen. Vor diesem
Skill steht keine Prüfung: Idee und Probestücke sind billig. Sie bestätigen
sich durch ihre Antworten und die Korrekturen des Menschen. Geprüft wird der
Bauplan.

Argument: das Vorhaben (Nummer, Ordnername oder Pfad). Passt es auf kein
Vorhaben oder auf mehrere, frag mit Nachricht K0b nach. Rate nie.

Regeln zur Ablage stehen in `docs/regeln/vorhaben-ablage.md`, Abschnitte
„Aufgaben mit `Art:`“, „Wartet auf“ und „Worktrees“. Was dort steht, gilt.

### Regeln für jede Nachricht an das Kind

1. **Ein Punkt pro Nachricht.** Eine Aufgabe, und davon eine offene Wahl.
   Nie zwei Aufgaben in einer Nachricht. Kein Überblick vorweg außer K1.
2. **Höchstens eine Frage, am Ende**, wenn du auf das Kind wartest. Kein
   „oder“ in der Frage. Bei einer Auswahl gilt der Skill `auswahl-frage`: Die
   Formel „Welche Nummer nimmst du?“ ist dann die einzige Frage. Die Wahl
   selbst steht davor als Satz, nicht als Frage. Wartest du nicht, steht
   keine Frage da.
3. **Kurz.** „du“, Sätze mit höchstens etwa 12 Wörtern, ein Gedanke pro Satz.
   Höchstens etwa 8 Zeilen Text, dazu das Probestück selbst. Du sprichst
   von dir als „ich“. Was Helfer-Agenten herausfinden, erzählst du als
   „meine Helfer“; sie sprechen nie selbst mit dem Kind.
4. **Ein Bild beim ersten Mal.** Das Bild vom Probe-Muffin steht in K1. In
   späteren Nachrichten nicht wiederholen.
5. **Keine Technik im Kind-Text.** Kein sha, kein Worktree, kein Subagent,
   kein `Art:`, kein `In Arbeit:`, keine Dateipfade außer dem einen in K6.
   Die Git-Wörter `commit` und `branch` nur mit ihrer Erklärung
   („Speicherpunkt im Spiel“, „zweiter Spielstand“), beim ersten Mal.
6. **Feste Wörter**: Vorhaben, Idee, Probestück, Skizze, Bauplan, Aufgabe,
   Entscheidung.

### 1. Bauen

1. Nimm jede offene Aufgabe an der Front: eine Datei in `aufgaben/` (nicht
   in `fertig/`) mit einer Kopfzeile `Art:`, die auf nichts mehr wartet
   (jede Aufgabe aus `Wartet auf:` liegt in `fertig/`) und nicht in Arbeit
   ist (kein `In Arbeit: ja`). Genaues steht in
   `docs/regeln/vorhaben-ablage.md`, Abschnitt „Aufgaben mit `Art:`“.
   Gibt es keine, schick K0 und hör auf.
2. Schick K1. Dann setz bei jeder Aufgabe `In Arbeit: ja` in die Kopfzeilen
   und speichere, bevor du arbeitest. Starte für jede Aufgabe **einen
   Helfer-Agenten** (Subagent) mit dem Auftrag aus der Rollen-Liste (unten),
   passend zum Probestück, das die Aufgabe nennt. Unabhängige Aufgaben
   laufen parallel.
3. Jeder Helfer-Agent schreibt sein Probestück nach
   `probestuecke/<NN>-<kurzname>/` im Ordner des Vorhabens (siehe
   „Ergebnisse“) und meldet, wo es liegt.

Aufgaben mit `Art: nachschlagen` werden hier geklärt: Schreib die
`## Antwort` mit Verweis auf das Probestück und leg die Aufgabe ab (siehe
„Ergebnisse“). Das Kind wird dazu nichts gefragt. Aufgaben mit
`Art: ausprobieren` bleiben in Arbeit, mit verlinktem Probestück, bis
Schritt 2.

### 2. Entscheiden lassen

Zeig dem Kind jede Aufgabe mit `Art: ausprobieren` einzeln, in der
Reihenfolge der Nummern.

1. Lies aus dem Probestück die **offenen Wahlen** (die Liste „Offene
   Entscheidungen“ des Probestücks). Jede Wahl ist eine eigene Nachricht.
2. Die erste Nachricht zu einer Aufgabe ist K2: was unklar war, in einem
   Satz, wie man das Probestück anschaut, und die erste Wahl. So schaut man
   es an:
   - Skizze oder Diagramm: im Chat zeigen (Text oder mermaid);
   - Probebau mit Logik: eine HTML-Datei zum Doppelklicken, Pfad nennen;
   - Probebau mit Bildschirm: ein Startbefehl im Worktree des Probebaus,
     etwa `pnpm probe-<n>-<NN>`.
3. Jede weitere Wahl derselben Aufgabe ist K3: nur die Wahl, ohne das
   Probestück noch einmal.
4. Hat das Probestück keine offenen Wahlen, lass das Kind mit K2b sagen, ob
   es so passt.
5. Jede Wahl stellst du mit dem Skill `auswahl-frage` (lade ihn mit dem
   Skill-Tool). Dein Vorschlag steht als Nummer 1 mit `(mein Vorschlag)`.
   Die Wahl steht davor als Satz („Ich brauche deine Entscheidung, wo der
   Knopf hinkommt.“), damit „Welche Nummer nimmst du?“ die einzige Frage
   bleibt.
6. Antwortet das Kind nicht mit einer Nummer, schreib in einer Zeile, wie du
   es verstehst (K4), und mach damit weiter, solange das Kind nicht
   widerspricht.
7. Nach der letzten Wahl einer Aufgabe: Schreib die `## Antwort` (alle
   Entscheidungen und den Link zum Probestück), leg die Aufgabe ab und
   schick K5. K5 hat keine Frage; die nächste Nachricht ist K2 zur nächsten
   Aufgabe.

Eine Entscheidung zählt nur, wenn das Kind sie getroffen hat. Es gibt hier
keine Entscheidung durch den Agenten allein. Eine Aufgabe mit
`Art: ausprobieren` ohne Entscheidung des Kindes bleibt in `aufgaben/` und
in Arbeit.

### Rollen-Liste

Die Aufträge sind fest und stehen hier. Passt keine Rolle, gilt der freie
Auftrag. Die Probestücke selbst schreiben die Helfer-Agenten **in einfacher
Sprache** für das Kind, auf Deutsch, mit einer kurzen Liste „Offene
Entscheidungen“, jede mit Vorschlag.

- **Skizze**: Du bist Designer für Bildschirme. Beantworte die Frage der
  Aufgabe mit einer einfachen Skizze des Bildschirms oder Ablaufs: Aufbau,
  was darauf zu sehen ist, die wichtigen Zustände (leer, Fehler, voll).
  Schreib sie als Text, ASCII-Skizze oder mermaid-Quelltext, dazu eine
  kurze Liste der offenen Entscheidungen. Nimm nur, was in der Aufgabe und
  in `vorhaben.md` steht; erfinde keine Anforderungen.
- **Daten-Skizze**: Du skizzierst Daten. Beantworte die Frage der Aufgabe
  mit den Dingen, ihren wichtigsten Feldern und wie sie zusammenhängen (wie
  viele zu wie vielen), und was jede Wahl kostet. Schreib es als Text:
  mermaid-ER-Diagramm plus eine kurze Tabelle der Vor- und Nachteile. Lies
  zuerst, was es schon gibt, und erweitere es; bau nicht um, was das
  Vorhaben nicht anfasst.
- **Probebau**: Gib ab an den Skill `probestueck-bauen`. Dort steht, was ein
  Probebau ist, mit Worktree, branch, Festhalten und der Regel zum Pushen
  (Regel 6 dort). Probebauten laufen einzeln nacheinander, weil jeder baut;
  nur Skizze und Daten-Skizze dürfen parallel laufen.
- **frei**: Die Aufgabe nennt ein Sonderstück, das keine der drei Rollen
  liefert. Bau genau das, als Text, innerhalb der Frage der Aufgabe. Ist
  das Sonderstück etwas zum Nachlesen (Doku, Quellen, Fakten), gib ab an
  den Skill `nachschlagen`, mit `probestuecke/<NN>-<kurzname>/` als Ablage.

**Text bleibt Text.** Muss eine Skizze, Daten-Skizze oder ein freies
Probestück laufen oder Dateien mitbringen, ist es ein **Probebau**: gleiche
Aufgabe, der Probebau-Auftrag, ein Worktree, ein `probe/`-branch und der
Verweis in der `README.md`. Stell dann die Kopfzeile auf
`Art: ausprobieren` (und `Wer: mensch`), damit Schritt 2 und das Festhalten
des Probebaus gelten, auch für eine umgestufte Aufgabe mit
`Art: nachschlagen`.

### Ergebnisse

- **Probestück**: `probestuecke/<NN>-<kurzname>/` im Ordner des Vorhabens,
  ein Unterordner pro Probestück, nie lose Dateien in `probestuecke/`. Auch
  eine reine Text-Skizze liegt dort als Datei.
- **Nur Text.** Committe unter `probestuecke/` nur Textdateien; nichts
  Binäres, nichts Erzeugtes, auch nicht beim freien Auftrag. Ein Diagramm
  wird als Quelltext committet und erst beim Anschauen gezeichnet. Was
  nicht Text sein kann, ist ein Probebau: Verweise auf seinen branch.
- **Probebau**: Sein Code bleibt auf seinem branch
  `probe/<n>-<NN>-<kurzname>` und kommt nie nach `probestuecke/`. Sein
  Unterordner hat eine `README.md` mit branch, Frage und Entscheidung; das
  ist der Verweis, den Regel 6 von `probestueck-bauen` verlangt.
- **Entscheidung**: die `## Antwort` in der Aufgabe, mit Link zum
  Probestück.
- **Folge für die Idee**: Ändert eine Antwort, was zum Vorhaben gehört (Was
  es berührt, Drin, Nicht drin), bekommt die `## Antwort` eine Zeile
  `Folge fuer die Idee: <was sich ändert>`. Dieser Skill ändert
  `vorhaben.md` nie; `bauplan-schreiben` übernimmt die Zeile in den
  Bauplan.
- **Klären** (Abschnitt „Aufgaben mit `Art:`“ der Ablage): Nach der
  `## Antwort` die Aufgabe nach `aufgaben/fertig/` verschieben (die Zeile
  `Wer:` fällt dabei weg, siehe „Abschluss einer Aufgabe und eines
  Vorhabens“), sonst nimmt Schritt 1 sie wieder und `Wartet auf:` zählt sie
  noch. Dann in `landkarte.md` unter `## Bisher entschieden` eine Zeile mit
  dem Kern und dem Link anhängen (die Landkarte legt `idee-beschreiben`
  an).

### Fertig, wenn

- jede Aufgabe an der Front in Arbeit ist und einen Helfer-Agenten bekam;
- jede Aufgabe mit `Art: nachschlagen` beantwortet ist und in
  `aufgaben/fertig/` liegt;
- jede Aufgabe mit `Art: ausprobieren` entweder eine Entscheidung des
  Kindes in der `## Antwort` hat und in `aufgaben/fertig/` liegt, oder noch
  in Arbeit ist, mit verlinktem Probestück;
- `probestuecke/` nur Textdateien enthält, ein Unterordner pro Probestück;
- kein Worktree übrig ist und nichts gepusht wurde, außer das Kind hat
  darum gebeten.

### Speichern

Committe nach `docs/regeln/commit-regeln.md`: Der Betreff endet mit
`(#<n>)`, der Nummer des Vorhabens, du stagst nur die Pfade, die du
geändert hast, einzeln mit Namen, und der letzte Absatz trägt den Trailer
`Assisted-by: AI`. Einen Skill zu starten, der selbst committet, ist die
Bitte um diese Commits (siehe „Speichern ohne Rückfrage“ dort). Push nie.

### Abschluss

Am Ende, ohne Bericht-Datei, in dieser Reihenfolge, jedes als eigene
Nachricht:

1. **K6, der Rückblick**: eine Zeile pro Aufgabe, die dieser Lauf angefasst
   hat: Nummer, die Frage in Kurzform, die Antwort in Kurzform, Stand
   (geklärt, wartet auf dich, wartet auf etwas anderes). Aufgaben aus
   früheren Läufen stehen nicht darin; dafür gibt es die Landkarte. Keine
   Tabelle, keine Markdown-Links, keine Emojis. Danach jede
   `Folge fuer die Idee` in einem Satz. Zum Schluss der Pfad von
   `landkarte.md` als Code. K6 hat nie eine Frage.
2. **K7, Funde für woanders**: pro Fund, der in ein anderes Vorhaben
   gehört, eine eigene Nachricht mit einer Frage: aufschreiben als Aufgabe
   in diesem Vorhaben? Bei einem Ja legst du sie dort nach der Ablage an.
3. **K8 „weiter?“**: Ist keine Aufgabe mit `Art:` mehr offen, biete
   `bauplan-schreiben` an. Ein Ja startet ihn in dieser Sitzung als Aufruf
   des Kindes; alles andere beendet den Lauf. Ist noch eine offen, schick
   K8b ohne Frage: Es sagt, welche, und der Lauf endet dort.

Braucht: die Aufgaben zu allem Unklaren, angelegt von `idee-beschreiben`.
Ist keine offen in `aufgaben/`, sag das mit K0 und hör auf, ohne Frage.
Danach: `/bauplan-schreiben`, sobald keine Aufgabe mit `Art:` mehr offen
ist.

---

## Was das Kind sieht

Beispiel: Vorhaben `4-taschengeld-rechner` mit zwei unklaren Punkten.
Aufgabe 01 ist eine Skizze (`ausprobieren`), Aufgabe 02 ist Nachschlagen.

### K0: Nichts ist unklar (keine Frage)

```text
In deinem Vorhaben „Taschengeld-Rechner“ ist nichts mehr unklar.
Hier gibt es für mich nichts zu tun.
```

### K0b: Welches Vorhaben

```text
Ich habe zwei Vorhaben gefunden, die passen könnten.

1. 4-taschengeld-rechner
2. 5-taschenlampe

Welche Nummer nimmst du?
```

### K1: Ich fange an (keine Frage)

```text
Im Vorhaben „Taschengeld-Rechner“ sind noch 2 Dinge unklar.
Für jedes baue ich ein kleines Probestück.
Das ist wie ein Probe-Muffin, bevor du den ganzen Kuchen backst.
Das dauert einen Moment.
```

### K2: Erstes Probestück, erste Wahl

```text
Punkt 1 von 1 zum Anschauen: wie der Rechner aussieht.

Hier ist meine Skizze:

  +-----------------------------+
  |  Taschengeld pro Woche:     |
  |  [   5 Euro   ]             |
  |                             |
  |  Nach 10 Wochen hast du:    |
  |  50 Euro                    |
  |                             |
  |        [ Ausrechnen ]       |
  +-----------------------------+

Zwei Dinge musst du entscheiden. Das erste ist der Platz für den Knopf „Ausrechnen“.

1. Unten (mein Vorschlag: Dort sucht man ihn, wenn man fertig getippt hat.)
2. Oben
3. Kein Knopf, der Rechner rechnet beim Tippen

Welche Nummer nimmst du?
```

### K2b: Probestück ohne offene Wahl

```text
Punkt 1 von 1 zum Anschauen: wie der Rechner aussieht.

Hier ist meine Skizze:
  ...

1. Passt so (mein Vorschlag)
2. Passt nicht, ich sage dir, was anders sein soll

Welche Nummer nimmst du?
```

### K3: Nächste Wahl zum selben Probestück

```text
Noch eine Sache zur Skizze, Wahl 2 von 2: ob der Rechner auch Cent zeigt.

1. Nur ganze Euro (mein Vorschlag: Das ist leichter zu lesen.)
2. Mit Cent

Welche Nummer nimmst du?
```

### K4: Das Kind antwortet mit eigenen Worten

Das Kind schreibt: „unten, aber in grün“

```text
Ich verstehe das so: Der Knopf kommt nach unten und wird grün.
```

Danach geht es ohne Frage mit der nächsten Wahl (K3) weiter.

### K5: Ein Punkt ist fertig (keine Frage)

```text
Danke! Ich habe aufgeschrieben: Knopf unten und grün, nur ganze Euro.
```

### K6: Rückblick (keine Frage)

```text
Das haben wir heute geklärt:

- 01 Wie der Rechner aussieht: Knopf unten und grün, nur ganze Euro. Geklärt.
- 02 Wie viel Zinsen eine Bank gibt: Meine Helfer haben nachgeschlagen, etwa 1 bis 3 Prozent im Jahr. Geklärt.

Eine Sache ändert deine Idee: Der Rechner zeigt jetzt auch Zinsen.

Alles steht in der Landkarte: `.vorhaben/4-taschengeld-rechner/landkarte.md`
```

### K7: Ein Fund gehört woanders hin

```text
Beim Nachschlagen haben meine Helfer etwas gefunden, das nicht hierher gehört.
Im Vorhaben „Taschenlampe“ fehlt noch, wie hell sie sein soll.
Soll ich das als Aufgabe für „Taschenlampe“ aufschreiben?
```

### K8: Weiter

```text
**Fertig mit unklares-klaeren.** Nichts ist mehr unklar.
Als Nächstes käme der Bauplan: /bauplan-schreiben 4
Das ist wie die Anleitung bei einem Lego-Set: Darin steht genau, was gebaut wird.
Sollen wir gleich weitermachen?
```

### K8b: Es ist noch etwas offen (keine Frage)

```text
Punkt 01 wartet noch auf deine Entscheidung.
Wenn du so weit bist, schreib: /unklares-klaeren 4
```
