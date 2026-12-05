import { test } from 'node:test';
import assert from 'node:assert/strict';
import { neuesSpiel, schritt, KEINE_EINGABE, wirksameFaktoren, restSekunden } from '../spiel/js/kern.js';
import { TRUPP_DAUER, STOLPER_HALT, WUT_DAUER, WUT_WIRKUNG, LAUFTEMPO } from '../spiel/js/konfig.js';
import { TESTLEVEL } from './testlevel.js';

const wiederhole = (zustand, eingabe, n) => {
  for (let i = 0; i < n; i++) zustand = schritt(zustand, eingabe);
  return zustand;
};

test('Ohne Eingabe bleibt die Ente stehen und steht auf dem Boden', () => {
  const z = wiederhole(neuesSpiel(TESTLEVEL), KEINE_EINGABE, 60);
  assert.equal(z.spieler.x, 40);
  assert.equal(z.spieler.amBoden, true);
  assert.equal(z.spieler.y + z.spieler.h, 300);
});

test('Rechts halten läuft nach rechts, links halten läuft zurück', () => {
  let z = wiederhole(neuesSpiel(TESTLEVEL), { ...KEINE_EINGABE, rechts: true }, 60);
  assert.ok(z.spieler.x > 40 + 100, 'nach 1 s deutlich weiter rechts');
  assert.equal(z.spieler.blick, 1);
  const x = z.spieler.x;
  z = wiederhole(z, { ...KEINE_EINGABE, links: true }, 30);
  assert.ok(z.spieler.x < x);
  assert.equal(z.spieler.blick, -1);
});

test('Springen hebt die Ente ab und sie landet wieder', () => {
  let z = wiederhole(neuesSpiel(TESTLEVEL), KEINE_EINGABE, 5);
  const boden = z.spieler.y;
  z = schritt(z, { ...KEINE_EINGABE, springen: true });
  assert.equal(z.spieler.amBoden, false);
  let hoechster = z.spieler.y;
  for (let i = 0; i < 20; i++) {
    z = schritt(z, { ...KEINE_EINGABE, springen: true });
    hoechster = Math.min(hoechster, z.spieler.y);
  }
  assert.ok(boden - hoechster > 40, 'Sprung ist hoch genug');
  z = wiederhole(z, KEINE_EINGABE, 120);
  assert.equal(z.spieler.amBoden, true);
  assert.equal(z.spieler.y, boden);
});

test('Ohne neuen Tastendruck springt sie in der Luft nicht erneut', () => {
  let z = wiederhole(neuesSpiel(TESTLEVEL), KEINE_EINGABE, 5);
  z = wiederhole(z, { ...KEINE_EINGABE, springen: true }, 200);
  assert.equal(z.spieler.amBoden, true);
  // Taste gehalten: kein Dauerhüpfen, nach der Landung bleibt sie stehen
  const y = z.spieler.y;
  z = schritt(z, { ...KEINE_EINGABE, springen: true });
  assert.equal(z.spieler.y, y);
});

test('Auf einer Plattform landen und oben stehen bleiben', () => {
  let z = neuesSpiel(TESTLEVEL);
  z = wiederhole(z, { ...KEINE_EINGABE, rechts: true }, 40); // unter die Plattform laufen
  // Wiederholt springen und nach rechts gehen, bis oben gelandet
  let obenGelandet = false;
  for (let i = 0; i < 400 && !obenGelandet; i++) {
    z = schritt(z, { links: false, rechts: i % 90 < 30, springen: i % 60 === 0 });
    obenGelandet = z.spieler.amBoden && z.spieler.y + z.spieler.h === 220;
  }
  assert.ok(obenGelandet, 'steht auf der Plattform (Oberkante 220)');
  z = wiederhole(z, KEINE_EINGABE, 30);
  assert.equal(z.spieler.y + z.spieler.h, 220);
});

