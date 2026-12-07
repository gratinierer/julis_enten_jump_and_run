Label: ready-for-agent
Blocked by: 04

# 05: Diese Story archivieren

## What to build

Die Umstellung ist abgeschlossen: Diese Story liegt als fertiges Vorhaben
unter `.vorhaben/fertig/3-kinder-werkstatt/`, und den alten Ablage-Ordner
`.stories/` gibt es nicht mehr. Das nächste Vorhaben bekommt nach
`vorhaben-ablage.md` die Nummer 4.

## Acceptance criteria

- [ ] Alle Tickets 01–04 liegen in `issues/done/`.
- [ ] Der Story-Ordner liegt unter `.vorhaben/fertig/3-kinder-werkstatt/`, verschoben mit `git mv`; `.stories/` existiert nicht mehr.
- [ ] Alle drei Seams der Spec bestehen: `scripts/pruefen` grün, `diff -r` der Skills leer, Verweis-Suche (jetzt außerhalb von `.vorhaben/fertig/` und dem Skills-Ordner) ohne Treffer.
