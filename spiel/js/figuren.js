// Figuren: alle eigenen Figuren als Zeichenfunktionen in einer Tabelle (FIGUREN),
// plus der zentrale Aufruf drawFigur mit Bild-Austausch (SPRITES).
//
// Jede Figur ist genau eine Funktion  draw<Name>(ctx, x, y, size, state)
//   x, y  = Fußpunkt unten-mittig (Spielkoordinaten in px)
//   size  = Figurenhöhe in px
//   state = { t: Sekunden, walk: bool, face: 1|-1, angry: bool }
//
// ===== BILD-AUSTAUSCH: so wird eine Code-Figur gegen eine Zeichnung getauscht =====
//   SPRITES.reicherErpel = { img: ladeBild('bilder/erpel.png') };
//   SPRITES.hitzkopf     = { img: ladeBild('bilder/hitzkopf.png'),
//                            angry: ladeBild('bilder/hitzkopf-wuetend.png') };
// drawFigur() nimmt dann das Bild (auf size Höhe skaliert, Füße unten-mittig, bei
// face = -1 gespiegelt); ist kein Bild eingetragen oder noch nicht geladen, zeichnet
// es wie bisher die Code-Funktion. Kein anderer Spiel-Code ändert sich.
// Für Laufanimationen später: { frames: [img1, img2, ...], fps: 8 }.
// Alle Figuren sind eigene Figuren mit Arbeitstiteln; Julian gibt ihnen später Namen.
import { STIL } from './stil.js';

const TAU = Math.PI * 2;

export const SPRITES = {};
export function ladeBild(src) { const i = new Image(); i.src = src; return i; }

export function drawFigur(ctx, key, x, y, size, state) {
  const sp = SPRITES[key];
  if (sp) {
    let img = (state.angry && sp.angry) || sp.img;
    if (sp.frames) img = sp.frames[Math.floor((state.t || 0) * (sp.fps || 8)) % sp.frames.length];
    if (img && img.complete && img.naturalWidth) {
      const w = size * img.naturalWidth / img.naturalHeight;
      ctx.save(); ctx.translate(x, y); ctx.scale(state.face || 1, 1);
      ctx.drawImage(img, -w / 2, -size, w, size);
      ctx.restore(); return;
    }
  }
  FIGUREN[key].draw(ctx, x, y, size, state);
}

// ---------- gemeinsamer Enten-Bauplan ----------
// o: Farben (body, headCol, beak, feet, wing, belly, tail) + Maße; Haken behind/clothes/face/head/front zeichnen Zubehör.
function duck(P, a, o) {
  const pr = STIL.prop, w = o.w || 1, hs = o.hs || 1, legs = o.legs || 0;
  const K = {};
  K.bx = a.shake; K.by = pr.bodyY + a.bob - legs; K.brx = pr.bodyRx * w; K.bry = pr.bodyRy * (o.bh || 1);
  K.hr = pr.headR * hs; K.hx = 5 + a.shake + (o.hx || 0); K.hy = pr.headY * (o.hh || 1) + a.bob - legs;
  K.top = K.hy - K.hr; K.neckY = K.hy + K.hr * 0.85;
  K.ey = K.hy - K.hr * 0.18; K.er = K.hr * 0.3;
  if (legs) { P.line([-9, K.by + K.bry - 4, -9, -4 - a.liftL], 4, o.feet); P.line([10, K.by + K.bry - 4, 10, -4 - a.liftR], 4, o.feet); }
  o.behind && o.behind(P, K, a);
  P.poly([K.bx - K.brx + 6, K.by - 4, K.bx - K.brx - 9, K.by - 15, K.bx - K.brx + 4, K.by + 8], o.tail || o.body); // Schwanz
  P.ell(-10, -3 - a.liftL, 10, 4.5, o.feet); P.ell(12, -3 - a.liftR, 10, 4.5, o.feet);
  P.ell(K.bx, K.by, K.brx, K.bry, o.body);
  if (o.belly) P.ell(K.bx + K.brx * 0.3, K.by + 2, K.brx * 0.55, K.bry * 0.72, o.belly);
  o.clothes && o.clothes(P, K, a);
  P.ell(K.bx - K.brx * 0.3, K.by - 3, K.brx * 0.42, K.bry * 0.55, o.wing || o.body, -0.4 + a.wing);
  P.ell(K.hx, K.hy, K.hr, K.hr * 0.95, o.headCol || o.body);
  o.face && o.face(P, K, a);
  P.ell(K.hx + K.hr * 0.95, K.hy + K.hr * 0.22, K.hr * 0.6, K.hr * 0.24, o.beak); // Schnabel
  if (o.angry) P.ell(K.hx + K.hr * 0.85, K.hy + K.hr * 0.45, K.hr * 0.45, K.hr * 0.14, '#c0392b');
  const eo = { angry: o.angry, blink: a.blink };
  if (pr.twoEyes) { P.eye(K.hx - K.hr * 0.05, K.ey, K.er * 0.9, eo); P.eye(K.hx + K.hr * 0.48, K.ey, K.er, eo); }
  else P.eye(K.hx + K.hr * 0.4, K.ey, K.er, eo);
  o.head && o.head(P, K, a);
  o.front && o.front(P, K, a);
  return K;
}