test('Von unten gegen die Plattform springen stößt den Kopf an', () => {
  let z = neuesSpiel({ ...TESTLEVEL, start: [330, 252] });
  z = wiederhole(z, KEINE_EINGABE, 5);
  let tiefster = Infinity;
  z = schritt(z, { ...KEINE_EINGABE, springen: true });
  for (let i = 0; i < 30; i++) {
    z = schritt(z, { ...KEINE_EINGABE, springen: true });
    tiefster = Math.min(tiefster, z.spieler.y);
  }
  assert.ok(tiefster >= 236, 'bleibt unter der Plattform (Unterkante 236)');
});

test('Wände der Ente: sie läuft nicht aus dem Level', () => {
  const z = wiederhole(neuesSpiel(TESTLEVEL), { ...KEINE_EINGABE, links: true }, 120);
  assert.equal(z.spieler.x, 0);
});

test('Kamera folgt der Ente und bleibt in den Levelgrenzen', () => {
  const start = neuesSpiel(TESTLEVEL);
  assert.equal(start.kamera.x, 0);
  let z = wiederhole(start, { ...KEINE_EINGABE, rechts: true }, 120);
  assert.ok(z.kamera.x > 0, 'Kamera ist mitgewandert');
  assert.ok(z.kamera.x <= TESTLEVEL.breite - z.ansicht.breite);
  z = wiederhole(neuesSpiel({ ...TESTLEVEL, start: [1400, 252] }), { ...KEINE_EINGABE, rechts: true }, 300);
  assert.equal(z.kamera.x, TESTLEVEL.breite - z.ansicht.breite);
});

test('Fällt die Ente in die Lücke, beginnt sie wieder am Start', () => {
  let z = neuesSpiel(TESTLEVEL);
  let zurueckgesetzt = false;
  for (let i = 0; i < 400 && !zurueckgesetzt; i++) {
    const davor = z.spieler.x;
    z = schritt(z, { ...KEINE_EINGABE, rechts: true });
    zurueckgesetzt = z.spieler.x < davor;
  }
  assert.ok(zurueckgesetzt, 'ohne Sprung über die Lücke geht es zurück');
  assert.ok(z.spieler.x <= 40 + 4);
  assert.equal(z.spieler.y, 252);
});

test('schritt verändert den alten Zustand nicht', () => {
  const a = neuesSpiel(TESTLEVEL);
  const x = a.spieler.x;
  schritt(a, { ...KEINE_EINGABE, rechts: true });
  assert.equal(a.spieler.x, x);
});

// ---- Gefahren und Leben ----
// Schnecke läuft auf dem Boden (Unterkante 300) zwischen x=400 und x=600.
const MIT_SCHNECKE = {
  ...TESTLEVEL,
  gegner: [{ art: 'rennschnecke', x: 480, y: 300, links: 400, rechts: 600 }],
};
const bisEreignis = (z, eingabe, name, max = 600) => {
  for (let i = 0; i < max; i++) {
    z = schritt(z, eingabe);
    if (z.ereignisse.includes(name)) return z;
  }
  throw new Error(`Ereignis ${name} blieb aus`);
};

test('Start mit 3 Leben und ohne Schutz', () => {
  const z = neuesSpiel(TESTLEVEL);
  assert.equal(z.leben, 3);
  assert.equal(z.schutz, 0);
});

test('Sturz in den Abgrund kostet ein Leben und setzt an den Start zurück', () => {
  const z = bisEreignis(neuesSpiel(TESTLEVEL), { ...KEINE_EINGABE, rechts: true }, 'abgrund');
  assert.equal(z.leben, 2);
  assert.equal(z.spieler.x, 40);
  assert.equal(z.spieler.y, 252);
});

test('Ein Sturz in der Schutzzeit kostet kein Leben, setzt aber an die sichere Stelle zurück', () => {
  const z0 = neuesSpiel(TESTLEVEL);
  const tief = { ...z0, schutz: 1, spieler: { ...z0.spieler, x: 200, y: TESTLEVEL.hoehe + 500 } };
  const z = schritt(tief, KEINE_EINGABE);
  assert.ok(z.ereignisse.includes('abgrund'));
  assert.equal(z.leben, 3);
  assert.equal(z.spieler.x, 40);
  assert.equal(z.spieler.y, 252);
});

