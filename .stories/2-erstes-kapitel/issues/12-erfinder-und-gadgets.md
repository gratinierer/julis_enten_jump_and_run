Label: ready-for-agent
Blocked by: 09, 10

# 12: Erfinder und Gadgets

## What to build

Trifft der Spieler den Erfinder, pausiert das Spiel und er wählt auf drei Karten: Supersprung-Stiefel (20 s), Turbo-Stiefel (20 s) oder Jetpack (10 s, fliegen solange Sprung gehalten). Ein Tipp wählt sofort, Spielknöpfe sind währenddessen ausgeblendet. Zeitbalken oben rechts, blinkend in den letzten 3 s. Mit Wut gilt je Eigenschaft der stärkere Wert. Siehe spec.md „Spielregeln“ (Gadgets, Wut + Gadget), issues/done/02-touch-steuerung.md.

## Acceptance criteria

- [ ] Erfinder-Begegnung an fester Stelle aus den Level-Daten öffnet die Auswahl; Spiel pausiert, Spielknöpfe ausgeblendet
- [ ] Drei Karten mit Dauer; Antippen wählt sofort, ←/→ + Enter am Rechner
- [ ] Supersprung 20 s, Turbo 20 s, Jetpack 10 s (Sprung halten = fliegen); Sprungknopf zeigt beim Jetpack „FLIEGEN“ mit Restzeit-Ring, einmaliger Hinweis „Sprung halten zum Fliegen“
- [ ] Zeitbalken oben rechts mit Sekunden, letzte 3 s blinkend; Gadget verfällt spätestens am Levelende
- [ ] Wut + Gadget: Sprunghöhe und Laufgeschwindigkeit nehmen jeweils den stärkeren Wert, nicht die Summe; der wirksame Balken ist hervorgehoben
- [ ] Kern-Tests decken Pause, Wahl, Dauer, Jetpack-Flug, Verfall und den stärkeren Wert ab
