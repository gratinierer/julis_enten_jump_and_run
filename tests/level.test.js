// Prüft die echten Level des Kapitels und die Boss-Arena: gültige Daten, Begegnungsregeln,
// Talermenge und dass jedes Level mit Grundtempo und Grundsprung (ohne Gadget) schaffbar ist.
import test from 'node:test';
import assert from 'node:assert/strict';
import { KAPITEL, BOSS_ARENA } from '../spiel/js/level.js';
import { neuesSpiel, schritt, KEINE_EINGABE } from '../spiel/js/kern.js';
import {
  ENTE, SCHWERKRAFT, LAUFTEMPO, SPRUNGKRAFT, TALER_SCHWELLE, BOSS_TALER_MAX, ABGRUND_TIEFE,
} from '../spiel/js/konfig.js';

const SICHERHEIT = 0.85; // nur so viel von Höhe und Weite des Grundsprungs wird verplant

// Flugzeit, bis die Figur im Abstieg `anstieg` Pixel über ihrem Absprung ist (negativ = tiefer).
const flugzeit = (anstieg) => (SPRUNGKRAFT + Math.sqrt(SPRUNGKRAFT ** 2 - 2 * SCHWERKRAFT * anstieg)) / SCHWERKRAFT;
const maxHoehe = SPRUNGKRAFT ** 2 / (2 * SCHWERKRAFT);

const rechteck = ([x, y, b, h]) => ({ x, y, b, h });
const ueberlappt = (a, b) => a.x < b.x + b.b && a.x + a.b > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

// Kann die Figur von Fläche a (Oberkante) auf Fläche b springen oder fallen?
function erreichbar(a, b) {
  const anstieg = a.y - b.y;
  if (anstieg > maxHoehe * SICHERHEIT) return false;
  const luecke = Math.max(0, b.x - (a.x + a.b), a.x - (b.x + b.b));
  const weite = LAUFTEMPO * flugzeit(anstieg) * SICHERHEIT;
  return luecke - ENTE.breite <= weite; // mit dem Körper reicht es, die Kante zu berühren
}

// Alle von der Startfläche aus erreichbaren Flächen (Breitensuche über Sprünge und Stürze).
function erreichbareFlaechen(level) {
  const flaechen = level.feststoffe.map(rechteck);
  const start = flaechen.find((f) => level.start[0] + ENTE.breite > f.x && level.start[0] < f.x + f.b && f.y >= level.start[1] + ENTE.hoehe);
  const besucht = new Set([start]);
  const offen = [start];
  while (offen.length) {
    const a = offen.pop();
    for (const b of flaechen) if (!besucht.has(b) && erreichbar(a, b)) { besucht.add(b); offen.push(b); }
  }
  return besucht;
}

const summe = (liste) => liste.reduce((s, n) => s + n, 0);

test('das Kapitel hat fünf Level, jedes mit Ziel und Start auf festem Grund', () => {
  assert.equal(KAPITEL.length, 5);
  for (const level of KAPITEL) {
    assert.ok(level.ziel, 'Ziel fehlt');
    const [zx, zy, zb, zh] = level.ziel;
    assert.ok(zx + zb <= level.breite && zy + zh <= level.hoehe);
    const sicher = [level.start, ...level.sicherePunkte];
    for (const [x, y] of sicher) {
      const figur = { x, y, b: ENTE.breite, h: ENTE.hoehe };
      assert.ok(level.feststoffe.some((f) => f[1] === y + ENTE.hoehe && x >= f[0] && x + ENTE.breite <= f[0] + f[2]), `kein Boden unter ${x},${y}`);
      assert.ok(!level.feststoffe.some((f) => ueberlappt(figur, rechteck(f))));
    }
  }
});

test('Neffen und Erfinder: je höchstens einmal, nicht in jedem Level, nie in der Arena', () => {
  for (const art of ['neffen', 'erfinder']) {
    const mit = KAPITEL.filter((l) => l[art]);
    assert.ok(mit.length >= 1 && mit.length < KAPITEL.length, `${art} in ${mit.length} von 5 Leveln`);
    for (const l of mit) {
      assert.equal(l[art].length, 2); // genau eine feste Stelle [x, y]
      assert.ok(l[art][0] > 0 && l[art][0] < l.breite);
    }
    assert.equal(BOSS_ARENA[art], undefined);
  }
});

