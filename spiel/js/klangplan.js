// Klangplan: welches Spielereignis welchen Klang bekommt, wie jeder Klang aus Tönen gebaut ist
// und welche Melodie im Level läuft. Nur Daten und eine Nachschlagefunktion, kein Browser nötig
// (der Abspieler steht in sound.js). Alle Klänge werden im Code erzeugt, keine Audiodateien.

// Ereignis -> Klangname. null heißt: absichtlich still.
export const EREIGNIS_KLANG = {
  sprung: 'sprung', taler: 'taler', extraleben: 'extraleben', treffer: 'treffer', besiegt: 'besiegt',
  abgrund: 'abgrund', stolpern: 'stolpern', wut: 'wut', wutEnde: null,
  rufErhalten: 'rufErhalten', trupp: 'trupp', truppEnde: null,
  erfinder: 'erfinder', gadgetGewaehlt: 'gadget', gadgetEnde: 'gadgetEnde',
  ziel: 'ziel', verloren: 'verloren',
  // Bosskampf: jede Ankündigung klingt anders, damit man den Angriff hört, bevor er kommt.
  ankuendigungHocke: 'ankuendigungHocke', ankuendigungWurf: 'ankuendigungWurf', ankuendigungScharren: 'ankuendigungScharren',
  huepfer: 'huepfer', wurf: 'wurf', sturmlauf: 'sturmlauf', wandprall: 'wandprall', werferUnten: null,
  benommen: 'benommen', raeuberTreffer: 'raeuberTreffer', raeuberBesiegt: 'raeuberBesiegt', phase: 'phase',
  sieg: 'sieg',
};

// Ereignisse, die die Level-Melodie starten bzw. beenden.
export const MUSIK_START = ['levelStart', 'bossStart'];
export const MUSIK_STOPP = ['ziel', 'verloren', 'sieg', 'neuesKapitel'];

export const klangFuer = (ereignis) => EREIGNIS_KLANG[ereignis] ?? null;

// Ein Ton: Wellenform, Tonhöhe von -> bis (Hz), Beginn (s), Dauer (s), Lautstärke (0..1).
// Wellenform 'rauschen' ist Rauschen (Tonhöhe = Grenzfrequenz des Filters).
const ton = (form, von, bis, ab, dauer, pegel = 0.2) => ({ form, von, bis, ab, dauer, pegel });
const folge = (form, hoehen, schritt, dauer, pegel) =>
  hoehen.map((h, i) => ton(form, h, h, i * schritt, dauer, pegel));

export const KLAENGE = {
  sprung: [ton('sine', 300, 650, 0, 0.14, 0.22)],
  taler: [ton('square', 988, 988, 0, 0.07, 0.12), ton('square', 1319, 1319, 0.07, 0.16, 0.12)],
  extraleben: folge('triangle', [523, 659, 784, 1047, 1319], 0.08, 0.14, 0.22),
  treffer: [ton('sawtooth', 300, 90, 0, 0.3, 0.2), ton('rauschen', 1500, 300, 0, 0.2, 0.2)],
  besiegt: [ton('square', 220, 440, 0, 0.1, 0.15), ton('sine', 440, 110, 0.05, 0.15, 0.2)],
  abgrund: [ton('sine', 600, 80, 0, 0.6, 0.25)],
  stolpern: [ton('triangle', 200, 120, 0, 0.12, 0.25), ton('triangle', 160, 90, 0.12, 0.16, 0.25)],
  wut: [ton('sawtooth', 110, 220, 0, 0.45, 0.2), ton('sawtooth', 112, 224, 0, 0.45, 0.2), ton('rauschen', 800, 2500, 0, 0.45, 0.1)],
  rufErhalten: folge('sine', [660, 880], 0.1, 0.14, 0.22),
  trupp: folge('square', [392, 523, 392, 523, 659], 0.09, 0.1, 0.13),
  erfinder: folge('triangle', [440, 554, 659, 880], 0.1, 0.12, 0.22),
  gadget: [ton('square', 220, 880, 0, 0.25, 0.14), ton('sine', 880, 1175, 0.25, 0.2, 0.2)],
  gadgetEnde: [ton('triangle', 600, 300, 0, 0.25, 0.2)],
  ziel: folge('triangle', [523, 659, 784, 1047], 0.12, 0.22, 0.25),
  verloren: folge('triangle', [392, 349, 311, 262], 0.2, 0.3, 0.25),
  // Ankündigungen: tiefes Brummen, hoher Pfiff und Scharr-Rauschen sind klar unterscheidbar.
  ankuendigungHocke: [ton('square', 330, 330, 0, 0.12, 0.15), ton('square', 330, 330, 0.18, 0.12, 0.15)],
  ankuendigungWurf: [ton('sawtooth', 300, 900, 0, 0.35, 0.15)],
  ankuendigungScharren: [ton('rauschen', 400, 400, 0, 0.14, 0.3), ton('rauschen', 400, 400, 0.2, 0.14, 0.3), ton('rauschen', 400, 400, 0.4, 0.14, 0.3)],
  huepfer: [ton('sine', 250, 500, 0, 0.12, 0.2)],
  wurf: [ton('rauschen', 3000, 600, 0, 0.18, 0.2)],
  sturmlauf: folge('sawtooth', [140, 150, 140, 150], 0.08, 0.08, 0.15),
  wandprall: [ton('sine', 120, 50, 0, 0.35, 0.35), ton('rauschen', 600, 200, 0, 0.25, 0.3)],
  benommen: folge('sine', [700, 600, 700, 600], 0.12, 0.1, 0.15),
  raeuberTreffer: [ton('square', 500, 200, 0, 0.12, 0.18), ton('sine', 300, 600, 0.08, 0.18, 0.2)],
  raeuberBesiegt: folge('triangle', [392, 494, 587, 784], 0.1, 0.18, 0.25),
  phase: [ton('sawtooth', 200, 400, 0, 0.3, 0.15), ton('sawtooth', 400, 200, 0.3, 0.3, 0.15)],
  sieg: folge('triangle', [523, 523, 523, 659, 784, 659, 784, 1047], 0.16, 0.26, 0.28),
};

// Level-Melodie (eigene Noten, 16 Achtel, dazu ein Bass alle zwei Achtel); Tonhöhen in Hz, 0 = Pause.
export const MELODIE_SCHLAG = 0.28; // Sekunden pro Achtel
export const MELODIE = [392, 0, 494, 587, 523, 0, 440, 0, 392, 440, 494, 0, 330, 0, 392, 0];
export const BASS = [196, 196, 262, 262, 220, 220, 165, 165];