test('Nach einem Sturz geht es zur letzten sicheren Stelle aus den Level-Daten', () => {
  const level = { ...TESTLEVEL, start: [40, 252], sicherePunkte: [[300, 252]] };
  let z = wiederhole(neuesSpiel(level), { ...KEINE_EINGABE, rechts: true }, 60); // erreicht x > 300
  z = bisEreignis(z, { ...KEINE_EINGABE, rechts: true }, 'abgrund');
  assert.equal(z.spieler.x, 300);
  assert.equal(z.leben, 2);
});

test('Seitliche Berührung der Schnecke kostet ein Leben und gibt 2 s Schutz', () => {
  const z = bisEreignis(neuesSpiel(MIT_SCHNECKE), { ...KEINE_EINGABE, rechts: true }, 'treffer');
  assert.equal(z.leben, 2);
  assert.ok(Math.abs(z.schutz - 2) < 0.02);
  assert.ok(z.gegner[0].lebt, 'die Schnecke lebt weiter');
});

test('In der Schutzzeit kostet eine weitere Berührung kein Leben, danach wieder', () => {
  let z = bisEreignis(neuesSpiel(MIT_SCHNECKE), { ...KEINE_EINGABE, rechts: true }, 'treffer');
  const nachTreffer = z.leben;
  z = wiederhole(z, { ...KEINE_EINGABE, rechts: true }, 60); // 1 s weiter, mitten in der Schnecke
  assert.equal(z.leben, nachTreffer);
  assert.ok(z.schutz > 0);
  z = wiederhole(z, KEINE_EINGABE, 90); // Schutz läuft ab
  assert.equal(z.schutz, 0);
});

test('Nach Ablauf der Schutzzeit trifft die Schnecke wieder', () => {
  let z = bisEreignis(neuesSpiel(MIT_SCHNECKE), { ...KEINE_EINGABE, rechts: true }, 'treffer');
  z = wiederhole({ ...z, schutz: 0 }, { ...KEINE_EINGABE, rechts: true }, 1);
  // Ente steht noch in der Schnecke: nächster Schritt mit Schutz 0 kostet wieder
  assert.equal(z.leben, 1);
});

test('Draufspringen besiegt die Schnecke, die Ente prallt ab und verliert nichts', () => {
  const level = { ...TESTLEVEL, gegner: [{ art: 'rennschnecke', x: 480, y: 300, links: 480, rechts: 520 }] };
  let z = neuesSpiel({ ...level, start: [480, 150] }); // fällt von oben auf die Schnecke
  z = bisEreignis(z, KEINE_EINGABE, 'besiegt');
  assert.equal(z.gegner[0].lebt, false);
  assert.equal(z.leben, 3);
  assert.ok(z.spieler.vy < 0, 'Abprall nach oben');
  assert.equal(z.schutz, 0);
});

test('Die Schnecke läuft hin und her zwischen ihren Grenzen', () => {
  let z = neuesSpiel(MIT_SCHNECKE);
  const xs = [];
  for (let i = 0; i < 400; i++) { z = schritt({ ...z, spieler: { ...z.spieler, x: 20 } }, KEINE_EINGABE); xs.push(z.gegner[0].x); }
  assert.ok(Math.min(...xs) >= 400 && Math.max(...xs) + 40 <= 600);
  assert.ok(xs[100] !== xs[0], 'sie bewegt sich');
  assert.ok(xs.some((x, i) => i > 0 && x < xs[i - 1]), 'sie dreht um');
});

