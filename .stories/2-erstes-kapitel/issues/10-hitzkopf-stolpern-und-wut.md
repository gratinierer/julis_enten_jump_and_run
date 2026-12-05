Label: ready-for-agent
Blocked by: 08, 09

# 10: Hitzkopf: Stolpern und Wut

## What to build

Mit dem Hitzkopf stolpert man über sichtbare Stolpersteine und Kanten; jeder Stolperer hält kurz an und füllt den Stolperzähler ○○○. Beim dritten wird er 10 s wütend: höher springen, schneller laufen, keine Taler; roter pulsierender Rand, Dampf, WUT-Balken, grauer Talerzähler. Danach beginnt der Zähler bei 0. Der reiche Erpel stolpert nie. Siehe spec.md „Spielregeln“ (Stolpern).

## Acceptance criteria

- [ ] Stolpersteine in den Level-Daten; Hitzkopf stolpert im Laufen darüber (nicht zufällig), kurzer Halt, Zähler +1
- [ ] Stolperzähler im HUD nur beim Hitzkopf
- [ ] 3. Stolperer → 10 s Wut: höhere Sprunghöhe, höhere Laufgeschwindigkeit, Figur sammelt keine Taler; danach Zähler 0
- [ ] Darstellung: Hitzkopf wütend, roter pulsierender Rand, WUT-Zeitbalken mit Sekunden (letzte 3 s blinkend), Talerzähler grau
- [ ] Reicher Erpel stolpert nicht
- [ ] Kern meldet Ereignisse `stolpern` und `wut`
- [ ] Kern-Tests decken Stolpern, Wutbeginn, keine Taler, Dauer und Reset ab
