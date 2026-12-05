Label: ready-for-agent
Blocked by: 09

# 16: Handy-Feinschliff

## What to build

Auf dem Handy fühlt sich das Spiel wie eine App an: zum Home-Bildschirm hinzufügbar (iPhone ohne Browserleiste), auf Android Vollbild beim ersten „LOS!“, im Hochformat ein „Bitte dreh dein Handy quer.“-Hinweis mit Pause, Knöpfe und Anzeigen außerhalb von Notch und Home-Balken, Knöpfe wachsen mit der Bildschirmhöhe. Siehe spec.md „Technik“ und „Spielregeln“ (Touch-Layout), issues/done/02-touch-steuerung.md.

## Acceptance criteria

- [ ] Web-App-Manifest (Name, Querformat, Vollbild/standalone, Icon als Textquelle oder SVG) und passende Meta-Angaben für iOS
- [ ] Android: Fullscreen-API beim ersten „LOS!“
- [ ] Hochformat auf Touch-Geräten: Vollbild-Hinweis mit Dreh-Animation, Spiel pausiert, läuft beim Zurückdrehen weiter
- [ ] Safe-Area-Ränder + 12 px für Knöpfe und HUD
- [ ] Knopfgröße wächst mit der Bildschirmhöhe: min. 64 px (◀ ▶) bzw. 56 px (RUF), Sprung 80 px, max. 110 px; 25–35 % deckend, beim Drücken voll
- [ ] Geprüft bei 844 × 390 und 667 × 375: höchstens ~10 % des Spielbilds verdeckt
