Label: ready-for-agent
Blocked by: 01, 02

# 03: AGENTS.md und Werkstatt-Regeln

## What to build

Jede neue Sitzung liest die Werkstatt-Regeln: `AGENTS.md` ist ganz durch die
Vorlage aus `werkstatt-einrichten` ersetzt, mit dem Haupt-Agenten
**Pettersson**. Die Ablage- und Commit-Regeln der Werkstatt liegen unter
`docs/regeln/`, 1:1 aus den Vorlagen. Die alten englischen Agenten-Regeln
unter `docs/agents/` sind gelöscht. Der `.gitignore` werden nur die Zeilen
des Basisblocks angehängt, die ihr fehlen.

## Acceptance criteria

- [ ] `AGENTS.md` entspricht der Vorlage `agents-vorlage.md` mit `<NAME>` = Pettersson und enthält sonst nichts.
- [ ] `docs/regeln/vorhaben-ablage.md` und `docs/regeln/commit-regeln.md` sind inhaltsgleich mit ihren Vorlagen.
- [ ] `docs/agents/` existiert nicht mehr.
- [ ] Die `.gitignore` enthält jede Zeile des Basisblocks aus `gitignore-bloecke.md`; keine vorhandene Zeile wurde entfernt.
- [ ] `scripts/pruefen` ist grün.
