# Mockup 04: Ablauf und Mechanik des Bosskampfs

Ticket: `../../issues/04-bosskampf.md` · Frame: `../../story.md`

Low-Fidelity-Skizze zur Abnahme. Alle Zahlen sind **Vorschläge** und lassen
sich beim Bauen leicht ändern. Was der Frame schon festlegt, ist mit
**(Frame)** markiert; alles andere ist ein Vorschlag als Antwort auf die
Fragen des Tickets.

Feststehend aus dem Frame:

- Bosskampf nach Level 5 gegen eine Räuberbande **(Frame)**
- Figurenwahl auch vor dem Boss, kein Wechsel mitten im Kampf **(Frame)**
- 3 Leben, alle 100 Münzen ein Extraleben **(Frame)**
- Alle Leben verloren → nur der Bosskampf beginnt neu, Münzen aus dem
  Bosskampf weg, frühere bleiben **(Frame)**
- Draufspringen besiegt Gegner, Berührung kostet ein Leben **(Frame,
  einfacher Gegner)** – der Kampf überträgt diese Regel auf die Räuber
- Hitzkopf: Stolpern an Steinen/Kanten, nach 3 Stolperern 10 s Wut
  (höher, schneller, keine Münzen) **(Frame)**

Die Räuberbande ist eine **eigene** Bande (Arbeitstitel „Räuberbande“):
drei Räuber-Enten mit Augenmaske, Schlapphut und Beutesack, unterscheidbar
an Größe und Hutfarbe. Kein Sträflingshemd, keine Nummern, keine
Disney-Namen. Arbeitstitel hier nur zur Unterscheidung: **der Flinke**
(klein), **der Werfer** (mittel), **der Dicke** (groß). Julian benennt sie
später.

---

## 1. Arena

Ein einziger Bildschirm im Querformat, **kein Scrollen**: Die ganze Bande
und die eigene Ente sind immer gleichzeitig sichtbar. Keine Abgründe – man
kann nur durch Berührung Leben verlieren, nicht durch Fallen.

```
+----------------------------------------------------------------------+
|  ♥♥♥   🪙 x 37                                 Räuber: [■■][■■][■■]  |  <- HUD
|                                                                      |
|            [=======]                      [=======]                  |  <- 2 hohe Plattformen
|                                                                      |     (Werfer-Posten)
|                         [===========]                                |  <- mittlere Plattform
|                                                                      |
|   ▲                                                         ▲        |
|  Stein                                                    Stein      |  <- Stolper-Steine
|  @                                                                   |     (für Hitzkopf)
|######################################################################|  <- flacher Boden,
|######################################################################|     keine Löcher
+----------------------------------------------------------------------+
   ^ untere Ecken bleiben frei von Gefahren: dort liegen die Touch-Knöpfe
```

- **Boden**: durchgehend flach, Wände links und rechts (man kann nicht
  hinauslaufen).
- **Plattformen**: drei Stück, damit man ausweichen und von oben auf die
  Räuber springen kann. Mit normaler Sprunghöhe erreichbar.
- **Stolper-Steine**: zwei kleine Steine nahe den Rändern. Der normale
  Erpel springt einfach drüber/läuft dran vorbei; der Hitzkopf kann daran
  stolpern und so die Wut gezielt auslösen.
- **HUD**: Leben, Münzzähler, Trefferanzeige der Bande (je Räuber zwei
  Kästchen).
- Start: Die Ente steht links (`@`), die Bande springt von rechts ins Bild.

## 2. Phasen-Übersicht

Drei Phasen, **ein Räuber pro Phase** (die anderen beiden sitzen auf der
rechten hohen Plattform und feuern nur an – sie sind harmlos und nicht
berührbar). Jeder Räuber braucht **2 Treffer** → **6 Treffer insgesamt**.

