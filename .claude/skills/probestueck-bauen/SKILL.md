---
name: probestueck-bauen
description: "Einen Probebau zum Wegwerfen bauen, der eine Frage zum Entwurf beantwortet. Benutzen, wenn der Mensch prüfen will, ob sich eine Logik oder ein Ablauf mit Zuständen richtig anfühlt, oder ausprobieren will, wie ein Bildschirm aussehen soll."
---

# Probestück bauen

Dieser Skill hat zwei Teile:

- **Für den Agenten**: die genauen Regeln. Sie dürfen technisch sein.
- **Was das Kind sieht**: die Nachrichten, wörtlich als Beispiel. Halte dich
  an ihren Ton und ihre Länge.

---

## Für den Agenten

Ein Probebau ist **Code zum Wegwerfen, der eine Frage beantwortet**. Die
Frage bestimmt seine Form.

### Welche Form

Finde heraus, welche Frage beantwortet wird: aus dem, was der Mensch
schreibt, aus dem Code drumherum, aus der Aufgabe, die `unklares-klaeren`
mitgibt, oder indem du fragst, wenn der Mensch da ist (P1):

- **„Fühlt sich diese Logik, dieser Ablauf mit Zuständen richtig an?“** →
  [LOGIK.md](LOGIK.md). Bau eine einzige HTML-Datei zum Weitergeben
  (Knöpfe zum freien Spielen und geführte Durchgänge in Reitern), die den
  Ablauf durch Fälle schiebt, die auf Papier schwer zu durchdenken sind,
  und die auch jemand ohne Programmier-Wissen bedienen kann.
- **„Wie soll das aussehen?“** → [OBERFLAECHE.md](OBERFLAECHE.md). Bau
  mehrere ganz verschiedene Varianten eines Bildschirms auf einer einzigen
  Seite, umschaltbar über einen Parameter in der Adresse und eine
  schwebende Leiste unten.

Die zwei Formen liefern ganz verschiedene Probestücke. Wer die falsche
nimmt, hat den ganzen Probebau umsonst gemacht. Ist die Frage wirklich
unklar und der Mensch nicht erreichbar, nimm die Form, die besser zum Code
drumherum passt (ein Teil ohne Bildschirm → Logik; eine Seite oder ein
Baustein des Bildschirms → Oberfläche), und schreib diese Annahme oben in
den Probebau.

### Regeln für beide Formen

1. **Vom ersten Tag an zum Wegwerfen, und deutlich so markiert.** Leg den
   Code nah an die Stelle, an der er später gebraucht wird (neben das
   Modul oder die Seite, für die er probiert), damit der Zusammenhang klar
   ist. Benenn ihn aber so, dass jeder sieht: Das ist ein Probebau, kein
   echter Code. Für Seiten zum Wegwerfen halte dich an die Art, wie das
   Projekt seine Seiten schon ordnet; erfinde keine neue Struktur ganz
   oben.
2. **Leicht zu starten.** Ein Probebau mit Bildschirm startet mit einem
   Befehl im Aufgaben-Werkzeug des Projekts: `pnpm <name>`,
   `python <pfad>`, `bun <pfad>` und so weiter. Ein Logik-Probebau ist eine
   einzige HTML-Datei, die man doppelt anklickt. So oder so: Starten ohne
   Nachdenken.
3. **Standardmäßig nichts speichern.** Der Zustand lebt im Speicher.
   Speichern ist das, was der Probebau *prüft*, nicht etwas, auf das er
   sich verlässt. Geht es in der Frage ausdrücklich um eine Datenbank, nimm
   eine Datenbank zum Probieren oder eine lokale Datei mit einem klaren
   Namen wie „PROBEBAU, darf geloescht werden“.
4. **Nichts polieren.** Keine Tests, keine Fehlerbehandlung außer der, die
   den Probebau *lauffähig* macht, keine Abstraktionen. Es geht darum,
   schnell etwas zu lernen.
