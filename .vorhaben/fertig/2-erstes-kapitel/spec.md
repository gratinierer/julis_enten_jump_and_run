# 2-erstes-kapitel: Spec – Erstes Kapitel

Label: ready-for-agent

GitHub issue: [#2](https://github.com/gratinierer/julis_enten_jump_and_run/issues/2) ·
Frame und Klärungen: [story.md](story.md) · Entscheidungsübersicht: [map.md](map.md)

Quellen: `story.md` (Frame, Clarifications) und die `## Answer`s von
[01](issues/done/01-spiel-technik.md), [02](issues/done/02-touch-steuerung.md),
[03](issues/done/03-grafikstil.md), [04](issues/done/04-bosskampf.md) sowie die Artefakte
[01 Spike-README](artifacts/01-spiel-technik/README.md),
[02 Mockup](artifacts/02-touch-steuerung/mockup.md),
[03 Spike-README](artifacts/03-grafikstil/README.md),
[04 Mockup](artifacts/04-bosskampf/mockup.md) (Spike-Code auf den lokalen
Branches `proto/2-01-spiel-technik` und `proto/2-03-grafikstil`).

## Problem Statement

Julian möchte ein eigenes Jump-and-Run mit Enten spielen und herzeigen können –
auf dem Handy, ohne App-Store und ohne Server, einfach über einen Link. Es gibt
bisher nur eine Spielidee (`spiel.md`) und keinen Code. Die Idee nutzt
Disney-Figuren, die nicht verwendet werden dürfen; das Spiel braucht eigene
Figuren mit denselben Rollen.

## Solution

Ein Browser-Spiel aus reinem JavaScript und statischen Dateien, veröffentlicht
auf GitHub Pages. Auf dem Handy spielt man im Querformat mit Touch-Knöpfen, am
Rechner mit den Pfeiltasten und Enter. Das erste Kapitel besteht aus 5 Leveln
und einem Bosskampf gegen eine Räuberbande. Vor jedem Level wählt man zwischen
zwei eigenen Enten: dem reichen Erpel (normal) und dem Hitzkopf (stolpert und
wird wütend). Unterwegs sammelt man Taler (alle 100 ein Extraleben), trifft
die Neffen (Pfadfinder-Ruf) und den Erfinder (Gadgets). Grafik und Sound
entstehen im Code; die Figuren lassen sich später gegen Julians eigene
Zeichnungen tauschen.

## User Stories

### Spielen und Erreichbarkeit

1. Als Spieler möchte ich das Spiel über einen GitHub-Pages-Link im Handy-Browser öffnen, damit ich nichts installieren muss.
2. Als Spieler möchte ich das Spiel auch am Rechner im Browser spielen, damit ich es überall spielen kann.
3. Als Spieler auf dem iPhone möchte ich das Spiel zum Home-Bildschirm hinzufügen, damit es ohne Browserleiste im Vollbild läuft.
4. Als Spieler auf Android möchte ich, dass das Spiel beim Start in den Vollbildmodus wechselt, damit mehr Platz für das Level bleibt.
5. Als Spieler, der das Handy hochkant hält, möchte ich den Hinweis „Bitte dreh dein Handy quer.“ sehen, damit ich weiß, wie das Spiel gedacht ist.
6. Als Spieler möchte ich, dass das Spiel im Hochformat pausiert und beim Zurückdrehen weiterläuft, damit ich nichts verpasse.
7. Als Spieler möchte ich alle Texte auf Deutsch lesen, damit ich alles verstehe.
8. Als Spieler möchte ich, dass das Spiel schnell lädt, auch im Mobilfunknetz, damit ich sofort loslegen kann.

### Steuerung

9. Als Handy-Spieler möchte ich mit dem linken Daumen ◀ und ▶ drücken, damit ich laufe.
10. Als Handy-Spieler möchte ich mit dem rechten Daumen auf einen großen Sprungknopf drücken, damit ich springe.
11. Als Handy-Spieler möchte ich gleichzeitig laufen und springen (zwei Finger), damit ich über Abgründe komme.
12. Als Handy-Spieler möchte ich mit dem Daumen von ◀ nach ▶ gleiten, ohne abzusetzen, damit ich schnell die Richtung wechsle.
13. Als Handy-Spieler möchte ich, dass die Seite beim Spielen nicht scrollt, zoomt oder ein Kontextmenü öffnet, damit nichts das Spiel stört.
14. Als Handy-Spieler möchte ich, dass die Knöpfe halb durchsichtig sind und nur die unteren Ecken bedecken, damit ich das Level sehe.
15. Als Handy-Spieler mit Notch möchte ich, dass Knöpfe und Anzeigen nicht unter Notch oder Home-Balken liegen, damit ich alles erreiche.
16. Als Spieler mit großem Handy möchte ich, dass die Knöpfe mit der Bildschirmhöhe wachsen, damit sie gut zu treffen sind.
17. Als Rechner-Spieler möchte ich mit ←/→ laufen, mit ↑ springen und mit Enter den Pfadfinder-Ruf auslösen, damit ich ohne Maus spiele.
18. Als Spieler möchte ich auf Auswahlbildschirmen mit ←/→ wählen und mit Enter bestätigen, damit die Tastatur überall reicht.

### Grundmechanik

19. Als Spieler möchte ich laufen, springen und auf Plattformen landen, damit ich das Level durchquere.
20. Als Spieler möchte ich, dass die Kamera mir durch ein Level folgt, das breiter ist als der Bildschirm, damit die Level spannend lang sind.
21. Als Spieler möchte ich ein Leben verlieren, wenn ich in einen Abgrund falle, damit Abgründe gefährlich sind.
22. Als Spieler möchte ich die Rennschnecke besiegen, indem ich auf sie springe, und dabei nach oben abprallen, damit ich mich wehren kann.
23. Als Spieler möchte ich ein Leben verlieren, wenn mich die Rennschnecke seitlich berührt, damit sie eine Gefahr ist.
24. Als Spieler möchte ich nach einem Treffer kurz blinken und geschützt sein, damit ich nicht sofort wieder ein Leben verliere.
25. Als Spieler möchte ich mit 3 Leben in ein Level starten, damit ich Fehler machen darf.
26. Als Spieler möchte ich am Levelende ein Ziel erreichen, damit ich weiß, dass das Level geschafft ist.
27. Als Spieler möchte ich, dass ich nach Verlust aller Leben zur Figurenwahl desselben Levels zurückkehre und das Level neu beginne, damit ich es nochmal versuchen kann.
28. Als Spieler möchte ich, dass beim Neustart nur die Taler dieses Levels verloren gehen und die aus früheren Leveln bleiben, damit Fortschritt nicht verloren geht.

### Taler und Extraleben

29. Als Spieler möchte ich Taler auf der Strecke einsammeln, damit ich etwas zu sammeln habe.
30. Als Spieler möchte ich oben links meinen Talerstand sehen, damit ich weiß, wie viel ich habe.
31. Als Spieler möchte ich bei jeweils 100 gesammelten Talern ein Extraleben bekommen, damit sich Sammeln lohnt.
32. Als Spieler möchte ich oben links meine Leben als Herzen sehen, damit ich weiß, wie viele Versuche ich noch habe.
33. Als Spieler möchte ich, dass die Taler ein Logo tragen, damit sie wie echte Spiel-Taler aussehen.

### Figuren und Figurenwahl

34. Als Spieler möchte ich vor jedem Level zwischen dem reichen Erpel und dem Hitzkopf wählen, damit ich abwechseln kann.
35. Als Spieler möchte ich auf der Figurenwahl eine kurze Regelbeschreibung jeder Figur lesen, damit ich weiß, was sie unterscheidet.
36. Als Spieler möchte ich eine Figurenkarte antippen und dann „LOS!“ drücken, damit ich nicht versehentlich mit der falschen Figur starte.
37. Als Spieler möchte ich, dass beim ersten Level der reiche Erpel vorausgewählt ist und danach die zuletzt gespielte Figur, damit ich schnell weiterkomme.
38. Als Spieler möchte ich auf der Figurenwahl meine Leben und Taler sehen, damit ich meinen Stand kenne.
39. Als Spieler möchte ich die Figur auch vor dem Bosskampf wählen, damit ich mit meiner Lieblingsfigur kämpfe.
40. Als Spieler möchte ich mitten im Level nicht die Figur wechseln können, damit die Figurenwahl eine echte Entscheidung ist.

### Hitzkopf: Stolpern und Wut

41. Als Hitzkopf-Spieler möchte ich über Stolpersteine und Kanten stolpern, die ich sehen kann, damit das Stolpern fair ist und nicht zufällig passiert.
42. Als Hitzkopf-Spieler möchte ich, dass ein Stolperer mich kurz anhält, damit er sich wie Stolpern anfühlt.
43. Als Hitzkopf-Spieler möchte ich einen Stolperzähler (○○○) sehen, damit ich weiß, wann die Wut kommt.
44. Als Hitzkopf-Spieler möchte ich nach dem dritten Stolperer 10 Sekunden lang wütend werden, damit ich höher springe und schneller laufe.
45. Als Hitzkopf-Spieler möchte ich, dass ich im Wutmodus keine Taler einsammle, damit die Wut einen Preis hat.
46. Als Hitzkopf-Spieler möchte ich die Wut an rotem, pulsierendem Bildschirmrand, „WUT“-Zeitbalken, grauem Talerzähler und dampfender Figur erkennen, damit ich weiß, was gerade gilt.
47. Als Hitzkopf-Spieler möchte ich, dass der Stolperzähler nach der Wut wieder bei 0 beginnt, damit die Wut wiederkommen kann.
48. Als Spieler mit dem reichen Erpel möchte ich nicht stolpern, damit sich die Figuren unterschiedlich spielen.

### Neffen und Pfadfinder-Ruf

49. Als Spieler möchte ich in manchen Leveln die drei Neffen treffen, damit es Überraschungen gibt.
50. Als Spieler möchte ich beim Treffen der Neffen einen Pfadfinder-Ruf bekommen, damit ich ihn im richtigen Moment einsetzen kann.
51. Als Spieler möchte ich den RUF-Knopf immer an derselben Stelle sehen – grau ohne Ruf, leuchtend mit Ruf –, damit ich weiß, ob ich rufen kann.
52. Als Spieler möchte ich mit Enter bzw. dem RUF-Knopf den Pfadfindertrupp rufen, damit er 15 Sekunden lang alle Taler im Umkreis von 2 Figurenhöhen für mich einsammelt.
53. Als Spieler möchte ich einen 15-Sekunden-Ring am RUF-Knopf und einen „TRUPP“-Zeitbalken sehen, damit ich weiß, wie lange der Trupp noch sammelt.
54. Als Hitzkopf-Spieler im Wutmodus möchte ich, dass der Trupp trotzdem weitersammelt und der Talerzähler dann weiterzählt, damit sich Ruf und Wut kombinieren lassen.
55. Als Spieler möchte ich, dass ein nicht genutzter Ruf am Levelende verfällt, damit jedes Level frisch beginnt.

### Erfinder und Gadgets

56. Als Spieler möchte ich in manchen Leveln den Erfinder treffen und zwischen Supersprung-Stiefeln, Turbo-Stiefeln und Jetpack wählen, damit ich mir einen Vorteil aussuche.
57. Als Spieler möchte ich, dass das Spiel während der Gadget-Auswahl pausiert und die Spielknöpfe ausgeblendet sind, damit ich in Ruhe wähle und nichts versehentlich drücke.
58. Als Spieler möchte ich ein Gadget mit einem Tipp sofort auswählen (oder ←/→ + Enter), damit es schnell weitergeht.
59. Als Spieler mit Supersprung-Stiefeln möchte ich 20 Sekunden lang höher springen, damit ich hohe Plattformen erreiche.
60. Als Spieler mit Turbo-Stiefeln möchte ich 20 Sekunden lang schneller laufen, damit ich weite Strecken schaffe.
61. Als Spieler mit Jetpack möchte ich 10 Sekunden lang fliegen, solange ich die Sprungtaste halte, damit ich über Hindernisse schwebe.
62. Als Jetpack-Spieler möchte ich, dass der Sprungknopf „FLIEGEN“ und einen Restzeit-Ring zeigt und einmalig der Hinweis „Sprung halten zum Fliegen“ erscheint, damit ich weiß, wie es geht.
63. Als Spieler möchte ich oben rechts einen Zeitbalken für mein Gadget sehen, der in den letzten 3 Sekunden blinkt, damit ich nicht überrascht werde.
64. Als Hitzkopf-Spieler mit Gadget im Wutmodus möchte ich, dass jeweils der stärkere Wert gilt und hervorgehoben wird, damit ich nicht aus dem Bild springe.
65. Als Spieler möchte ich, dass ein Gadget spätestens am Levelende verfällt, damit jedes Level frisch beginnt.

### Bosskampf

66. Als Spieler möchte ich nach Level 5 gegen die Räuberbande kämpfen, damit das Kapitel einen Höhepunkt hat.
67. Als Spieler möchte ich, dass der Bosskampf auf einem Bildschirm ohne Scrollen und ohne Abgründe stattfindet, damit ich die ganze Bande immer sehe.
68. Als Spieler möchte ich, dass immer nur ein Räuber kämpft und die anderen oben anfeuern, damit der Kampf übersichtlich bleibt.
69. Als Spieler möchte ich den Flinken besiegen, der hin und her läuft und nach 1 s Hocke mit „!“ einen Hüpfer macht.
70. Als Spieler möchte ich den Werfer besiegen, der nach 1 s Ausholen Säcke wirft und nach 3 Würfen herunterspringt und 3 s lang stampfbar ist.
71. Als Spieler möchte ich den Dicken besiegen, der 1,5 s scharrt, losstürmt, an die Wand prallt und 2 s benommen stampfbar ist.
72. Als Spieler möchte ich jeden Räuber mit 2 Sprüngen auf ihn besiegen (6 insgesamt) und das an einer Trefferanzeige sehen, damit ich meinen Fortschritt kenne.
73. Als Spieler möchte ich, dass ein getroffener Räuber 1,5 s blinkt und 5 Taler aus seinem Beutesack fallen lässt, damit Treffer sich lohnen.
74. Als Spieler möchte ich, dass jeder Angriff mit Bewegung, Symbol und Ton angekündigt wird und es kein Zeitlimit gibt, damit der Kampf für Kinder fair ist.
75. Als Spieler möchte ich nach einem Treffer an mir an Ort und Stelle weiterkämpfen und die bisherigen Treffer an der Bande behalten, damit ich nicht von vorn anfangen muss.
76. Als Spieler möchte ich nach Verlust aller Leben zur Figurenwahl und dann den Bosskampf von vorn beginnen, wobei nur die Taler aus dem Kampf verloren gehen.
77. Als Hitzkopf-Spieler möchte ich auch in der Arena an zwei Steinen stolpern und die Wut gezielt auslösen können, wobei die Wut keinen zusätzlichen Schaden macht.
78. Als Spieler möchte ich nach dem Sieg „Kapitel 1 geschafft!“ mit meiner Talersumme und der gefesselten Bande sehen und „Bosskampf nochmal“ oder „Zum Start“ wählen können.

### Grafik und Sound

79. Als Spieler möchte ich weiche, pastellige, ganz leicht pixelige Figuren und Hintergründe sehen, damit das Spiel freundlich aussieht.
80. Als Spieler möchte ich, dass Brille, Fliege, Masken und Halstücher auch in Spielgröße erkennbar sind, damit ich die Figuren unterscheide.
81. Als Spieler möchte ich orange Ziegel-Plattformen und klar erkennbare Abgrundkanten sehen, damit ich weiß, wo ich stehen kann.
82. Als Spieler möchte ich, dass das Bild auf hochauflösenden Handy-Bildschirmen scharf ist, damit es gut aussieht.
83. Als Spieler möchte ich Töne für Springen, Taler, Treffer und Wut hören, damit das Spiel lebendig wirkt.
84. Als Spieler möchte ich eine kurze, selbst erzeugte Melodie hören, damit das Spiel Stimmung hat.
85. Als Julian möchte ich später eigene Zeichnungen einer Figur einsetzen können, ohne Spielcode zu ändern, damit das Spiel wirklich mein eigenes wird.
86. Als Julian möchte ich den Figuren später eigene Namen geben können, damit sie zu meinen Figuren werden.

### Entwicklung und Veröffentlichung

87. Als Entwickler möchte ich, dass jeder Push auf den Hauptbranch automatisch auf GitHub Pages veröffentlicht wird, damit der Link immer den neuesten Stand zeigt.
88. Als Entwickler möchte ich das Spiel lokal mit einem einfachen statischen Server starten, damit ich ohne Build-Schritt entwickle.
89. Als Entwickler möchte ich die Spiellogik ohne Browser mit gescripteten Eingaben testen, damit Regeln wie Wut, Ruf und Extraleben abgesichert sind.
90. Als Entwickler möchte ich die Level als Daten beschreiben, damit neue Level ohne neuen Code entstehen.

## Implementation Decisions

### Technik ([01](issues/done/01-spiel-technik.md))

- **Reines Canvas 2D**, keine Spiel-Bibliothek, kein Build-Schritt, keine
  Laufzeit-Abhängigkeiten. Eigene Spielschleife mit fester Simulationsrate
  60 Hz, Rechteck-Kollision (AABB), Kamera mit Levelgrenzen; Zeichnen scharf
  über `devicePixelRatio`.
- **JavaScript-Module** (abweichend vom Verdict in 01, das klassische
  Script-Tags für `file://` nennt; vom Nutzer am 2026-12-05 beim Abgleich der
  Test-Schnittstelle in `to-spec` bestätigt): nötig, damit derselbe Spielkern im Browser und unter
  Node getestet wird. Folge: lokal über einen statischen Server
  (`python3 -m http.server`) starten, nicht per Doppelklick. Auf GitHub Pages
  ohne Einschränkung.
- **Veröffentlichung**: GitHub Actions veröffentlicht die statischen
  Spieldateien bei jedem Push auf `main` auf GitHub Pages. Ausgeliefert werden
  nur die Spieldateien, nicht `.stories/`, `docs/` oder Tests.
- **Web-App-Manifest** (Name, Querformat, `display: fullscreen`/`standalone`,
  Icon aus Code-Grafik exportiert als Textquelle oder SVG) für „Zum
  Home-Bildschirm“ auf dem iPhone; auf Android Fullscreen-API beim ersten
  „LOS!“ (Nutzergeste).
- Kein Speichern: Neuladen der Seite beginnt bei Level 1.

### Module

1. **Spielkern (Simulation)** – die einzige tiefe Schicht und die eine
   Test-Schnittstelle. Reine Logik ohne DOM, Canvas oder Audio. Schnittstelle:
   - Spiel anlegen aus Kapitel-Daten → Spielzustand.
   - `schritt(zustand, eingabe)` rechnet einen festen 1/60-s-Schritt weiter.
     `eingabe` ist der Zustand der logischen Tasten
     (`links`, `rechts`, `sprung`, `ruf`, `bestaetigen`, `auswahlLinks`,
     `auswahlRechts`) bzw. die gewählte Karte.
   - Der Zustand ist von außen lesbar (Bildschirm/Phase, Figur, Position,
     Leben, Taler, Stolperzähler, aktive Timer für Wut/Gadget/Trupp,
     Ruf verfügbar, Bandentreffer, Ereignisse dieses Schritts wie
     `taler`, `sprung`, `treffer`, `wut`, `sieg` für Sound und Effekte).
   - Enthält: Physik und Kollision, Gegner, Abgründe, Leben und Schutzzeit,
     Taler und Extraleben, Stolpern und Wut, Neffen und Pfadfindertrupp,
     Erfinder und Gadgets, Bosskampf-Zustandsmaschine, Bildschirmabfolge.
2. **Bildschirmabfolge** (Teil des Kerns): Figurenwahl → Level n → (Erfinder-
   Auswahl als Pause im Level) → Levelende → Figurenwahl → … → Level 5 →
   Figurenwahl „Bosskampf“ → Bosskampf → Sieg. Alle Leben verloren → Figurenwahl
   desselben Levels/Bosskampfs. Hochformat-Pause wird von außen gesetzt.
3. **Kapitel-/Level-Daten**: 5 Level + Boss-Arena als Daten (Kacheln bzw.
   Rechtecke für Boden/Plattformen/Abgründe, Taler, Stolpersteine,
   Rennschnecken, Ziel, optional genau eine Neffen- und/oder eine
   Erfinder-Begegnung an festen Stellen, nie zufällig). Neffen und Erfinder
   kommen nicht in jedem Level vor, im Bosskampf nie. Insgesamt so viele
   Taler, dass im Kapitel mindestens ein Extraleben erreichbar ist.
4. **Renderer**: zeichnet den Zustand auf das Canvas. Stil Variante 4
   ([03](issues/done/03-grafikstil.md)): Pastell, keine Umrisse,
   Farbverlauf-Himmel, runde Hügel; ganz leicht pixelig (≈48 Blöcke pro
   Figurenhöhe: in eine kleine Offscreen-Leinwand zeichnen und ohne Glättung
   hochskalieren; Hintergrund/Kacheln mit derselben Blockgröße); Plattformen
   als orange Ziegel-Klötzchen und Abgrundkante wie Variante 2; **Taler mit
   Logo**. Figuren wie im Spike (reicher Erpel, Hitzkopf normal/wütend, drei
   Neffen, Erfinder, Rennschnecke, Räuber der Flinke/der Werfer/der Dicke).
5. **Figuren-Zeichner mit Bild-Austausch**: jede Figur ist eine Zeichenfunktion
   `(ctx, x, y, größe, zustand)` in einer Tabelle; ein zentraler Aufruf nimmt
   zuerst ein Bild aus einer Sprite-Tabelle, wenn eines hinterlegt ist
   (skaliert auf die Größe, an den Füßen verankert, bei Blick nach links
   gespiegelt), sonst die Code-Zeichnung. Aus dem Spike übernommen
   ([03](issues/done/03-grafikstil.md)):

   ```
   drawFigur(ctx, key, x, y, size, state):
     if SPRITES[key]   → Bild (oder Frames + fps; Variante für "wütend")
     else              → FIGUREN[key](ctx, x, y, size, state)
   ```
6. **Eingabe**: übersetzt Tastatur und Touch in die logischen Tasten des
   Kerns. Touch-Knöpfe sind HTML-Elemente über dem Canvas, Pointer-Events mit
   Zuordnung Finger → Knopf (Mehrfinger, Gleiten zwischen ◀ und ▶);
   `touch-action: none`, Overscroll/Zoom/Long-Press/Kontextmenü/Textauswahl
   unterdrückt ([01](issues/done/01-spiel-technik.md)).
7. **HUD und Menüs** ([02](issues/done/02-touch-steuerung.md)): Herzen, Taler,
   Stolperzähler (nur Hitzkopf) oben links; Zeitbalken für Gadget/Wut/Trupp
   oben rechts mit Sekunden, letzte 3 s blinkend; Figurenwahl (zwei Karten,
   Regeltext, „LOS!“), Gadget-Auswahl (drei Karten mit 20/20/10 s, Spiel
   pausiert, Spielknöpfe ausgeblendet), „Bitte drehen“-Vollbild nur auf
   Touch-Geräten, Siegbildschirm. Kein Pause-Knopf. Alle sichtbaren Texte
   (Menüs, Hinweise, Regeltexte, HUD-Beschriftungen) sind deutsch.
8. **Sound**: Web Audio, alle Töne und eine kurze Melodie im Code erzeugt;
   ausgelöst über die Ereignisse des Kerns. Audio startet erst nach der
   ersten Nutzergeste („LOS!“).

### Spielregeln (vom Kern umgesetzt)

- **Touch-Layout** ([02](issues/done/02-touch-steuerung.md)): ◀ ▶ unten
  links (je 64 px), Sprung ▲ unten rechts (80 px, rund), RUF (56 px) links
  oberhalb von Sprung; Größe wächst mit der Bildschirmhöhe (min. 64/56 px,
  max. 110 px); Safe-Area + 12 px Rand; 25–35 % deckend, beim Drücken voll.
  Ziel: höchstens ~10 % des Spielbilds verdeckt. Bezugsgröße 844 × 390,
  geprüft auch 667 × 375.
- **Leben**: Start eines Levels/Bosskampfs mit 3 Leben; Treffer → 1 Leben weg,
  2 s Schutz (blinkend); Abgrund → 1 Leben weg, Neustart am Levelanfang
  bzw. letzter sicherer Stelle (Level-Daten); in der Schutzzeit nach einem
  Treffer kostet ein Sturz kein Leben, nur zurück an die sichere Stelle. 0 Leben → Figurenwahl desselben
  Levels, Taler dieses Levels verfallen.
- **Extraleben**: jedes Mal, wenn der dauerhafte Talerstand eine neue
  Hunderterschwelle erreicht, +1 Leben. Eine Schwelle zählt nur einmal, auch
  wenn Taler durch Neustart wieder verloren gehen.
- **Stolpern** (nur Hitzkopf): Berührung eines Stolpersteins/einer Kante im
  Laufen → kurzer Halt, Zähler +1; bei 3 → 10 s Wut (höher springen,
  schneller laufen, keine Taler durch die Figur), danach Zähler 0.
- **Pfadfinder-Ruf**: Begegnung mit den Neffen → 1 Ruf (einmal pro
  Begegnung). Auslösen → 15 s lang sammelt der Trupp alle Taler im Umkreis
  von 2 Figurenhöhen um die Figur, auch im Wutmodus. Ruf und laufender Trupp
  verfallen am Levelende.
- **Gadgets**: Erfinder-Begegnung → Auswahl (Spiel pausiert):
  Supersprung-Stiefel 20 s, Turbo-Stiefel 20 s, Jetpack 10 s (fliegen,
  solange Sprung gehalten). Verfallen spätestens am Levelende.
- **Wut + Gadget**: Werte addieren sich nicht; je Eigenschaft
  (Sprunghöhe, Laufgeschwindigkeit) gilt der stärkere Wert.
- **Figurenwahl**: vor jedem Level und vor dem Bosskampf; Vorauswahl erst
  Erpel, dann zuletzt gespielte Figur; kein Wechsel im Level.

### Bosskampf ([04](issues/done/04-bosskampf.md))

Zustandsmaschine aus dem Mockup:

```
Figurenwahl → Phase1 (der Flinke) → Phase2 (der Werfer) → Phase3 (der Dicke) → Sieg
  je Phase: 2 Treffer zum Weiterschalten; jede Phase: alle Leben weg → Figurenwahl
```

- Arena: ein Bildschirm, kein Scrollen, keine Abgründe, Wände links/rechts,
  3 Plattformen (mit normaler Sprunghöhe erreichbar), 2 Stolpersteine nahe
  den Rändern, untere Ecken frei von Gefahren. HUD zusätzlich mit
  Trefferanzeige je Räuber.
- Der Flinke: läuft hin und her; Hüpfer nach 1 s Hocke + „!“; immer von oben
  verwundbar.
- Der Werfer: auf hoher Plattform, wirft Säcke im Bogen nach 1 s Ausholen;
  nach 3 Würfen springt er herunter, 3 s stampfbar.
- Der Dicke: scharrt 1,5 s (Staub, Richtungspfeil), Sturmlauf, prallt an die
  Wand, 2 s benommen → stampfbar.
- Treffer am Räuber: Abprall der Ente, Räuber 1,5 s blinkend/unverwundbar,
  5 Taler aus dem Beutesack (max. 30 im Kampf). Treffer an der Ente: 1 Leben,
  2 s Schutz, Kampf läuft weiter, Bandentreffer bleiben. Alle Leben weg:
  Figurenwahl, dann Kampf von vorn, Taler aus dem Kampf weg.
- Der Hitzkopf kann an den beiden Arena-Stolpersteinen stolpern und so die
  Wut gezielt auslösen (Regeln wie im Level).
- Wut macht nicht mehr Schaden: ein Sprung auf einen Räuber = 1 Treffer.
- Kein Zeitlimit; Ziel ca. 1–2 Minuten Kampfdauer; jeder Angriff angekündigt
  durch Bewegung, Symbol und Ton.
- Sieg: „Kapitel 1 geschafft!“, Talersumme, gefesselte Bande, Melodie;
  Knöpfe „Bosskampf nochmal“ und „Zum Start“.

## Testing Decisions

- **Eine Test-Schnittstelle: der Spielkern.** Tests legen ein Spiel aus
  (Test-)Level-Daten an, spielen gescriptete Eingaben über `schritt` ab und
  prüfen nur den von außen sichtbaren Zustand und die Ereignisse – nie
  interne Hilfsfunktionen. Gute Tests beschreiben eine Spielregel aus
  Spielersicht, z. B. „Hitzkopf stolpert 3× → Wut 10 s → Taler werden nicht
  gezählt, Trupp sammelt trotzdem“.
- Getestet werden: Laufen/Springen/Landen, Abgrund und Gegnertreffer,
  Draufspringen, Schutzzeit, Leben und Levelneustart samt Taler-Verfall,
  Extraleben-Schwellen (auch nach Verlust), Stolpern/Wut/Zähler-Reset,
  Ruf-Erwerb/-Auslösung/Umkreis/Dauer/Verfall, Gadget-Wahl/-Dauer/Verfall,
  stärkerer Wert bei Wut + Gadget, Bildschirmabfolge inkl. Figurenwahl vor
  dem Boss und nach Verlust, Bosskampf-Phasen, Treffer und Sieg, Pause bei
  Gadget-Auswahl und Hochformat.
- Werkzeug: der eingebaute Test-Runner von Node, ohne Abhängigkeiten;
  `scripts/check` (bisher ein Skelett, das nichts prüft) wird in Ticket 05
  zum echten Check ausgebaut und führt ihn aus (still bei Erfolg).
- Zusätzlich ein Test, der die 5 echten Level und die Arena lädt und prüft,
  dass sie gültig sind (Ziel vorhanden, höchstens eine Neffen- und eine
  Erfinder-Begegnung je Level, keine im Bosskampf, genug Taler für ein
  Extraleben im Kapitel).
- Nicht automatisch getestet: Renderer, Touch-Gefühl, Sound, Manifest.
  Dafür eine **Prüfliste zum Durchspielen auf echten Handys** (iPhone Safari
  inkl. Home-Bildschirm, Android Chrome inkl. Vollbild): Knöpfe erreichbar
  und mehrfingerfähig, kein Scrollen/Zoomen, Notch/Home-Balken frei,
  Dreh-Hinweis, flüssiges Spiel, Ladezeit im Mobilfunk, Schärfe, Ton nach
  „LOS!“. Abnahme der Story erst nach dieser Prüfung.
- Prior art: keine im Repo (es gibt noch keinen Code); die Spikes auf
  `proto/2-01-spiel-technik` und `proto/2-03-grafikstil` dienen als Vorlage
  für Schleife, Kollision, Eingabe und Figuren, nicht als Tests.

## Out of Scope

- Disney-Figuren, -Namen und -Bilder (eigene Figuren mit denselben Rollen).
- Shop und Upgrades (Taler werden nur gezählt und für Extraleben genutzt) –
  nächste Story.
- Schwierigkeitsstufen einfach/mittel/schwer – nächste Story.
- Spielstand speichern.
- Weitere Bosse und Kapitel.
- Echte Zeichnungen / Pixel-Art und endgültige Figurennamen (nur der
  Austausch-Mechanismus ist drin).
- Pause-Knopf; umschaltbares Knopf-Layout.
- Automatische Browser-/Oberflächentests.

## Further Notes

- **Frame impacts** aus den Uncertainty-Tickets:
  - [01](issues/done/01-spiel-technik.md): Eigene Bildschirmabfolge (Figurenwahl → Level → Boss) und Timer werden selbst gebaut; Test auf einem echten Handy wird Abnahmepunkt.
  - [02](issues/done/02-touch-steuerung.md): Figurenwahl auch nach Verlust aller Leben (vor dem Neustart des Levels); Spiel pausiert während Gadget-Auswahl und im Hochformat; kein Pause-Knopf.
  - [03](issues/done/03-grafikstil.md): Taler bekommen ein Logo (Motiv offen).
  - [04](issues/done/04-bosskampf.md): Bosskampf-Arena ohne Abgründe und ohne Neffen/Erfinder; Münzen im Bosskampf nur aus Beutesäcken; Siegbildschirm „Kapitel 1 geschafft!“ als Ende des Kapitels.
- **Abweichung von 01**: statt klassischer `<script>`-Tags JavaScript-Module,
  damit der Spielkern unter Node testbar ist; Folge: kein Start per
  Doppelklick, lokal über `python3 -m http.server`. Vom Nutzer am 2026-12-05
  beim Abgleich der Test-Schnittstelle bestätigt.
- **Offen, ohne die Umsetzung zu blockieren**: Motiv des Taler-Logos (bis
  Julian eines entwirft, ein schlichtes eigenes Symbol); Namen der Figuren
  (bis dahin Arbeitstitel); genaue Level-Layouts (entstehen in den Tickets als
  Daten).
- **In der Spec festgelegte Annahmen** (aus dem Frame abgeleitet, nicht
  einzeln abgefragt): Extraleben-Schwelle zählt nur einmal; Abgrund-Sturz
  setzt an den Levelanfang bzw. eine sichere Stelle zurück; Neustart eines
  Levels beginnt wieder mit 3 Leben.
- Die Spikes bleiben lokale Branches (`proto/2-01-spiel-technik`,
  `proto/2-03-grafikstil`) und werden nicht gemergt; der echte Code entsteht
  neu.
- `SECURITY_RULES.md` und `CODING_STANDARDS.md` sind noch leere Skelette;
  `/review-code` läuft erst, wenn `SECURITY_RULES.md` ausgefüllt und datiert ist.
