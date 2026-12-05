import { test } from 'node:test';
import assert from 'node:assert/strict';
import { KEINE_EINGABE } from '../spiel/js/kern.js';
import { neuerAblauf, ablaufSchritt, setzePause, imBoss, KEINE_MENUEEINGABE } from '../spiel/js/ablauf.js';
import { TESTLEVEL } from './testlevel.js';

const menue = (teil) => ({ ...KEINE_MENUEEINGABE, ...teil });
const LOS = menue({ bestaetigen: true });
// Level 1: Ziel sofort bei der Ente, Taler auf der Ente. Level 2: Abgrund unter dem Start.
const LEVEL_A = { ...TESTLEVEL, ziel: [40, 200, 40, 100], taler: [[60, 270], [60, 270]] };
const LEVEL_B = { ...TESTLEVEL, ziel: [1500, 200, 40, 100], feststoffe: [[0, 300, 20, 60]], taler: [[60, 270]] };
const KAPITEL = [LEVEL_A, LEVEL_B];
const starte = (a, wahl = KEINE_MENUEEINGABE) => ablaufSchritt(ablaufSchritt(a, KEINE_EINGABE, wahl), KEINE_EINGABE, LOS);
const bisAusgang = (a, n = 5) => { for (let i = 0; i < n && a.bildschirm === 'level'; i++) a = ablaufSchritt(a, KEINE_EINGABE); return a; };

test('Start auf der Figurenwahl, Vorauswahl reicher Erpel', () => {
  const a = neuerAblauf(KAPITEL);
  assert.equal(a.bildschirm, 'wahl');
  assert.equal(a.auswahl, 'reicherErpel');
  assert.equal(a.leben, 3);
  assert.equal(a.taler, 0);
});

test('Pfeile wählen, am Rand bleibt die Auswahl stehen, Karte antippen wählt direkt', () => {
  let a = neuerAblauf(KAPITEL);
  a = ablaufSchritt(a, KEINE_EINGABE, menue({ auswahlLinks: true }));
  assert.equal(a.auswahl, 'reicherErpel');
  a = ablaufSchritt(a, KEINE_EINGABE, menue({ auswahlRechts: true }));
  assert.equal(a.auswahl, 'hitzkopf');
  a = ablaufSchritt(a, KEINE_EINGABE, menue({ auswahlRechts: true }));
  assert.equal(a.auswahl, 'hitzkopf');
  a = ablaufSchritt(a, KEINE_EINGABE, menue({ karte: 'reicherErpel' }));
  assert.equal(a.auswahl, 'reicherErpel');
  assert.equal(a.bildschirm, 'wahl', 'Antippen startet noch nicht');
});

test('Bestätigen startet das Level mit der gewählten Figur', () => {
  const a = starte(neuerAblauf(KAPITEL), menue({ karte: 'hitzkopf' }));
  assert.equal(a.bildschirm, 'level');
  assert.equal(a.figur, 'hitzkopf');
  assert.ok(a.ereignisse.includes('levelStart'));
});

test('Im Level kein Figurenwechsel', () => {
  let a = starte(neuerAblauf(KAPITEL));
  a = ablaufSchritt(a, KEINE_EINGABE, menue({ auswahlRechts: true, karte: 'hitzkopf' }));
  assert.equal(a.figur, 'reicherErpel');
  assert.equal(a.auswahl, 'reicherErpel');
});

test('Ziel führt zur Figurenwahl des nächsten Levels; Taler bleiben, letzte Figur vorgewählt', () => {
  let a = starte(neuerAblauf(KAPITEL), menue({ karte: 'hitzkopf' }));
  a = bisAusgang(a);
  assert.equal(a.bildschirm, 'wahl');
  assert.equal(a.levelNr, 1);
  assert.equal(a.auswahl, 'hitzkopf');
  assert.equal(a.taler, 2);
  assert.equal(a.leben, 3);
});

test('Nach dem letzten Level kommt die Figurenwahl für den Bosskampf', () => {
  let a = starte(neuerAblauf([LEVEL_A]));
  a = bisAusgang(a);
  assert.equal(a.bildschirm, 'wahl');
  assert.equal(a.levelNr, 1);
  assert.equal(imBoss(a), true);
  assert.equal(a.auswahl, 'reicherErpel');
  assert.equal(a.taler, 2, 'Taler aus den Leveln bleiben');
});