5. **Den Zustand zeigen.** Nach jeder Aktion (Logik) und bei jedem Wechsel
   der Variante (Oberfläche) zeig den ganzen wichtigen Zustand an, damit
   man sieht, was sich geändert hat.
6. **Am Ende festhalten.** Übernimm eine bestätigte Entscheidung in den
   echten Code; gehört der Probebau zu einer Aufgabe mit `Art:`, geschieht
   das erst später über den Bauplan. Dann halt den Probebau selbst als
   **Quelle aus erster Hand** fest: Bau ihn in seinem eigenen Worktree auf
   seinem eigenen branch, benannt nach dem Abschnitt „Worktrees“ in
   `docs/regeln/vorhaben-ablage.md` (`probe/<n>-<NN>-<kurzname>` im
   Worktree `../<repo>-probe-<n>-<NN>`, ohne Vorhaben `probe/<kurzname>`
   in `../<repo>-probe-<kurzname>`), damit der Haupt-branch nie berührt
   wird. Festhalten heißt: auf diesem branch committen, den Worktree
   entfernen und einen Verweis auf den branch hinterlassen. Gehört der
   Probebau zu einem Vorhaben, ist der Verweis eine `README.md` unter
   `probestuecke/<NN>-<kurzname>/` im Ordner des Vorhabens (ohne Aufgabe
   `probestuecke/<kurzname>/`), mit branch, Frage und Entscheidung, und ein
   Link darauf in der Aufgabe. Ohne Vorhaben nennst du dem Menschen den
   branch (P3). Der Commit bleibt auf dem lokalen branch; push ihn nur,
   wenn der Mensch ausdrücklich darum bittet. Halt auch die Antwort fest
   (die Entscheidung und die Frage, die sie geklärt hat), in der Aufgabe
   oder in einem Commit. Der Haupt-branch bekommt nur die bestätigte
   Entscheidung.

Commits folgen `docs/regeln/commit-regeln.md`: Betreff mit `(#<n>)`, nur
benannte Pfade stagen, Trailer `Assisted-by: AI`.

### Regeln für jede Nachricht an das Kind

- Du-Form, kurze Sätze, einfache Wörter. Du sprichst von dir als „ich“.
- Ein Punkt pro Nachricht, höchstens eine Frage, am Ende, ohne „oder“. Bei
  einer Auswahl gilt der Skill `auswahl-frage`.
- Keine Technik im Kind-Text: kein Worktree, kein sha. Das Wort `branch`
  erklärst du beim ersten Mal als „zweiter Spielstand“.
- Startet dich `unklares-klaeren`, schickst du keine eigene Nachricht:
  Zeigen und fragen tut der Haupt-Agent dort (K2, K3).

---

## Was das Kind sieht

Beispiel: Das Kind startet `/probestueck-bauen` für den Bildschirm des
Taschengeld-Rechners, ohne Aufgabe.

### P1: Welche Form (nur wenn die Frage unklar ist)

```text
Ich baue dir ein Probestück zum Ausprobieren.
Es gibt zwei Arten, und du entscheidest, welche wir brauchen.

1. Wie der Rechner aussieht (mein Vorschlag: Ich baue drei verschiedene Bildschirme zum Vergleichen.)
2. Wie der Rechner rechnet, zum Durchklicken

Welche Nummer nimmst du?
```

### P2: Das Probestück ist fertig (keine Frage)

```text
Dein Probestück ist fertig. Es gibt drei Bildschirme zum Vergleichen.
Starte es so: pnpm probe-taschengeld
Mit den Pfeiltasten wechselst du zwischen den drei Bildschirmen.
Sag mir danach, welcher dir am besten gefällt.
```

### P3: Festgehalten (keine Frage)

```text
Ich habe aufgeschrieben: Du nimmst Bildschirm B.
Das Probestück liegt jetzt in einem eigenen branch.
Ein branch ist wie ein zweiter Spielstand: Dein richtiges Spiel bleibt unberührt.
```
