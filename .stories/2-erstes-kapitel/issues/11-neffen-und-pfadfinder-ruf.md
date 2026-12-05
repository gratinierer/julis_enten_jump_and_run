Label: ready-for-agent
Blocked by: 08

# 11: Neffen und Pfadfinder-Ruf

## What to build

Trifft der Spieler die drei Neffen, bekommt er einen Pfadfinder-Ruf. Mit dem RUF-Knopf oder Enter ruft er den Trupp, der 15 s lang alle Taler im Umkreis von 2 Figurenhöhen einsammelt – auch während der Wut, dann zählt der Talerzähler weiter. Ruf und Trupp verfallen am Levelende. Siehe spec.md „Spielregeln“ (Pfadfinder-Ruf), issues/done/02-touch-steuerung.md.

## Acceptance criteria

- [ ] Neffen-Begegnung an fester Stelle aus den Level-Daten gibt genau 1 Ruf
- [ ] RUF-Knopf (56 px, links oberhalb von Sprung) immer sichtbar: grau ohne Ruf, leuchtend mit Ruf, 15-s-Ring während der Trupp sammelt; Enter am Rechner
- [ ] Trupp sammelt 15 s alle Taler im Umkreis von 2 Figurenhöhen um die Figur; TRUPP-Zeitbalken oben rechts
- [ ] Trupp sammelt auch, wenn die Figur im Wutmodus keine Taler sammelt (mit 10 zusammen prüfen, sobald 10 da ist)
- [ ] Ruf und laufender Trupp verfallen am Levelende
- [ ] Kern-Tests decken Erwerb, Auslösung, Umkreis, Dauer und Verfall ab
