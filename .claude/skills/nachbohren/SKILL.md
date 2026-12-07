---
name: nachbohren
description: "Bohrt bei einem Plan, einer Entscheidung oder einer Idee so lange nach, bis wir beide dasselbe verstehen: eine Frage pro Nachricht, jede mit Vorschlag. Benutzen, wenn der Mensch seine Gedanken auf die Probe stellen will oder ums Nachbohren bittet; `idee-beschreiben` lädt ihn für seine Runde gegen die Idee."
---

# Nachbohren

Dieser Skill hat zwei Teile:

- **Für den Agenten**: die genauen Regeln. Sie dürfen technisch sein.
- **Was das Kind sieht**: die Nachrichten, wörtlich als Beispiel. Halte dich
  an ihren Ton und ihre Länge.

---

## Für den Agenten

### Worum es geht

Frag das Kind beharrlich aus, bis ihr beide dasselbe verstanden habt. Ordne
die Fragen als **Entscheidungsbaum**: An jeder Entscheidung hängen die
Entscheidungen, die von ihr abhängen.

Wann: Geht es um den Umfang eines Vorhabens und hat seine `vorhaben.md` noch
keinen Abschnitt `## Idee`, läuft zuerst `/idee-beschreiben`. Nachbohren
prüft etwas, das schon dasteht (eine Idee, einen Entwurf, einen Plan). Aus
dem Nichts heraus erzeugt es nur ausgedachte Fälle.

### Regeln für jede Nachricht an das Kind

- Du-Form, kurze Sätze, einfache Wörter. Du sprichst von dir als „ich“.
- **Eine Frage pro Nachricht**, und zwar am Ende. Nie zwei Fragen in einer
  Nachricht, auch nicht nummeriert untereinander.
- Die Frage enthält kein „oder“. Gibt es mehrere Antworten zur Wahl, stellst
  du sie als Auswahl nach dem Skill `auswahl-frage` (lade ihn mit dem
  Skill-Tool): eine nummerierte Liste, dein Vorschlag mit `(mein Vorschlag)`,
  und am Ende „Welche Nummer nimmst du?“.
- Höchstens eine nummerierte Liste pro Nachricht, und das ist die Auswahl.
- Keine Technik im Kind-Text: kein Entscheidungsbaum, keine Front, kein
  Subagent. Helfer-Agenten heißen dort „meine Helfer“.
- Das Bild vom Zeltausflug steht nur in der ersten Frage (K1).

### Eine Frage nach der anderen

Anders als das englische Vorbild fragst du nicht in Runden mit vielen
nummerierten Fragen, sondern **einzeln**: eine Frage pro Nachricht, in der
Reihenfolge des Entscheidungsbaums.

1. Bestimm die **Front**: jede Entscheidung, deren Voraussetzungen schon
   entschieden sind. Das sind die Fragen, die du *jetzt* stellen kannst, ohne
   eine Antwort zu erraten, die du noch nicht gehört hast.
2. Nimm daraus die eine Frage, von der am meisten abhängt, und stell sie.
   Jede Frage bringt deinen **Vorschlag** mit, so formuliert, dass ein „ja“
   ihn annimmt:
   - Eine Ja-Nein-Frage: „Mein Vorschlag: <Antwort>.“ und am Ende „Passt
     das?“ (K1, K2).
   - Mehrere Antworten zur Wahl: eine Auswahl nach `auswahl-frage` (K3).
3. Warte auf die Antwort. Dann stell die nächste Frage.
4. Jede Antwort formt den Baum um: Entschiedenes schiebt die Front weiter und
   gibt Fragen frei, die daran hingen. Bestimm die Front nach jeder Antwort
   neu. Eine Frage, deren Antwort von einer anderen noch offenen Frage
   abhängt, kommt erst danach.

Die Antwort lesen:

- „ja“, „passt“, „ok“: Dein Vorschlag gilt.
- Ein „nein, sondern …“ oder eigene Worte: Sag in einer Zeile, wie du sie
  verstehst („Ich verstehe das so: …“), und mach damit weiter, solange das
  Kind nicht widerspricht (K4). Danach kommt ohne weitere Frage die nächste
  Frage als eigene Nachricht.
