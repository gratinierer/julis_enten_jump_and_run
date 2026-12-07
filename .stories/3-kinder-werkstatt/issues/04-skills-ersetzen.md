Label: ready-for-agent
Blocked by: 03

# 04: Skills ersetzen

## What to build

Im Repo stehen nur noch die Skills der Kinder-Werkstatt zur Verfügung: Der
Skills-Ordner ist geleert und 1:1 mit dem Inhalt des Werkstatt-Skills-Ordners
aus `how_we_work/kinder-werkstatt` befüllt, samt `HERKUNFT.md` und
`LIZENZ-mattpocock`. Kein alter Skill und keine alte Vendoring-Datei bleibt.

## Acceptance criteria

- [ ] `diff -r` zwischen dem Skills-Ordner des Repos und dem Werkstatt-Skills-Ordner ist leer.
- [ ] Verweis-Suche: außerhalb von `.vorhaben/fertig/`, `.stories/` und dem Skills-Ordner verweist keine Datei auf `scripts/check`, `docs/agents/`, `CODING_STANDARDS`, `SECURITY_RULES` oder einen gelöschten Skill-Namen (`/start-story`, `/review-code`, `/implement-story` …).
- [ ] `scripts/pruefen` ist grün.
