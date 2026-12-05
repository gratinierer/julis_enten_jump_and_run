import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EREIGNIS_KLANG, KLAENGE, klangFuer, MELODIE } from '../spiel/js/klangplan.js';

const SPIELEREIGNISSE = ['sprung', 'abgrund', 'treffer', 'besiegt', 'taler', 'extraleben', 'stolpern', 'wut', 'wutEnde',
  'rufErhalten', 'trupp', 'truppEnde', 'erfinder', 'gadgetGewaehlt', 'gadgetEnde', 'ziel', 'verloren'];
const ANKUENDIGUNGEN = ['ankuendigungHocke', 'ankuendigungWurf', 'ankuendigungScharren'];
const BOSS = ['huepfer', 'wurf', 'sturmlauf', 'wandprall', 'werferUnten', 'benommen', 'raeuberTreffer', 'raeuberBesiegt', 'phase', 'sieg'];

test('Jedes Spielereignis hat einen Eintrag (Klang oder absichtlich still)', () => {
  for (const e of [...SPIELEREIGNISSE, ...ANKUENDIGUNGEN, ...BOSS]) {
    assert.ok(e in EREIGNIS_KLANG, `${e} fehlt im Klangplan`);
  }
});

test('Jede Angriffs-Ankündigung hat einen eigenen Klang', () => {
  const namen = ANKUENDIGUNGEN.map(klangFuer);
  assert.ok(namen.every(Boolean));
  assert.equal(new Set(namen).size, ANKUENDIGUNGEN.length);
  assert.equal(new Set(namen.map((n) => JSON.stringify(KLAENGE[n]))).size, ANKUENDIGUNGEN.length);
});

test('Jeder zugeordnete Klang ist als Töne definiert, unbekannte Ereignisse bleiben still', () => {
  for (const name of Object.values(EREIGNIS_KLANG).filter(Boolean)) {
    assert.ok(KLAENGE[name]?.length > 0, `${name} hat keine Töne`);
  }
  assert.equal(klangFuer('gibtEsNicht'), null);
  assert.equal(klangFuer('wutEnde'), null);
});

test('Die Melodie hat Noten', () => {
  assert.ok(MELODIE.some((h) => h > 0));
});
