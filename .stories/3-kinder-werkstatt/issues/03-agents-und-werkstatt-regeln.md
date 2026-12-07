Label: ready-for-agent
Blocked by: 01, 02

# 03: AGENTS.md und Werkstatt-Regeln

## What to build

Jede neue Sitzung liest die Werkstatt-Regeln: `AGENTS.md` ist ganz durch die
Vorlage aus `werkstatt-einrichten` ersetzt, mit dem Haupt-Agenten
**Pettersson**. Die Ablage- und Commit-Regeln der Werkstatt liegen unter
`docs/regeln/`, 1:1 aus den Vorlagen. Die alten englischen Agenten-Regeln
unter `docs/agents/` sind gelöscht. In der `.gitignore` bekommt der alte
`setup-project`-Block Kopfzeile und Kommentar des Werkstatt-Basisblocks;
sonst werden nur fehlende Zeilen des Basisblocks angehängt.

## Acceptance criteria

- [ ] `AGENTS.md` entspricht der Vorlage `agents-vorlage.md` mit `<NAME>` = Pettersson und enthält sonst nichts.
- [ ] `docs/regeln/vorhaben-ablage.md` und `docs/regeln/commit-regeln.md` sind inhaltsgleich mit ihren Vorlagen.
- [ ] `docs/agents/` existiert nicht mehr.
- [ ] Die `.gitignore` beginnt mit dem Basisblock aus `gitignore-bloecke.md` (Kopfzeile `### werkstatt-einrichten ###` und sein Kommentar statt `### setup-project ###` und dessen Kommentar), enthält ihn genau einmal, und außer diesen zwei Kopfzeilen wurde keine Zeile entfernt.
- [ ] `scripts/pruefen` ist grün.
