// Level als Daten: Rechtecke [x, y, breite, höhe] für Boden und Plattformen.
export const TESTLEVEL = {
  breite: 2400,
  hoehe: 360,
  start: [40, 252],
  // Letzte sichere Stellen: nach einem Sturz geht es zur letzten davon, die die Ente erreicht hat.
  sicherePunkte: [[1440, 252]],
  // Rennschnecken laufen zwischen links und rechts (x) auf Höhe y (Unterkante).
  gegner: [
    { art: 'rennschnecke', x: 500, y: 300, links: 420, rechts: 680 },
    { art: 'rennschnecke', x: 1600, y: 300, links: 1500, rechts: 1900 },
  ],
  // Taler: Mittelpunkte [x, y]
  taler: [
    [320, 200], [520, 140], [540, 140], [560, 140], [960, 190], [1000, 270],
    [1620, 200], [1860, 140], [1880, 140], [2100, 270], [2150, 270], [2200, 270],
  ],
  // Stolpersteine (nur der Hitzkopf stolpert): [x, y, breite, höhe], stehen auf dem Boden
  stolpersteine: [[200, 286, 22, 14], [640, 286, 22, 14], [1000, 286, 22, 14], [1560, 286, 22, 14], [2000, 286, 22, 14]],
  // Neffen-Begegnung: [x, y] Mitte und Boden; gibt genau 1 Pfadfinder-Ruf
  neffen: [400, 300],
  // Erfinder-Begegnung: [x, y] Mitte und Boden; öffnet einmal die Gadget-Auswahl
  erfinder: [1100, 300],
  ziel: [2330, 220, 40, 80], // Zielfahne am Levelende: [x, y, breite, höhe]
  feststoffe: [
    [0, 300, 700, 60],
    [820, 300, 500, 60],
    [1420, 300, 980, 60],
    [260, 230, 120, 16],
    [480, 170, 120, 16],
    [900, 220, 140, 16],
    [1560, 230, 140, 16],
    [1800, 170, 140, 16],
  ],
};

// Zweites Test-Level: kürzer, mit Lücken. Die Liste ist das Kapitel.
export const TESTLEVEL_2 = {
  breite: 1800,
  hoehe: 360,
  start: [40, 252],
  sicherePunkte: [[900, 252]],
  gegner: [{ art: 'rennschnecke', x: 1000, y: 300, links: 900, rechts: 1200 }],
  taler: [[300, 200], [340, 200], [700, 260], [1300, 180], [1340, 180]],
  stolpersteine: [[160, 286, 22, 14], [420, 286, 22, 14], [1100, 286, 22, 14], [1500, 286, 22, 14]],
  ziel: [1730, 220, 40, 80],
  feststoffe: [
    [0, 300, 500, 60],
    [620, 300, 200, 60],
    [900, 300, 900, 60],
    [260, 230, 120, 16],
    [1240, 230, 140, 16],
  ],
};

export const KAPITEL = [TESTLEVEL, TESTLEVEL_2];

// Bosskampf-Arena: ein Bildschirm, kein Scrollen, keine Abgründe. Die Wände sind die Bildränder
// (die Figur ist auf 0..breite begrenzt). Plattformen: Mitte und zwei hohe Posten. Die beiden
// Stolpersteine sind wiederholbar, damit der Hitzkopf die Wut gezielt auslösen kann. Die unteren
// Ecken (Touch-Knöpfe) bleiben frei von Steinen.
export const BOSS_ARENA = {
  breite: 640,
  hoehe: 360,
  start: [40, 252],
  boden: 300, // Oberkante des Bodens
  feststoffe: [
    [0, 300, 640, 60],
    [270, 215, 100, 16], // Mitte
    [40, 160, 120, 16], // hoher Posten links: hier steht der Werfer
    [480, 160, 120, 16], // hoher Posten rechts: hier jubeln die wartenden Räuber
  ],
  stolpersteine: [[190, 286, 22, 14], [430, 286, 22, 14]],
  wiederholbareSteine: true,
  raeuberStart: 430, // Mitte, an der ein neuer Räuber auftaucht (im Laufbereich des Flinken)
  flinkeStrecke: [170, 470], // so weit läuft der Flinke hin und her (die Ecken bleiben frei)
  werferPosten: [100, 160], // Mitte und Oberkante des Postens des Werfers
  wartePosten: [540, 160], // Mitte und Oberkante des Postens der Wartenden
};
