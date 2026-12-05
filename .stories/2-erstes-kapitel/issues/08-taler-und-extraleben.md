Label: ready-for-agent
Blocked by: 07

# 08: Taler und Extraleben

## What to build

Auf der Strecke liegen Taler, der Spieler sammelt sie ein und sieht den Stand oben links. Bei jeder neuen Hunderterschwelle gibt es ein Extraleben. Beim Level-Neustart verfallen nur die Taler dieses Levels. Siehe spec.md „Spielregeln“ (Extraleben) und „Further Notes“ (Annahmen).

## Acceptance criteria

- [ ] Taler aus den Level-Daten werden bei Berührung eingesammelt; Zähler oben links
- [ ] Taler unterscheiden dauerhaften Stand (frühere Level) und Stand dieses Levels
- [ ] Jede neue Hunderterschwelle des Gesamtstands gibt +1 Leben; eine Schwelle zählt nur einmal, auch nach Verlust von Talern
- [ ] Level-Neustart: Taler dieses Levels verfallen, frühere bleiben
- [ ] Kern meldet ein Ereignis `taler` pro eingesammeltem Taler (für späteren Sound)
- [ ] Kern-Tests decken Einsammeln, Schwelle, einmalige Schwelle und Verfall ab
