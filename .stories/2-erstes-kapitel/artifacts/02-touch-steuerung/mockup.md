# Mockup 02: Touch-Steuerung im Querformat

Low-Fidelity-Skizze (nur Text) zur Frage aus Ticket 02: Wo und wie groß
liegen die Touch-Knöpfe im Querformat, wie werden Figurenwahl und
Gadget-Auswahl per Touch bedient, wie sieht der „Bitte drehen“-Hinweis aus?

Grundlage sind nur das Ticket und `story.md`. Figurennamen sind
Arbeitstitel: **reicher Erpel**, **Hitzkopf**, **Neffen**, **Erfinder**.
Alle Bildschirmtexte auf Deutsch.

Hinweis: Das Ticket nennt als Artefakt eine statische HTML-Seite. Dieses
Dokument ist die Text-Vorstufe dazu; Maße und Anordnung sind so gewählt,
dass sie 1:1 in eine HTML-Seite übertragbar sind.

---

## 1. Bezugsgröße

- Referenz-Bildschirm quer: **844 × 390 CSS-px** (typisches aktuelles
  Handy). Kleinste Zielgröße zum Prüfen: **667 × 375** (älteres kleines
  Handy).
- Sichere Ränder: `env(safe-area-inset-left/right/bottom)`. Quer liegt die
  Kerbe/Kamera links **oder** rechts (je nach Drehrichtung, ca. 44–59 px),
  unten der Home-Balken (ca. 21 px). Alle Knöpfe und HUD-Elemente liegen
  **innerhalb** dieser Ränder; das Spielbild selbst darf bis an den Rand
  gehen.
- Zusätzlicher Abstand zum Rand innerhalb der sicheren Zone: **12 px**.

## 2. Spielbildschirm (HUD + Touch-Knöpfe)

```
 844 x 390 CSS-px, quer
+--------------------------------------------------------------------------------+
|  [safe-left]                                                      [safe-right] |
|   ♥ ♥ ♥        ● 037                     [ JETPACK  ▓▓▓▓░░ 6 s ]               |  <- HUD-Leiste
|                                          [ WUT      ▓▓▓▓▓░ 8 s ]               |     (oben, ~32 px)
|                                          [ TRUPP    ▓▓▓░░░ 9 s ]               |
|                                                                                |
|                                                                                |
|                         ~~~~~ Spielbild (Level) ~~~~~                         |
|                                                                                |
|                                                                                |
|                                                                   .-----.     |
|                                                                  ( RUF  )     |  <- Pfadfinder-
|                                                                   '-----'      |     Ruf, 56 px
|   .------.  .------.                                                .-------.  |
|   |      |  |      |                                               |        | |
|   |  ◀   |  |  ▶   |                                               |   ▲    | |  <- Springen, 80 px
|   |      |  |      |                                               | SPRUNG | |
|   '------'  '------'                                                '-------'  |
|                         [ Home-Balken / safe-bottom ]                         |
+--------------------------------------------------------------------------------+
     linker Daumen                                            rechter Daumen
```

### 2.1 Knöpfe: Lage und Größe

| Knopf | Sichtbare Größe | Trefferfläche | Lage | Taste |
|---|---|---|---|---|
| ◀ Links | 64 × 64 px | 72 × 88 px (bis zur Mitte zwischen beiden Knöpfen und nach oben erweitert) | unten links, 12 px vom sicheren Rand | ← |
| ▶ Rechts | 64 × 64 px | 72 × 88 px | rechts neben ◀, 12 px Abstand | → |
| ▲ Sprung | 80 × 80 px (rund) | 96 × 96 px | unten rechts, 12 px vom sicheren Rand | ↑ |
| RUF (Pfadfinder) | 56 × 56 px (rund) | 64 × 64 px | über-links vom Sprung, Mitte ca. 70 px schräg versetzt | Enter |

- Alle Knöpfe deutlich über der Mindestgröße von 48 px; der Sprung ist der
  größte, weil er am häufigsten und unter Zeitdruck gedrückt wird.
