# 3-kinder-werkstatt: Spec – Umstellung auf die Kinder-Werkstatt

Label: ready-for-agent

GitHub issue: keines (lokale Nummer) · Frame und Klärungen: [story.md](story.md)

Quellen: `story.md` (Frame, Clarifications) und die Gesprächsrunde vom
2026-12-07. Es gab keine Uncertainty-Tickets.

## Problem Statement

Julian (etwa 11) soll in diesem Repo selbst mit den Agenten arbeiten. Die
Skills hier sind aber englisch, für Erwachsene geschrieben und hängen an
GitHub-Issues und `gh`. Für ein Kind sind sie zu abstrakt, zu technisch und
zu umständlich. Es gibt inzwischen eine deutsche Kinder-Fassung derselben
Werkstatt, die ohne GitHub auskommt. Das Repo nutzt sie noch nicht.

## Solution

Das Repo stellt ganz auf die Kinder-Werkstatt um: Die alten Skills werden
durch die deutschen ersetzt, und alles, was die neuen Skills im Repo
erwarten, wird so eingerichtet, wie `werkstatt-einrichten` es vorgibt: ein
Haupt-Agent namens Pettersson mit kindgerechten Sprachregeln, Vorhaben unter
`.vorhaben/` mit lokaler Nummer, deutsche Regel-Dateien und ein Prüfbefehl
`scripts/pruefen`. Die bisherigen Inhalte (Code-Regeln, Sicherheitsregeln,
die fertige erste Story) bleiben erhalten, nur unter den neuen Namen und
Orten. Danach startet Julian seine nächste Idee mit
`/vorhaben-starten "Ich möchte …"`.

## User Stories

1. Als Julian möchte ich, dass der Agent mich duzt und in kurzen, einfachen Sätzen schreibt, damit ich ihn verstehe.
2. Als Julian möchte ich, dass der Agent einen Namen hat (Pettersson), damit ich weiß, mit wem ich rede.
3. Als Julian möchte ich höchstens eine Frage pro Nachricht bekommen, damit ich nicht durcheinanderkomme.
4. Als Julian möchte ich Auswahlen als nummerierte Liste bekommen, damit ich einfach mit einer Zahl antworten kann.
5. Als Julian möchte ich eine neue Idee mit `/vorhaben-starten` beginnen, ohne ein GitHub-Konto oder `gh` zu brauchen.
6. Als Julian möchte ich, dass meine Vorhaben automatisch eine Nummer bekommen, damit ich mich nicht darum kümmern muss.
7. Als Julian möchte ich mit `/wie-gehts-weiter` erfahren, was als Nächstes dran ist.
8. Als Julian möchte ich deutsche Skill-Namen (`bauen`, `code-pruefen`, `erst-testen` …), damit ich weiß, was ein Befehl tut.
9. Als Julian möchte ich, dass commit und branch mit einem Bild aus dem Spiel erklärt werden (Speicherpunkt, zweiter Spielstand).
10. Als Julian möchte ich, dass die Regeln für sicheren Code weiter gelten, damit mein Spiel sicher bleibt.
11. Als Julian möchte ich, dass die Code-Regeln für das Spiel (reines JavaScript, Kern ohne Browser, feste Zeitschritte …) weiter gelten, damit das Spiel so gebaut bleibt wie bisher.
12. Als Julian möchte ich, dass das Spiel nach der Umstellung genauso auf GitHub Pages erscheint wie vorher.
13. Als Julian möchte ich, dass das erste Kapitel als fertiges Vorhaben im Archiv liegt, damit ich nachlesen kann, wie es entstanden ist.
14. Als Eltern-Teil (Owner) möchte ich, dass keine alten englischen Skills übrig bleiben, damit der Agent nicht zwischen zwei Abläufen schwankt.
15. Als Owner möchte ich, dass `AGENTS.md` nur noch auf existierende Skills und Dateien verweist, damit keine Sitzung ins Leere läuft.
16. Als Owner möchte ich, dass die Skills 1:1 der Quelle in `how_we_work/kinder-werkstatt` entsprechen, damit spätere Updates einfach nachgezogen werden können.
17. Als Owner möchte ich, dass `HERKUNFT.md` und die MIT-Lizenz von Matt Pocock mitkommen, damit Herkunft und Lizenz nachvollziehbar sind.
18. Als Owner möchte ich, dass der Prüfbefehl still bleibt (keine Ausgabe bei Erfolg), damit das Kontextfenster der Agenten nicht volläuft.
19. Als Owner möchte ich, dass der Workflow für Pages nur den neuen Skriptnamen aufruft und sonst gleich bleibt, damit das Veröffentlichen nicht bricht.
20. Als Owner möchte ich, dass die Umstellung als Commits mit `(#3)` und dem Trailer `Assisted-by: AI` gespeichert wird, ohne Push.
21. Als Agent möchte ich, dass alles, was ich schreibe, deutsch ist und Dateinamen ASCII mit Bindestrichen haben, wie `AGENTS.md` es vorgibt.
22. Als Agent möchte ich die Ablage-Regeln in `docs/regeln/vorhaben-ablage.md` und die Commit-Regeln in `docs/regeln/commit-regeln.md` finden.
23. Als Agent möchte ich, dass `/code-pruefen` die Regeln in `CODE_REGELN.md` und `SICHERHEITS_REGELN.md` mit gültigem Datum findet, damit es sofort prüfen kann.
24. Als Agent möchte ich, dass die nächste Vorhaben-Nummer korrekt aus `.vorhaben/fertig/` abgeleitet wird (also 4).
25. Als Agent möchte ich, dass es kein `.stories/` und kein `docs/agents/` mehr gibt, damit ich nicht nach alten Konventionen arbeite.