test('Bei 0 Leben endet das Level mit Ausgang verloren und rechnet nicht weiter', () => {
  let z = neuesSpiel(MIT_SCHNECKE);
  z = { ...z, leben: 1 };
  z = bisEreignis(z, { ...KEINE_EINGABE, rechts: true }, 'verloren');
  assert.equal(z.ausgang, 'verloren');
  assert.equal(z.leben, 0);
  const danach = schritt(z, { ...KEINE_EINGABE, rechts: true });
  assert.equal(danach.spieler.x, z.spieler.x);
  assert.deepEqual(danach.ereignisse, []);
});

test('Das Levelziel beendet das Level mit Ereignis ziel', () => {
  const level = { ...TESTLEVEL, ziel: [100, 220, 40, 80] };
  const z = bisEreignis(neuesSpiel(level), { ...KEINE_EINGABE, rechts: true }, 'ziel');
  assert.equal(z.ausgang, 'ziel');
});

// Taler-Tests: Level mit Talern direkt neben dem Start, Mittelpunkt [x, y].
const mitTalern = (taler, extra = {}) => ({ ...TESTLEVEL, taler, ...extra });
const viele = (n) => Array.from({ length: n }, () => [60, 270]); // alle liegen auf der Ente
const ereignisseIn = (z, eingabe, n) => {
  const alle = [];
  for (let i = 0; i < n; i++) { z = schritt(z, eingabe); alle.push(...z.ereignisse); }
  return { z, alle };
};

test('Berührte Taler werden eingesammelt, Ereignis taler je Taler, Zähler steigt', () => {
  const z0 = neuesSpiel(mitTalern([[60, 270], [60, 270], [900, 270]]));
  const { z, alle } = ereignisseIn(z0, KEINE_EINGABE, 3);
  assert.equal(alle.filter((e) => e === 'taler').length, 2);
  assert.equal(z.talerLevel, 2);
  assert.equal(z.talerDauerhaft, 0);
  assert.equal(z.taler.filter((t) => !t.genommen).length, 1, 'ferner Taler bleibt liegen');
});

test('Jede neue Hunderterschwelle gibt genau ein Extraleben', () => {
  const { z, alle } = ereignisseIn(neuesSpiel(mitTalern(viele(100))), KEINE_EINGABE, 2);
  assert.equal(z.talerLevel, 100);
  assert.equal(z.leben, 4);
  assert.equal(alle.filter((e) => e === 'extraleben').length, 1);
  assert.equal(ereignisseIn(z, KEINE_EINGABE, 5).z.leben, 4, 'kein weiteres Leben');
});

test('Frühere Taler zählen zur nächsten Schwelle mit', () => {
  const z0 = { ...neuesSpiel(mitTalern(viele(10))), talerDauerhaft: 95 };
  const { z } = ereignisseIn(z0, KEINE_EINGABE, 2);
  assert.equal(z.leben, 4);
  assert.equal(z.talerDauerhaft + z.talerLevel, 105);
});

// ---------- Hitzkopf: Stolpern und Wut ----------

const BODEN = [[0, 300, 1600, 60]];
const STEINLEVEL = {
  ...TESTLEVEL,
  feststoffe: BODEN,
  stolpersteine: [[120, 286, 20, 14], [220, 286, 20, 14], [320, 286, 20, 14]],
};
const rechts = { ...KEINE_EINGABE, rechts: true };
const links = { ...KEINE_EINGABE, links: true };
const mitEreignis = (z, name, eingabe, max = 900) => {
  for (let i = 0; i < max; i++) {
    z = schritt(z, eingabe);
    if (z.ereignisse.includes(name)) return z;
  }
  assert.fail(`Ereignis ${name} blieb aus`);
};
// Läuft nach rechts, bis der Zähler n erreicht und der Halt vorbei ist.
const bisStolpern = (z, n) => {
  while (z.stolpern < n) z = mitEreignis(z, 'stolpern', rechts);
  while (z.halt > 0) z = schritt(z, rechts);
  return z;
};
const hitzkopf = (level = STEINLEVEL) => neuesSpiel(level, undefined, 'hitzkopf');

