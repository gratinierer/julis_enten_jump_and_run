import { test } from 'node:test';
import assert from 'node:assert/strict';
import { KEINE_EINGABE, SCHRITT_DAUER } from '../spiel/js/kern.js';
import { neuerBosskampf, bossSchritt } from '../spiel/js/boss.js';
import { BOSS_ARENA } from '../spiel/js/level.js';
import {
  BOSS_INTRO, BOSS_PAUSE, RAEUBER_SCHUTZ, SCHUTZZEIT, BOSS_TALER_PRO_TREFFER, BOSS_TALER_MAX,
  FLINKE_LAUFZEIT, FLINKE_ANKUENDIGUNG, WERFER_AUSHOLEN, WERFER_WUERFE, WERFER_STAMPFZEIT,
  DICKE_SCHARREN, DICKE_BENOMMEN, WUT_DAUER, SACK_LIEGEZEIT,
} from '../spiel/js/konfig.js';

const schritte = (sekunden) => Math.round(sekunden / SCHRITT_DAUER);
const neu = (figur = 'reicherErpel') => neuerBosskampf(BOSS_ARENA, { talerDauerhaft: 0, schwellen: 0 }, figur);

// Läuft n Schritte und sammelt alle Ereignisse; stoppt früh, wenn der Kampf zu Ende ist.
function lauf(z, n, eingabe = KEINE_EINGABE) {
  const ereignisse = [];
  for (let i = 0; i < n && !z.ausgang; i++) { z = bossSchritt(z, eingabe); ereignisse.push(...z.ereignisse); }
  return { z, ereignisse };
}
// Bis zu einem Ereignis (höchstens maximal Sekunden).
function bis(z, name, maximal = 20, eingabe = KEINE_EINGABE) {
  for (let i = 0; i < schritte(maximal); i++) {
    z = bossSchritt(z, eingabe);
    if (z.ereignisse.includes(name)) return z;
  }
  throw new Error(`Ereignis ${name} kam nicht`);
}
const imKampf = (z) => lauf(z, schritte(BOSS_INTRO) + 1).z;
const mitte = (o) => o.x + o.b / 2;
// Stellt die Ente knapp über den Räuber, fallend: der nächste Schritt ist ein Draufspringen.
const ueber = (z) => {
  // Am Boden stehende Räuber stehen für den Test frei neben der Mittelplattform (darunter ist kein Platz zum Draufspringen).
  const r = z.boss.raeuber.y + z.boss.raeuber.h >= BOSS_ARENA.boden ? { ...z.boss.raeuber, x: 420 } : z.boss.raeuber;
  z = mitRaeuber(z, { x: r.x });
  return { ...z, schutz: 0, spieler: { ...z.spieler, x: mitte(r) - z.spieler.b / 2, y: r.y - z.spieler.h - 1, vy: 300, amBoden: false } };
};
// Stellt die Ente neben den Räuber auf den Boden: Berührung von der Seite.
const neben = (z) => {
  const r = z.boss.raeuber;
  return { ...z, spieler: { ...z.spieler, x: r.x + 4, y: 252, vy: 0, amBoden: true } };
};
const warte = (z) => lauf({ ...z, schutz: 0 }, 0).z;
const mitBoss = (z, teil) => ({ ...z, boss: { ...z.boss, ...teil } });
// Räuber stampfbar machen: dem Räuber den nötigen Modus geben.
const mitRaeuber = (z, teil) => mitBoss(z, { raeuber: { ...z.boss.raeuber, ...teil } });
// Zwei Treffer auf den aktuellen Räuber.
function besiege(z) {
  z = bossSchritt(ueber(z), KEINE_EINGABE);
  z = lauf(z, schritte(RAEUBER_SCHUTZ) + 2).z;
  return bossSchritt(ueber(z), KEINE_EINGABE);
}

