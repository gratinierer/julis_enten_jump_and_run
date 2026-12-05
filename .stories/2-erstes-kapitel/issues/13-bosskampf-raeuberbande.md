Label: ready-for-agent
Blocked by: 08, 09, 10

# 13: Bosskampf gegen die Räuberbande

## What to build

Nach Level 5 folgt nach der Figurenwahl der Bosskampf: eine Arena auf einem Bildschirm, drei Räuber nacheinander mit angekündigten Angriffen, je 2 Treffer durch Draufspringen, Taler aus den Beutesäcken, und am Ende „Kapitel 1 geschafft!“. Siehe spec.md „Bosskampf“ und issues/done/04-bosskampf.md.

Zustandsmaschine (aus dem Mockup):

```
Figurenwahl → Phase1 (der Flinke) → Phase2 (der Werfer) → Phase3 (der Dicke) → Sieg
  je Phase: 2 Treffer zum Weiterschalten; jede Phase: alle Leben weg → Figurenwahl
```

## Acceptance criteria

- [ ] Arena: ein Bildschirm, kein Scrollen, keine Abgründe, Wände, 3 Plattformen, 2 Stolpersteine am Rand, untere Ecken gefahrlos; keine Neffen, kein Erfinder
- [ ] Der Flinke: läuft, Hüpfer nach 1 s Hocke + „!“; Der Werfer: Sackwürfe nach 1 s Ausholen, nach 3 Würfen 3 s stampfbar; Der Dicke: 1,5 s Scharren, Sturmlauf, Wandprall, 2 s benommen
- [ ] Nur ein Räuber aktiv, die anderen feuern oben an; Trefferanzeige je Räuber im HUD
- [ ] Treffer am Räuber: Abprall, 1,5 s blinkend/unverwundbar, 5 Taler aus dem Beutesack (max. 30); Wut macht keinen Zusatzschaden
- [ ] Der Hitzkopf stolpert an den beiden Arena-Stolpersteinen wie im Level und kann so die Wut gezielt auslösen
- [ ] Treffer an der Ente: 1 Leben, 2 s Schutz, Kampf läuft weiter, Bandentreffer bleiben; 0 Leben → Figurenwahl, Kampf von vorn, Taler aus dem Kampf verfallen
- [ ] Sieg: „Kapitel 1 geschafft!“ mit Talersumme und gefesselter Bande, Knöpfe „Bosskampf nochmal“ und „Zum Start“
- [ ] Kein Zeitlimit; Kern meldet Ankündigungs-Ereignisse für Sound
- [ ] Kern-Tests decken Phasenwechsel, Verwundbarkeitsfenster, Treffer, Taler, Neustart und Sieg ab
