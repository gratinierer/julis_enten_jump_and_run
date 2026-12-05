// Stil: Grafikstil „Rund & weich, leicht pixelig“ (Variante 4 aus dem Spike 2-03).
// Pastell, keine Umrisse, Farbverlauf-Himmel, runde Hügel. Alles wird in eine kleine
// Offscreen-Leinwand gezeichnet (ca. PIXEL_BLOECKE Blöcke pro Figurenhöhe) und ohne
// Glättung hochskaliert; Himmel und Kacheln benutzen dieselbe Blockgröße.
// Plattformen sind orange Ziegel-Klötzchen, die Abgrundkante kommt aus Variante 2.
import { PIXEL_BLOECKE, KACHEL_BLOCK } from './konfig.js';

const TAU = Math.PI * 2;
const MIN_LINIENBREITE = 100 / PIXEL_BLOECKE; // dünner als ein Block würde verschwimmen

// Offscreen-Leinwand erst beim ersten Zeichnen anlegen (der Import bleibt browserfrei).
let offLeinwand = null;
let offCtx = null;

// Zeichnet fn(octx) im Bereich (x, y, w, h) mit Blockgröße cell px und skaliert pixelig hoch.
export function pixelig(ctx, x, y, w, h, cell, fn) {
  if (!offLeinwand) { offLeinwand = document.createElement('canvas'); offCtx = offLeinwand.getContext('2d'); }
  const ow = Math.ceil(w / cell), oh = Math.ceil(h / cell);
  if (offLeinwand.width < ow) offLeinwand.width = ow;
  if (offLeinwand.height < oh) offLeinwand.height = oh;
  offCtx.setTransform(1, 0, 0, 1, 0, 0);
  offCtx.clearRect(0, 0, ow, oh);
  offCtx.setTransform(1 / cell, 0, 0, 1 / cell, -x / cell, -y / cell);
  fn(offCtx);
  const glatt = ctx.imageSmoothingEnabled;
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(offLeinwand, 0, 0, ow, oh, x, y, ow * cell, oh * cell);
  ctx.imageSmoothingEnabled = glatt;
}

// ---------- gemeinsame Animation ----------
function baseAnim(st) {
  const t = st.t || 0;
  const a = { t, bob: 0, liftL: 0, liftR: 0, wing: 0, shake: 0, blink: false };
  if (st.walk) {
    const ph = t * 10;
    a.bob = -Math.abs(Math.sin(ph)) * 4;
    a.liftL = Math.max(0, Math.sin(ph)) * 7;
    a.liftR = Math.max(0, -Math.sin(ph)) * 7;
    a.wing = Math.sin(ph) * 0.35;
  } else {
    a.bob = Math.sin(t * 2.5) * 1.5; // Atmen
    a.wing = Math.sin(t * 2.5) * 0.08;
  }
  a.blink = (t + (st.seed || 0)) % 3.4 < 0.13;
  if (st.angry) a.shake = Math.sin(t * 55) * 1.4;
  return a;
}

// ---------- Vektor-Primitive (flach, ohne Umriss) ----------
function formen(ctx) {
  function fuelle(fill) { ctx.fillStyle = fill; ctx.fill(); }
  const P = {
    ell(cx, cy, rx, ry, fill, rot = 0) { ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, rot, 0, TAU); fuelle(fill); },
    rect(x, y, w, h, fill, r = 0) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); fuelle(fill); },
    poly(pts, fill) {
      ctx.beginPath(); ctx.moveTo(pts[0], pts[1]);
      for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
      ctx.closePath(); fuelle(fill);
    },
    line(pts, w, col) {
      ctx.beginPath(); ctx.moveTo(pts[0], pts[1]);
      for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
      ctx.lineCap = ctx.lineJoin = 'round';
      ctx.strokeStyle = col; ctx.lineWidth = Math.max(w, MIN_LINIENBREITE); ctx.stroke();
    },
    eye(cx, cy, r, o = {}) {
      if (o.blink) { P.line([cx - r * 0.8, cy, cx + r * 0.8, cy], 2.2, '#1d1b2e'); return; }
      P.ell(cx, cy, r * 0.85, r, '#fff');
      const pr = o.angry ? r * 0.42 : r * 0.52;
      ctx.beginPath(); ctx.ellipse(cx + r * 0.22, cy + r * 0.1, pr * 0.85, pr, 0, 0, TAU); ctx.fillStyle = '#1d1b2e'; ctx.fill();
      ctx.beginPath(); ctx.arc(cx + r * 0.05, cy - r * 0.15, r * 0.17, 0, TAU); ctx.fillStyle = '#fff'; ctx.fill();
      if (o.angry) P.line([cx - r * 0.9, cy - r * 1.45, cx + r * 0.9, cy - r * 0.75], 3, '#1d1b2e');
    },
  };
  return P;
}

