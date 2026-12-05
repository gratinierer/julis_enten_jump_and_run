Label: ready-for-agent
Blocked by: 10, 11, 12, 13

# 15: Sound

## What to build

Das Spiel klingt: selbst erzeugte Töne für Springen, Taler, Treffer, Stolpern, Wut, Ruf, Gadget und die Angriffs-Ankündigungen im Bosskampf, dazu eine kurze Melodie. Keine fremde Musik. Siehe spec.md „Module“ 8.

## Acceptance criteria

- [ ] Alle Töne und die Melodie werden mit Web Audio im Code erzeugt, keine Audiodateien fremder Herkunft
- [ ] Töne werden aus den Ereignissen des Spielkerns ausgelöst, ohne Spiellogik im Sound-Modul
- [ ] Audio startet erst nach der ersten Nutzergeste („LOS!“)
- [ ] Jede Angriffs-Ankündigung im Bosskampf hat einen eigenen Ton
