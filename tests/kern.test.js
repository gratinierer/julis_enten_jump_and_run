import { test } from 'node:test';
import assert from 'node:assert/strict';
import { neuesSpiel, schritt, KEINE_EINGABE } from '../spiel/js/kern.js';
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

test('Bei 0 Leben beginnt das Level neu mit 3 Leben', () => {
  let z = neuesSpiel(MIT_SCHNECKE);
  z = { ...z, leben: 1 };
  z = bisEreignis(z, { ...KEINE_EINGABE, rechts: true }, 'neustart');
  assert.equal(z.leben, 3);
  assert.equal(z.spieler.x, 40);
  assert.equal(z.schutz, 0);
  assert.ok(z.gegner.every((g) => g.lebt));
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

test('Level-Neustart: Taler dieses Levels verfallen, frühere bleiben', () => {
  const level = mitTalern([[60, 270], [60, 270]], { feststoffe: [[0, 300, 20, 60]] });
  let z = { ...neuesSpiel(level), talerDauerhaft: 5, leben: 1 };
  z.spieler = { ...z.spieler, x: 400, y: 500 }; // fällt in den Abgrund
  z = schritt(z, KEINE_EINGABE);
  assert.ok(z.ereignisse.includes('neustart'));
  assert.equal(z.talerDauerhaft, 5);
  assert.equal(z.talerLevel, 0);
  assert.equal(z.taler.filter((t) => !t.genommen).length, 2, 'Taler liegen wieder da');
  assert.equal(z.leben, 3);
});

test('Eine Schwelle zählt nur einmal, auch nach Verfall und erneutem Erreichen', () => {
  const level = mitTalern(viele(100), { feststoffe: [[0, 300, 20, 60]] });
  let z = ereignisseIn(neuesSpiel(level), KEINE_EINGABE, 2).z;
  assert.equal(z.leben, 4);
  z = { ...z, leben: 1, spieler: { ...z.spieler, x: 400, y: 500 } };
  z = schritt(z, KEINE_EINGABE); // Neustart, Taler verfallen
  assert.equal(z.talerLevel, 0);
  assert.equal(z.leben, 3);
  const { z: z2, alle } = ereignisseIn(z, KEINE_EINGABE, 2); // wieder 100 Taler eingesammelt
  assert.equal(z2.talerLevel, 100);
  assert.equal(z2.leben, 3, 'kein zweites Extraleben für dieselbe Schwelle');
  assert.ok(!alle.includes('extraleben'));
});

test('Frühere Taler zählen zur nächsten Schwelle mit', () => {
  const z0 = { ...neuesSpiel(mitTalern(viele(10))), talerDauerhaft: 95 };
  const { z } = ereignisseIn(z0, KEINE_EINGABE, 2);
  assert.equal(z.leben, 4);
  assert.equal(z.talerDauerhaft + z.talerLevel, 105);
});