| Phase | Räuber | Angriff | Ankündigung (Telegraph) | Verwundbar | Treffer |
|---|---|---|---|---|---|
| 1 | der Flinke | läuft hin und her, macht ab und zu einen flachen Hüpfer | geht 1 s in die Hocke, „!“ über dem Kopf, dann Hüpfer | immer von oben | 2 |
| 2 | der Werfer | steht auf einer hohen Plattform, wirft Beutesäcke im Bogen | holt 1 s weit aus (Arm hinten, Sack blinkt) | nach 3 Würfen springt er runter, sammelt 3 s lang Säcke ein → dann stampfbar | 2 |
| 3 | der Dicke | Sturmlauf quer über den Boden | scharrt 1,5 s mit dem Fuß, Staubwolke, Pfeil zeigt Richtung | prallt gegen die Wand, sitzt 2 s benommen (Sterne) → dann stampfbar | 2 |

Nach jedem Treffer:

- Die Ente prallt automatisch nach oben ab (wie beim einfachen Gegner).
- Der Räuber blinkt 1,5 s und ist in der Zeit unverwundbar und harmlos
  (keine Doppel-Treffer, kein unfairer Gegentreffer direkt nach dem
  Stampfen).
- Der Beutesack des Räubers platzt: **5 Münzen** springen heraus und
  bleiben liegen, bis man sie einsammelt.
- Nach dem 2. Treffer fällt der Räuber um und wird gefesselt neben die
  Arena gesetzt; nach 1 s Pause startet die nächste Phase mit
  Ankündigungstext („Jetzt kommt der Werfer!“).

### Phase 1 – der Flinke (Aufwärmen)

```
  @  →                         ←  F          F läuft hin und her (langsam)
#############################################
                     F                       Hocke + "!" (1 s)
                   ..^..                     → flacher Hüpfer nach vorn
#############################################
```

Wie ein etwas größerer einfacher Gegner. Lehrt: „Draufspringen = Treffer“.

### Phase 2 – der Werfer (Ausweichen)

```
        [==W==]          W holt aus (1 s, Sack blinkt)
           \  o          o = Beutesack im Bogen, landet auf dem Boden
            \   o
  @          \    o      Sack bleibt 2 s liegen (Hindernis), dann weg
#############################################

  nach 3 Würfen:   W springt runter, sammelt Säcke ein (3 s)  → stampfen!
```

Lehrt: Ankündigung lesen, ausweichen, Gelegenheit nutzen.

### Phase 3 – der Dicke (Timing)

```
  @                              D  ~~~    D scharrt 1,5 s, Pfeil ←
#############################################

  @   ←←←←←←←← D                           Sturmlauf; auf Plattform ausweichen
#############################################

 |D*                                        prallt an die Wand, 2 s benommen
#############################################  → von oben stampfen
```

Lehrt: auf Plattform hochspringen, nach dem Aufprall angreifen.

## 3. Ablauf als Zustandsdiagramm

```mermaid
stateDiagram-v2
    [*] --> Figurenwahl
    Figurenwahl --> Intro : Figur gewählt
    Intro --> Phase1 : "Die Räuberbande!" (2 s)

    state Phase1 {
        [*] --> Laufen1
        Laufen1 --> Ankuendigung1 : Zufallstimer 2-4 s
        Ankuendigung1 --> Huepfer : nach 1 s
        Huepfer --> Laufen1
        Laufen1 --> Blinken1 : gestampft
        Huepfer --> Blinken1 : gestampft
        Blinken1 --> Laufen1 : 1,5 s, Treffer < 2
    }
    Phase1 --> Phase2 : 2 Treffer

    state Phase2 {
        [*] --> Ausholen
        Ausholen --> Wurf : nach 1 s
        Wurf --> Ausholen : Würfe < 3
        Wurf --> Einsammeln : 3. Wurf
        Einsammeln --> Ausholen : 3 s vorbei, zurück auf Plattform
        Einsammeln --> Blinken2 : gestampft
        Blinken2 --> Ausholen : 1,5 s, Treffer < 2
    }
    Phase2 --> Phase3 : 2 Treffer

    state Phase3 {
        [*] --> Scharren
        Scharren --> Sturmlauf : nach 1,5 s
        Sturmlauf --> Benommen : Wand getroffen
        Benommen --> Scharren : 2 s vorbei
        Benommen --> Blinken3 : gestampft
        Blinken3 --> Scharren : 1,5 s, Treffer < 2
    }
    Phase3 --> Sieg : 2 Treffer

    Phase1 --> LebenWeg : Berührung
    Phase2 --> LebenWeg : Berührung / Sack
    Phase3 --> LebenWeg : Berührung
    LebenWeg --> WeiterSpielen : Leben > 0
    WeiterSpielen --> [*] : gleiche Phase läuft weiter (2 s Schutz)
    LebenWeg --> Niederlage : Leben = 0
    Niederlage --> Figurenwahl : "Nochmal!"
    Sieg --> Kapitelende
    Kapitelende --> [*]
```