test('Arena: ein Bildschirm, durchgehender Boden, 3 Plattformen, 2 Stolpersteine, keine Neffen und kein Erfinder', () => {
  const z = neu();
  assert.equal(z.level.breite, z.ansicht.breite);
  const boden = BOSS_ARENA.feststoffe[0];
  assert.deepEqual([boden[0], boden[2]], [0, BOSS_ARENA.breite], 'Boden ohne Lücke von Rand zu Rand');
  assert.equal(BOSS_ARENA.feststoffe.length - 1, 3);
  assert.equal(z.stolpersteine.length, 2);
  assert.equal(z.neffen, null);
  assert.equal(z.erfinder, null);
  assert.equal(z.gegner.length, 0);
  for (const st of z.stolpersteine) assert.ok(st.x > 150 && st.x + st.b < BOSS_ARENA.breite - 150, 'untere Ecken frei');
  assert.equal(z.kamera.x, 0, 'kein Scrollen');
});

test('Intro: die Räuber rühren sich erst nach der Ansage; Berührung ist harmlos', () => {
  let z = neu();
  assert.equal(z.boss.stufe, 'intro');
  const x = z.boss.raeuber.x;
  z = bossSchritt(neben(z), KEINE_EINGABE);
  assert.equal(z.leben, 3);
  z = lauf(z, schritte(BOSS_INTRO) - 3).z;
  assert.equal(z.boss.raeuber.x, x);
  z = lauf(z, 5).z;
  assert.equal(z.boss.stufe, 'kampf');
  assert.equal(z.boss.raeuber.art, 'derFlinke');
});

test('Der Flinke läuft, kündigt nach der Laufzeit mit Hocke an und hüpft nach 1 s', () => {
  let z = imKampf(neu());
  const x0 = z.boss.raeuber.x;
  z = lauf(z, 10).z;
  assert.notEqual(z.boss.raeuber.x, x0, 'er läuft');
  z = bis(z, 'ankuendigungHocke', FLINKE_LAUFZEIT + 1);
  assert.equal(z.boss.raeuber.modus, 'hocke');
  const { z: nachHocke, ereignisse } = lauf(z, schritte(FLINKE_ANKUENDIGUNG) - 2);
  assert.ok(!ereignisse.includes('huepfer'), 'noch keine Sekunde vorbei');
  z = bis(nachHocke, 'huepfer', 0.2);
  assert.ok(z.boss.raeuber.vy < 0 || z.boss.raeuber.y < BOSS_ARENA.boden - z.boss.raeuber.h, 'er ist in der Luft');
  z = lauf(z, schritte(1)).z;
  assert.equal(z.boss.raeuber.modus, 'laufen', 'nach dem Hüpfer wieder am Boden');
});

test('Draufspringen auf den Flinken: Abprall, Treffer, Schutz 1,5 s, 5 Taler; Schutz verhindert Doppeltreffer', () => {
  let z = imKampf(neu());
  z = bossSchritt(ueber(z), KEINE_EINGABE);
  assert.ok(z.ereignisse.includes('raeuberTreffer'));
  assert.deepEqual(z.boss.treffer, [1, 0, 0]);
  assert.ok(z.spieler.vy < 0, 'Abprall nach oben');
  assert.equal(z.leben, 3);
  assert.ok(z.boss.raeuber.schutz > 0);
  assert.equal(z.taler.filter((t) => !t.genommen).length, BOSS_TALER_PRO_TREFFER);
  z = bossSchritt(ueber(z), KEINE_EINGABE);
  assert.deepEqual(z.boss.treffer, [1, 0, 0], 'während des Blinkens kein zweiter Treffer');
  z = bossSchritt(neben(z), KEINE_EINGABE);
  assert.equal(z.leben, 3, 'blinkend ist er harmlos');
  z = lauf(z, schritte(RAEUBER_SCHUTZ) + 2).z;
  assert.equal(z.boss.raeuber.schutz, 0);
});

