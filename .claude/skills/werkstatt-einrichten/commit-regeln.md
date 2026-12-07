# Commit-Regeln

Wie Agenten in diesem Repo committen. Diese Datei geht jeder allgemeinen
Commit-Regel vor, die eine Sitzung sonst noch lädt.

Diese Datei ist für Agenten. In einer Nachricht an den Menschen gelten die
Sprachregeln aus `AGENTS.md`: `commit` und `branch` werden beim ersten Mal
mit ihrem Bild erklärt, und Technik wie ein sha kommt nicht vor.

Es gibt einen festen Weg und keine Wahl. Ein Skill der Werkstatt fragt nie,
ob er einen branch anlegen oder ob er speichern soll.

## Speichern ohne Rückfrage

Jeder Skill der Werkstatt, der Dateien ändert, speichert sie selbst als
commit, sobald es etwas zu speichern gibt, ohne zu fragen. Einen Skill zu
starten, ist die Bitte um seine Commits und darum, die branches und
Worktrees anzulegen und wegzuräumen, die sein Ablauf beschreibt. Danach
sagt er dem Menschen in einem kurzen Satz, dass er gespeichert hat; beim
ersten Mal mit dem Bild vom Speicherpunkt im Spiel.

- Er stagt nur die Pfade, die er selbst geändert hat, einzeln mit Namen,
  nie `git add -A`. Dazu kommen nur die Dateien, die sein Ablauf vor dem
  Start ausdrücklich speichert (etwa ungespeicherte Dokumente des
  Vorhabens vor einer Prüfung), in einem eigenen Commit.
- Für den branch, die Nummer und die Trailer folgt er dem Rest dieser
  Regeln.
- `/werkstatt-einrichten` speichert die Dateien, die es beim Einrichten
  anlegt oder ergänzt, in einem Commit mit dem Betreff
  `Werkstatt einrichten`. Das ist der eine Commit ohne `(#<n>)` im
  Betreff, weil es dann noch kein Vorhaben gibt. Der Trailer
  `Assisted-by: AI` gilt auch hier.
- `ohne-commit` in den Argumenten schaltet das Speichern ab. Das Wort gibt
  der Mensch nur von sich aus mit; gefragt wird danach nie.

Arbeitest du ohne Skill, nur auf eine Bitte des Menschen hin, committest du
nur, wenn er dich ausdrücklich darum bittet.

## Nummern im Repo

Jedes Vorhaben hat eine Nummer, die die Werkstatt selbst vergibt (siehe
„Nummer eines Vorhabens“ in `docs/regeln/vorhaben-ablage.md`). Es gibt kein
Konto und keinen Dienst im Netz dafür.

- **branch**: `<n>-<kurzname>`, angelegt mit `git switch -c <n>-<kurzname>`,
  etwa `4-taschengeld-rechner`.
- **Commit-Betreff**: endet mit `(#<n>)`, etwa
  `Zinsen pro Woche ausrechnen (#4)`. Das `#<n>` ist nur die Nummer des
  Vorhabens; es verlinkt nichts.

## Welche Nummer ein Commit trägt

Ein Commit trägt die Nummer des Vorhabens, dem er dient. Normal ist das die
Nummer des branches. Hat der Mensch von sich aus gesagt, dass die Arbeit an
einem Vorhaben auf dem branch eines anderen Vorhabens läuft, tragen ihre Commits
dort trotzdem ihre eigene Nummer. Zum Beispiel enden die Commits von
Vorhaben 7 auf `3-hund` mit `(#7)`, die von Vorhaben 3 mit `(#3)`.

## Commit-Text einer Aufgabe

Diese Formen liest `/code-pruefen` (und auch `/bauen` und
`/wie-gehts-weiter`), um die Commits einer Aufgabe zu finden. Halt dich
genau daran:

