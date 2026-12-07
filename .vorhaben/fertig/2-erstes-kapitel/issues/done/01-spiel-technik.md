# 01: Spiel-Technik – reines Canvas oder Spiel-Bibliothek

Label: ready-for-agent
Type: prototype
Blocked by: none

## Question

Womit wird das Spiel gebaut, so dass es ohne Build-Schritt als statische
Seite auf GitHub Pages läuft und auf dem Handy flüssig ist: reines
Canvas 2D mit eigener Spielschleife und Physik, oder eine Spiel-Bibliothek
(z. B. Phaser oder Kaplay), die als Datei im Repo mitgeliefert wird?

## Artifact

Spike: eine kleine Probe-Seite pro Variante mit einer laufenden, springenden
Figur, Plattformen, Münzen und Touch-Knöpfen. Vergleich nach Dateigröße,
Ladezeit, Flüssigkeit auf einem echten Handy (iPhone Safari, Android Chrome)
und Aufwand für Kollision und Kamera.

## Context

Frame in `../story.md`: nur JavaScript, statisch, GitHub Pages, Querformat,
Web Audio für Sound, Web-App-Manifest.

## Answer

Verdict (user, 2026-12-05): **reines Canvas 2D**, ohne Spiel-Bibliothek und ohne Build-Schritt; klassische `<script>`-Tags, eigene feste 60-Hz-Schleife, Rechteck-Kollision, Kamera, devicePixelRatio-scharfes Zeichnen. Touch-Knöpfe als HTML-Elemente über dem Canvas mit Pointer-Events (Mehrfinger), Scroll/Zoom/Long-Press unterdrückt.

Gründe: 0 KB Bibliothek, schnellster Start (~90 ms bei 4× langsamer CPU vs. 255/500 ms), kein WebGL nötig, Formen-Zeichnen passt zum Grafikansatz, Code für Julian lesbar. Kaplay (WebGL-Pflicht) und Phaser (320 KB gzip, unscharf) verworfen.

Nicht geprüft: echtes iPhone/Android (Gefühl, Leistung, Safari-Leisten, Notch), Ladezeit im Mobilfunk → als Prüfpunkt in die Spec.

Artifact: [README.md](../../artifacts/01-spiel-technik/README.md), Spike-Branch `proto/2-01-spiel-technik` (lokal, nicht gepusht).

Frame impact: Eigene Bildschirmabfolge (Figurenwahl → Level → Boss) und Timer werden selbst gebaut; Test auf einem echten Handy wird Abnahmepunkt.