test('Begegnungen stehen auf dem Boden und nicht auf Stolpersteinen oder in Schneckenwegen', () => {
  for (const l of KAPITEL) {
    for (const art of ['neffen', 'erfinder']) {
      if (!l[art]) continue;
      const [x, y] = l[art];
      assert.ok(l.feststoffe.some((f) => f[1] === y && x - 30 >= f[0] && x + 30 <= f[0] + f[2]), `${art} ohne Boden`);
      assert.ok(!l.stolpersteine.some(([sx, , sb]) => sx < x + 30 && sx + sb > x - 30));
      assert.ok(!l.gegner.some((g) => g.links < x + 30 && g.rechts > x - 30));
    }
  }
});

test('Taler: im Kapitel genug für ein Extraleben, jedes Level mit Talern', () => {
  const proLevel = KAPITEL.map((l) => l.taler.length);
  assert.ok(proLevel.every((n) => n > 0));
  assert.ok(summe(proLevel) >= 1.5 * TALER_SCHWELLE, `nur ${summe(proLevel)} Taler`);
  assert.ok(summe(proLevel) + BOSS_TALER_MAX >= TALER_SCHWELLE);
  for (const l of KAPITEL) for (const [x, y] of l.taler) assert.ok(x > 0 && x < l.breite && y > 0 && y < l.hoehe);
});

test('Rennschnecken laufen auf festem Boden; Stolpersteine stehen auf dem Boden', () => {
  for (const l of KAPITEL) {
    for (const g of l.gegner) {
      assert.ok(l.feststoffe.some((f) => f[1] === g.y && g.links >= f[0] && g.rechts <= f[0] + f[2]), `Schnecke bei ${g.x} ohne Boden`);
    }
    for (const [x, y, b, h] of l.stolpersteine) {
      assert.ok(l.feststoffe.some((f) => f[1] === y + h && x >= f[0] && x + b <= f[0] + f[2]), `Stein bei ${x} ohne Boden`);
    }
  }
});

test('die Arena: ein Bildschirm, ohne Abgründe, ohne Neffen und Erfinder', () => {
  assert.equal(BOSS_ARENA.breite, 640);
  assert.equal(BOSS_ARENA.neffen, undefined);
  assert.equal(BOSS_ARENA.erfinder, undefined);
  assert.ok(BOSS_ARENA.feststoffe.some((f) => f[0] <= 0 && f[0] + f[2] >= BOSS_ARENA.breite && f[1] === BOSS_ARENA.boden));
});

test('jedes Level ist mit Grundsprung und Grundtempo schaffbar: das Ziel ist erreichbar', () => {
  for (const [i, level] of KAPITEL.entries()) {
    const flaechen = erreichbareFlaechen(level);
    const ziel = rechteck(level.ziel);
    const stehtDarauf = [...flaechen].some((f) => f.y === ziel.y + ziel.h && f.x < ziel.x + ziel.b && f.x + f.b > ziel.x);
    assert.ok(stehtDarauf, `Ziel von Level ${i + 1} ist nicht erreichbar`);
    // jede sichere Stelle liegt auf einer erreichbaren Fläche
    for (const [x, y] of level.sicherePunkte) {
      assert.ok([...flaechen].some((f) => f.y === y + ENTE.hoehe && x >= f.x && x + ENTE.breite <= f.x + f.b), `sicherer Punkt ${x} nicht erreichbar`);
    }
  }
});

test('die Prüfregel stimmt mit dem Kern überein: die größte erlaubte Lücke gelingt im Spiel', () => {
  const luecke = Math.floor(LAUFTEMPO * flugzeit(0) * SICHERHEIT) + ENTE.breite;
  const level = {
    breite: 1200, hoehe: 360, start: [40, 252], gegner: [], taler: [], stolpersteine: [],
    ziel: [1000, 220, 40, 80],
    feststoffe: [[0, 300, 400, 60], [400 + luecke, 300, 800, 60]],
  };
  assert.ok(erreichbar(rechteck(level.feststoffe[0]), rechteck(level.feststoffe[1])));
  let z = neuesSpiel(level);
  for (let n = 0; n < 2400 && !z.ausgang; n++) {
    // Rechts laufen; am Rand springen (Sprung gehalten bis zur Landung).
    const amRand = z.spieler.amBoden && z.spieler.x + ENTE.breite / 2 >= 400 - 1 && z.spieler.x < 420;
    z = schritt(z, { ...KEINE_EINGABE, rechts: true, springen: amRand || (!z.spieler.amBoden && z.spieler.x < 400 + luecke) });
    assert.ok(z.spieler.y < level.hoehe + ABGRUND_TIEFE && z.leben === 3, 'Sturz im Spiel');
  }
  assert.equal(z.ausgang, 'ziel');
});
