Label: ready-for-agent
Blocked by: 06

# 07: Gefahren und Leben

## What to build

Das Level wird gefährlich: Abgründe und die Rennschnecke kosten Leben, Draufspringen besiegt die Schnecke mit Abprall. Der Spieler startet mit 3 Leben, sieht sie als Herzen oben links, blinkt nach einem Treffer 2 s geschützt; sind alle Leben weg, beginnt das Level neu. Siehe spec.md „Spielregeln“ (Leben).

## Acceptance criteria

- [ ] Sturz in einen Abgrund: 1 Leben weg, Neustart am Levelanfang bzw. an der letzten sicheren Stelle aus den Level-Daten; in der Schutzzeit nach einem Treffer kein Lebensverlust, nur zurück an die sichere Stelle
- [ ] Rennschnecke läuft; Sprung von oben besiegt sie mit Abprall; seitliche Berührung kostet 1 Leben
- [ ] Nach einem Treffer 2 s Schutz mit Blinken, in der Zeit kein weiterer Lebensverlust
- [ ] Start mit 3 Leben; Herzen oben links im HUD (Safe-Area beachtet)
- [ ] 0 Leben → Level beginnt neu mit 3 Leben
- [ ] Kern-Tests decken Abgrund, Draufspringen, Seitentreffer, Schutzzeit und Neustart ab
