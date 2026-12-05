import { test } from 'node:test';
import assert from 'node:assert/strict';
import { KEINE_EINGABE } from '../spiel/js/kern.js';
import { neuerAblauf, ablaufSchritt, KEINE_MENUEEINGABE } from '../spiel/js/ablauf.js';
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

test('Nach dem letzten Level kommt das Kapitelende', () => {
  let a = starte(neuerAblauf([LEVEL_A]));
  a = bisAusgang(a);
  assert.equal(a.bildschirm, 'ende');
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

test('Am Kapitelende beginnt Bestätigen von vorn', () => {
  let a = bisAusgang(starte(neuerAblauf([LEVEL_A])));
  a = ablaufSchritt(a, KEINE_EINGABE, LOS);
  assert.equal(a.bildschirm, 'wahl');
  assert.equal(a.levelNr, 0);
  assert.equal(a.taler, 0);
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