function ring(cx, cy, r, n = 10) { const p = []; for (let i = 0; i <= n; i++) p.push(cx + Math.cos(i / n * TAU) * r, cy + Math.sin(i / n * TAU) * r); return p; }

// ---------- reicher Erpel: Stockenten-Erpel, grüner Kopf, weißer Halsring, lila Weste, goldene Fliege ----------
function drawReicherErpel(ctx, x, y, size, st) {
  STIL.figure(ctx, x, y, size, st, (P, a) => duck(P, a, {
    body: '#9aa1ab', headCol: '#1f8a4c', beak: '#f4c430', feet: '#f39a2b', wing: '#7d848f', tail: '#2b2b33',
    behind: (P, K) => P.line([K.bx - K.brx - 2, K.by - 16, K.bx - K.brx + 2, K.by - 24, K.bx - K.brx - 4, K.by - 26], 3, '#1d1b2e'), // Ringel-Schwanzfeder
    clothes: (P, K) => {
      P.ell(K.bx - 3, K.by, K.brx * 0.95, K.bry * 0.95, '#6b3fa0');            // Weste
      P.ell(K.bx + K.brx * 0.45, K.by - 3, K.brx * 0.45, K.bry * 0.7, '#8a5634'); // braune Brust
      P.ell(K.bx + K.brx * 0.08, K.by - 6, 2.6, 2.6, '#ffd23f'); P.ell(K.bx + K.brx * 0.05, K.by + 4, 2.6, 2.6, '#ffd23f'); // Knöpfe
    },
    head: (P, K) => {
      P.rect(K.hx - K.hr * 0.8, K.neckY - 3, K.hr * 1.5, 5, '#ffffff', 2);                // weißer Halsring
      const bx = K.hx + K.hr * 0.25, by = K.neckY + 3;
      P.poly([bx, by, bx - 9, by - 6, bx - 9, by + 6], '#ffc21a'); P.poly([bx, by, bx + 9, by - 6, bx + 9, by + 6], '#ffc21a'); // Fliege
      P.ell(bx, by, 3, 3, '#e0a000');
    },
  }));
}

