Label: ready-for-agent

# 01: Prüfbefehl und Regel-Dateien umbenennen

## What to build

Der Prüfbefehl und die beiden Regel-Dateien tragen die Namen, die die
Werkstatt-Skills erwarten: Der Prüfbefehl heißt `scripts/pruefen`, die
Code-Regeln `CODE_REGELN.md`, die Sicherheitsregeln `SICHERHEITS_REGELN.md`.
Der Regeltext und das Prüfdatum bleiben; Titel, Kopfkommentar und
Datumszeile bekommen die Form der Werkstatt-Gerüste. Der Pages-Workflow und
das README rufen den neuen Prüfbefehl auf (im Workflow nur der Aufruf, Job-Name
und Rechte bleiben – SICHERHEITS_REGELN Regel 7). Umbenennen mit `git mv`.

## Acceptance criteria

- [ ] `scripts/pruefen` existiert, ist ausführbar, führt `node --test` aus, bleibt bei Erfolg still und endet mit Exit 0; `scripts/check` gibt es nicht mehr.
- [ ] `CODE_REGELN.md` beginnt mit `# Code-Regeln`, deutschem Kopfkommentar und `Zuletzt geprueft: 2026-12-05`; die Regeln sind wörtlich gleich, nur der Verweis auf den Prüfbefehl nennt `scripts/pruefen`.
- [ ] `SICHERHEITS_REGELN.md` beginnt mit `# Sicherheits-Regeln`, deutschem Kopfkommentar und `Zuletzt geprueft: 2026-12-05`; die Regeln sind wörtlich gleich.
- [ ] Der Pages-Workflow ruft `scripts/pruefen` auf; sonst ist er unverändert.
- [ ] Das README nennt `scripts/pruefen` statt `scripts/check`.
