Label: ready-for-agent
Blocked by: 07

# 09: Figurenwahl und Bildschirmabfolge

## What to build

Vor jedem Level wählt der Spieler zwischen reichem Erpel und Hitzkopf auf zwei Karten mit kurzer Regelbeschreibung und startet mit „LOS!“ (Tastatur: ←/→ + Enter). Ein Levelziel beendet das Level, danach kommt die Figurenwahl für das nächste Level. Sind alle Leben weg, geht es zur Figurenwahl desselben Levels zurück. Der Hitzkopf ist wählbar, spielt sich aber noch normal (Stolpern kommt in 10). Siehe spec.md „Module“ 2 und 7, issues/done/02-touch-steuerung.md.

## Acceptance criteria

- [ ] Bildschirmabfolge im Kern: Figurenwahl → Level n → Levelziel → Figurenwahl n+1; 0 Leben → Figurenwahl desselben Levels
- [ ] Figurenwahl: zwei Karten mit Regeltext, Antippen wählt (dicker Rahmen), „LOS!“ startet; ←/→ + Enter am Rechner; Leben und Taler klein sichtbar
- [ ] Vorauswahl: erstes Level reicher Erpel, danach zuletzt gespielte Figur
- [ ] Kein Figurenwechsel im Level
- [ ] Mindestens zwei Test-Level hintereinander spielbar
- [ ] Kern-Tests decken Abfolge, Vorauswahl und Rückkehr nach 0 Leben ab
