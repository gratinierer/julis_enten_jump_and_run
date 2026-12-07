# 01 Spiel-Technik: Spike

**Branch:** `proto/2-01-spiel-technik` (Commit `7d72ce4`, nur lokal, nicht gepusht)
**Ticket:** `../../issues/01-spiel-technik.md`

## Frage

Womit wird das Spiel gebaut, so dass es ohne Build-Schritt als statische Seite
auf GitHub Pages läuft und auf dem Handy (quer, Touch-Knöpfe) und am Rechner
(Pfeiltasten) flüssig spielbar ist: reines Canvas 2D mit eigener Spielschleife
und Physik, oder eine mitgelieferte Spiel-Bibliothek (Kaplay, Phaser)?

## Ansehen

```sh
cd /workspaces/julian/julis_enten_jump_and_run
git worktree add ../julis_enten_jump_and_run-proto-2-01 proto/2-01-spiel-technik
# Variante 1: Datei doppelklicken (file:// geht bei allen drei Varianten)
xdg-open ../julis_enten_jump_and_run-proto-2-01/prototypes/2-01-spiel-technik/index.html
# Variante 2: aufs Handy im selben WLAN
cd ../julis_enten_jump_and_run-proto-2-01/prototypes/2-01-spiel-technik
python3 -m http.server 8000   # dann http://<rechner-ip>:8000/ auf dem Handy öffnen
# danach aufräumen
git worktree remove ../julis_enten_jump_and_run-proto-2-01
```

Die Startseite verlinkt drei Varianten mit demselben Level (3200 px breit,
2 Abgründe, 14 Plattformen, 15 Münzen), derselben Ente aus Formen und
derselben Steuerung. Oben rechts steht die FPS-Anzeige.

- `canvas/`: reines Canvas 2D, eigene Schleife (feste 60-Hz-Physik), AABB-Kollision, Kamera
- `kaplay/`: Kaplay 3001.0.19 (`kaplay.js`, klassisches `<script>`)
- `phaser/`: Phaser 4.2.1, Build `phaser-arcade-physics.min.js` (klassisches `<script>`)
- `shared/`: Level-Daten, Eingabe (Pfeiltasten + Touch-Knöpfe) und Seiten-CSS, für alle gleich

## Messungen

Gemessen in Chromium (Playwright, Xvfb, Software-WebGL), Viewport 844×390 mit
DPR 3 (iPhone-quer-ähnlich). **Nicht auf einem echten Handy gemessen.**

| | A: Canvas 2D | B: Kaplay | C: Phaser 4 |
|---|---|---|---|
| Bibliothek (roh / gzip) | 0 | 185 KB / 70 KB | 1,24 MB / 320 KB |
| Eigener Spielcode | 4,0 KB, 77 Zeilen | 2,6 KB, 42 Zeilen | 2,7 KB, 50 Zeilen |
| davon Kollision + Kamera | ~15 Zeilen, selbst geschrieben | ~5 Zeilen (`area`, `body`, `setCamPos`) | ~6 Zeilen (`collider`, `setBounds`, `startFollow`) |
| Bis zum ersten Spielbild (lokal, CPU normal) | ~45 ms | ~110 ms | ~160 ms |
| dasselbe, CPU 4× gedrosselt | ~90 ms | ~255 ms | ~500 ms |
| Ladezeit nur Bibliothek bei ~1,6 Mbit/s (geschätzt aus gzip) | 0 | ~0,35 s | ~1,6 s |
| FPS im Test | 60 | 60 | 60 |
| file:// (Doppelklick) | geht | geht | geht |
| Braucht WebGL | nein | **ja, kein Fallback** (ohne WebGL: „WebGL not supported“, Seite bleibt leer) | nein (WebGL, sonst Canvas) |
| Schärfe bei DPR 3 | scharf (Canvas selbst auf DPR skaliert, ~6 Zeilen) | scharf erst mit `pixelDensity: devicePixelRatio`; Kreise sichtbar eckig | unscharf (640×360 hochskaliert); bräuchte eigene Einstellung |
| Lizenz | – | MIT | MIT |