## Implementation Decisions

- **Skills ersetzen.** Der Skills-Ordner wird vollständig geleert, auch
  `deliver`, `deploy-on-aws`, `wayfinder`, `grill-me`, `grill-with-docs`,
  `improve-codebase-architecture`, `setup-project`, `codebase-design`,
  `domain-modeling`, `github-pr-review`, `VENDORED.md` und
  `LICENSE-mattpocock`. Dann kommt der Inhalt des Werkstatt-Skills-Ordners
  1:1 hinein, mit allen Hilfsdateien, `HERKUNFT.md` und `LIZENZ-mattpocock`.
  Kein Skill wird angepasst; die Quelle bleibt `how_we_work`.
- **`AGENTS.md` ganz ersetzen** durch die Vorlage aus `werkstatt-einrichten`
  mit `<NAME>` = **Pettersson**. Abweichung vom Skill, der nur ergänzt:
  bewusst entschieden, weil die alten Abschnitte auf gelöschte Skills und
  Dateien zeigen (Clarifications).
- **Ablage-Regeln.** `docs/regeln/vorhaben-ablage.md` und
  `docs/regeln/commit-regeln.md` entstehen 1:1 aus den Vorlagen. Der Ordner
  mit den alten englischen Tracker-, GitHub-, Commit-, Domain- und
  Triage-Regeln entfällt ganz.
- **Regel-Dateien umbenennen statt Gerüste anlegen.** Die Code-Regeln werden
  zu `CODE_REGELN.md`, die Sicherheitsregeln zu `SICHERHEITS_REGELN.md`
  (`git mv`, damit die Geschichte erhalten bleibt). Titel, Kopfkommentar und
  die Datumszeile bekommen die Form der Werkstatt-Gerüste (`# Code-Regeln`,
  `# Sicherheits-Regeln`, `Zuletzt geprueft: 2026-12-05`); die Regeln selbst
  bleiben wörtlich. Ein Verweis auf den alten Prüfbefehl in den Code-Regeln
  wird auf `scripts/pruefen` geändert.
- **Prüfbefehl.** `scripts/check` wird zu `scripts/pruefen` umbenannt
  (`git mv`), Inhalt gleich (`node --test`, still bei Erfolg), Kommentar und
  Meldungen deutsch im Stil von `pruefen-geruest.sh`. Ausführbar bleibt er.
- **Pages-Workflow.** Nur der Skript-Aufruf wechselt auf `scripts/pruefen`;
  Job-Name `check`, Rechte und alles andere bleiben. Damit bleibt
  SICHERHEITS_REGELN Regel 7 (sparsamer Workflow) unberührt.
