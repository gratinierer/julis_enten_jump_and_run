# 04: Ablauf und Mechanik des Bosskampfs

Label: ready-for-agent
Type: prototype
Blocked by: none

## Question

Wie läuft der Kampf gegen die Räuberbande nach Level 5 ab: Wie sieht die
Arena aus, wie greifen die Räuber an, wie besiegt man sie (z. B. mehrmals
draufspringen), wie viele Treffer braucht es, und wie fühlen sich die beiden
Figuren darin an (auch der Wutmodus)? Gibt es im Bosskampf Münzen,
Neffen oder Erfinder?

## Artifact

Mockup: Ablaufskizze des Kampfes in Phasen (Arena, Angriffsmuster,
Trefferzahl, Sieg/Niederlage) als HTML-Seite oder Markdown-Skizze, zur
Abnahme durch den Nutzer.

## Context

Frame in `../story.md`: Bosskampf nach 5 Leveln; Figurenwahl auch vor dem
Boss; bei Verlust aller Leben wird nur der Bosskampf wiederholt.

## Answer

Verdict (user, 2026-12-05): angenommen, wie im Mockup mit allen Empfehlungen.

- Arena: ein Bildschirm, kein Scrollen, keine Abgründe, Wände links/rechts, 3 Plattformen, 2 Stolper-Steine am Rand.
- Eigene Räuberbande (Maske, Schlapphut, Beutesack; unterscheidbar nach Größe/Hutfarbe; Namen von Julian), 3 Räuber nacheinander, immer nur einer aktiv, je 2 Treffer (6 gesamt):
  1. der Flinke: läuft, Hüpfer nach 1 s Hocke + „!“;
  2. der Werfer: wirft Säcke nach 1 s Ausholen, springt nach 3 Würfen runter → 3 s stampfbar;
  3. der Dicke: scharrt 1,5 s, Sturmlauf, prallt an die Wand → 2 s benommen, stampfbar.
- Treffer am Räuber: Abprall, Räuber 1,5 s geschützt, 5 Münzen aus dem Beutesack (max. 30).
- Treffer an der Ente: 1 Leben weg, 2 s Schutz, Kampf läuft an Ort und Stelle weiter, Bandentreffer bleiben.
- Alle Leben weg: Figurenwahl, dann Kampf von vorn, Münzen aus dem Kampf weg.
- Wut macht nicht mehr Schaden; ein Sprung = ein Treffer für beide Figuren.
- Keine Neffen, kein Erfinder im Bosskampf.
- Jeder Angriff angekündigt (Bewegung, Symbol, Ton), kein Zeitlimit, ca. 1–2 Minuten.
- Sieg: „Kapitel 1 geschafft!“, Münzsumme, Knöpfe „Bosskampf nochmal“ und „Zum Start“.

Artifact: [mockup.md](../../artifacts/04-bosskampf/mockup.md)

Frame impact: Bosskampf-Arena ohne Abgründe und ohne Neffen/Erfinder; Münzen im Bosskampf nur aus Beutesäcken; Siegbildschirm „Kapitel 1 geschafft!“ als Ende des Kapitels.
