# 03: Grafikstil der eigenen Enten aus Code-Formen

Label: ready-for-agent
Type: prototype
Blocked by: none

## Question

Wie sehen die eigenen Figuren aus, wenn sie aus Code-Formen gezeichnet
werden: der reiche Erpel, der Hitzkopf (normal und wütend), die drei
Neffen, der Erfinder, der einfache Gegner und die Räuberbande? Welche
Farben und Merkmale machen sie unterscheidbar, ohne an Disney-Figuren
angelehnt zu sein? Wie werden sie später gegen eigene Zeichnungen
austauschbar?

## Artifact

Mockup: eine HTML-Seite mit allen Figuren nebeneinander in Spielgröße,
dazu eine Level-Kachel (Boden, Plattform, Münze, Stolperstein) als
Stilprobe. Julian wählt aus und gibt den Figuren Arbeitsnamen.

## Context

Frame in `../story.md`: eigene Figuren mit denselben Rollen wie in der
ursprünglichen Idee; Grafik aus Code-Formen, später austauschbar.

## Answer

Verdict (user, 2026-12-05): **Variante 4 „Rund & weich, leicht pixelig“** mit zwei Ergänzungen.

- Grundlage Variante 1: Pastellfarben, keine Umrisse, Farbverlauf-Himmel, runde Hügel.
- Ganz leicht verpixelt: ca. 48 Blöcke pro Figurenhöhe (in eine kleine Offscreen-Leinwand zeichnen, ohne Glättung hochskalieren); Hintergrund und Kacheln mit derselben Blockgröße.
- Plattformen als orange Ziegel-Klötzchen wie in Variante 2.
- **Ergänzung:** Logo auf den Talern (Motiv noch offen → in der Spec klären oder von Julian entworfen).
- **Ergänzung:** Abgrundkante wie in Variante 2.
- Figuren als Arbeitsstand: reicher Erpel (grüner Kopf, lila Weste, goldene Fliege), Hitzkopf (gelb, rotes Stirnband, Blitz-Shirt; wütend rot-orange mit Dampf), drei Neffen (Halstücher; Federschopf / Brille / Rucksack), Erfinder (brauner Erpel, weißer Kittel, Schutzbrille, Schraubenschlüssel), einfacher Gegner Rennschnecke, Räuberbande (grau, Augenmaske, Schlapphut, Beutesack; Hutfarben orange/petrol/lila). Namen und Zeichnungen von Julian später.
- Austausch gegen Zeichnungen: jede Figur ist eine `draw<Name>(ctx, x, y, size, state)`-Funktion in einer Tabelle; `drawFigur` nimmt zuerst ein Bild aus `SPRITES[key]`, wenn vorhanden.

Hinweis: Auf Pastell heben sich die Figuren schwächer ab als im Sticker-Stil; ein dünner Umriss bleibt als spätere Option.

Artifact: [README.md](../../artifacts/03-grafikstil/README.md), Spike-Branch `proto/2-03-grafikstil` (Commits `b94c8f9`, `44e09ab`; lokal, nicht gepusht).

Frame impact: Taler bekommen ein Logo (Motiv offen).
