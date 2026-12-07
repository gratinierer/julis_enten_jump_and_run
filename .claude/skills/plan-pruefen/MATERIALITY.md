# Wann ein Hinweis zählt

Diese Datei ist für Agenten. Ein Hinweis einer Prüfung ist **wichtig**
(Status `offen`) oder ein **Tipp** (Status `tipp`). Der Prüfer entscheidet
das, wenn er den Hinweis anlegt, mit dem Beleg in der Hand; kein späterer
Agent stuft ihn um. Die Datei gehört zum Skill `plan-pruefen` und gilt in
jedem Repo: in `plan-pruefen` und `code-pruefen` (den Prüfern) und in den
beiden `*-hinweise-klaeren`-Skills (die Tipps zeigen, aber nie einen anlegen
oder herabstufen).

## Der Beleg-Test

Ein Hinweis ist **wichtig** genau dann, wenn er eins von beiden tut:

- Er **nennt die Quelle**, gegen die er verstößt: die Zeile im Bauplan, die
  Abnahme einer Aufgabe, eine aufgeschriebene Regel (`CODE_REGELN.md`, die
  Grundregeln wie `MINIMAL-CHANGE.md` von `code-pruefen`) oder eine Regel
  aus `SICHERHEITS_REGELN.md`.
- Er **nennt einen Fehler, den man zeigen kann**: die Eingabe, den Tag oder
  den Menschen, den es kostet, das falsche Verhalten, das daraus folgt.

Alles andere ist ein **Tipp**: ein Geschmack, eine Kleinigkeit, ein „könnte
klarer sein“, ein Risiko, das niemand beschreiben kann. Ein Tipp nennt in
seiner Beschreibung in einer Zeile den Grund
`Test nicht bestanden: <Grund>`, also welche Hälfte ihm fehlt, etwa
`Test nicht bestanden: keine Quelle, kein Fehler genannt`.

## Zweifel und was dann entscheidet

- Den Ausschlag gibt die Nacharbeit: Würde der Punkt jemanden, der später
  baut, in die Irre führen, oder müsste jemand deswegen Arbeit noch einmal
  machen? Wenn ja, ist er wichtig.
- Bleibt danach echter Zweifel, ist es ein Tipp.
- **Untergrenze Sicherheit**: Ein Verstoß gegen eine Sicherheits-Regel ist
  nie ein Tipp. Ein Hinweis zur Sicherheit nennt seine Regel, oder er wird
  nicht gemeldet; er stuft sich nicht selbst herab, weil ihm die Quelle
  fehlt.

## Keine Hinweise ist ein Erfolg

Eine Prüfung, die nichts Wichtiges findet, ist ein voller Erfolg und sagt
das. Eine Prüfung mit Kleinkram aufzufüllen, damit sich der Lauf lohnt, ist
falsch: Es kostet die Aufmerksamkeit des Lesers, in einer Tabelle, die so
lange lesbar bleiben muss, wie das Vorhaben lebt.

## Was ein Tipp ist

Festgehalten, aber nichts, was erledigt werden muss. Er ist nicht `offen`,
also sperrt er nichts und hält keine Runde einer Schleife am Laufen; er
braucht kein Wort des Menschen (anders als `bleibt-so`). Nur der Mensch
macht einen Tipp zu `offen` oder einen `offen`en Hinweis zu `tipp`; kein
Agent stuft einen schon `offen`en Hinweis herab.