test('Hitzkopf stolpert im Laufen über einen Stein: Halt und Zähler +1', () => {
  let z = mitEreignis(hitzkopf(), 'stolpern', rechts);
  assert.equal(z.stolpern, 1);
  const x = z.spieler.x;
  z = wiederhole(z, rechts, Math.round(STOLPER_HALT * 60) - 2);
  assert.equal(z.spieler.x, x, 'steht während des Halts');
  z = wiederhole(z, rechts, 10);
  assert.ok(z.spieler.x > x, 'läuft danach weiter');
});

test('Über den Stein springen verhindert das Stolpern', () => {
  const z = wiederhole(hitzkopf({ ...STEINLEVEL, stolpersteine: [[120, 286, 20, 14]] }),
    { ...rechts, springen: true }, 80);
  assert.ok(z.spieler.x > 150, 'ist am Stein vorbei');
  assert.equal(z.stolpern, 0);
  assert.ok(!z.ereignisse.includes('stolpern'));
});

test('Reicher Erpel stolpert nicht', () => {
  const z = wiederhole(neuesSpiel(STEINLEVEL), rechts, 120);
  assert.ok(z.spieler.x > 340, 'ist an allen Steinen vorbei');
  assert.equal(z.stolpern, 0);
  assert.equal(z.wut, 0);
});

test('Der dritte Stolperer löst 10 s Wut aus', () => {
  let z = bisStolpern(hitzkopf(), 2);
  assert.equal(z.wut, 0);
  z = mitEreignis(z, 'wut', rechts);
  assert.equal(restSekunden(z.wut), WUT_DAUER);
});

// Läuft in die Wut und danach auf freies Stück mit Talern.
function inWut() {
  let z = mitEreignis(bisStolpern(hitzkopf(), 2), 'wut', rechts);
  while (z.halt > 0) z = schritt(z, KEINE_EINGABE);
  return z;
}

test('In der Wut: schneller laufen und höher springen', () => {
  const normal = hitzkopf();
  const wuetend = inWut();
  const x0 = wuetend.spieler.x;
  const z = wiederhole(wuetend, rechts, 30);
  assert.ok((z.spieler.x - x0) / 0.5 > LAUFTEMPO * 1.2, 'schneller als normal');
  const hoehe = (start) => {
    let h = start.spieler.y; let a = schritt(start, { ...KEINE_EINGABE, springen: true });
    for (let i = 0; i < 60; i++) { a = schritt(a, KEINE_EINGABE); h = Math.min(h, a.spieler.y); }
    return start.spieler.y - h;
  };
  const ruhig = wiederhole(normal, KEINE_EINGABE, 5);
  const ruhigWut = wiederhole(wuetend, KEINE_EINGABE, 1);
  assert.ok(hoehe(ruhigWut) > hoehe(ruhig) * 1.2, 'höher als normal');
});

test('In der Wut sammelt die Figur keine Taler, danach wieder', () => {
  let z = bisStolpern(hitzkopf({ ...STEINLEVEL, taler: [[500, 270]] }), 2);
  z = mitEreignis(z, 'wut', rechts);
  z = wiederhole(z, rechts, 120); // läuft durch den Taler bei x = 500
  assert.ok(z.spieler.x > 520);
  assert.equal(z.talerLevel, 0);
  assert.equal(z.taler[0].genommen, false);
  while (z.wut > 0) z = schritt(z, KEINE_EINGABE);
  z = mitEreignis(z, 'taler', links, 120); // nach der Wut zählt der Taler wieder
  assert.equal(z.talerLevel, 1);
});

test('Nach 10 s Wut endet sie, der Zähler beginnt bei 0 und die Wirkung ist weg', () => {
  let z = inWut();
  const steps = z.wut;
  assert.equal(z.stolpern, 3);
  z = wiederhole(z, KEINE_EINGABE, steps - 1);
  assert.equal(z.wut, 1);
  z = schritt(z, KEINE_EINGABE);
  assert.ok(z.ereignisse.includes('wutEnde'));
  assert.equal(z.wut, 0);
  assert.equal(z.stolpern, 0);
  const x = z.spieler.x;
  z = wiederhole(z, rechts, 60);
  assert.ok(z.spieler.x - x < LAUFTEMPO * 1.05, 'wieder normales Tempo');
});

