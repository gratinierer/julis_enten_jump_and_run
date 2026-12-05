Label: ready-for-agent

# 05: Erstes Laufen auf GitHub Pages

## What to build

Der Spieler öffnet den GitHub-Pages-Link auf dem Handy (quer) oder am Rechner und steuert eine Ente durch ein kleines Test-Level: laufen, springen, auf Plattformen landen, die Kamera folgt durch ein Level, das breiter ist als der Bildschirm. Das legt das Gerüst aller weiteren Tickets: Spielkern ohne DOM mit `schritt(zustand, eingabe)` bei fester 60-Hz-Rate, Level als Daten, einfacher Renderer auf Canvas 2D, Eingabe-Übersetzung von Tastatur und Touch-Knöpfen in logische Tasten, JavaScript-Module ohne Build, Node-Tests über `scripts/check`, Veröffentlichung per GitHub Actions. Siehe spec.md „Technik“, „Module“ 1, 3, 4, 6 und „Testing Decisions“.

## Acceptance criteria

- [ ] Spielkern ist reine Logik ohne DOM/Canvas/Audio; `schritt` rechnet einen festen 1/60-s-Schritt aus Zustand + logischen Tasten
- [ ] Laufen, Springen mit Schwerkraft, Landen auf Plattformen (AABB), Kamera mit Levelgrenzen in einem Test-Level aus Daten
- [ ] Tastatur: ←/→ laufen, ↑ springen
- [ ] Touch: ◀ ▶ unten links, ▲ unten rechts als HTML-Knöpfe über dem Canvas, Pointer-Events mit Mehrfinger und Gleiten zwischen ◀ und ▶; kein Scrollen, Zoomen, Long-Press-Menü oder Textauswahl
- [ ] Node-Tests (eingebauter Test-Runner, keine Abhängigkeiten) prüfen Laufen, Springen und Landen über gescriptete Eingaben am Spielkern
- [ ] `scripts/check` wird vom Skelett zum echten Check ausgebaut: führt die Node-Tests aus, bleibt bei Erfolg still und gibt nur bei Fehlern die Ausgabe des fehlschlagenden Schritts aus
- [ ] GitHub Actions veröffentlicht bei Push auf `main` nur die Spieldateien auf GitHub Pages (nicht `.stories/`, `docs/`, Tests)
- [ ] Alle sichtbaren Texte im Spiel sind deutsch (gilt für alle folgenden Tickets)
- [ ] Lokal startbar mit `python3 -m http.server`; README-Abschnitt beschreibt Start und Tests