- RUF liegt **nicht** direkt über dem Sprung, sondern schräg oben-links, im
  natürlichen Bogen des rechten Daumens. So löst ein hastiger Sprung den Ruf
  nicht aus.
- ◀ und ▶ liegen eng nebeneinander: Der Daumen darf von ◀ nach ▶ **rutschen,
  ohne loszulassen** (Richtungswechsel ohne Abheben).
- Mehrfach-Touch: ◀/▶ und ▲ gleichzeitig (Laufsprung) muss gehen. Jeder
  Finger wird einzeln verfolgt.

### 2.2 Wie viel vom Spielbild verdeckt wird

- Linke Gruppe: ca. 152 × 88 px, rechte Gruppe: ca. 150 × 160 px.
- Zusammen etwa **9–11 %** der Fläche bei 844 × 390, nur in den beiden
  unteren Ecken; die Mitte und der ganze obere Bereich bleiben frei.
- Knöpfe halbtransparent (Füllung ca. 25–35 % Deckkraft, klarer Umriss),
  beim Drücken kräftiger. Das Spielbild bleibt dahinter erkennbar.
- Folge für das Level-Design (nur Hinweis, keine neue Anforderung):
  Die Kamera sollte die Spielfigur eher in der Mitte/leicht oberhalb halten,
  damit Boden und Gegner nicht dauerhaft unter einer Daumen-Ecke liegen.

### 2.3 HUD (oben)

```
+--------------------------------------------------------------------------------+
|  ♥ ♥ ♥   ● 037                                   [Zustands-Anzeigen, rechts]   |
+--------------------------------------------------------------------------------+
```

- **Leben**: Herzen (3 = Startwert; bei Extraleben ♥ × 4 als Zahl, wenn
  mehr als 3).
- **Münzen**: `● 037` = Münzen gesamt; der Zähler läuft bei jeweils 100 über
  und zeigt dann kurz „+1 ♥“.
- **Zustands-Anzeigen** (rechts oben, untereinander, nur wenn aktiv):
  Gadget, Wut, Pfadfinder-Trupp, jeweils mit Restzeit als Balken + Sekunden.
- Bei Hitzkopf zusätzlich der **Stolper-Zähler** neben den Herzen:
  `Stolpern ○ ○ ○` → `● ○ ○` → `● ● ○` → beim dritten Wut.
- HUD ohne Hintergrundkasten, Text mit dunklem Umriss, damit es über jedem
  Level lesbar ist. Höhe ca. 32 px pro Zeile.

### 2.4 Zustände der Knöpfe und des HUD

**Pfadfinder-Ruf**

```
  kein Ruf verfügbar        Ruf verfügbar             Trupp aktiv (15 s)
     .-----.                  .-----.  *               .-----.
    ( RUF  )                 ( RUF  ) * leuchtet,     ( 12 s )  Ring läuft ab
     '-----'                  '-----'   pulsiert       '-----'
  grau, 30 % Deckkraft,    farbig, volle Deckkraft,  grau/gesperrt, zeigt
  Tippen wirkt nicht       Tippen = Ruf (Enter)      Restzeit; danach wieder
                                                     „kein Ruf“
```

- Ohne Ruf: Knopf bleibt sichtbar, aber ausgegraut (feste Position, kein
  Springen der Anordnung). Siehe offene Frage 2.
- Beim Erhalt des Rufs (Neffen-Begegnung): kurzes Aufleuchten + Hinweistext
  über dem Knopf „Pfadfinder-Ruf bereit!“ (ca. 2 s).
- Am Levelende verfällt der Ruf: Knopf wieder grau.

**Gadgets (Erfinder)**

```
 Supersprung-Stiefel        Turbo-Stiefel             Jetpack
 [ SPRUNG+ ▓▓▓▓▓░ 17 s ]    [ TURBO ▓▓▓░░░ 11 s ]    [ JETPACK ▓▓▓▓░░ 6 s ]
```

- Anzeige oben rechts mit Symbol, Name, Balken und Sekunden.
- Letzte 3 Sekunden: Balken blinkt (Vorwarnung).

**Jetpack (Sprungtaste halten)**