Touch (in allen drei Varianten gleich, eigene Schicht `shared/input.js`):

- Touch-Knöpfe sind HTML-Elemente über dem Canvas, nicht Teil der Bibliothek. Damit ist die Steuerung unabhängig von der Technik-Wahl und auch später leicht als Mockup-Ergebnis austauschbar.
- Pointer Events, jeder Finger (`pointerId`) wird dem Knopf unter ihm zugeordnet (`elementFromPoint`). Mehrere Finger gleichzeitig (rechts + springen) und Wischen von ◀ nach ▶ gehen; im Test per CDP-Multi-Touch geprüft.
- Gegen Scrollen/Zoomen: `touch-action: none`, `overscroll-behavior: none`, `user-scalable=no` im Viewport, `gesturestart` und `contextmenu` blockiert, `user-select`/`-webkit-touch-callout: none`.
- Kaplay wandelt Touch sonst in Maus um; dort mit `touchToMouse: false` abgeschaltet.
- Hochformat auf Touch-Geräten zeigt „Bitte das Handy drehen“ (reines CSS).

## Empfehlung

**A: reines Canvas 2D**, ohne Bibliothek.

- **Kein Ballast, schnellster Start:** 0 KB Bibliothek, erstes Bild auch mit gedrosselter CPU nach ~90 ms. Phaser kostet ~320 KB gzip und ~0,5 s Start auf schwacher CPU, für ein Spiel aus Rechtecken und Kreisen.
- **Der Aufwand für Physik ist klein:** Kollision und Kamera sind ~15 einfache Zeilen (AABB, Achsen getrennt, feste 60-Hz-Schritte). Alles, was die Story braucht (Abgründe, ein Gegner zum Draufspringen, Münz-Umkreis der Pfadfinder, Supersprung, Turbo, Jetpack, Stolpern an festen Hindernissen), ist mit Rechteck-Kollision machbar und mit eigener Physik leichter genau so einzustellen, wie es sich anfühlen soll.
- **Figuren aus Code-Formen** sind genau das, was die Canvas-2D-API kann (Ellipsen, Pfade, scharf auf jedem DPR). Später gegen Bilder tauschen geht mit `drawImage`.
- **Läuft überall:** kein WebGL nötig. Kaplay bricht ohne WebGL ganz ab.
- **Verständlich für Julian:** ein Spielcode ohne fremde Komponenten- oder Szenen-Begriffe, alles lesbar in eigenen Dateien.

Zweite Wahl wäre Kaplay (weniger eigener Code, kleine Datei), mit den Nachteilen
„nur WebGL“, globale Funktionen und eigene Eigenheiten (Kameramitte, `isGrounded`).
Phaser ist für diesen Umfang zu groß.

Was beim Canvas-Weg selbst gebaut werden muss: Szenen (Figurenwahl, Level,
Boss), einfache Zeitgeber für Gadgets/Wut, Sound über Web Audio (bei allen
Varianten ohnehin eigener Code).

## Nicht geprüft

- **Echtes Handy** (iPhone Safari, Android Chrome): Flüssigkeit, Touch-Gefühl, Akku/Wärme. Bitte mit `python3 -m http.server` im WLAN auf beiden Geräten öffnen und FPS ablesen.
- FPS-Zahlen stammen aus Software-Rendering auf dem Rechner; WebGL-Varianten sind dort eher benachteiligt, die Startzeiten (Skript laden und ausführen) sind aussagekräftiger.
- iOS-Eigenheiten: Vollbild über „Zum Home-Bildschirm“, Safari-Leisten im Querformat, Notch/Safe-Area unter den Knöpfen.
- Ladezeit über echtes Mobilfunknetz (nur aus der gzip-Größe geschätzt; GitHub Pages liefert gzip aus).
- Phaser-Schärfe auf hohem DPR wurde nicht nachgebessert.

**Verdict (user, 2026-12-05): angenommen – reines Canvas 2D, ohne Bibliothek, ohne Build-Schritt.**