test('Stärkster Wert gewinnt, Wirkungen addieren sich nicht', () => {
  const f = wirksameFaktoren([WUT_WIRKUNG, { sprung: 1.5, tempo: 1.1 }]);
  assert.equal(f.sprung, 1.5);
  assert.equal(f.tempo, WUT_WIRKUNG.tempo);
  assert.deepEqual(wirksameFaktoren([]), { sprung: 1, tempo: 1 });
});

// ---- Neffen und Pfadfinder-Ruf ----
const RUFLEVEL = {
  ...TESTLEVEL, neffen: [60, 300], // Neffen stehen bei der Ente (Start x 40)
  taler: [[60, 270], [100, 270], [200, 270], [400, 270]],
};
const RUF = { ...KEINE_EINGABE, ruf: true };
const mitRuf = () => schritt(neuesSpiel(RUFLEVEL), KEINE_EINGABE); // Begegnung im ersten Schritt

test('Neffen-Begegnung gibt genau einen Ruf, nicht mehr', () => {
  let z = neuesSpiel(RUFLEVEL);
  assert.equal(z.ruf, 0);
  z = schritt(z, KEINE_EINGABE);
  assert.equal(z.ruf, 1);
  assert.ok(z.ereignisse.includes('rufErhalten'));
  z = wiederhole(z, KEINE_EINGABE, 30);
  assert.equal(z.ruf, 1);
});

test('Ohne Neffen und ohne Ruf löst RUF nichts aus', () => {
  const z = schritt(neuesSpiel(TESTLEVEL), RUF);
  assert.equal(z.trupp, 0);
  assert.equal(z.ruf, 0);
});

test('RUF verbraucht den Ruf und startet den Trupp für 15 s; frischer Druck nötig', () => {
  let z = schritt(mitRuf(), RUF);
  assert.equal(z.ruf, 0);
  assert.equal(restSekunden(z.trupp), TRUPP_DAUER);
  assert.ok(z.ereignisse.includes('trupp'));
  assert.equal(z.rufGehalten, true);
});

test('Gehaltenes RUF vor der Begegnung löst erst bei neuem Druck aus', () => {
  let z = schritt(neuesSpiel({ ...RUFLEVEL, neffen: [300, 300] }), RUF);
  z = wiederhole(z, RUF, 60); // hält RUF, erreicht die Neffen nicht
  assert.equal(z.ruf, 0);
  z = { ...z, ruf: 1, rufGehalten: true };
  assert.equal(schritt(z, RUF).trupp, 0);
  assert.ok(schritt(schritt(z, KEINE_EINGABE), RUF).trupp > 0);
});

test('Trupp sammelt Taler im Umkreis von 2 Figurenhöhen, ferne nicht', () => {
  let z = schritt(mitRuf(), RUF);
  z = wiederhole(z, KEINE_EINGABE, 2);
  const genommen = (x) => z.taler.find((t) => t.x + t.b / 2 === x).genommen;
  assert.equal(genommen(100), true);
  assert.equal(genommen(200), false, 'Taler weiter als 2 Figurenhöhen (96 px)');
  assert.equal(genommen(400), false);
  assert.ok(z.talerLevel >= 2);
});

test('Ohne Trupp sammelt die Figur nur durch Berührung', () => {
  const z = wiederhole(mitRuf(), KEINE_EINGABE, 10);
  assert.equal(z.taler.find((t) => t.x + t.b / 2 === 100).genommen, false);
});

test('Trupp dauert 15 s, danach sammelt er nicht mehr', () => {
  let z = schritt(mitRuf(), RUF);
  const n = z.trupp;
  z = wiederhole(z, KEINE_EINGABE, n - 1);
  assert.equal(z.trupp, 1);
  z = schritt(z, KEINE_EINGABE);
  assert.equal(z.trupp, 0);
  assert.ok(z.ereignisse.includes('truppEnde'));
});