```
   normal                     Jetpack aktiv, gehalten
   .-------.                  .-------.
  |   ▲    |                 |  ▲▲▲   |   Knopf zeigt Flammen-Symbol,
  | SPRUNG |                 | FLIEGEN|   Ring um den Knopf = Restzeit
   '-------'                  '-------'
```

- Während das Jetpack aktiv ist, wechselt die Beschriftung des Sprungknopfs
  zu „FLIEGEN“ (bzw. Flammen-Symbol), damit klar ist: **halten** statt
  tippen. Zu Beginn einmal Hinweistext „Sprung halten zum Fliegen“ (2 s).
- Gehalten: Knopf voll gefärbt, an der Figur Flammen. Losgelassen: Figur
  fällt normal.
- Tastatur: ↑ halten.

**Wutmodus (Hitzkopf)**

```
+================================================================================+
||  ♥ ♥ ♥   ● 037 (grau, durchgestrichen)        [ WUT ▓▓▓▓▓░ 8 s ]           ||
||                                                                            ||
||                     Bildrand rot pulsierend (Vignette)                      ||
||                                                                            ||
+================================================================================+
```

- Roter, leicht pulsierender Bildrand + Anzeige „WUT“ mit 10-s-Balken.
- Münzzähler ausgegraut mit Symbol „keine Münzen“, weil der Hitzkopf in
  der Wut keine Münzen sammelt. Ist der Pfadfinder-Trupp aktiv, bleibt die
  TRUPP-Anzeige farbig (der Trupp sammelt weiter) und der Zähler zählt
  trotzdem hoch.
- Treffen Wut und Gadget zusammen, sind beide Anzeigen sichtbar; die
  jeweils **wirksame** Anzeige ist hervorgehoben (stärkerer Wert gilt).
  Siehe offene Frage 6.
- Nach Ablauf: Stolper-Zähler springt sichtbar auf `○ ○ ○`.

**Stolpern**: kurzer „Stolper!“-Effekt an der Figur, ein Punkt im
Stolper-Zähler füllt sich. Die Knöpfe bleiben bedienbar; die Figur steht
nur kurz.

## 3. Figurenwahl (vor jedem Level und vor dem Boss)

```
+--------------------------------------------------------------------------------+
|                         Level 3 – Wähle deine Figur                            |
|                                                                                |
|        +----------------------------+     +----------------------------+       |
|        |                            |     |                            |       |
|        |      [ Ente aus Formen ]   |     |      [ Ente aus Formen ]   |       |
|        |                            |     |                            |       |
|        |   Reicher Erpel            |     |   Hitzkopf                 |       |
|        |   Läuft und springt        |     |   Stolpert über Steine.    |       |
|        |   normal.                  |     |   3× gestolpert = 10 s Wut:|       |
|        |                            |     |   höher, schneller, aber   |       |
|        |                            |     |   keine Münzen.            |       |
|        +============================+     +----------------------------+       |
|              ^ ausgewählt (dicker Rahmen)                                      |
|                                                                                |
|                  ♥ ♥ ♥   ● 037                     [   LOS!   ]              |
+--------------------------------------------------------------------------------+
```

- Vor dem Boss gleicher Bildschirm, Titel „Bosskampf – Wähle deine Figur“.
- Karten: je ca. 260 × 200 px, ganze Karte ist Trefferfläche.
- **Touch**: Karte antippen = auswählen (dicker Rahmen, kurzer Ton);
  „LOS!“ (min. 160 × 56 px, unten rechts im Daumenbereich) startet.
  Siehe offene Frage 3.
- **Tastatur**: ← / → wechselt die Auswahl, Enter startet.
- Vorauswahl: beim ersten Level der reiche Erpel (Startfigur laut Story),
  danach die zuletzt gespielte Figur.
- Leben und Münzen werden klein angezeigt, damit der Stand sichtbar ist.
- Das Antippen von „LOS!“ ist eine Nutzer-Geste und kann auf Android den
  Vollbildmodus (Fullscreen-API) anstoßen. Siehe offene Frage 7.

## 4. Gadget-Auswahl beim Erfinder