test('Zwei Level hintereinander spielbar', () => {
  let a = bisAusgang(starte(neuerAblauf(KAPITEL)));
  a = starte(a);
  assert.equal(a.bildschirm, 'level');
  assert.equal(a.levelNr, 1);
  assert.equal(a.spiel.quelle, LEVEL_B);
});

test('Bei 0 Leben zurück zur Figurenwahl desselben Levels; Taler dieses Levels verfallen', () => {
  let a = bisAusgang(starte(neuerAblauf(KAPITEL)));
  a = starte(a, menue({ karte: 'hitzkopf' }));
  a = { ...a, spiel: { ...a.spiel, leben: 1, spieler: { ...a.spiel.spieler, x: 400, y: 500 } } };
  const ereignisse = [];
  for (let i = 0; i < 3 && a.bildschirm === 'level'; i++) { a = ablaufSchritt(a, KEINE_EINGABE); ereignisse.push(...a.ereignisse); }
  assert.ok(ereignisse.includes('verloren'));
  assert.equal(a.bildschirm, 'wahl');
  assert.equal(a.levelNr, 1);
  assert.equal(a.auswahl, 'hitzkopf', 'zuletzt gespielte Figur');
  assert.equal(a.taler, 2, 'nur die Taler aus Level 1');
  assert.equal(a.leben, 3);
  assert.equal(starte(a).spiel.leben, 3);
});

test('Eine Schwelle zählt nur einmal, auch nach Verlust und erneutem Erreichen', () => {
  const viele = Array.from({ length: 100 }, () => [60, 270]);
  const level = { ...TESTLEVEL, taler: viele, feststoffe: [[0, 300, 20, 60]] };
  let a = starte(neuerAblauf([level]));
  a = ablaufSchritt(ablaufSchritt(a, KEINE_EINGABE), KEINE_EINGABE);
  assert.equal(a.spiel.leben, 4);
  a = { ...a, spiel: { ...a.spiel, leben: 1, spieler: { ...a.spiel.spieler, x: 400, y: 500 } } };
  while (a.bildschirm === 'level') a = ablaufSchritt(a, KEINE_EINGABE);
  a = starte(a);
  a = ablaufSchritt(ablaufSchritt(a, KEINE_EINGABE), KEINE_EINGABE);
  assert.equal(a.spiel.talerLevel, 100);
  assert.equal(a.spiel.leben, 3, 'kein zweites Extraleben für dieselbe Schwelle');
});

// Bosskampf: nach dem einzigen Level folgt die Figurenwahl, dann der Kampf.
const zumBoss = (wahl) => starte(bisAusgang(starte(neuerAblauf([LEVEL_A]))), wahl);
const treffe = (a) => { // Ente fällt auf den Räuber; ein Schritt
  const r = a.spiel.boss.raeuber;
  const spieler = { ...a.spiel.spieler, x: r.x + r.b / 2 - 17, y: r.y - 49, vy: 300, amBoden: false };
  return ablaufSchritt({ ...a, spiel: { ...a.spiel, schutz: 0, spieler } }, KEINE_EINGABE);
};

test('Bosskampf startet mit der gewählten Figur und der Talerzahl aus den Leveln', () => {
  const a = zumBoss(menue({ karte: 'hitzkopf' }));
  assert.equal(a.bildschirm, 'level');
  assert.equal(imBoss(a), true);
  assert.equal(a.figur, 'hitzkopf');
  assert.ok(a.ereignisse.includes('bossStart'));
  assert.equal(a.taler, 2);
  assert.deepEqual(a.raeuberTreffer, [0, 0, 0]);
  assert.equal(a.ansage, 'Die Räuberbande!');
  assert.equal(a.leben, 3);
});

test('Im Level gibt es keine Trefferanzeige der Bande', () => {
  const a = starte(neuerAblauf([LEVEL_A]));
  assert.equal(a.raeuberTreffer, null);
});

