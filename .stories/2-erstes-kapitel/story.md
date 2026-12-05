Authored: 2026-12-05 by claude-opus-5-5

# 2-erstes-kapitel: Erstes Kapitel – Enten-Jump-and-Run fürs Handy

GitHub issue: [#2](https://github.com/gratinierer/julis_enten_jump_and_run/issues/2)

**Goal:** Ein Jump-and-Run, das nur mit JavaScript als statische Seite auf
GitHub Pages läuft und auf dem Handy spielbar ist. Ursprüngliche Spielidee:
`/workspaces/julian/julian_spiel_neu/spiel.md` (siehe Clarifications).

## Frame

**Reading:** Ein Jump-and-Run im Browser, nur JavaScript und statische
Dateien, gehostet auf GitHub Pages. Spielbar auf dem Handy im Querformat
mit Touch-Knöpfen und am Rechner mit der Tastatur. Die Figuren sind eigene
Enten, keine Disney-Figuren. Diese Story liefert das erste vollständige
Kapitel: 5 Level, zwei Figuren, Helfer, Gadgets und einen ersten Boss.

**Touches:**
- FE: Spielschleife, Physik, Level, Figuren aus Code-Formen, Touch- und Tastatursteuerung, Sound (Web Audio), Web-App-Manifest
- BE: none
- infra: GitHub Pages, ausgeliefert über GitHub Actions
- data: none (kein Spielstand gespeichert)
- security: none

**In:**
- Laufen, Springen, Schwerkraft, Plattformen, Abgründe, ein einfacher Gegnertyp (draufspringen besiegt ihn, Berührung kostet ein Leben)
- 3 Leben; alle Leben verloren → aktuelles Level (bzw. Bosskampf) neu, Münzen dieses Levels weg, frühere bleiben
- Münzen mit Zähler; alle 100 Münzen ein Extraleben
- 5 Level, danach Bosskampf gegen den ersten Boss (eine Räuberbande)
- 2 eigene Figuren: der reiche Erpel (normal) und der Hitzkopf
- Hitzkopf stolpert über Hindernisse (Steine/Kanten, nicht zufällig), Stolpern hält ihn kurz an; nach 3 Stolperern 10 s Wutmodus: höher springen, schneller laufen, sammelt keine Münzen; danach Stolperzähler auf 0
- Figurenwahl auf einem Auswahlbildschirm vor jedem Level, auch vor dem Boss; kein Wechsel mitten im Level
- Neffen-Begegnung (fest im Level-Design, höchstens einmal pro Level, nicht in jedem Level): gibt einen Pfadfinder-Ruf, einmal pro Begegnung, ausgelöst mit Enter bzw. Touch-Knopf; der Trupp sammelt 15 s lang alle Münzen im Umkreis von 2 Figurenhöhen, auch während des Wutmodus
- Erfinder-Begegnung (fest im Level-Design, höchstens einmal pro Level): Wahl zwischen Supersprung-Stiefeln (20 s), Turbo-Stiefeln (20 s) und Jetpack (10 s, Sprungtaste halten)
- Gadget und Wut addieren sich nicht: es gilt jeweils der stärkere Wert
- Gadgets und Pfadfinder-Ruf verfallen am Levelende
- Selbst erzeugter Sound (Effekte für Sprung, Münze, Treffer, Wut; kurze Melodie), keine fremde Musik
- Steuerung: Pfeiltasten + Enter; auf dem Handy Touch-Knöpfe im Querformat, im Hochformat ein „Bitte drehen“-Hinweis
- Web-App-Manifest für „Zum Home-Bildschirm“ (Vollbild auf dem iPhone); auf Android zusätzlich Fullscreen-API
- Grafik aus Code-Formen, später austauschbar gegen eigene Zeichnungen
- Alle Texte auf Deutsch
- Veröffentlichung auf GitHub Pages

**Out:**
- Disney-Figuren, -Namen und -Bilder (eigene Figuren mit denselben Rollen; Julian benennt und gestaltet sie, bis dahin Arbeitstitel)
- Shop und Upgrades (Münzen werden nur gezählt und für Extraleben verwendet) – nächste Story
- Schwierigkeitsstufen einfach/mittel/schwer – nächste Story
- Spielstand speichern
- Weitere Bosse
- Echte Zeichnungen / Pixel-Art

**Uncertainties:**
- Spiel-Technik (reines Canvas vs. Spiel-Bibliothek ohne Build-Schritt) → spike
- Anordnung der Touch-Knöpfe im Querformat → mockup
- Grafikstil der eigenen Enten aus Code-Formen → mockup
- Ablauf und Mechanik des Bosskampfs → mockup

## Clarifications

### Ursprüngliche Anfrage

„ich möchte ein spiel programmieren, das js-only auf githubpages gehostet
werden kann und mit dem handy spielbar ist.“ Inhalt aus `spiel.md`:

> jump and run mit den figuren Dagobert duck und donald duck. man kann man
> nach jedem level switchen alle 5 level kommt ein boss wie die
> panzerknacker, klaas klever, MC money sack oder anderen gegnern der Ducks.
> auf der strecke liegen münzen die man aufsammel kann um damit zwischen den
> levels upgrades für bestimmte charaktere zu kaufen. auf den strecken trifft
> man manchmal tick trick und track oder daniel düsentrieb an. tick trick und
> track geben dir die fähigkeit das fähnchen fieselschweif zu rufen mit der
> entertaste die für ihn 15 sekunden geld im umkreis von zwei dagoberts geld
> einsammeln. die level werdn mit schwer eimpfach oder mittel gekennzeichnet.
> mit den pfeiltasten bewegt man sich. wenn man herr düsentrieb antrrifft hat
> man die wahl zwische supersprung stiefeln, supergeschwindigkeits stiefeln
> oder einem jetpack. wenn man mit dagobert spielt ist alles normal.wenn man
> mit donald spielt kann man stolpern und wenn man 3 mal gestolpert ist wird
> er wüten. wenn er wütend wird sammelt er zwar kein geld mehr auf, kann aber
> auch höher springen , aber auch schneller laufen.

Vorab vom Agenten angemerkt: Die Disney-Figuren werden nicht nachgebaut;
eigene Enten übernehmen dieselben Rollen. Die Gesamtidee ist größer als eine
Story; vorgeschlagen war zunächst nur ein spielbarer Kern.

### Korrekturrunde 1

- F1 Eigene Figuren statt Disney? → **Ja**, Namen später, bis dahin Arbeitstitel.
- F2 Erste Story nur spielbarer Kern? → **Korrigiert:** zusätzlich drin: zweite Figur und Wutmodus, Neffen und Pfadfinder, Erfinder-Gadgets, Bosse, Sound.
- F3 Startfigur der normale reiche Erpel? → **Ja**.
- F4 Querformat auf dem Handy, „Bitte drehen“ im Hochformat? → **Ja, quer**.
- F5 Abgründe und einfacher Gegner, 3 Leben? → **Ja**.
- F6 Grafik zuerst aus Code-Formen, später austauschbar? → **Ja**.

### Korrekturrunde 2

- F7 5 Level, danach erster Boss (Räuberbande), weitere Bosse später? → **Ja**.
- F8 Hitzkopf stolpert über Hindernisse, nicht zufällig? → **Ja**.
- F9 Wut 10 s, höher/schneller, keine Münzen, Zähler danach 0? → **Ja**.
- F10 Pfadfinder-Ruf einmal pro Begegnung, 15 s, Umkreis 2 Figurenhöhen? → **Ja**.
- F11 Gadget bis Levelende? → **Nein:** Jetpack 10 s, Stiefel 20 s.
- F12 Sound selbst erzeugt, keine fremde Musik? → **Ja**.
- F13 Shop/Upgrades und Schwierigkeitsstufen in eine eigene nächste Story? → **Ja**.

### Grill-Runde

- G1 Alle Leben verloren → Level (bzw. Bosskampf) neu, Münzen dieses Levels weg, frühere bleiben? → **Ja, und alle 100 Münzen gibt es ein Leben.**
- G2 Pfadfinder sammeln während der Wut weiter? → **Ja**.
- G3 Wut und Gadget addieren sich nicht, stärkerer Wert gilt? → **Ja**.
- G4 Figurenwechsel nur zwischen Leveln (auch vor dem Boss), Gadgets/Ruf verfallen am Levelende? → **Ja**.
- G5 Neffen und Erfinder höchstens einmal pro Level, fest im Level-Design? → **Ja**.
- G6 Web-App-Manifest für Vollbild auf dem iPhone, Fullscreen-API auf Android? → **Ja**.
- G7 Alle Texte auf Deutsch? → **Ja**.
- G8 Trotz Größe eine Story mit vielen Tickets? → **Ja**.