- **Zeile `Aufgabe NN von Vorhaben <n>`** im Text des Commits (nicht im
  Betreff), etwa `Aufgabe 05 von Vorhaben 3`. Sie markiert einen **Commit
  einer Aufgabe**. Commits für das Bautagebuch, für eine Prüfung oder für
  den Abschluss tragen sie nicht. Gefunden werden sie mit
  `git log --grep='^Aufgabe [0-9]* von Vorhaben <n>$'`, die Commits einer
  bestimmten Aufgabe mit `git log --grep='^Aufgabe <NN> von Vorhaben <n>$'`.
- **Zeile `Nahtstellen: …`** im Text des Commits einer Aufgabe: die
  Nahtstellen, an denen die Tests sitzen (siehe `/erst-testen`). Die Achse
  `bauplan` von `/code-pruefen` prüft sie gegen die Aufgabe.
- **Trailer** im letzten Absatz, siehe unten, dazu bei einem Commit einer
  Aufgabe eine Zeile `Co-Authored-By: <Modell> <noreply-Adresse>`, die das
  Modell nennt, das committet hat. Daraus liest `/code-pruefen`, welches
  Modell den Code geschrieben hat, damit ein anderes ihn prüft.

Beispiel:

```
Sparziel anzeigen (#4)

Aufgabe 02 von Vorhaben 4
Nahtstellen: die Ausgabe des Rechners

Assisted-by: AI
Co-Authored-By: <Modell> <noreply-Adresse>
```

## Der feste Weg

1. **Der branch des Vorhabens.** Jedes Vorhaben hat seinen branch
   `<n>-<kurzname>`. `/vorhaben-starten` legt ihn selbst an, mit
   `git switch -c <n>-<kurzname>`. Jeder andere Skill schaut vor dem
   ersten Commit auf den aktuellen branch:
   - Ist es der branch seines Vorhabens (Präfix `<n>-` mit dessen
     Nummer), committet er dort.
   - Sonst, etwa auf `main` oder auf dem branch eines anderen Vorhabens,
     wechselt er selbst auf den branch seines Vorhabens: Gibt es einen
     lokalen branch `<n>-*`, mit `git switch` dorthin, sonst legt er ihn mit
     `git switch -c <n>-<kurzname>` an (den Kurznamen hat der Ordner
     `.vorhaben/<n>-<kurzname>/`). Hat der Mensch von sich aus gesagt, dass
     die Arbeit auf diesem branch laufen soll, bleibt er (siehe „Welche
     Nummer ein Commit trägt“). Klappt der Wechsel nicht, etwa weil
     ungespeicherte Änderungen im Weg sind, halt an und sag dem Menschen,
     was im Weg ist.
   - Welches Vorhaben er bearbeitet, weiß der Skill aus seinem Argument
     oder aus dem branch. Ist das so nicht eindeutig, darf er fragen,
     *welches Vorhaben* gemeint ist. Das ist keine Frage nach branch oder
     commit. Gehört die Arbeit zu keinem Vorhaben, bleibt sie
     ungespeichert, und der Skill sagt in einem Satz ohne Frage, dass
     `/vorhaben-starten` ein Vorhaben dafür anlegt.
   - Die kurzlebigen branches `bau/…` und `probe/…`, die ein Ablauf selbst
     anlegt, gehören zu diesem Ablauf: Dort committen seine Helfer, wie er
     es beschreibt.
2. **Der Betreff** endet mit ` (#<n>)`, der Nummer des Vorhabens.
3. Beende jede Commit-Nachricht mit einem Trailer, der sagt, dass eine KI
   beteiligt war, im letzten Absatz zusammen mit anderen Trailern wie
   `Co-Authored-By:`. Er nennt kein Werkzeug, darum liest er sich gleich,
   egal welcher Agent committet. Seine Form `Schlüssel: Wert` lässt Git den
   ganzen Absatz als Trailer lesen, darum bleibt er englisch:

   ```
   Assisted-by: AI
   Co-Authored-By: <das Modell, wenn das Werkzeug eins einträgt>
   ```

Push nie, außer der Mensch bittet ausdrücklich darum.
