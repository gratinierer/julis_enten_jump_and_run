Authored: 2026-12-07 by claude-opus-5-5

# 3-kinder-werkstatt: Umstellung auf die Kinder-Werkstatt

GitHub issue: keines — lokale Nummer nach der Werkstatt-Regel (nächste freie
Nummer im Repo), auf Wunsch des Owners.

**Goal:** Die Skills in diesem Repo durch die Skills aus
`/workspaces/how_we_work/kinder-werkstatt/.claude/skills` ersetzen und alle
Dateien gemäß `werkstatt-einrichten` aktualisieren.

## Frame

**Reading:** Das Repo stellt vom englischen Story-Ablauf (`.stories/`,
GitHub-Issues, `/start-story` …) auf die deutsche Kinder-Werkstatt um: Skills
für Kinder ab etwa 11 Jahren (für Julian), ohne GitHub und `gh`, Vorhaben
lokal nummeriert unter `.vorhaben/`. Dazu wird das Repo eingerichtet, wie
`werkstatt-einrichten` es vorgibt.

**Touches:**
- FE: none (`spiel/` bleibt unverändert)
- BE: none
- infra: `.claude/skills/`, `AGENTS.md`, `docs/agents/` → `docs/regeln/`, `scripts/check` → `scripts/pruefen`, `.github/workflows/pages.yml`, `README.md`, `.gitignore`
- data: `.stories/` → `.vorhaben/fertig/` (Archiv, kein Formatumbau)
- security: `SECURITY_RULES.md` → `SICHERHEITS_REGELN.md`

**In:**
- Alle Einträge in `.claude/skills/` löschen (auch `deliver`,
  `deploy-on-aws`, `wayfinder`, `grill-me`, `VENDORED.md`,
  `LICENSE-mattpocock`) und die 17 Werkstatt-Skills plus `HERKUNFT.md` und
  `LIZENZ-mattpocock` 1:1 hineinkopieren.
- `AGENTS.md` ganz durch `agents-vorlage.md` ersetzen, Haupt-Agent
  **Pettersson**.
- `docs/regeln/vorhaben-ablage.md` und `docs/regeln/commit-regeln.md` aus den
  Vorlagen anlegen; `docs/agents/` löschen.
- `CODING_STANDARDS.md` → `CODE_REGELN.md`, `SECURITY_RULES.md` →
  `SICHERHEITS_REGELN.md` umbenennen; Regeln und Datum bleiben, Titel und
  Kopfkommentar werden deutsch.
- `scripts/check` → `scripts/pruefen` (gleicher Inhalt, `node --test`);
  Verweise in `pages.yml` (nur der Skript-Aufruf, Job-Name `check` bleibt),
  `README.md` und `CODE_REGELN.md` nachziehen.
- `.gitignore`: vorhandene Datei behalten, nur fehlende Zeilen des
  Basisblocks ergänzen.
- `.stories/2-erstes-kapitel/`: Ticket 17 als erledigt nach `issues/done/`
  (auf echten Handys abgenommen), dann die Story unverändert nach
  `.vorhaben/fertig/2-erstes-kapitel/`.
- Am Ende auch diese Story nach `.vorhaben/fertig/3-kinder-werkstatt/` und
  `.stories/` ganz entfernen.

**Out:**
- Spielcode und Tests
- Push, PR, GitHub-Issues schließen oder anlegen
- Inhalt der Code- und Sicherheitsregeln (nur die Hülle wird umbenannt)
- Globale Devcontainer-Anweisungen außerhalb des Repos
- Änderungen an den Werkstatt-Skills selbst (Quelle bleibt `how_we_work`)
- Formatumbau archivierter Stories auf das `.vorhaben/`-Format

**Uncertainties:** none

## Clarifications

Korrekturrunde (2026-12-07):

- **Alte Story umziehen?** Vorschlag: `.stories/2-erstes-kapitel` mit Spike
  aufs neue Format umbauen. → Owner: „die story ist fertig“. Sie zieht
  unverändert als Archiv nach `.vorhaben/fertig/`; die Uncertainty zum
  Formatumbau entfällt.
- **`AGENTS.md` ganz ersetzen** statt nur ergänzen (alte Abschnitte zeigen
  auf gelöschte Skills)? → ja.
- **Regel-Dateien umbenennen** und Inhalt behalten statt leerer Gerüste? → ja.
- **Name des Haupt-Agenten**, Vorschlag „Pettersson“? → „Pettersson ist ok“,
  dann korrigiert: „es muss Pettersson heißen“.

Grill-Runde (2026-12-07):

- **G1 Ticket 17 (Abnahme echte Handys) ist offen.** Als erledigt nach
  `done/`, dann Story nach `fertig/`? → ja (a).
- **G2 Diese Story** direkt umsetzen (die alten Skills werden dabei
  gelöscht, also ohne `/implement-story`) und am Ende ebenfalls nach
  `.vorhaben/fertig/` ziehen, `.stories/` löschen? → ja.
- **G3 Commits mit GitHub-Issue-Nummer?** → nein: „neue nummer ohne gh“.
  Kein GitHub-Issue; lokale Nummer 3 (nächste freie nach `2`), Commits mit
  `(#3)`, Branch `3-kinder-werkstatt`.
- **G4 Nummern ab jetzt** lokal nach `vorhaben-ablage.md`, kein GitHub-Issue
  für neue Vorhaben? → ja.
- **G5 `pages.yml`** nur den Skript-Aufruf ändern? → ja.
