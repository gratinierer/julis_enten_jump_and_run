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
  let z = neuesSpiel({ ...TESTLEVEL, start: [330, 270] });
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
  z = wiederhole(neuesSpiel({ ...TESTLEVEL, start: [1400, 270] }), { ...KEINE_EINGABE, rechts: true }, 300);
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
  assert.equal(z.spieler.y, 270);
});

test('schritt verändert den alten Zustand nicht', () => {
  const a = neuesSpiel(TESTLEVEL);
  const x = a.spieler.x;
  schritt(a, { ...KEINE_EINGABE, rechts: true });
  assert.equal(a.spieler.x, x);
});
