# 02: Anordnung der Touch-Knöpfe im Querformat

Label: ready-for-agent
Type: prototype
Blocked by: none

## Question

Wo und wie groß liegen die Touch-Knöpfe im Querformat (links/rechts,
Springen, Pfadfinder-Ruf), damit man mit zwei Daumen gut spielt und die
Knöpfe nicht zu viel vom Level verdecken? Wie werden die Gadget-Auswahl beim
Erfinder und die Figurenwahl vor dem Level per Touch bedient? Wie sieht der
„Bitte drehen“-Hinweis im Hochformat aus?

## Artifact

Mockup: eine statische HTML-Seite im Querformat mit Spielbild-Platzhalter
und Knöpfen, auf dem Handy aufrufbar; dazu Skizzen von Figurenwahl,
Gadget-Auswahl und Dreh-Hinweis.

## Context

Frame in `../story.md`: Pfeiltasten + Enter am Rechner; Touch auf dem
Handy; Pfadfinder-Knopf nur nutzbar, wenn ein Ruf verfügbar ist; Jetpack
durch Halten der Sprungtaste.

## Answer

Verdict (user, 2026-12-05): angenommen, wie im Mockup mit allen Empfehlungen.

- Knöpfe fest: ◀ ▶ unten links (64 px), Springen ▲ unten rechts (80 px), RUF (56 px) links oberhalb von Springen; halbtransparent, Safe-Area beachtet; Größe wächst mit Bildschirmhöhe (min. 64/56 px, max. 110 px).
- HUD oben: Herzen, Münzen, Stolperzähler (nur Hitzkopf), Zeitbalken für Gadget/Wut/Trupp.
- RUF immer sichtbar (grau → leuchtend → 15-s-Ring); Jetpack: Sprungknopf wird „FLIEGEN“ mit Restzeit-Ring; Wut: roter pulsierender Rand, Münzzähler grau (zählt weiter, wenn Trupp aktiv); Wut und Gadget beide anzeigen, wirksamer Wert hervorgehoben.
- Figurenwahl: Karte antippen + „LOS!“ (←/→ + Enter); Vorauswahl erst Erpel, dann zuletzt gespielte Figur; „LOS!“ fordert auf Android Vollbild an.
- Gadget-Auswahl: drei Karten, Tipp wählt sofort, Spiel pausiert, Spielknöpfe ausgeblendet.
- „Bitte drehen“: Vollbild-Hinweis, Spiel pausiert; nur auf Touch-Geräten.
- Alle Leben verloren → zurück zur Figurenwahl für dasselbe Level.
- Kein Pause-Knopf in dieser Story.

Artifact: [mockup.md](../../artifacts/02-touch-steuerung/mockup.md)

Frame impact: Figurenwahl auch nach Verlust aller Leben (vor dem Neustart des Levels); Spiel pausiert während Gadget-Auswahl und im Hochformat; kein Pause-Knopf.
