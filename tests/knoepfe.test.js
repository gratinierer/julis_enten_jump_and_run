import { test } from 'node:test';
import assert from 'node:assert/strict';
import { knopfLayout, verdeckterAnteil } from '../spiel/js/knoepfe.js';
import { VERDECKT_MAX, KNOPF_MAX } from '../spiel/js/konfig.js';

for (const [breite, hoehe] of [[844, 390], [667, 375]]) {
  test(`Knöpfe verdecken bei ${breite} x ${hoehe} höchstens 10 % und erreichen die Mindestgrößen`, () => {
    const k = knopfLayout(hoehe);
    assert.ok(k.links.groesse >= 64 && k.rechts.groesse >= 64);
    assert.ok(k.ruf.groesse >= 56);
    assert.ok(k.springen.groesse >= 80);
    assert.ok(verdeckterAnteil(breite, hoehe) <= VERDECKT_MAX);
  });
}

test('Knöpfe wachsen mit der Höhe, aber nie über das Maximum', () => {
  assert.ok(knopfLayout(600).springen.groesse > knopfLayout(390).springen.groesse);
  assert.equal(knopfLayout(5000).springen.groesse, KNOPF_MAX);
  assert.equal(knopfLayout(100).links.groesse, 64);
});

test('RUF liegt nicht über dem Sprungknopf', () => {
  const k = knopfLayout(390);
  assert.ok(k.ruf.rechts >= k.springen.rechts + k.springen.groesse);
});