test('Treffer an der Ente: 1 Leben, 2 s Schutz, Kampf läuft weiter, Treffer an der Bande bleiben', () => {
  let z = imKampf(neu());
  z = bossSchritt(ueber(z), KEINE_EINGABE);
  z = lauf(z, schritte(RAEUBER_SCHUTZ) + 2).z;
  z = bossSchritt(neben(z), KEINE_EINGABE);
  assert.ok(z.ereignisse.includes('treffer'));
  assert.equal(z.leben, 2);
  assert.equal(z.schutz, SCHUTZZEIT);
  assert.equal(z.boss.stufe, 'kampf');
  assert.deepEqual(z.boss.treffer, [1, 0, 0]);
  z = bossSchritt(neben(z), KEINE_EINGABE);
  assert.equal(z.leben, 2, 'im Schutz kein weiteres Leben');
  assert.equal(z.ausgang, null);
});

test('Alle Leben weg: Ausgang verloren', () => {
  let z = imKampf(neu());
  z = bossSchritt(neben({ ...z, leben: 1 }), KEINE_EINGABE);
  assert.equal(z.ausgang, 'verloren');
  assert.ok(z.ereignisse.includes('verloren'));
  assert.equal(bossSchritt(z, KEINE_EINGABE).ausgang, 'verloren');
});

test('Zwei Treffer besiegen den Räuber, nach der Pause kommt der Werfer', () => {
  let z = besiege(imKampf(neu()));
  assert.ok(z.ereignisse.includes('raeuberBesiegt'));
  assert.equal(z.boss.stufe, 'pause');
  assert.equal(z.boss.raeuber, null);
  assert.deepEqual(z.boss.besiegt, ['derFlinke']);
  z = bis(z, 'phase', BOSS_PAUSE + 1);
  assert.equal(z.boss.phase, 1);
  assert.equal(z.boss.raeuber.art, 'derWerfer');
  assert.ok(z.ereignisse.includes('ankuendigungWurf'));
});

test('Der Werfer wirft nach 1 s Ausholen; in der Luft ist er nicht verwundbar', () => {
  let z = bis(besiege(imKampf(neu())), 'phase', BOSS_PAUSE + 1);
  const { z: kurz, ereignisse } = lauf(z, schritte(WERFER_AUSHOLEN) - 2);
  assert.ok(!ereignisse.includes('wurf'));
  z = bis(kurz, 'wurf', 0.2);
  assert.equal(z.boss.saecke.length, 1);
  // Draufspringen auf den Posten-Werfer: Abprall, aber kein Treffer.
  const vor = z.boss.treffer.slice();
  z = bossSchritt(ueber(z), KEINE_EINGABE);
  assert.deepEqual(z.boss.treffer, vor);
  assert.ok(z.spieler.vy < 0);
});

test('Ein Sack zielt auf die Ente, kostet ein Leben und bleibt sonst als Hindernis liegen', () => {
  let z = bis(besiege(imKampf(neu())), 'phase', BOSS_PAUSE + 1);
  z = bis({ ...z, spieler: { ...z.spieler, x: 420, y: 252 } }, 'wurf', 2);
  let ereignisse;
  ({ z, ereignisse } = lauf(z, schritte(1.1)));
  assert.ok(ereignisse.includes('treffer'), 'wer stehen bleibt, wird getroffen');
  // Ausweichen: die Ente läuft nach dem Wurf weg, der Sack landet und liegt als Hindernis.
  z = mitBoss(mitRaeuber(z, { wuerfe: 0 }), { saecke: [] });
  z = bis({ ...z, schutz: 0, leben: 3, spieler: { ...z.spieler, x: 600, y: 252 } }, 'wurf', 3);
  z = lauf({ ...z, spieler: { ...z.spieler, x: 40, y: 252 } }, schritte(1.1)).z;
  assert.ok(z.boss.saecke.some((s) => s.liegt));
  assert.equal(z.leben, 3);
  z = lauf(z, schritte(SACK_LIEGEZEIT) + 2).z;
  assert.ok(!z.boss.saecke.some((s) => s.liegt && s.rest === 0), 'liegende Säcke verschwinden nach 2 s');
});