Erscheint als Fenster über dem Spielbild, wenn die Figur den Erfinder
erreicht.

```
+--------------------------------------------------------------------------------+
|  ♥ ♥ ♥  ● 037             (Spielbild abgedunkelt)                              |
|      +--------------------------------------------------------------------+    |
|      |              Der Erfinder hat etwas für dich! Wähle:               |    |
|      |                                                                    |    |
|      |   +------------------+  +------------------+  +------------------+ |    |
|      |   |   [Stiefel ↑↑]   |  |   [Stiefel »»]   |  |   [ Jetpack ]    | |    |
|      |   | Supersprung-     |  | Turbo-Stiefel    |  | Jetpack          | |    |
|      |   | Stiefel          |  | schneller laufen |  | Sprung halten    | |    |
|      |   | höher springen   |  |                  |  | = fliegen        | |    |
|      |   |      20 s        |  |      20 s        |  |      10 s        | |    |
|      |   +==================+  +------------------+  +------------------+ |    |
|      |          ^ Tastatur-Auswahl (Rahmen)                               |    |
|      +--------------------------------------------------------------------+    |
+--------------------------------------------------------------------------------+
```

- Drei Karten, je ca. 200 × 170 px, nebeneinander; mit 12 px Abstand
  passen sie auch auf 667 px Breite.
- **Touch**: Karte antippen = sofort gewählt, Fenster schließt, Spiel läuft
  weiter, Gadget-Anzeige erscheint oben rechts. Siehe offene Frage 4.
- **Tastatur**: ← / → bewegt den Rahmen, Enter wählt.
- Die Spiel-Knöpfe (◀ ▶ ▲ RUF) sind während des Fensters ausgeblendet,
  damit kein Daumen versehentlich eine Karte trifft oder umgekehrt.
- Spiel ist während der Auswahl angehalten. Siehe offene Frage 5.

## 5. „Bitte drehen“ (Hochformat)

```
 390 x 844, hoch
+-------------------------+
|                         |
|                         |
|        .-------.        |
|        |       |        |
|        |  ↻    |  ==>  .------------.
|        |       |       |     ↻      |
|        '-------'       '------------'
|                         |
|    Bitte dreh dein      |
|    Handy quer.          |
|                         |
|   Das Spiel geht        |
|   weiter, sobald es     |
|   quer ist.             |
|                         |
+-------------------------+
```

- Bildschirmfüllende Fläche über allem, ruhige Farbe, Handy-Symbol mit
  Dreh-Animation (hoch → quer).
- Spiel ist darunter angehalten; nach dem Drehen läuft es genau dort weiter.
- Keine Knöpfe, nichts zu tippen.
- Erscheint nur bei Touch-Geräten im Hochformat, nicht am Rechner (dort gibt
  es keine Touch-Knöpfe, Tastatur genügt).

## 6. Ablauf

```mermaid
flowchart LR
    Start[Seite geöffnet] --> Dreh{Hochformat?}
    Dreh -- ja --> Bitte[„Bitte drehen“]
    Bitte -- gedreht --> Wahl
    Dreh -- nein --> Wahl[Figurenwahl Level n]
    Wahl -- LOS! / Enter --> Level[Level spielen]
    Level -- Erfinder erreicht --> Gadget[Gadget-Auswahl]
    Gadget -- Karte / Enter --> Level
    Level -- Neffen erreicht --> Ruf[RUF-Knopf aktiv]
    Ruf --> Level
    Level -- Ziel, n < 5 --> Wahl
    Level -- Ziel, n = 5 --> BossWahl[Figurenwahl Bosskampf]
    BossWahl --> Boss[Bosskampf]
    Level -- alle Leben weg --> Wahl
    Boss -- alle Leben weg --> BossWahl
```

Annahme: Nach Verlust aller Leben geht es über die Figurenwahl desselben
Levels neu los (siehe offene Frage 8). Drehen ins Hochformat ist jederzeit
möglich und hält das Spiel an.

## 7. Tastatur-Entsprechungen