// ---------- die Kacheln, direkt auf eine Leinwand (Offscreen oder Bildschirm) ----------
function himmelRoh(ctx, W, H, wolkenVersatz) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#7cc8f5'); g.addColorStop(1, '#e4f6ff');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#fff3b0'; ctx.beginPath(); ctx.arc(W - 90, 64, 30, 0, TAU); ctx.fill();
  ctx.fillStyle = '#ffffff';
  for (const [b, cy, s] of [[60, 60, 1], [380, 95, 0.8], [640, 40, 0.7]]) {
    const cx = (((b + wolkenVersatz) % (W + 160)) + W + 160) % (W + 160) - 80;
    for (const [dx, dy, r] of [[0, 0, 16], [18, -8, 20], [38, 0, 15]]) {
      ctx.beginPath(); ctx.arc(cx + dx * s, cy + dy * s, r * s, 0, TAU); ctx.fill();
    }
  }
  ctx.fillStyle = '#b5e2a1';
  for (const [hx, r] of [[120, 120], [420, 160], [760, 130]]) {
    ctx.beginPath(); ctx.ellipse(hx, H * 0.8, r * 1.4, r * 0.75, 0, Math.PI, TAU); ctx.fill();
  }
}

function bodenRoh(ctx, x, y, w, h) {
  ctx.fillStyle = '#b07040'; ctx.fillRect(x, y + 6, w, h - 6);
  ctx.fillStyle = '#c98c57';
  for (let i = x + 9; i < x + w - 4; i += 23) {
    ctx.beginPath(); ctx.ellipse(i, y + 30 + ((i * 7) % 37), 4, 3, 0, 0, TAU); ctx.fill();
  }
  ctx.fillStyle = '#62c462'; ctx.fillRect(x, y, w, 10);
  for (let i = x + 6; i < x + w; i += 12) { ctx.beginPath(); ctx.arc(i, y + 10, 6, 0, Math.PI); ctx.fill(); }
  ctx.fillStyle = '#8ee08b'; ctx.fillRect(x, y, w, 3);
}

// Orange Ziegel-Klötzchen (aus Variante 2)
function plattformRoh(ctx, x, y, w, h) {
  for (let xx = x; xx < x + w; xx += 20) {
    const bw = Math.min(20, x + w - xx);
    ctx.fillStyle = '#9c5517'; ctx.fillRect(xx, y, bw, h);
    ctx.fillStyle = '#d9822b'; ctx.fillRect(xx, y, bw - 2, h - 2);
    ctx.fillStyle = '#f5b062'; ctx.fillRect(xx, y, bw - 2, 2); ctx.fillRect(xx, y, 2, h - 2);
  }
}

// Abgrundkante (aus Variante 2): gestufte Erdkante mit Grasrand
function abgrundkanteRoh(ctx, x, y, h, seite) {
  ctx.fillStyle = '#6b3b0f';
  for (let yy = y + 14, i = 0; yy < y + h; yy += 8, i++) {
    ctx.fillRect(seite === 'rechts' ? x - 6 - (i % 2) * 4 : x, yy, 6 + (i % 2) * 4, 8);
  }
  ctx.fillStyle = '#62c462';
  ctx.fillRect(seite === 'rechts' ? x - 2 : x - 6, y, 8, 10);
  ctx.fillRect(x - 2, y + 10, 4, 4);
}

