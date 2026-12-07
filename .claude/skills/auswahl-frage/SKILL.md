---
name: auswahl-frage
description: "Laden, wenn ein Gespräch eine Entscheidung des Menschen zu einem Punkt braucht, um sie als nummerierte Liste von Antworten zu stellen. Benutzt von `plan-hinweise-klaeren`, `code-hinweise-klaeren` und `unklares-klaeren`; nicht dafür gedacht, für sich aufgerufen zu werden."
---

# Auswahl-Frage

Dieser Skill hat zwei Teile:

- **Für den Agenten**: die genauen Regeln. Sie dürfen technisch sein.
- **Was das Kind sieht**: die Nachrichten, wörtlich als Beispiel. Halte dich
  an ihren Ton und ihre Länge.

---

## Für den Agenten

### Worum es geht

Ein aufrufender Skill zeigt einen Punkt nach dem anderen und braucht die
Entscheidung des Kindes. Er gibt seine eigenen Ausgänge und ihre
Reihenfolge vor. Dieser Skill legt fest, wie danach gefragt wird.

### Regeln für jede Nachricht an das Kind

- Du-Form, kurze Sätze, einfache Wörter.
- Ein Punkt pro Nachricht.
- Höchstens eine Frage, und zwar am Ende. Bei einer Auswahl ist das die
  Formel „Welche Nummer nimmst du?“. Davor steht keine weitere Frage, auch
  nicht in der Beschreibung des Punkts.
- **Höchstens eine nummerierte Liste pro Nachricht, und das ist die
  Auswahl.** Alles andere in der Nachricht steht als Aufzählung ohne
  Nummern. Grund: Das Terminal zählt zwei nummerierte Listen durch, und die
  Nummer des Kindes wird dann falsch gelesen.
- Keine Technik im Kind-Text: kein sha, kein Worktree, kein Subagent.

### Der Auswahl-Block

Beende die Nachricht zu einem Punkt mit dem **Auswahl-Block**, nach den
eigenen Teilen des Punkts (Kopf, Hinweis, warum er wichtig ist, Vorschlag):

1. Eine nummerierte Liste der Ausgänge, die für diesen Punkt gelten, in der
   festen Reihenfolge des aufrufenden Skills, jedes Mal ab 1 gezählt. Einen
   Ausgang mit einer Bedingung zeigst du nur, wenn die Bedingung erfüllt
   ist.
2. Markiere deinen Vorschlag mit `(mein Vorschlag)` und schreib in dieselbe
   Zeile, was du konkret ändern würdest. Die anderen Zeilen nennen den
   Ausgang in wenigen Wörtern.
3. Jeder Ausgang bekommt seine eigene Nummer. Leg nie zwei Ausgänge in eine
   Zeile, etwa „So lassen oder später entscheiden“.
4. Die letzte Zeile ist genau: `Welche Nummer nimmst du?`

Schließ nie mit einer Frage, in der „oder“ steht („Reparieren, so lassen
oder später?“), und zähl die Antworten nie im Fließtext auf.

### Die Antwort lesen

- Eine Nummer wählt diesen Ausgang.
- Alles andere sind die eigenen Worte des Kindes. Sag in einer Zeile, wie du
  sie verstehst („Ich verstehe das so: …“), und handle danach, solange das
  Kind nicht widerspricht.
- Schreibt das Kind eine Nummer, die es in der Liste nicht gibt, stell
  dieselbe Frage noch einmal.

### So lassen braucht einen Grund

Wenn das Kind einen Hinweis so lässt, zählt sein Grund, nicht deiner. Wählt
es „So lassen“ ohne Grund, stell eine offene Frage ohne Auswahl: „Warum
möchtest du es so lassen?“. Schreib die Antwort so auf, wie das Kind sie
gibt.

### Kein Formular

Die Entscheidung ist eine normale Chat-Nachricht. Benutze dafür kein
`ask_user` und kein anderes Formular. In einem Durchgang mit dem Kind fragst
du und wartest, auch im Autopilot-Modus.

---

## Was das Kind sieht

Beispiel: `plan-hinweise-klaeren` zeigt Hinweis 3 von 5 zum Bauplan des
Vorhabens „Taschengeld-Rechner“.

### A1: Ein Punkt mit Auswahl

```text
Hinweis 3 von 5: Im Bauplan fehlt, was bei einem leeren Feld passiert.

Dann weiß der Rechner nicht, womit er rechnen soll.

- Das betrifft nur das Feld für das Taschengeld.
- Der Rest des Bauplans passt.

1. Jetzt reparieren (mein Vorschlag: Ich schreibe in den Bauplan, dass ein leeres Feld 0 Euro bedeutet.)
2. Als Aufgabe aufschreiben
3. So lassen
4. Später entscheiden

Welche Nummer nimmst du?
```

### A2: Das Kind antwortet mit eigenen Worten

Das Kind schreibt: „reparieren, aber dann soll eine Meldung kommen“

```text
Ich verstehe das so: Ich repariere Hinweis 3, und bei einem leeren Feld kommt eine Meldung.
```

Danach geht es ohne Frage weiter.

### A3: Die Nummer gibt es nicht

Das Kind schreibt: „7“

```text
Die Nummer 7 gibt es hier nicht.

1. Jetzt reparieren (mein Vorschlag: Ich schreibe in den Bauplan, dass ein leeres Feld 0 Euro bedeutet.)
2. Als Aufgabe aufschreiben
3. So lassen
4. Später entscheiden

Welche Nummer nimmst du?
```

### A4: So lassen ohne Grund

Das Kind schreibt: „3“

```text
Gut, Hinweis 3 bleibt so.
Warum möchtest du es so lassen?
```
