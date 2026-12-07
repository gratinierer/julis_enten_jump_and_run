# Herkunft

Die Skills in diesem Ordner sind eine deutsche Fassung der Skills aus dem
Repo `how_we_work`, Stand Commit `f6dad8d`. Sie sind für Kinder ab etwa 11
Jahren geschrieben. Anders als ihre Vorbilder brauchen sie kein GitHub und
kein `gh`: Vorhaben werden im Repo selbst nummeriert. Spätere Änderungen in
`how_we_work` nachzuziehen, ist eine eigene Arbeit.

## Skills und ihre Vorbilder

| Deutscher Skill | Englisches Vorbild in `how_we_work` | Von Matt Pocock (MIT) |
|---|---|---|
| `werkstatt-einrichten` | `setup-project` | |
| `vorhaben-starten` | `start-story` | |
| `idee-beschreiben` | `frame` | |
| `nachbohren` | `grilling` | ja |
| `unklares-klaeren` | `de-risk` | |
| `probestueck-bauen` | `prototype` | ja |
| `nachschlagen` | `research` | ja |
| `auswahl-frage` | `decision-form` | |
| `bauplan-schreiben` | `to-spec` | ja |
| `in-aufgaben-teilen` | `to-tickets` | ja |
| `plan-pruefen` | `review-story` | |
| `plan-hinweise-klaeren` | `address-story-review-findings` | |
| `bauen` | `implement-story` | ja |
| `erst-testen` | `tdd` | ja |
| `code-pruefen` | `review-code` | |
| `code-hinweise-klaeren` | `address-code-review-findings` | |
| `wie-gehts-weiter` | `whats-next` | |

Hilfsdateien kommen mit ihrem Skill. Die von `probestueck-bauen` heißen
auf Deutsch `LOGIK.md` (Vorbild `LOGIC.md`) und `OBERFLAECHE.md` (Vorbild
`UI.md`). `plan-pruefen` bringt `rules-axis.md` und `next.md` aus
`review-story` mit, unter denselben Namen, und dazu als Datei die Vorlage
`plan-pruefung.md`, die im Vorbild im Text des Skills steht. Seine
Hilfsdatei `entscheidungen.md` (Merkzettel für wichtige Entscheidungen) ist
eine Übertragung von `ADR-FORMAT.md` aus dem Skill `domain-modeling`, der
selbst nicht mitkommt; anders als dort wird ein Merkzettel nie geändert,
nur ein umgeworfener bekommt die Zeile `Ersetzt durch: NNNN`. `code-pruefen`
bringt `smell-baseline.md` aus `review-code` mit, unter demselben Namen, und
ebenso die Vorlage `code-pruefung.md` als eigene Datei; `caller-mode.md`
aus `review-code` fällt weg, weil nur `deliver` es braucht. `erst-testen`
bringt `mocking.md` und `tests.md` aus `tdd` mit, unter denselben Namen;
`bauen` hat keine eigenen Hilfsdateien. Zwei stammen
aus dem Skill
`codebase-design`, der selbst nicht mitkommt:

| Vorbild | Deutsche Fassung liegt bei | Von Matt Pocock (MIT) |
|---|---|---|
| `MATERIALITY.md` | `plan-pruefen` | ja |
| `MINIMAL-CHANGE.md` | `code-pruefen` | ja |

Die Regeln in `MINIMAL-CHANGE.md` sind schon im Vorbild frei übertragen
aus dem Skill ponytail von Dietrich Gebert
(https://github.com/DietrichGebert/ponytail, `skills/ponytail/SKILL.md`,
MIT); übernommen ist nur der Inhalt.

## Lizenz

Was in den Tabellen mit „ja“ markiert ist, stammt von Matt Pococks Skills
und steht unter der MIT-Lizenz. Die deutschen Fassungen sind Bearbeitungen
davon. Der Lizenztext mit dem Copyright-Vermerk liegt daneben in
`LIZENZ-mattpocock`.
