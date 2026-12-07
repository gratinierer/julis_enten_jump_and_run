---
name: nachschlagen
description: "Eine Frage an Quellen aus erster Hand nachschlagen und das Ergebnis als Markdown-Datei ins Repo schreiben. Benutzen, wenn der Mensch etwas nachgeschlagen haben will, Fakten aus einer Doku oder einer Schnittstelle gesammelt werden sollen, oder das Lesen an einen Helfer-Agenten im Hintergrund abgegeben werden soll."
---

# Nachschlagen

Dieser Skill hat zwei Teile:

- **Für den Agenten**: die genauen Regeln. Sie dürfen technisch sein.
- **Was das Kind sieht**: die Nachrichten, wörtlich als Beispiel. Halte dich
  an ihren Ton und ihre Länge.

---

## Für den Agenten

### Ablauf

Starte einen **Helfer-Agenten im Hintergrund** für das Nachschlagen, damit
du weiterarbeiten kannst, während er liest. Gib ihm einen frischen Kontext.

Sein Auftrag:

1. Untersuche die Frage an **Quellen aus erster Hand** (offizielle Doku,
   Quellcode, Spezifikationen, Schnittstellen des Herstellers), nicht an
   einer Zusammenfassung davon aus zweiter Hand. Verfolge jede Aussage bis
   zu der Quelle, der sie gehört.
2. Schreib die Ergebnisse in eine einzige Markdown-Datei, auf Deutsch, in
   einfacher Sprache, mit der Quelle zu jeder Aussage.
3. Leg sie dort ab, wo das Repo solche Notizen schon ablegt; halte dich an
   das, was es gibt:
   - Gehört die Frage zu einer Aufgabe mit `Art:` eines Vorhabens (etwa
     wenn `unklares-klaeren` dich startet), ist das der Ordner des
     Probestücks: `.vorhaben/<vorhaben>/probestuecke/<NN>-<kurzname>/`.
   - Gehört sie zu einem Vorhaben, aber zu keiner Aufgabe, liegt sie im
     Ordner des Vorhabens unter `probestuecke/<kurzname>/`, wie ein
     Probestück ohne Aufgabe.
   - Sonst such die Stelle, an der das Repo solche Notizen hat. Gibt es
     keine, leg die Datei an eine sinnvolle Stelle und sag, wo.

   Die Datei ist Text. Hat dich ein anderer Skill gestartet, speichert er
   sie mit seinen Commits. Sonst speicherst du sie selbst ohne zu fragen,
   nach „Speichern ohne Rückfrage“ in `docs/regeln/commit-regeln.md`, außer
   das Kind hat `ohne-commit` mitgegeben.

Der Helfer-Agent spricht nie selbst mit dem Kind. Was er findet, erzählst
du als „meine Helfer“.

### Regeln für jede Nachricht an das Kind

- Du-Form, kurze Sätze, einfache Wörter. Du sprichst von dir als „ich“.
- Ein Punkt pro Nachricht. Keine dieser Nachrichten wartet auf eine
  Entscheidung, also hat keine eine Frage.
- Keine Technik im Kind-Text: kein Subagent, kein Hintergrund-Agent. Nur
  der Pfad der Ergebnis-Datei darf als Code darin stehen.
- Startet dich `unklares-klaeren`, schickst du keine eigene Nachricht: Den
  Rückblick dort schreibt der Haupt-Agent.

---

## Was das Kind sieht

Beispiel: Das Kind will wissen, wie viel Zinsen eine Bank für Sparbücher
von Kindern gibt.

### N1: Ich schlage nach (keine Frage)

```text
Ich lasse meine Helfer nachschlagen, wie viel Zinsen eine Bank gibt.
Sie lesen dafür nur Seiten, die es wirklich wissen, etwa die Seiten der Banken selbst.
Das dauert einen Moment.
```

### N2: Das Ergebnis ist da (keine Frage)

```text
Meine Helfer haben nachgeschlagen: Banken geben etwa 1 bis 3 Prozent Zinsen im Jahr.
Bei jeder Aussage steht, woher sie kommt.

Alles steht hier: `.vorhaben/4-taschengeld-rechner/probestuecke/02-zinsen/ergebnis.md`
```