test('Trupp sammelt auch in der Wut, der Zähler zählt weiter', () => {
  let z = mitRuf();
  z = schritt({ ...z, wut: 600 }, RUF);
  const vorher = z.talerLevel;
  z = wiederhole(z, KEINE_EINGABE, 2);
  assert.ok(z.wut > 0);
  assert.equal(z.taler.find((t) => t.x + t.b / 2 === 100).genommen, true);
  assert.ok(z.talerLevel > vorher || vorher >= 2);
});

test('Während der Wut ohne Trupp sammelt die Figur nichts', () => {
  const z = wiederhole({ ...neuesSpiel(RUFLEVEL), wut: 600 }, KEINE_EINGABE, 5);
  assert.equal(z.talerLevel, 0);
});

// --- Erfinder und Gadgets (Ticket 12) ---
import { waehleGadget, wirksameQuellen } from '../spiel/js/kern.js';
import { GADGET_DAUER, GADGET_WIRKUNG, JETPACK_STEIGTEMPO } from '../spiel/js/konfig.js';

const ERFINDER_LEVEL = { ...TESTLEVEL, erfinder: [60, 300] };
const beimErfinder = () => wiederhole(neuesSpiel(ERFINDER_LEVEL), KEINE_EINGABE, 3);

test('Erfinder treffen öffnet die Auswahl und pausiert das Spiel, nur einmal', () => {
  const z = beimErfinder();
  assert.equal(z.erfinderOffen, true);
  const gefroren = wiederhole(z, { ...KEINE_EINGABE, rechts: true }, 30);
  assert.equal(gefroren.spieler.x, z.spieler.x, 'während der Auswahl steht alles still');
  const weiter = wiederhole(waehleGadget(z, 'turbo'), KEINE_EINGABE, 2);
  assert.equal(weiter.erfinderOffen, false, 'kein zweites Öffnen an derselben Stelle');
});

test('Ohne Erfinder im Level öffnet sich nichts', () => {
  assert.equal(wiederhole(neuesSpiel(TESTLEVEL), KEINE_EINGABE, 10).erfinderOffen, false);
});

test('Gadget wählen: Dauer 20/20/10 s, danach verfällt es mit Ereignis', () => {
  for (const art of ['supersprung', 'turbo', 'jetpack']) {
    let z = waehleGadget(beimErfinder(), art);
    assert.deepEqual(z.ereignisse, ['gadgetGewaehlt']);
    assert.equal(restSekunden(z.gadget.rest), GADGET_DAUER[art]);
    z = wiederhole(z, KEINE_EINGABE, GADGET_DAUER[art] * 60 - 1);
    assert.ok(z.gadget, `${art} läuft noch kurz vor Ablauf`);
    z = schritt(z, KEINE_EINGABE);
    assert.equal(z.gadget, null);
    assert.ok(z.ereignisse.includes('gadgetEnde'));
  }
});

test('Unbekannte Wahl oder Wahl ohne offenes Fenster ändert nichts', () => {
  const z = beimErfinder();
  assert.equal(waehleGadget(z, 'unsinn'), z);
  const frei = waehleGadget(z, 'turbo');
  assert.equal(waehleGadget(frei, 'jetpack'), frei);
});

const sprunghoehe = (z) => {
  z = wiederhole(z, KEINE_EINGABE, 5);
  const boden = z.spieler.y;
  let hoechster = boden;
  z = schritt(z, { ...KEINE_EINGABE, springen: true });
  for (let i = 0; i < 80; i++) { z = schritt(z, KEINE_EINGABE); hoechster = Math.min(hoechster, z.spieler.y); }
  return boden - hoechster;
};

