Label: ready-for-agent
Blocked by: 05

# 06: Grafikstil Variante 4 und Figuren-Zeichner

## What to build

Das Spiel sieht aus wie die gewählte Variante 4: Pastell, keine Umrisse, Farbverlauf-Himmel, runde Hügel, ganz leicht pixelig (≈48 Blöcke pro Figurenhöhe), Plattformen als orange Ziegel-Klötzchen und Abgrundkante wie Variante 2, Taler mit Logo. Alle eigenen Figuren existieren als Zeichenfunktionen in einer Tabelle, und ein hinterlegtes Bild ersetzt eine Figur ohne Spielcode-Änderung. Vorlage: Spike-Branch `proto/2-03-grafikstil`, Variante 4. Siehe spec.md „Module“ 4 und 5, issues/done/03-grafikstil.md.

## Acceptance criteria

- [ ] Hintergrund, Boden, Ziegel-Plattformen, Abgrundkante (wie Variante 2) und Taler mit Logo (schlichtes eigenes Symbol, bis Julian eines entwirft) im Stil Variante 4
- [ ] Leichte Verpixelung: Zeichnen in kleine Offscreen-Leinwand, Hochskalieren ohne Glättung; Hintergrund und Kacheln mit derselben Blockgröße
- [ ] Zeichenfunktionen für reicher Erpel, Hitzkopf normal/wütend, drei Neffen, Erfinder, Rennschnecke, der Flinke, der Werfer, der Dicke mit Lauf-/Steh-Animation
- [ ] Zentraler Figuren-Aufruf nimmt zuerst ein Bild aus der Sprite-Tabelle (skaliert, an den Füßen verankert, beim Blick nach links gespiegelt), sonst die Code-Zeichnung; mit einem Testbild nachgewiesen
- [ ] Scharf auf hochauflösenden Bildschirmen (devicePixelRatio)
- [ ] Brille, Fliege, Masken und Halstücher in Spielgröße (Ente ≈56 px bei 390 px Höhe) erkennbar; keine Disney-Namen oder -Anlehnungen