// ---------- Hitzkopf: gelbe Ente, rotes Stirnband, türkises Shirt mit Blitz; wütend: roter Kopf, Dampf, Zittern ----------
function drawHitzkopf(ctx, x, y, size, st) {
  const angry = !!st.angry;
  STIL.figure(ctx, x, y, size, st, (P, a) => duck(P, a, {
    angry, body: '#ffcf3f', headCol: angry ? '#ff6b3d' : '#ffcf3f', beak: '#ff8a1f', feet: '#ff8a1f', wing: '#f2b92a',
    clothes: (P, K) => {
      P.ell(K.bx, K.by + 1, K.brx * 0.98, K.bry * 0.9, '#1fb3a5');
      const cx = K.bx + K.brx * 0.3, cy = K.by - 2;
      P.poly([cx + 2, cy - 11, cx - 5, cy + 1, cx, cy + 1, cx - 3, cy + 11, cx + 6, cy - 2, cx + 1, cy - 2], '#ffe14d'); // Blitz
    },
    head: (P, K, a) => {
      P.rect(K.hx - K.hr * 0.98, K.hy - K.hr * 0.72, K.hr * 1.96, K.hr * 0.3, '#e8333c', 3); // Stirnband
      const fl = Math.sin(a.t * (st.walk ? 12 : 3)) * 3;
      P.line([K.hx - K.hr * 0.9, K.hy - K.hr * 0.6, K.hx - K.hr * 1.5, K.hy - K.hr * 0.5 + fl], 3.5, '#e8333c');
      P.line([K.hx - K.hr * 0.9, K.hy - K.hr * 0.55, K.hx - K.hr * 1.4, K.hy - K.hr * 0.2 - fl], 3.5, '#e8333c');
      if (angry) for (let i = 0; i < 3; i++) { // Dampfwolken
        const ph = (a.t * 1.6 + i / 3) % 1;
        P.ell(K.hx - K.hr * 0.6 + i * K.hr * 0.6, K.top - 4 - ph * 16, 4 + ph * 4, 3.5 + ph * 3, '#ffffff');
      }
    },
  }));
}

// ---------- Neffen: drei Küken mit Pfadfinder-Halstuch; Unterschied: Farbe + Merkmal ----------
function neffe(ctx, x, y, size, st, tuch, extra) {
  STIL.figure(ctx, x, y, size, st, (P, a) => duck(P, a, {
    body: '#ffe36e', beak: '#ff9f1c', feet: '#ff9f1c', wing: '#f7d14a', hs: 1.2, w: 0.9, hh: 0.97,
    behind: extra === 'rucksack' ? (P, K) => { P.rect(K.bx - K.brx - 7, K.by - 16, 16, 24, '#7b5b3a', 5); P.rect(K.bx - K.brx - 8, K.by - 18, 18, 9, '#5d4329', 4); } : null,
    head: (P, K) => {
      if (extra === 'schopf') { P.line([K.hx - 2, K.top + 3, K.hx - 6, K.top - 9], 3.5, '#f4b400'); P.line([K.hx + 2, K.top + 3, K.hx + 4, K.top - 10], 3.5, '#f4b400'); P.line([K.hx + 5, K.top + 4, K.hx + 12, K.top - 5], 3.5, '#f4b400'); }
      if (extra === 'brille') {
        const r = K.er * 1.25;
        P.line(ring(K.hx - K.hr * 0.05, K.ey, r), 3.2, '#3a2d5c'); P.line(ring(K.hx + K.hr * 0.48, K.ey, r), 3.2, '#3a2d5c');
        P.line([K.hx - K.hr * 0.05 + r, K.ey, K.hx + K.hr * 0.48 - r, K.ey], 3.2, '#3a2d5c');
      }
      const ny = K.neckY - 1; // Halstuch
      P.poly([K.hx - K.hr * 0.75, ny - 2, K.hx + K.hr * 0.75, ny - 2, K.hx + K.hr * 0.15, ny + 15], tuch);
      P.ell(K.hx + K.hr * 0.05, ny, 4, 3.5, tuch);
      if (extra === 'rucksack') P.line([K.bx - K.brx * 0.6, K.by - 14, K.bx + K.brx * 0.1, K.by + 6], 3, '#5d4329');
    },
  }));
}
function drawNeffeOrange(ctx, x, y, size, st) { neffe(ctx, x, y, size, st, '#ff7f11', 'schopf'); }
function drawNeffeLila(ctx, x, y, size, st) { neffe(ctx, x, y, size, st, '#9b5de5', 'brille'); }
function drawNeffeTuerkis(ctx, x, y, size, st) { neffe(ctx, x, y, size, st, '#00b4a6', 'rucksack'); }