test('Supersprung springt höher, Turbo läuft schneller', () => {
  const normal = sprunghoehe(neuesSpiel(ERFINDER_LEVEL));
  const super_ = sprunghoehe(waehleGadget(beimErfinder(), 'supersprung'));
  assert.ok(super_ > normal * 1.3, 'deutlich höher');
  const lauf = (z) => wiederhole(z, { ...KEINE_EINGABE, rechts: true }, 30).spieler.x - z.spieler.x;
  const turbo = lauf(waehleGadget(beimErfinder(), 'turbo'));
  assert.ok(turbo > lauf(beimErfinder()) * 1.5);
});

test('Jetpack: Sprung halten steigt gedeckelt, loslassen fällt, Boden trägt wieder', () => {
  let z = waehleGadget(beimErfinder(), 'jetpack');
  const boden = z.spieler.y;
  z = wiederhole(z, { ...KEINE_EINGABE, springen: true }, 90);
  assert.ok(boden - z.spieler.y > 150, 'fliegt hoch, auch über Sprunghöhe hinaus');
  assert.ok(z.spieler.vy >= -JETPACK_STEIGTEMPO, 'Steigen ist gedeckelt');
  z = wiederhole(z, KEINE_EINGABE, 150);
  assert.equal(z.spieler.amBoden, true);
  assert.ok(z.gadget, 'Jetpack läuft noch (4 s von 10 s vorbei)');
  z = wiederhole(z, { ...KEINE_EINGABE, springen: true }, 400);
  assert.equal(z.gadget, null);
  z = wiederhole(z, KEINE_EINGABE, 200);
  assert.equal(z.spieler.amBoden, true);
});

test('Wut + Gadget: je Wert der stärkere, nie die Summe', () => {
  const mitWut = (art) => ({ ...waehleGadget(beimErfinder(), art), wut: 600 });
  let f = wirksameFaktoren([WUT_WIRKUNG, GADGET_WIRKUNG.supersprung]);
  assert.deepEqual(f, { sprung: GADGET_WIRKUNG.supersprung.sprung, tempo: WUT_WIRKUNG.tempo });
  f = wirksameFaktoren([WUT_WIRKUNG, GADGET_WIRKUNG.turbo]);
  assert.deepEqual(f, { sprung: WUT_WIRKUNG.sprung, tempo: GADGET_WIRKUNG.turbo.tempo });
  assert.deepEqual(wirksameQuellen(mitWut('supersprung')), { sprung: 'gadget', tempo: 'wut' });
  assert.deepEqual(wirksameQuellen(mitWut('turbo')), { sprung: 'wut', tempo: 'gadget' });
  assert.deepEqual(wirksameQuellen(mitWut('jetpack')), { sprung: 'wut', tempo: 'wut' });
  assert.deepEqual(wirksameQuellen(beimErfinder()), { sprung: null, tempo: null });
  const lauf = (z) => wiederhole(z, { ...KEINE_EINGABE, rechts: true }, 30).spieler.x - z.spieler.x;
  assert.ok(Math.abs(lauf(mitWut('supersprung')) - lauf(mitWut('jetpack'))) < 1e-6, 'Tempo bleibt das der Wut');
});

test('Gadget verfällt am Levelende', () => {
  let z = waehleGadget(wiederhole(neuesSpiel({ ...ERFINDER_LEVEL, ziel: [200, 200, 40, 100] }), KEINE_EINGABE, 3), 'turbo');
  z = wiederhole(z, { ...KEINE_EINGABE, rechts: true }, 120);
  assert.equal(z.ausgang, 'ziel');
  assert.equal(z.gadget, null);
});

test('Ein Sprung meldet das Ereignis „sprung“ genau einmal', () => {
  let z = wiederhole(neuesSpiel(TESTLEVEL), KEINE_EINGABE, 5);
  z = schritt(z, { ...KEINE_EINGABE, springen: true });
  assert.ok(z.ereignisse.includes('sprung'));
  z = schritt(z, { ...KEINE_EINGABE, springen: true });
  assert.ok(!z.ereignisse.includes('sprung'));
});
