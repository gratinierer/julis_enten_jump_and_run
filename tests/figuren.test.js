// Tests für den Figuren-Aufruf: Bild aus der Sprite-Tabelle hat Vorrang vor der
// Code-Zeichnung. Gezeichnet wird auf einer Aufzeichnungs-Attrappe, nicht im Browser.
import test from 'node:test';
import assert from 'node:assert/strict';
import { drawFigur, FIGUREN, SPRITES } from '../spiel/js/figuren.js';

function attrappe() {
  const aufrufe = [];
  const ctx = { aufrufe };
  for (const name of ['save', 'restore', 'translate', 'scale', 'drawImage']) {
    ctx[name] = (...args) => aufrufe.push([name, ...args]);
  }
  return ctx;
}
const bild = (b, h) => ({ complete: true, naturalWidth: b, naturalHeight: h });

test('ohne hinterlegtes Bild zeichnet die Code-Funktion', (t) => {
  let gerufen = null;
  FIGUREN.testfigur = { draw: (...args) => { gerufen = args.slice(1); }, h: 1 };
  t.after(() => { delete FIGUREN.testfigur; });
  drawFigur(attrappe(), 'testfigur', 10, 20, 50, { face: 1 });
  assert.deepEqual(gerufen.slice(0, 3), [10, 20, 50]);
});

test('ein hinterlegtes Bild ersetzt die Figur: skaliert, an den Füßen verankert', (t) => {
  let codeGezeichnet = false;
  FIGUREN.testfigur = { draw: () => { codeGezeichnet = true; }, h: 1 };
  SPRITES.testfigur = { img: bild(90, 100) };
  t.after(() => { delete FIGUREN.testfigur; delete SPRITES.testfigur; });
  const ctx = attrappe();
  drawFigur(ctx, 'testfigur', 100, 300, 50, { face: 1 });
  assert.equal(codeGezeichnet, false);
  const [, img, x, y, w, h] = ctx.aufrufe.find((a) => a[0] === 'drawImage');
  assert.equal(img, SPRITES.testfigur.img);
  assert.deepEqual([x, y, w, h], [-22.5, -50, 45, 50]); // Höhe = size, Füße bei y = 0
  assert.deepEqual(ctx.aufrufe.find((a) => a[0] === 'translate').slice(1), [100, 300]);
});

test('beim Blick nach links wird das Bild gespiegelt', (t) => {
  SPRITES.testfigur = { img: bild(10, 10) };
  FIGUREN.testfigur = { draw: () => {}, h: 1 };
  t.after(() => { delete FIGUREN.testfigur; delete SPRITES.testfigur; });
  const ctx = attrappe();
  drawFigur(ctx, 'testfigur', 0, 0, 10, { face: -1 });
  assert.deepEqual(ctx.aufrufe.find((a) => a[0] === 'scale').slice(1), [-1, 1]);
});

test('wütend nimmt das Wut-Bild, Frames wechseln mit der Zeit', (t) => {
  const normal = bild(10, 10), wuetend = bild(10, 10);
  const f1 = bild(10, 10), f2 = bild(10, 10);
  FIGUREN.testfigur = { draw: () => {}, h: 1 };
  t.after(() => { delete FIGUREN.testfigur; delete SPRITES.testfigur; });
  const gezeichnet = (st) => {
    const ctx = attrappe(); drawFigur(ctx, 'testfigur', 0, 0, 10, st);
    return ctx.aufrufe.find((a) => a[0] === 'drawImage')[1];
  };
  SPRITES.testfigur = { img: normal, angry: wuetend };
  assert.equal(gezeichnet({ angry: true }), wuetend);
  assert.equal(gezeichnet({ angry: false }), normal);
  SPRITES.testfigur = { frames: [f1, f2], fps: 2 };
  assert.equal(gezeichnet({ t: 0 }), f1);
  assert.equal(gezeichnet({ t: 0.5 }), f2);
});

test('ein noch nicht geladenes Bild fällt auf die Code-Zeichnung zurück', (t) => {
  let codeGezeichnet = false;
  FIGUREN.testfigur = { draw: () => { codeGezeichnet = true; }, h: 1 };
  SPRITES.testfigur = { img: { complete: false, naturalWidth: 0, naturalHeight: 0 } };
  t.after(() => { delete FIGUREN.testfigur; delete SPRITES.testfigur; });
  drawFigur(attrappe(), 'testfigur', 0, 0, 10, {});
  assert.equal(codeGezeichnet, true);
});

test('alle Figuren der Tabelle lassen sich in Lauf- und Stehpose zeichnen', (t) => {
  // Rundum-Attrappe: nimmt jeden Zeichenbefehl an; so fallen Tippfehler in den Figuren auf.
  const attrappeAlles = () => new Proxy({}, {
    get: (z, name) => {
      if (name === 'createLinearGradient') return () => ({ addColorStop() {} });
      if (name in z) return z[name];
      return () => {};
    },
    set: (z, name, wert) => { z[name] = wert; return true; },
  });
  const vorher = globalThis.document;
  globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: attrappeAlles }) };
  t.after(() => { globalThis.document = vorher; });
  const schluessel = Object.keys(FIGUREN);
  assert.deepEqual(schluessel.sort(), [
    'derDicke', 'derFlinke', 'derWerfer', 'erfinder', 'hitzkopf', 'neffeLila', 'neffeOrange',
    'neffeTuerkis', 'reicherErpel', 'rennschnecke',
  ]);
  for (const key of schluessel) {
    for (const walk of [false, true]) {
      for (const angry of [false, true]) {
        drawFigur(attrappeAlles(), key, 50, 100, 52, { t: 1.3, walk, face: -1, angry });
      }
    }
  }
});

test('Pixelblock: 48 Blöcke pro Figurenhöhe, Kacheln mit gleicher Blockgröße', async () => {
  const { PIXEL_BLOECKE, FIGUREN_GROESSE, KACHEL_BLOCK } = await import('../spiel/js/konfig.js');
  assert.equal(PIXEL_BLOECKE, 48);
  assert.equal(FIGUREN_GROESSE / PIXEL_BLOECKE, KACHEL_BLOCK);
});
