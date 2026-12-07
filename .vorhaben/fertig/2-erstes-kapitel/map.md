# 2-erstes-kapitel: map

Wayfinding map for this story. Each open uncertainty from the frame in
`story.md` is a `Type:` ticket under `issues/`; resolving one appends a
pointer to Decisions so far.

## Notes

- Alle vier Tickets sind unabhängig voneinander (keine Blocker).
- `to-spec` läuft erst, wenn alle `Type:`-Tickets in `issues/done/` liegen.

## Decisions so far

- 02 Touch-Steuerung: feste Knöpfe (◀▶ links, Springen + RUF rechts), HUD oben mit Zeitbalken, Figurenwahl Tipp + „LOS!“, Gadget-Auswahl pausiert das Spiel → [issues/done/02-touch-steuerung.md](issues/done/02-touch-steuerung.md), [Mockup](artifacts/02-touch-steuerung/mockup.md)
- 04 Bosskampf: Ein-Bildschirm-Arena, 3 eigene Räuber nacheinander, je 2 Treffer, angekündigte Angriffe, 5 Münzen pro Treffer, Siegbildschirm „Kapitel 1 geschafft!“ → [issues/done/04-bosskampf.md](issues/done/04-bosskampf.md), [Mockup](artifacts/04-bosskampf/mockup.md)
- 01 Spiel-Technik: reines Canvas 2D, ohne Bibliothek/Build, Touch als HTML-Overlay mit Pointer-Events; Handy-Test offen für die Spec → [issues/done/01-spiel-technik.md](issues/done/01-spiel-technik.md), [README](artifacts/01-spiel-technik/README.md), Branch `proto/2-01-spiel-technik`
- 03 Grafikstil: Variante 4 – rund & weich, leicht pixelig (~48 Blöcke/Figur), Ziegel-Plattformen und Abgrundkante wie Variante 2, Logo auf den Talern (Motiv offen), austauschbar per SPRITES → [issues/done/03-grafikstil.md](issues/done/03-grafikstil.md), [README](artifacts/03-grafikstil/README.md), Branch `proto/2-03-grafikstil`

## Fog

(none – all uncertainties resolved)
