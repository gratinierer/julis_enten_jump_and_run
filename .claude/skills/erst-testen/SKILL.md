---
name: erst-testen
description: "Bauen mit Test zuerst. Benutzen, wenn der Mensch etwas bauen oder einen Fehler reparieren will und dabei zuerst den Test schreiben möchte, wenn er „Rot, Grün, Aufräumen“ sagt oder Tests von außen haben will."
---

# Erst testen

Dieser Skill hat zwei Teile:

- **Für den Agenten**: die genauen Regeln. Sie dürfen technisch sein.
- **Was das Kind sieht**: die Nachrichten, wörtlich als Beispiel. Halte dich
  an ihren Ton und ihre Länge.

---

## Für den Agenten

### Worum es geht

Erst testen ist die Schleife **Rot → Grün**. Dieser Skill ist das
Nachschlagewerk, das aus der Schleife Tests macht, die es wert sind, zu
bleiben: was ein guter Test ist, wo Tests hingehören, welche Fehler man
vermeidet und welche Regeln in der Schleife gelten. Jeder Abschnitt gilt in
jeder Runde: Lies sie vor und während der Schleife, nicht danach.

Das dritte Wort, **Aufräumen**, gehört nicht in die Schleife. Es kommt
danach, bei der Prüfung des Codes (siehe „Regeln der Schleife“).

Wenn du den Code erkundest, halt dich an die Wörter, die das Vorhaben in
`vorhaben.md` und `bauplan.md` benutzt, damit die Namen der Tests und der
Schnittstellen zu ihnen passen.

### Regeln für jede Nachricht an das Kind

- Du-Form, kurze Sätze, einfache Wörter. Du sprichst von dir als „ich“.
- Ein Punkt pro Nachricht. Höchstens eine Frage, am Ende, ohne „oder“.
  Nachrichten, die auf nichts warten, haben keine Frage.
- Höchstens eine nummerierte Liste pro Nachricht, und das ist eine Auswahl
  (Skill `auswahl-frage`). Die Prüfstellen zeigst du als Aufzählung ohne
  Nummern.
- Ein Bild nur beim ersten Mal: Das Bild von der Ampel für Rot, Grün und
  Aufräumen steht in K1, das Bild von der Klassenarbeit in K2. Bei der
  nächsten Aufgabe derselben Sitzung fallen beide weg.
- Keine Technik im Kind-Text: keine Testnamen, keine Dateinamen von Tests,
  keine Mocks, keine Git-Befehle. Sag „Test“ und „Prüfstelle“.

### Was ein guter Test ist

Tests prüfen das Verhalten über die öffentliche Schnittstelle, nicht die
Einzelheiten im Inneren. Der Code darf sich ganz ändern, die Tests sollen
es nicht. Ein guter Test liest sich wie ein Stück vom Bauplan: „Das Kind
sieht, wie viele Wochen es noch sparen muss“ sagt genau, was es gibt, und
er übersteht jeden Umbau, weil ihm der innere Aufbau egal ist.

Beispiele stehen in [tests.md](tests.md), die Regeln zum Ersetzen von
Teilen (Mocks) in [mocking.md](mocking.md).

### Prüfstellen: wo Tests hingehören

Eine **Prüfstelle** ist die öffentliche Grenze, an der du testest: die
Schnittstelle, an der du das Verhalten beobachtest, ohne hineinzugreifen.
Im Commit-Text heißt sie Nahtstelle (Zeile `Nahtstellen:`, siehe
`docs/regeln/commit-regeln.md`). Tests sitzen an Prüfstellen, nie am
Inneren.

**Teste nur an Prüfstellen, die vorher abgesprochen sind.** Bevor du einen
Test schreibst, schreib die Prüfstellen auf, die du testen willst, und lass
sie dir vom Kind bestätigen (K2). An einer Prüfstelle ohne Bestätigung
entsteht kein Test. Alles kannst du nicht testen. Darum sorgt die
Absprache vorher dafür, dass die Mühe beim Wichtigen und Schwierigen landet
und nicht bei jedem Randfall.

Frag nach der öffentlichen Schnittstelle und danach, welche Prüfstellen
getestet werden. Schreib zu jeder vorgeschlagenen Prüfstelle eine Zeile:
was sie findet und was sie übersieht. Nimm die Prüfstellen aus dem
Abschnitt „Entscheidungen zum Testen“ in `bauplan.md`, wenn es ihn gibt.

Ist die Form der Schnittstelle selbst unklar (wie viel ein Teil nach außen
zeigt, wo die Grenze liegen soll), nimm die Grundregel kleinste Änderung in
`MINIMAL-CHANGE.md` im Skill `code-pruefen` als Maßstab: lieber eine
Prüfstelle, die es schon gibt, so hoch wie möglich, und keine neue
Schnittstelle auf Vorrat.