// ---------- Erfinder: rostbraune Ente im weißen Kittel, Schutzbrille auf der Stirn, Schraubenschlüssel ----------
function drawErfinder(ctx, x, y, size, st) {
  STIL.figure(ctx, x, y, size, st, (P, a) => duck(P, a, {
    body: '#c4824f', beak: '#f2b134', feet: '#f2b134', wing: '#eef1f4',
    clothes: (P, K) => {
      P.rect(K.bx - K.brx * 1.0, K.by - K.bry * 0.8, K.brx * 2, K.bry * 1.75, '#f4f6f8', 9); // Kittel
      P.line([K.bx + K.brx * 0.25, K.by - K.bry * 0.75, K.bx + K.brx * 0.05, K.by + K.bry * 0.8], 2, '#b8c0c8');
      P.rect(K.bx + K.brx * 0.35, K.by - 2, 10, 9, '#d8dee4', 2);
      P.rect(K.bx + K.brx * 0.38, K.by - 7, 2.5, 7, '#e63946'); P.rect(K.bx + K.brx * 0.38 + 4, K.by - 6, 2.5, 6, '#2b6cb0'); // Stifte
    },
    head: (P, K) => {
      P.line([K.hx - K.hr * 0.95, K.hy - K.hr * 0.55, K.hx + K.hr * 0.95, K.hy - K.hr * 0.55], 3.5, '#3b3b3b'); // Brillenband
      P.ell(K.hx + K.hr * 0.05, K.hy - K.hr * 0.62, K.hr * 0.3, K.hr * 0.26, '#7fd6ff'); P.ell(K.hx + K.hr * 0.6, K.hy - K.hr * 0.62, K.hr * 0.28, K.hr * 0.25, '#7fd6ff');
      P.line([K.hx - K.hr * 0.4, K.top + 2, K.hx - K.hr * 0.55, K.top - 6], 3, '#f0ede6'); P.line([K.hx - K.hr * 0.15, K.top + 1, K.hx - K.hr * 0.1, K.top - 7], 3, '#f0ede6'); // weiße Federtolle
    },
    front: (P, K, a) => {
      const sw = Math.sin(a.t * 3) * 3, hx = K.bx + K.brx * 0.95, hy = K.by - 18 + sw;
      P.line([K.bx + K.brx * 0.55, K.by + 2, hx, hy], 4, '#8d99ae'); // Schraubenschlüssel
      P.poly([hx - 6, hy - 2, hx - 3, hy - 9, hx + 4, hy - 8, hx + 1, hy - 4, hx + 6, hy, hx, hy + 3], '#8d99ae');
    },
  }));
}

// ---------- einfacher Gegner: Rennschnecke (keine Ente) ----------
function drawRennschnecke(ctx, x, y, size, st) {
  STIL.figure(ctx, x, y, size, st, (P, a) => {
    const s = st.walk ? Math.sin(a.t * 8) * 5 : 0;
    P.ell(4 + s / 2, -12, 52 + s, 12, '#8fd16a');                                    // Fuß
    P.line([36 + s, -18, 42 + s, -62], 6, '#8fd16a'); P.line([24 + s, -18, 26 + s, -58], 6, '#8fd16a'); // Fühler
    P.ell(24 + s, -46, 16, 16, '#8fd16a');                                            // Kopf
    P.eye(42 + s, -66, 8, { angry: true, blink: a.blink }); P.eye(26 + s, -62, 7, { angry: true, blink: a.blink });
    P.line([28 + s, -38, 36 + s, -36], 2.5, '#2d5a1b');                              // Mund
    P.ell(-14, -46, 34, 32, '#f07167');                                               // Haus
    const sp = []; for (let i = 0; i < 26; i++) { const w = i * 0.45, r = 3 + i * 1.05; sp.push(-14 + Math.cos(w) * r, -46 + Math.sin(w) * r); }
    P.line(sp, 4, '#a8324a');
  });
}