test('Bosskampf: 0 Leben führen zur Figurenwahl, der Kampf beginnt von vorn, Boss-Taler verfallen', () => {
  let a = zumBoss();
  for (let i = 0; i < 130; i++) a = ablaufSchritt(a, KEINE_EINGABE); // Intro vorbei
  a = treffe(a);
  assert.deepEqual(a.raeuberTreffer, [1, 0, 0]);
  const t = a.spiel.taler[0];
  a = { ...a, spiel: { ...a.spiel, leben: 1, schutz: 0, spieler: { ...a.spiel.spieler, x: t.x, y: 252, vy: 0, amBoden: true } } };
  a = ablaufSchritt(a, KEINE_EINGABE);
  assert.ok(a.taler > 2, 'Boss-Taler eingesammelt');
  const r = a.spiel.boss.raeuber;
  a = { ...a, spiel: { ...a.spiel, boss: { ...a.spiel.boss, raeuber: { ...r, schutz: 0 } }, spieler: { ...a.spiel.spieler, x: r.x, y: r.y - 4 } } };
  for (let i = 0; i < 5 && a.bildschirm === 'level'; i++) a = ablaufSchritt(a, KEINE_EINGABE);
  assert.equal(a.bildschirm, 'wahl');
  assert.equal(imBoss(a), true);
  assert.equal(a.taler, 2, 'nur die Taler aus den Leveln');
  const neu = starte(a);
  assert.deepEqual(neu.raeuberTreffer, [0, 0, 0]);
  assert.equal(neu.leben, 3);
});

test('Sieg: Siegbildschirm mit Talersumme; Bosskampf nochmal und Zum Start', () => {
  let a = zumBoss();
  const b = a.spiel.boss;
  const dicker = { ...b.raeuber, art: 'derDicke', b: 56, h: 62, y: 238, x: 420, modus: 'benommen', rest: 200, schutz: 0 };
  a = { ...a, spiel: { ...a.spiel, boss: { ...b, stufe: 'kampf', phase: 2, treffer: [2, 2, 1], besiegt: ['derFlinke', 'derWerfer'], raeuber: dicker } } };
  a = treffe(a);
  assert.deepEqual(a.raeuberTreffer, [2, 2, 2]);
  assert.equal(a.ansage, 'Die Bande ist besiegt!');
  for (let i = 0; i < 100 && a.bildschirm === 'level'; i++) a = ablaufSchritt(a, KEINE_EINGABE);
  assert.equal(a.bildschirm, 'sieg');
  assert.equal(a.spiel, null);
  assert.ok(a.taler >= 2, 'Siegbildschirm zeigt die Talersumme');
  const summe = a.taler;
  const nochmal = ablaufSchritt(a, KEINE_EINGABE, LOS);
  assert.equal(nochmal.bildschirm, 'wahl');
  assert.equal(imBoss(nochmal), true);
  assert.equal(nochmal.taler, 2, 'Bosskampf nochmal: Boss-Taler zählen nicht doppelt');
  assert.ok(summe >= nochmal.taler);
  const start = ablaufSchritt(a, KEINE_EINGABE, menue({ zumStart: true }));
  assert.equal(start.bildschirm, 'wahl');
  assert.equal(start.levelNr, 0);
  assert.equal(start.taler, 0);
});
test('Stolperzähler in der Anzeige nur beim Hitzkopf', () => {
  const wahl = (karte) => ablaufSchritt(starte(neuerAblauf([TESTLEVEL]), menue({ karte })), KEINE_EINGABE);
  assert.equal(wahl('hitzkopf').stolpern, 0);
  assert.equal(wahl('reicherErpel').stolpern, null);
  assert.equal(wahl('hitzkopf').wutSekunden, 0);
});

test('Ruf und Trupp verfallen am Levelende; Enter im Level ist nur RUF', () => {
  const RUFLEVEL = { ...LEVEL_B, neffen: [60, 300], ziel: [200, 200, 40, 100] };
  let a = starte(neuerAblauf([RUFLEVEL, LEVEL_B]));
  a = ablaufSchritt(a, KEINE_EINGABE);
  assert.equal(a.rufBereit, true);
  a = ablaufSchritt(a, { ...KEINE_EINGABE, ruf: true }, LOS); // Enter: RUF, kein Menü-Bestätigen
  assert.equal(a.bildschirm, 'level');
  assert.ok(a.truppSekunden > 0);
  assert.equal(a.rufBereit, false);
  a = ablaufSchritt(a, { ...KEINE_EINGABE, rechts: true });
  for (let i = 0; i < 200 && a.bildschirm === 'level'; i++) a = ablaufSchritt(a, { ...KEINE_EINGABE, rechts: true });
  assert.equal(a.bildschirm, 'wahl');
  assert.equal(a.rufBereit, false);
  assert.equal(a.truppSekunden, 0);
  a = starte(a);
  assert.equal(a.spiel.ruf, 0);
  assert.equal(a.spiel.trupp, 0);
});