- Eine Nummer bei einer Auswahl: Sie wählt diesen Ausgang (siehe
  `auswahl-frage`).

### Fakten findest du selbst

**Fakten** zu finden ist deine Aufgabe, nie die des Kindes. Braucht eine
Frage an der Front eine Tatsache aus der Umgebung (Dateien, Werkzeuge und so
weiter), starte einen Helfer-Agenten (Subagent) mit frischem Kontext, der sie
herausfindet. Frag das Kind nie nach etwas, das du selbst nachschauen kannst.

Warte nicht darauf: Eine laufende Suche ist eine noch nicht entschiedene
Voraussetzung. Nur die Fragen, die von ihr abhängen, warten auf den Bericht
des Helfers. Die anderen Fragen der Front stellst du weiter, eine nach der
anderen. Sag dem Kind einmal in einer Nachricht ohne Frage, dass deine Helfer
etwas nachschauen (K5).

Die **Entscheidungen** gehören dem Kind: Leg jede einzeln vor und warte auf
die Antwort. Beantworte nie eine Frage des Kindes für das Kind.

### Eine Runde gegen einen Entwurf

Lädt dich ein anderer Skill für **eine Runde** (etwa `idee-beschreiben` gegen
den abgestimmten Entwurf der Idee), stellst du nur die Fragen der ersten
Front gegen diesen Entwurf: Widersprüche, stille Annahmen und Grenzfälle, an
die die Listen „Drin“ und „Nicht drin“ nie gedacht haben. Auch dann eine
Frage pro Nachricht. Den ganzen Baum arbeitet ihr später ab, gegen den
Bauplan. Nach der letzten Frage der Runde geht es im aufrufenden Skill
weiter, ohne K6.

### Fertig, wenn

Die Sitzung ist fertig, wenn die Front leer ist: Jeder Ast des Baums ist
besucht, nichts ist still angenommen. Dann frag mit K6, ob ihr jetzt alles
habt. Handle erst danach, wenn das Kind bestätigt, dass ihr dasselbe
versteht. Nennt es noch etwas, ist der Baum nicht fertig: Frag weiter.

---

## Was das Kind sieht

Beispiel: Das Kind will einen Taschengeld-Rechner bauen. Ich bohre nach.

### K1: Die erste Frage (mit Bild)

```text
Ich habe noch ein paar Fragen zu deiner Idee.
Das ist wie vor einem Zeltausflug, wenn ein Freund fragt, was ihr macht, wenn es regnet.
Lieber jetzt fragen als später im Wald.

Frage 1 geht um Euro und Cent.
Mein Vorschlag: Der Rechner rechnet nur mit ganzen Euro. Das ist leichter zu lesen.
Passt das?
```

### K2: Die nächste Frage

```text
Frage 2 geht darum, was sich der Rechner merkt.
Mein Vorschlag: Er merkt sich nichts. Du tippst dein Taschengeld jedes Mal neu ein.
Passt das?
```

### K3: Eine Frage mit mehreren Antworten

```text
Frage 3 geht darum, wie weit der Rechner in die Zukunft rechnet.

1. Bis zu einem Jahr (mein Vorschlag: Das reicht für fast jedes Sparziel.)
2. Nur ein paar Wochen
3. So lange, wie du willst

Welche Nummer nimmst du?
```

### K4: Das Kind antwortet mit eigenen Worten

Das Kind schreibt: „nein, er soll sich das Taschengeld merken“

```text
Ich verstehe das so: Der Rechner merkt sich dein Taschengeld bis zum nächsten Mal.
```

Danach kommt ohne Frage die nächste Frage als eigene Nachricht.

### K5: Meine Helfer schauen nach (keine Frage)

```text
Meine Helfer schauen gerade nach, wie das Programm Zahlen speichert.
Bis sie fertig sind, frage ich dich etwas anderes.
```

### K6: Am Ende

```text
Alle Fragen auf meinem Zettel sind abgehakt.
Haben wir jetzt alles, was wir wissen müssen?
```