// ---------- Räuberbande: graue Enten mit Augenmaske, Schlapphut, Beutesack; unterscheidbar nach Größe + Hutfarbe ----------
function raeuber(ctx, x, y, size, st, hut, opt) {
  STIL.figure(ctx, x, y, size, st, (P, a) => duck(P, a, {
    body: '#7d8597', belly: '#aab3c2', beak: '#f4a261', feet: '#f4a261', wing: '#666e80',
    w: opt.w, hs: opt.hs, legs: opt.legs,
    behind: (P, K, a) => { // Beutesack auf dem Rücken; der Werfer hält zusätzlich einen Sack hinter dem Kopf hoch
      if (opt.wurf) {
        const sw = Math.sin(a.t * 4) * 4, hx = K.hx - K.hr * 1.1, hy = K.top - 8 + sw;
        P.line([K.bx - K.brx * 0.3, K.by - 8, hx, hy + 8], 5, '#666e80');
        P.ell(hx, hy, 9, 10, '#c9a46a'); P.ell(hx + 1, hy - 10, 4, 3, '#a8854c');
      }
      const s = opt.sack, sx = K.bx - K.brx - 4 * s, sy = K.by - 8;
      P.ell(sx, sy, 15 * s, 18 * s, '#c9a46a'); P.ell(sx + 3, sy - 18 * s, 6 * s, 4 * s, '#a8854c');
      P.ell(sx - 2, sy + 2, 5 * s, 5 * s, '#ffd23f');
    },
    face: (P, K) => { // Augenmaske
      P.rect(K.hx - K.hr * 0.55, K.ey - K.er * 1.35, K.hr * 1.5, K.er * 2.7, '#1d1b2e', K.er);
      P.line([K.hx - K.hr * 0.5, K.ey, K.hx - K.hr * 1.15, K.ey + 6], 3, '#1d1b2e');
    },
    head: (P, K) => { // Schlapphut
      P.rect(K.hx - K.hr * 0.75, K.top - K.hr * 0.42, K.hr * 1.45, K.hr * 0.75, hut, 7);
      P.rect(K.hx - K.hr * 0.75, K.top + K.hr * 0.05, K.hr * 1.45, K.hr * 0.18, '#1d1b2e', 2);
      P.ell(K.hx - 1, K.top + K.hr * 0.32, K.hr * 1.4, K.hr * 0.26, hut, 0.12);
    },
  }));
}
function drawDerFlinke(ctx, x, y, size, st) { raeuber(ctx, x, y, size, st, '#f77f00', { w: 0.75, hs: 0.95, legs: 9, sack: 0.7 }); }
function drawDerWerfer(ctx, x, y, size, st) { raeuber(ctx, x, y, size, st, '#2a9d8f', { w: 1, hs: 1, sack: 0.9, wurf: true }); }
function drawDerDicke(ctx, x, y, size, st) { raeuber(ctx, x, y, size, st, '#8338ec', { w: 1.45, hs: 1.05, sack: 1.3 }); }

// ---------- Nachschlagetabelle: Schlüssel → Zeichenfunktion + relative Größe ----------
// h = Höhe relativ zur Grundgröße (erwachsene Ente = 1)
export const FIGUREN = {
  reicherErpel:   { draw: drawReicherErpel,   h: 1 },
  hitzkopf:       { draw: drawHitzkopf,       h: 1 },
  neffeOrange:    { draw: drawNeffeOrange,    h: 0.68 },
  neffeLila:      { draw: drawNeffeLila,      h: 0.68 },
  neffeTuerkis:   { draw: drawNeffeTuerkis,   h: 0.68 },
  erfinder:       { draw: drawErfinder,       h: 1 },
  rennschnecke:   { draw: drawRennschnecke,   h: 0.55 },
  derFlinke:      { draw: drawDerFlinke,      h: 0.95 },
  derWerfer:      { draw: drawDerWerfer,      h: 1.05 },
  derDicke:       { draw: drawDerDicke,       h: 1.25 },
};