// --- Erfinder und Gadget-Fenster (Ticket 12) ---
const MIT_ERFINDER = { ...TESTLEVEL, ziel: [1500, 200, 40, 100], erfinder: [60, 300] };
const beimErfinderA = () => bisErfinder(starte(neuerAblauf([MIT_ERFINDER, LEVEL_B])));
function bisErfinder(a) { for (let i = 0; i < 5 && a.bildschirm === 'level'; i++) a = ablaufSchritt(a, KEINE_EINGABE); return a; }

test('Erfinder pausiert das Level; Spielzustand bleibt stehen', () => {
  const a = beimErfinderA();
  assert.equal(a.bildschirm, 'gadget');
  const b = ablaufSchritt(a, { ...KEINE_EINGABE, rechts: true });
  assert.equal(b.spiel.spieler.x, a.spiel.spieler.x);
  assert.equal(b.bildschirm, 'gadget');
});

test('←/→ bewegen den Rahmen, Enter wählt und das Level läuft weiter', () => {
  let a = beimErfinderA();
  assert.equal(a.gadgetAuswahl, 'supersprung');
  a = ablaufSchritt(a, KEINE_EINGABE, menue({ auswahlRechts: true }));
  a = ablaufSchritt(a, KEINE_EINGABE, menue({ auswahlRechts: true }));
  assert.equal(a.gadgetAuswahl, 'jetpack');
  a = ablaufSchritt(a, KEINE_EINGABE, menue({ auswahlRechts: true }));
  assert.equal(a.gadgetAuswahl, 'jetpack', 'am Rand bleibt der Rahmen stehen');
  a = ablaufSchritt(a, KEINE_EINGABE, LOS);
  assert.equal(a.bildschirm, 'level');
  assert.equal(a.gadgetArt, 'jetpack');
  assert.equal(a.gadgetSekunden, 10);
});

test('Antippen einer Karte wählt sofort', () => {
  const a = ablaufSchritt(beimErfinderA(), KEINE_EINGABE, menue({ karte: 'turbo' }));
  assert.equal(a.bildschirm, 'level');
  assert.equal(a.gadgetArt, 'turbo');
  assert.equal(a.gadgetSekunden, 20);
});

test('Gadget verfällt am Levelende, das nächste Level startet ohne', () => {
  let a = ablaufSchritt(beimErfinderA(), KEINE_EINGABE, menue({ karte: 'turbo' }));
  a = { ...a, spiel: { ...a.spiel, ziel: { ...a.spiel.spieler } } };
  a = bisAusgang(a);
  assert.equal(a.bildschirm, 'wahl');
  assert.equal(a.gadgetArt, null);
});

test('Pause (Handy im Hochformat): nichts läuft weiter, nach dem Zurückdrehen geht es weiter', () => {
  let a = starte(neuerAblauf(KAPITEL));
  assert.equal(a.bildschirm, 'level');
  const vorher = a.spiel;
  a = setzePause(a, true);
  assert.equal(a.pausiert, true);
  for (let i = 0; i < 30; i++) a = ablaufSchritt(a, { ...KEINE_EINGABE, rechts: true });
  assert.equal(a.spiel, vorher);
  assert.equal(a.bildschirm, 'level');
  a = ablaufSchritt(setzePause(a, false), KEINE_EINGABE);
  assert.notEqual(a.spiel, vorher);
});

test('Pause hält auch Menüeingaben an', () => {
  let a = setzePause(neuerAblauf(KAPITEL), true);
  a = ablaufSchritt(a, KEINE_EINGABE, LOS);
  assert.equal(a.bildschirm, 'wahl');
  a = ablaufSchritt(setzePause(a, false), KEINE_EINGABE, LOS);
  assert.equal(a.bildschirm, 'level');
});