| Aktion | Touch | Tastatur |
|---|---|---|
| Links / rechts laufen | ◀ / ▶ halten | ← / → |
| Springen | ▲ tippen | ↑ |
| Jetpack fliegen | ▲ halten | ↑ halten |
| Pfadfinder-Ruf | RUF tippen (nur wenn bereit) | Enter |
| Figur wählen | Karte tippen | ← / → |
| Figur bestätigen | LOS! tippen | Enter |
| Gadget wählen | Karte tippen | ← / →, dann Enter |

Enter hat je nach Bildschirm eine Bedeutung: im Level = Ruf, in Auswahlen =
bestätigen. Da Auswahlen das Spiel anhalten, gibt es keine Überschneidung.

---

## Offene Gestaltungsfragen

1. **Sprung rechts, Laufen links – oder umschaltbar?**
   Empfehlung: Fest so wie skizziert (Laufen links, Sprung + Ruf rechts);
   das ist die übliche Anordnung. Ein Umschalten für Linkshänder erst, wenn
   Julian es beim Testen vermisst.

2. **RUF-Knopf ohne Ruf: ausgegraut sichtbar oder ganz ausgeblendet?**
   Empfehlung: ausgegraut sichtbar. Der Daumen lernt die feste Position,
   und das Aufleuchten beim Erhalt fällt mehr auf als ein plötzlich
   auftauchender Knopf.

3. **Figurenwahl: Karte antippen startet sofort, oder antippen + „LOS!“?**
   Empfehlung: antippen + „LOS!“. Kinder tippen schnell daneben; ein
   zweiter Schritt verhindert, versehentlich mit der falschen Figur zu
   starten, und „LOS!“ ist die Geste für den Vollbildmodus.

4. **Gadget-Auswahl: Antippen wählt sofort, oder mit Bestätigung?**
   Empfehlung: sofort wählen. Die Auswahl ist kurz und unterbricht das
   Spiel; eine Bestätigung wäre ein Tipp zu viel. Tastatur bleibt ←/→ +
   Enter.

5. **Läuft das Spiel während der Gadget-Auswahl weiter?**
   Die Story sagt dazu nichts. Empfehlung: anhalten (Gegner und Zeiten
   stehen), sonst ist die Auswahl per Touch unfair.

6. **Wut und Gadget gleichzeitig: beide Anzeigen oder nur die wirksame?**
   Empfehlung: beide Anzeigen mit Restzeit, die wirksame hervorgehoben;
   sonst wirkt es, als sei eine Zeit verschwunden.

7. **Vollbild auf Android: wann anfordern?**
   Empfehlung: beim ersten „LOS!“ der Figurenwahl (braucht eine
   Nutzer-Geste). Auf dem iPhone kommt Vollbild nur über
   „Zum Home-Bildschirm“; dafür kein eigener Hinweis-Bildschirm, solange die
   Story keinen verlangt.

8. **Nach Verlust aller Leben: wieder über die Figurenwahl oder direkt neu
   starten?**
   Empfehlung: über die Figurenwahl desselben Levels (die Story erlaubt den
   Wechsel zwischen Leveln, ein Neustart ist ein neuer Levelbeginn). Bitte
   bestätigen, weil die Story es nicht ausdrücklich sagt.

9. **Pausen-Knopf?**
   Die Story nennt keinen. Empfehlung: in dieser Story keinen eigenen
   Knopf; „Bitte drehen“ und Auswahlfenster halten das Spiel ohnehin an.
   Wenn beim Testen gewünscht, oben in der Mitte (48 × 48 px), weit weg von
   den Daumen.

10. **Knopfgröße auf großen Handys/Tablets: fest in px oder mit der
    Bildschirmhöhe wachsend?**
    Empfehlung: Größe aus der Bildschirmhöhe ableiten (z. B. Sprung = 20 %
    der Höhe), aber nie unter 64 px (Sprung) bzw. 56 px (übrige) und nie
    über 110 px, damit sie auf Tablets nicht zu viel verdecken.

11. **Stolper-Zähler sichtbar?**
    Empfehlung: ja, drei Punkte neben den Herzen, nur beim Hitzkopf. So
    versteht man, warum die Wut kommt, und kann sie gezielt auslösen.
