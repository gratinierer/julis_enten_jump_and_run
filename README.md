# Julis Enten-Jump-and-Run

Ein Browser-Spiel aus reinem JavaScript, veröffentlicht auf GitHub Pages.
Das Spiel liegt im Ordner `spiel/`, nur dieser Ordner wird veröffentlicht.

## Lokal starten

Das Spiel nutzt JavaScript-Module, deshalb geht es nicht per Doppelklick,
sondern über einen kleinen lokalen Server:

```
cd spiel
python3 -m http.server
```

Dann `http://localhost:8000` im Browser öffnen. Steuerung: Pfeil links/rechts
laufen, Pfeil hoch springen; auf dem Handy (quer) die Knöpfe ◀ ▶ ▲.

## Tests

Node (ab Version 22) reicht, es gibt keine Abhängigkeiten:

```
scripts/pruefen
```

`scripts/pruefen` ist still, wenn alles passt, und zeigt sonst die Ausgabe des
fehlgeschlagenen Schritts. Nur die Tests: `node --test`.

## Veröffentlichung

Bei jedem Push auf `main` prüft ein GitHub-Actions-Workflow
(`.github/workflows/pages.yml`) den Stand und veröffentlicht `spiel/`.
Einmalig nötig: in den Repo-Einstellungen unter *Settings → Pages → Source*
den Wert **GitHub Actions** wählen.