Hinweis zum Diagramm: „WeiterSpielen“ heißt, die Ente blinkt 2 s
(unverwundbar), bleibt an ihrer Stelle und der laufende Räuber behält seine
Treffer. Es gibt keinen Rücksprung an den Anfang.

## 4. Leben, Münzen, Extraleben

- **Treffer gegen die Ente**: Berührung eines aktiven Räubers oder eines
  fliegenden/liegenden Beutesacks kostet 1 Leben. Danach 2 s blinken und
  unverwundbar, Ente wird ein Stück vom Räuber weggeschubst.
- **Münzen**: Nur aus geplatzten Beutesäcken (5 pro Treffer, max. 30 im
  ganzen Kampf). Sie zählen zum Gesamtzähler; bei 100 gibt es wie überall
  ein Extraleben **(Frame)**.
- **Alle Leben weg** → Bildschirm „Die Räuberbande lacht dich aus –
  nochmal!“ → Figurenwahl → Bosskampf startet **ganz von vorn** (alle
  Räuber wieder heil, 3 Leben, die im Bosskampf gesammelten Münzen sind
  weg, Münzen aus Level 1–5 bleiben) **(Frame)**. Level 1–5 müssen nicht
  wiederholt werden.

## 5. Die beiden Figuren im Kampf

| | Reicher Erpel (normal) | Hitzkopf |
|---|---|---|
| Normalzustand | Standard-Sprung, Standard-Tempo | wie Erpel, aber stolpert an den 2 Steinen (kurzes Anhalten = Gefahr, wenn ein Räuber kommt) |
| Wutmodus | – | nach 3 Stolperern 10 s: höher springen und schneller laufen → leichter auf den Werfer-Plattformen, leichter dem Sturmlauf ausweichen |
| Münzen | sammelt Beute-Münzen | sammelt Beute-Münzen, **außer während der Wut** (bleiben liegen, kann sie danach holen) |
| Schaden am Räuber | 1 Treffer pro Stampfer | 1 Treffer pro Stampfer, **auch in Wut** (Wut macht beweglicher, nicht stärker) |

Damit gilt: Der Erpel spielt den Kampf „sauber“, der Hitzkopf kann sich
mit Absicht Wut holen (Risiko: stolpern, während ein Räuber anläuft), wird
dafür 10 s lang wendiger und verpasst in der Zeit Münzen.

## 6. Neffen und Erfinder

Vorschlag: **keine** Neffen- und keine Erfinder-Begegnung im Bosskampf.
Die Arena ist ein Bildschirm, wenige Münzen, und Gadgets wie Jetpack
würden die Räuber-Angriffe aushebeln. Da Gadgets und Pfadfinder-Ruf am
Levelende verfallen **(Frame)**, bringt man aus Level 5 auch nichts mit.

## 7. Sieg und Kapitelende