test('Nach 3 Würfen springt der Werfer herunter und ist 3 s stampfbar', () => {
  let z = bis(besiege(imKampf(neu())), 'phase', BOSS_PAUSE + 1);
  z = { ...z, spieler: { ...z.spieler, x: 600, y: 252 } }; // weit weg: Säcke treffen nicht (Schutz zur Sicherheit)
  let würfe = 0;
  for (let i = 0; i < schritte(10) && z.boss.raeuber.modus !== 'einsammeln'; i++) {
    z = bossSchritt({ ...z, schutz: 5 }, KEINE_EINGABE);
    if (z.ereignisse.includes('wurf')) würfe += 1;
  }
  assert.equal(würfe, WERFER_WUERFE);
  assert.equal(z.boss.raeuber.modus, 'einsammeln');
  assert.equal(z.boss.raeuber.y + z.boss.raeuber.h, BOSS_ARENA.boden, 'am Boden');
  assert.equal(z.boss.saecke.length, 0, 'er sammelt die Säcke ein');
  const einsammeln = z;
  z = bossSchritt(ueber(einsammeln), KEINE_EINGABE);
  assert.deepEqual(z.boss.treffer, [2, 1, 0]);
  // ohne Stampfer: nach 3 s zurück auf den Posten
  z = lauf({ ...einsammeln, schutz: 5 }, schritte(WERFER_STAMPFZEIT) + 2).z;
  assert.equal(z.boss.raeuber.modus, 'ausholen');
  assert.equal(z.boss.raeuber.y + z.boss.raeuber.h, BOSS_ARENA.werferPosten[1]);
});

function zumDicken() {
  let z = bis(besiege(imKampf(neu())), 'phase', BOSS_PAUSE + 1);
  z = { ...mitRaeuber(z, { modus: 'einsammeln', rest: 5, y: BOSS_ARENA.boden - 50 }), spieler: { ...z.spieler, x: 600, y: 252 } };
  z = bossSchritt(ueber(z), KEINE_EINGABE);
  z = lauf(z, schritte(RAEUBER_SCHUTZ) + 2).z;
  z = mitRaeuber(z, { modus: 'einsammeln', rest: 5 });
  z = bossSchritt(ueber(z), KEINE_EINGABE);
  return bis(z, 'phase', BOSS_PAUSE + 1);
}

test('Der Dicke scharrt 1,5 s, stürmt, prallt an die Wand und ist 2 s benommen und stampfbar', () => {
  let z = zumDicken();
  assert.equal(z.boss.raeuber.art, 'derDicke');
  assert.ok(z.ereignisse.includes('ankuendigungScharren'));
  const { z: scharrt, ereignisse } = lauf(z, schritte(DICKE_SCHARREN) - 3);
  assert.ok(!ereignisse.includes('sturmlauf'));
  assert.equal(scharrt.boss.raeuber.x, z.boss.raeuber.x, 'beim Scharren bleibt er stehen');
  z = bis(scharrt, 'sturmlauf', 0.2);
  assert.equal(z.boss.raeuber.modus, 'sturm');
  // Sturmlauf: Draufspringen prallt ab, zählt aber nicht.
  const vor = z.boss.treffer.slice();
  const sturm = bossSchritt(ueber(z), KEINE_EINGABE);
  assert.deepEqual(sturm.boss.treffer, vor);
  z = bis({ ...z, schutz: 5 }, 'wandprall', 5);
  assert.equal(z.boss.raeuber.modus, 'benommen');
  const x = z.boss.raeuber.x;
  assert.ok(x === 0 || x + z.boss.raeuber.b === BOSS_ARENA.breite);
  const benommen = z;
  z = bossSchritt(ueber(benommen), KEINE_EINGABE);
  assert.deepEqual(z.boss.treffer, [2, 2, 1]);
  z = lauf({ ...benommen, schutz: 5 }, schritte(DICKE_BENOMMEN) + 2).z;
  assert.equal(z.boss.raeuber.modus, 'scharren', 'nach 2 s wieder scharren');
});

