# 03 Grafikstil: Mockup der eigenen Figuren aus Code-Formen

- **Branch:** `proto/2-03-grafikstil` (Commits `b94c8f9` Varianten 1–3, `44e09ab` Variante 4; nur lokal, nicht gepusht)
- **Ordner:** `prototypes/2-03-grafikstil/` (`index.html`, `stile.js`, `figuren.js`, `seite.js`)
- **Frage:** Wie sehen unsere eigenen Figuren aus, wenn sie aus Canvas-2D-Formen in
  Spielgröße gezeichnet werden: reicher Erpel, Hitzkopf (normal und wütend), drei Neffen,
  Erfinder, einfacher Gegner und Räuberbande? Was macht sie unterscheidbar, ohne an
  Disney-Figuren angelehnt zu sein? Wie werden sie später gegen eigene Zeichnungen getauscht?

## Ansehen

```
git worktree add ../julis_enten_jump_and_run-proto-2-03 proto/2-03-grafikstil
```

Dann `../julis_enten_jump_and_run-proto-2-03/prototypes/2-03-grafikstil/index.html`
doppelklicken (läuft unter `file://`, kein Server nötig). Varianten mit `?v=1`, `?v=2`,
`?v=3`, `?v=4` oder mit der schwebenden Leiste unten (◀ ▶, auch Pfeiltasten ← →).
Knopf „Animation" schaltet zwischen gemischt / alle laufen / alle stehen; Häkchen
„Sprite-Hook testen" ersetzt den reichen Erpel durch ein Bild. `?t=1.3` friert die Zeit ein.
Danach aufräumen: `git worktree remove ../julis_enten_jump_and_run-proto-2-03`.

Jede Variante zeigt: Spielbildschirm 844×390 (Handy quer) mit Himmel, Boden, Plattform,
Münzen, Stolperstein und Abgrund, alle Figuren in Spielgröße (erwachsene Ente 56 px hoch)
mit deutscher Beschriftung, darunter alles 2× vergrößert plus eine beschriftete
Kachel-Stilprobe (Boden, Plattform, Münze, Stolperstein, Abgrundkante).

## Die Figuren (in allen drei Varianten gleich gebaut, Arbeitstitel)

| Figur | Größe | Erkennungsmerkmale |
|---|---|---|
| reicher Erpel | 1,0 | Stockenten-Erpel: grüner Kopf, weißer Halsring, graues Gefieder, braune Brust, lila Weste mit Goldknöpfen, goldene Fliege, Ringel-Schwanzfeder. Kein Hut, kein Mantel. |
| Hitzkopf | 1,0 | gelbe Ente, rotes Stirnband mit flatternden Enden, türkises Shirt mit gelbem Blitz |
| Hitzkopf wütend | 1,0 | Kopf rot-orange, schräge Augenbrauen, offener Schnabel, aufsteigende Dampfwölkchen, Zittern |
| Neffen (3) | 0,68 | gelbe Küken mit großem Kopf und Pfadfinder-Halstuch; Neffe Orange: Federschopf; Neffe Lila: runde Brille; Neffe Türkis: Rucksack. Keine Mützen. |
| Erfinder | 1,0 | rostbraune Ente, weißer Kittel mit Stiften in der Tasche, Schutzbrille auf der Stirn, weiße Federtolle, Schraubenschlüssel. Kein Helfer. |
| einfacher Gegner: Rennschnecke | 0,55 | keine Ente: grüne Schnecke mit rotem Spiralhaus, Stielaugen mit bösem Blick |
| Räuberbande | 0,95 / 1,05 / 1,25 | graue Enten mit schwarzer Augenmaske, Schlapphut, Beutesack mit Münze (wie in 04 beschlossen). der Flinke: klein, dünn, lange Beine, orange Hut; der Werfer: mittel, türkiser Hut, hält einen Sack zum Werfen hoch; der Dicke: groß und breit, lila Hut, großer Sack. Keine Nummern, keine Sträflingskleidung. |

## Die Varianten