```
+----------------------------------------------------------------------+
|                                                                      |
|                 KAPITEL 1 GESCHAFFT!                                 |
|                                                                      |
|        (Räuberbande gefesselt)   [R][R][R]  ~ ~ ~    @  \o/          |
|                                                                      |
|                 Münzen gesamt:  🪙 x 412                             |
|                                                                      |
|          [ Bosskampf nochmal ]        [ Zum Start ]                 |
|                                                                      |
+----------------------------------------------------------------------+
   + kurze, selbst erzeugte Sieges-Melodie
```

- Text, Münzen-Gesamtzahl, gewählte Ente jubelt, Bande sitzt gefesselt.
- „Bosskampf nochmal“: zurück zur Figurenwahl vor dem Boss.
- „Zum Start“: Titelbildschirm (kein Spielstand wird gespeichert
  **(Frame)**).

## 8. Fairness-Regeln (für ein Kind, auf dem Handy)

- Jeder Angriff wird angekündigt (mind. 1 s), immer mit **Bewegung + Symbol
  + Ton**, nicht nur Farbe.
- Immer nur **ein** aktiver Räuber.
- Nach jedem eigenen Treffer und jedem Gegentreffer eine kurze Schutzzeit.
- Keine Abgründe, keine Zeitbegrenzung.
- Untere Bildschirmecken (Touch-Knöpfe) frei von Plattformen und Steinen.
- Kampfdauer bei gutem Spiel ca. 1–2 Minuten.

---

## Offene Gestaltungsfragen

1. **Wie viele Räuber, nacheinander oder gleichzeitig?**
   Empfehlung: 3 Räuber **nacheinander**, je einer aktiv. Gleichzeitig
   wäre auf dem kleinen Handy-Bildschirm zu unübersichtlich.
2. **Wie viele Treffer insgesamt?**
   Empfehlung: **2 pro Räuber, 6 insgesamt**. 1 pro Räuber wäre zu schnell
   vorbei, 3 pro Räuber zieht sich für ein Kind.
3. **Wie lange dauern die Ankündigungen?**
   Empfehlung: 1 s (Flinker, Werfer), 1,5 s (Dicker). Nach dem ersten
   Ausprobieren anpassen.
4. **Gibt es Münzen im Bosskampf?**
   Empfehlung: **Ja, nur aus geplatzten Beutesäcken** (5 pro Treffer).
   So bleibt der Münz-Nachteil der Wut auch im Kampf spürbar.
5. **Neffen oder Erfinder im Bosskampf?**
   Empfehlung: **Nein**, beide nur in den Leveln.
6. **Stolper-Steine in der Arena?**
   Empfehlung: **Ja, zwei Steine** am Rand, damit der Hitzkopf seine
   Eigenart (und die Wut) auch im Bosskampf hat.
7. **Macht die Wut mehr Schaden?**
   Empfehlung: **Nein**, Wut macht nur höher/schneller wie im Frame;
   1 Stampfer = 1 Treffer für beide Figuren.
8. **Was passiert nach einem verlorenen Leben (nicht dem letzten)?**
   Empfehlung: Weiterspielen an Ort und Stelle mit 2 s Schutz; die
   Treffer an der Bande bleiben erhalten.
9. **Beginnt der Neustart nach „alle Leben weg“ mit der Figurenwahl?**
   Empfehlung: **Ja**, Figurenwahl vor dem Boss (wie im Frame), dann
   Kampf ganz von vorn.
10. **Was zeigt der Siegesbildschirm, wie geht es weiter?**
    Empfehlung: „Kapitel 1 geschafft!“, Münzen gesamt, Knöpfe
    „Bosskampf nochmal“ und „Zum Start“. Kein Ausblick auf weitere Bosse
    (die sind nicht Teil dieser Story).
11. **Aussehen und Namen der Räuber?**
    Empfehlung: Augenmaske, Schlapphut, Beutesack, unterscheidbar nach
    Größe und Hutfarbe; Namen gibt Julian (bis dahin Arbeitstitel).