test('Sieg nach dem 6. Treffer: nach der Pause Ausgang sieg', () => {
  let z = zumDicken();
  z = mitRaeuber(z, { modus: 'benommen', rest: 100 });
  z = bossSchritt(ueber(z), KEINE_EINGABE);
  z = lauf(z, schritte(RAEUBER_SCHUTZ) + 2).z;
  z = mitRaeuber(z, { modus: 'benommen', rest: 100 });
  z = bossSchritt(ueber(z), KEINE_EINGABE);
  assert.deepEqual(z.boss.treffer, [2, 2, 2]);
  assert.equal(z.boss.stufe, 'pause');
  assert.equal(z.ausgang, null);
  z = bis(z, 'sieg', BOSS_PAUSE + 1);
  assert.equal(z.ausgang, 'sieg');
  assert.deepEqual(z.boss.besiegt, ['derFlinke', 'derWerfer', 'derDicke']);
});

test('Taler: höchstens 30 im ganzen Kampf, sammeln zählt zum Stand', () => {
  let z = imKampf(neu());
  z = mitBoss(z, { talerAusgegeben: BOSS_TALER_MAX - 2 });
  z = bossSchritt(ueber(z), KEINE_EINGABE);
  assert.equal(z.taler.filter((t) => !t.genommen).length, 2);
  assert.equal(z.boss.talerAusgegeben, BOSS_TALER_MAX);
  // Taler liegen am Boden und werden eingesammelt
  const t = z.taler[0];
  z = lauf({ ...z, spieler: { ...z.spieler, x: t.x, y: 252, vy: 0, amBoden: true } }, 3).z;
  assert.ok(z.talerLevel >= 1);
});

test('Hitzkopf: 1 Stampfer = 1 Treffer auch in Wut, und in der Wut bleiben Taler liegen', () => {
  let z = imKampf(neu('hitzkopf'));
  z = { ...z, wut: schritte(WUT_DAUER) };
  z = bossSchritt(ueber(z), KEINE_EINGABE);
  assert.deepEqual(z.boss.treffer, [1, 0, 0]);
  const t = z.taler[0];
  z = lauf({ ...z, spieler: { ...z.spieler, x: t.x, y: 252, vy: 0, amBoden: true } }, 3).z;
  assert.equal(z.talerLevel, 0);
});

test('Hitzkopf: die zwei Arena-Steine lösen wiederholt Stolperer aus, der dritte die Wut', () => {
  let z = mitBoss(neu('hitzkopf'), { stufe: 'pause', rest: 1e9, raeuber: null });
  const rechts = { ...KEINE_EINGABE, rechts: true };
  const links = { ...KEINE_EINGABE, links: true };
  let stolperer = 0, wut = false;
  const zaehle = (ereignisse) => { stolperer += ereignisse.filter((e) => e === 'stolpern').length; wut ||= ereignisse.includes('wut'); };
  for (const richtung of [rechts, links, rechts]) {
    for (let i = 0; i < schritte(2.5); i++) {
      z = bossSchritt(z, richtung); zaehle(z.ereignisse);
    }
  }
  assert.equal(stolperer, 3, 'zwei Steine, einer davon zweimal');
  assert.ok(wut);
  assert.ok(z.wut > 0 || wut);
});

test('Der Erpel stolpert nie', () => {
  let z = mitBoss(neu(), { stufe: 'pause', rest: 1e9, raeuber: null });
  const { ereignisse } = lauf(z, schritte(4), { ...KEINE_EINGABE, rechts: true });
  assert.ok(!ereignisse.includes('stolpern'));
});

test('Immer nur ein Räuber ist aktiv', () => {
  let z = imKampf(neu());
  assert.ok(z.boss.raeuber && !Array.isArray(z.boss.raeuber));
  assert.equal(z.boss.treffer.length, 3);
});