// Stolperstein: grauer, runder Brocken mit hellem Rand oben und dunkler Kante unten
function stolpersteinRoh(ctx, x, y, w, h) {
  ctx.fillStyle = '#5b5f6b';
  ctx.beginPath(); ctx.ellipse(x + w / 2, y + h, w / 2 + 2, h, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#8d93a3';
  ctx.beginPath(); ctx.ellipse(x + w / 2, y + h, w / 2, h - 2, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#b9bfcf';
  ctx.beginPath(); ctx.ellipse(x + w * 0.4, y + h * 0.45, w * 0.2, h * 0.18, -0.3, 0, TAU); ctx.fill();
}

// Taler mit Logo. Das Logo ist ein schlichtes eigenes Symbol (ein „J“) und nur ein
// Platzhalter, bis Julian ein eigenes entwirft: nur logoZeichnen() austauschen.
function logoZeichnen(ctx, cx, cy, r, breite) {
  ctx.save();
  ctx.translate(cx, cy); ctx.scale(breite, 1);
  ctx.strokeStyle = '#b87a00'; ctx.lineWidth = r * 0.28; ctx.lineCap = ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(r * 0.12, -r * 0.5); ctx.lineTo(r * 0.12, r * 0.15);
  ctx.quadraticCurveTo(r * 0.12, r * 0.55, -r * 0.22, r * 0.5);
  ctx.stroke();
  ctx.restore();
}
function talerRoh(ctx, cx, cy, r, t) {
  const sx = Math.max(0.18, Math.abs(Math.cos(t * 3)));
  ctx.fillStyle = '#ffbf1f'; ctx.beginPath(); ctx.ellipse(cx, cy, r * sx, r, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#ffe27a'; ctx.beginPath(); ctx.ellipse(cx, cy, r * 0.75 * sx, r * 0.75, 0, 0, TAU); ctx.fill();
  logoZeichnen(ctx, cx, cy, r, sx);
}

// ---------- der Stil ----------
export const STIL = {
  name: 'Rund & weich, leicht pixelig',
  prop: { headR: 19, headY: -67, bodyRx: 24, bodyRy: 24, bodyY: -26, twoEyes: true },

  // Richtet das Figuren-Koordinatensystem ein (100 Einheiten = size px, Ursprung = Füße
  // unten-mittig, Blick nach +x) und ruft body(P, a) auf; gezeichnet wird pixelig.
  figure(ctx, x, y, size, st, body) {
    const cell = size / PIXEL_BLOECKE;
    pixelig(ctx, x - size, y - size * 1.3, size * 2, size * 1.45, cell, (o) => {
      o.save(); o.translate(x, y); const k = size / 100;
      o.scale(k * (st.face || 1), k);
      o.beginPath(); o.ellipse(0, 0, 30, 6, 0, 0, TAU); o.fillStyle = 'rgba(40,60,40,.18)'; o.fill();
      body(formen(o), baseAnim(st));
      o.restore();
    });
  },
  himmel(ctx, W, H, wolkenVersatz) {
    pixelig(ctx, 0, 0, W, H, KACHEL_BLOCK, (o) => himmelRoh(o, W, H, wolkenVersatz));
  },
  boden(ctx, x, y, w, h) { pixelig(ctx, x, y, w, h, KACHEL_BLOCK, (o) => bodenRoh(o, x, y, w, h)); },
  plattform(ctx, x, y, w, h) { pixelig(ctx, x, y, w, h, KACHEL_BLOCK, (o) => plattformRoh(o, x, y, w, h)); },
  stolperstein(ctx, x, y, w, h) {
    pixelig(ctx, x - 4, y - 2, w + 8, h + 4, KACHEL_BLOCK, (o) => stolpersteinRoh(o, x, y, w, h));
  },
  taler(ctx, cx, cy, r, t) {
    pixelig(ctx, cx - r - 2, cy - r - 2, 2 * r + 4, 2 * r + 4, KACHEL_BLOCK, (o) => talerRoh(o, cx, cy, r, t));
  },
  // seite: 'rechts' = Boden liegt links der Lücke, 'links' = Boden liegt rechts davon
  abgrundkante(ctx, x, y, h, seite) {
    pixelig(ctx, x - 14, y - 4, 28, h + 4, KACHEL_BLOCK, (o) => abgrundkanteRoh(o, x, y, h, seite));
  },
};
