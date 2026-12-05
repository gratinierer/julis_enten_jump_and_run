Label: ready-for-agent
Blocked by: 10, 11, 12, 13

# 14: Die 5 Level des Kapitels

## What to build

Das ganze Kapitel ist von Level 1 bis zum Sieg über die Räuberbande spielbar: fünf echte Level als Daten mit Plattformen, Abgründen, Rennschnecken, Stolpersteinen, Talern und festen Begegnungen mit Neffen und Erfinder (nicht in jedem Level). Siehe spec.md „Module“ 3 und „Testing Decisions“.

## Acceptance criteria

- [ ] Fünf Level als Daten, steigend im Anspruch, Ziel ca. 1–3 Minuten pro Level
- [ ] Neffen und Erfinder je höchstens einmal pro Level, an festen Stellen, nicht in jedem Level; nie im Bosskampf
- [ ] Insgesamt genug Taler, dass im Kapitel mindestens ein Extraleben erreichbar ist
- [ ] Mit beiden Figuren und jedem Gadget schaffbar
- [ ] Test lädt die 5 Level und die Arena und prüft ihre Gültigkeit (Ziel vorhanden, Begegnungsregeln, Talermenge)
- [ ] Ablauf Level 1 → … → Level 5 → Figurenwahl „Bosskampf“ → Bosskampf → Sieg funktioniert