Läuft dieser Skill in einem Lauf von `/bauen`, ohne das Kind, ersetzt die
Aufgaben-Datei die Bestätigung: Du nimmst die Prüfstellen, die ihre
Abschnitte `## Was gebaut wird` und `## Abnahme` nahelegen, und nennst sie
im Commit in der Zeile `Nahtstellen:`. Ist eine Prüfstelle dort unklar,
hörst du auf und meldest sie, statt zu raten (siehe Skill `bauen`).

### Fehler, die du vermeidest

- **Am Inneren festgemacht**: ersetzt eigene Teile durch Mocks, testet
  private Funktionen oder prüft auf einem Umweg (in der Datenbank
  nachschauen statt über die Schnittstelle). Woran du es merkst: Der Test
  bricht bei einem Umbau, obwohl sich das Verhalten nicht geändert hat.
- **Rechnet sich selbst nach**: Die Erwartung wird so ausgerechnet, wie der
  Code rechnet (`erwarte(plus(a, b)).ist(a + b)`, ein Schnappschuss, der
  von Hand auf dieselbe Art entstanden ist, ein Wert, der mit sich selbst
  verglichen wird). So besteht der Test immer und kann dem Code nie
  widersprechen. Erwartete Werte kommen aus einer eigenen Quelle: ein
  bekannter fester Wert, ein durchgerechnetes Beispiel, der Bauplan.
- **Waagerecht geschnitten**: erst alle Tests, dann der ganze Code. Viele
  Tests auf einmal prüfen *ausgedachtes* Verhalten: Du testest die *Form*
  der Dinge statt dem, was der Mensch sieht, die Tests merken echte
  Änderungen nicht mehr, und du legst dich auf den Aufbau der Tests fest,
  bevor du den Code verstehst. Schneide **senkrecht**: ein Test → ein Stück
  Code → von vorn. Jeder Test ist ein **Leuchtspur-Test**, der auf das
  antwortet, was die letzte Runde gezeigt hat.

### Regeln der Schleife

- **Rot vor Grün.** Schreib zuerst den Test, der fehlschlägt, dann nur so
  viel Code, dass er besteht. Nimm keine späteren Tests vorweg und bau
  nichts auf Vorrat.
- **Ein Stück nach dem anderen.** Eine Prüfstelle, ein Test, ein kleinstes
  Stück Code pro Runde.
- **Aufräumen ist nicht Teil der Schleife.** Es gehört zur Prüfung des Codes
  (Skill `code-pruefen` und danach `code-hinweise-klaeren`), nicht zur
  Runde Rot → Grün.

### Braucht und danach

Braucht: etwas zu bauen oder einen Fehler zu reparieren. Danach: Läuft der
Skill für sich, sag in einer Zeile ohne Frage, was gebaut ist, und biete
an, das Gebaute prüfen zu lassen (K4): „**Fertig mit erst-testen.** Als
Nächstes käme `/code-pruefen`“ und „Sollen wir gleich weitermachen?“. Ein Ja
startet `/code-pruefen` in dieser Sitzung; jede andere Antwort beendet den
Lauf. Läuft er in einem Lauf von `/bauen`, machst du kein Angebot: `/bauen`
macht selbst weiter.

---

## Was das Kind sieht

Beispiel: Das Kind will, dass der Taschengeld-Rechner zeigt, wie viele
Wochen es noch sparen muss. Es ist das erste Mal in dieser Sitzung.

### K1: So baue ich (beim ersten Mal mit Bild, keine Frage)

```text
Ich baue mit Test zuerst. Das geht in drei Schritten. Die ersten zwei sind wie eine Ampel:

- Rot: Ich schreibe zuerst einen Test. Er schlägt fehl, weil es das Neue noch nicht gibt.
- Grün: Ich baue gerade so viel, dass der Test besteht.
- Aufräumen: Das kommt später, wenn meine Prüfer auf den Code schauen.

So sieht man an jedem Test, dass das Neue wirklich funktioniert.
```

### K2: Welche Stellen ich teste (beim ersten Mal mit Bild)

```text
Vor der Klassenarbeit sagt die Lehrerin, welche Themen drankommen. Dann weißt du, was du üben musst.
So sage ich dir vorher, wo meine Tests nachschauen:

- Die Anzeige im Rechner: Dort sehe ich, ob die Zahl der Wochen stimmt. Wie schnell der Rechner ist, sehe ich dort nicht.

Sollen wir genau diese Stellen testen?
```

Ohne Bild, bei einer späteren Aufgabe:

```text
Diesmal schauen meine Tests hier nach:

- Die Anzeige im Rechner: Dort sehe ich, ob ein leeres Feld als 0 Euro zählt.

Sollen wir genau diese Stellen testen?
```

### K3: Eine Runde ist fertig (keine Frage)

```text
Der Test war erst rot, jetzt ist er grün.
Der Rechner zeigt jetzt, wie viele Wochen du noch sparen musst.
```

### K4: Weiter

```text
**Fertig mit erst-testen.** Als Nächstes käme: /code-pruefen
Sollen wir gleich weitermachen?
```