1. **Rund & weich** – flache Cartoon-Formen aus Ellipsen, keine Umrisse, Pastell-Farbverlauf
   am Himmel, runde Hügel, Wolken aus Kreisen, Gras mit Bogenkante, runde Holzplanke,
   weicher Schatten. Freundlich wie ein Bilderbuch, aber in Spielgröße verschwimmen
   Figuren und heller Hintergrund etwas (wenig Kontrast an den Rändern).
2. **Klötzchen** – dieselben Formen werden auf ein grobes Raster gerastert (etwa 20 Blöcke
   pro Figurenhöhe), Himmel in Farbstreifen, Treppen-Hügel, Ziegel-Boden, Blockplattform,
   Münze dreht sich in 4 Stufen, Animation abgehackt mit 8 fps. Retro-Gefühl; in Spielgröße
   gehen kleine Merkmale (Brille, Fliege, Augen) teilweise verloren.
3. **Sticker** – dicke dunkle Umrisse, weißer Aufkleberrand um jede Figur, Glanzlichter,
   größere Köpfe (Chibi-Proportionen), knallig blauer Himmel mit Punkteraster, Sonne mit
   Zacken, umrandete Wolken, Plattform und Münze mit Stern. Hebt sich am stärksten vom
   Hintergrund ab.
4. **Rund & weich, leicht pixelig** (`?v=4`, auf Wunsch nachgereicht) – Variante 1 mit
   denselben Pastellfarben, ohne Umrisse, mit Farbverlauf und runden Hügeln, aber ganz
   leicht verpixelt: Figuren, Himmel, Boden, Münzen, Stein und Abgrundkante werden in eine
   kleine Offscreen-Leinwand mit etwa 48 Blöcken pro Figurenhöhe gezeichnet (Blockgröße
   = Figurenhöhe / 48, bei Kacheln 56/48 ≈ 1,17 px) und mit `imageSmoothingEnabled = false`
   hochskaliert. Plattformen sind die orangen Klötzchen aus Variante 2. Brille, Fliege,
   Masken und Halstücher bleiben in Spielgröße lesbar.

## Empfehlung

**Variante 3 (Sticker)**. Gründe: In Spielgröße auf dem Handy sind alle Figuren am besten
lesbar (Umriss + weißer Rand trennen sie von jedem Hintergrund), die großen Köpfe machen
Merkmale wie Maske, Brille, Stirnband und Halstuch sichtbar, und der Stil liegt am
nächsten an Kinderzeichnungen mit Filzstift-Umriss: eigene Zeichnungen von Julian lassen
sich später ohne Stilbruch einsetzen. Aus Variante 1 könnte man die ruhigeren
Hintergrund-Hügel übernehmen, falls der Sticker-Himmel zu unruhig wirkt.

## Austausch gegen Zeichnungen (Sprite-Hook)

Jede Figur ist genau eine Funktion `draw<Name>(ctx, x, y, size, state)` (x/y = Fußpunkt
unten-mittig, size = Höhe in px, state = `{ t, walk, face, angry }`) und steht in der
Tabelle `FIGUREN` (`figuren.js`). Das Spiel ruft nur `drawFigur(ctx, key, x, y, size, state)`
auf. Diese Funktion schaut zuerst in `SPRITES`:

```js
SPRITES.reicherErpel = { img: ladeBild('bilder/erpel.png') };
SPRITES.hitzkopf     = { img: ladeBild('bilder/hitzkopf.png'),
                         angry: ladeBild('bilder/hitzkopf-wuetend.png') };
// später für Laufanimation: { frames: [img1, img2, ...], fps: 8 }
```

Ist ein Bild eingetragen und geladen, wird es auf `size` Höhe skaliert, unten-mittig
angesetzt und bei `face = -1` gespiegelt; sonst zeichnet wie bisher die Code-Funktion.
Sonst ändert sich nichts im Spiel. Im Prototyp zeigt das Häkchen „Sprite-Hook testen"
genau das am reichen Erpel.

Verdict (user, 2026-12-05): Variante 4 (rund & weich, leicht pixelig, Ziegel-Plattformen) angenommen, ergänzt um ein Logo auf den Talern und die Abgrundkante wie in Variante 2.