- **README.** Verweise auf den Prüfbefehl werden nachgezogen; Hinweise auf
  den alten Story-Ablauf, falls vorhanden, zeigen auf die Werkstatt.
- **`.gitignore`.** Bleibt. Der alte Basisblock von `setup-project` ist der
  Vorgänger des Werkstatt-Basisblocks: Seine Kopfzeile `### setup-project ###`
  und der Kommentar darunter (er nennt die alten Skills) werden durch Kopfzeile
  und Kommentar des Basisblocks aus `gitignore-bloecke.md` ersetzt. Sonst
  werden nur fehlende Zeilen des Basisblocks angehängt, nichts entfernt und
  kein zweiter Basisblock angelegt.
- **Archiv der ersten Story.** Ticket 17 der Story 2 wird mit einer Zeile
  „Auf echten Handys abgenommen (Owner, 2026-12-07).“ geschlossen (nach
  `issues/done/`, `Label:`-Zeile entfernt, wie der alte Tracker es
  vorsah). Danach zieht der Ordner unverändert nach
  `.vorhaben/fertig/2-erstes-kapitel/`; kein Umbau auf das neue Format
  (englische Dateinamen bleiben im Archiv).
- **Diese Story** wird direkt umgesetzt, nicht mit `/implement-story` (das
  dabei verschwindet). Zum Schluss zieht ihr Ordner nach
  `.vorhaben/fertig/3-kinder-werkstatt/`, und `.stories/` existiert nicht
  mehr.
- **Nummern.** Diese Story hat die lokale Nummer 3 ohne GitHub-Issue. Ab
  jetzt vergibt `/vorhaben-starten` Nummern nach `vorhaben-ablage.md`; das
  nächste Vorhaben wird 4.
- **Commits.** Auf Branch `3-kinder-werkstatt`, Betreff mit `(#3)`, im
  letzten Absatz `Assisted-by: AI`. Pfade einzeln stagen, kein Push.
  Committen nur auf ausdrückliche Bitte des Owners (alte Commit-Regel
  gilt bis zur Umstellung).
- **Nichts außerhalb des Repos** wird geändert (globale
  Devcontainer-Anweisungen bleiben).

## Testing Decisions

- Es entsteht kein neuer Testcode. Gute Prüfungen hier betrachten nur das
  sichtbare Ergebnis im Repo, nicht den Weg dorthin.
- **Seam 1 – `scripts/pruefen`:** endet still mit Exit 0; die vorhandenen
  Node-Tests (`tests/*.test.js`) bleiben grün. Prior art: das bisherige
  `scripts/check`, das CI im Pages-Workflow aufruft.
- **Seam 2 – Strukturvergleich (einmalig):** `diff -r` zwischen dem
  Skills-Ordner des Repos und dem Werkstatt-Skills-Ordner ist leer.
- **Seam 3 – Verweis-Suche (einmalig):** Außerhalb von `.vorhaben/fertig/`
  und dem Skills-Ordner verweist keine Datei mehr auf `scripts/check`,
  `docs/agents/`, die alten englischen Regel-Dateinamen, `.stories/` oder
  einen gelöschten Skill-Namen.

## Out of Scope

- Spielcode und Tests.
- Push, PR, GitHub-Issues anlegen oder schließen.
- Inhaltliche Änderungen an Code- oder Sicherheitsregeln.
- Globale Devcontainer-Anweisungen außerhalb des Repos.
- Änderungen an den Werkstatt-Skills selbst.
- Umbau archivierter Stories auf das `.vorhaben/`-Format.
- Ein Commit „Werkstatt einrichten“ ohne Nummer: Die Umstellung läuft als
  Vorhaben 3 mit `(#3)`.

## Further Notes

- Keine Uncertainty-Tickets, daher keine `Frame impact:`-Zeilen.
- Nach der Umstellung gibt es `/review-story` und `/review-code` nicht mehr;
  die Prüfung dieser Story muss daher vor dem Löschen der alten Skills
  laufen oder mit den neuen (`/plan-pruefen`, `/code-pruefen`) nach dem
  Umzug.
