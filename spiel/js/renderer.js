// Renderer: zeichnet den Spielzustand auf ein Canvas im Stil „Rund & weich, leicht pixelig“
// (nur Anzeige, keine Regeln). Boden, Plattformen, Abgrundkanten und die Ente kommen aus
// stil.js und figuren.js; hier steht nur, was wo hingezeichnet wird.
import { STIL } from './stil.js';
import { drawFigur } from './figuren.js';
import { TALER_RADIUS, FIGUREN_GROESSE, PLATTFORM_MAX_HOEHE, SCHNECKEN_GROESSE, BLINK_PERIODE, NEFFEN_GROESSE, NEFFEN_FIGUREN, ERFINDER_GROESSE } from './konfig.js';

const WOLKEN_PARALLAX = 0.2; // Wolken wandern langsamer als die Kamera

// Ein Feststoff ist eine Plattform (dünn) oder Boden (dick).
const istPlattform = (f) => f.h <= PLATTFORM_MAX_HOEHE;

// Sichtbar, wenn er die Kamera-Ansicht überlappt (spart Zeichenarbeit).
const sichtbar = (f, kamera, ansicht) => f.x < kamera + ansicht.breite && f.x + f.b > kamera;

function zeichneKacheln(ctx, level, kameraX, ansicht) {
  for (const f of level.feststoffe) {
    if (!sichtbar(f, kameraX, ansicht)) continue;
    if (istPlattform(f)) { STIL.plattform(ctx, f.x, f.y, f.b, f.h); continue; }
    STIL.boden(ctx, f.x, f.y, f.b, f.h);
    // Ränder, die nicht am Levelrand liegen, grenzen an einen Abgrund.
    if (f.x > 0) STIL.abgrundkante(ctx, f.x, f.y, f.h, 'links');
    if (f.x + f.b < level.breite) STIL.abgrundkante(ctx, f.x + f.b, f.y, f.h, 'rechts');
  }
}

function zeichneSteine(ctx, steine, kameraX, ansicht) {
  for (const st of steine) if (sichtbar(st, kameraX, ansicht)) STIL.stolperstein(ctx, st.x, st.y, st.b, st.h);
}

function zeichneGegner(ctx, gegner, kameraX, ansicht, zeit) {
  for (const g of gegner) {
    if (!g.lebt || !sichtbar(g, kameraX, ansicht)) continue;
    const zustand = { t: zeit, walk: true, face: g.richtung };
    drawFigur(ctx, 'rennschnecke', g.x + g.b / 2, g.y + g.h, SCHNECKEN_GROESSE, zustand);
  }
}

function zeichneTaler(ctx, taler, kameraX, ansicht, zeit) {
  for (const t of taler) {
    if (t.genommen || !sichtbar(t, kameraX, ansicht)) continue;
    STIL.taler(ctx, t.x + t.b / 2, t.y + t.h / 2, TALER_RADIUS, zeit);
  }
}

// Ziel: Fahnenstange mit Fähnchen (einfache Platzhalter-Optik).
function zeichneZiel(ctx, ziel, kameraX, ansicht) {
  if (!ziel || !sichtbar(ziel, kameraX, ansicht)) return;
  ctx.fillStyle = '#eee';
  ctx.fillRect(ziel.x + ziel.b / 2 - 2, ziel.y, 4, ziel.h);
  ctx.fillStyle = '#e63946';
  ctx.fillRect(ziel.x + ziel.b / 2 + 2, ziel.y, ziel.b / 2, ziel.h / 3);
}

// Die drei Neffen stehen an der Begegnung; danach laufen sie als Trupp neben der Figur.
function zeichneNeffen(ctx, neffen, kameraX, ansicht, zeit) {
  if (!neffen || neffen.getroffen || !sichtbar(neffen, kameraX, ansicht)) return;
  NEFFEN_FIGUREN.forEach((id, i) => {
    const x = neffen.x + neffen.b * (0.2 + 0.3 * i);
    drawFigur(ctx, id, x, neffen.y + neffen.h, NEFFEN_GROESSE, { t: zeit + i, walk: false, face: -1 });
  });
}

// Der Erfinder steht an seiner festen Stelle und schaut zur Figur.
function zeichneErfinder(ctx, erfinder, kameraX, ansicht, zeit) {
  if (!erfinder || !sichtbar(erfinder, kameraX, ansicht)) return;
  drawFigur(ctx, 'erfinder', erfinder.x + erfinder.b / 2, erfinder.y + erfinder.h, ERFINDER_GROESSE, { t: zeit, walk: false, face: -1 });
}

// Einfache Zeichen am Entchen für das aktive Gadget: Stiefelfedern, Tempostriche oder Jetpack mit Flamme.
function zeichneGadget(ctx, s, gadget, zeit) {
  const mx = s.x + s.b / 2;
  const fuss = s.y + s.h;
  ctx.save();
  if (gadget.art === 'supersprung') {
    ctx.strokeStyle = '#4ea8ff'; ctx.lineWidth = 3;
    for (const dx of [-8, 8]) {
      ctx.beginPath();
      for (let i = 0; i <= 4; i++) ctx.lineTo(mx + dx + (i % 2 ? 3 : -3), fuss + 2 - i * 2);
      ctx.stroke();
    }
  } else if (gadget.art === 'turbo') {
    ctx.strokeStyle = '#ffbf1f'; ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      const y = fuss - 8 - i * 9;
      ctx.beginPath(); ctx.moveTo(mx - s.blick * 22, y); ctx.lineTo(mx - s.blick * (34 + 6 * ((zeit * 12 + i) % 2)), y); ctx.stroke();
    }
  } else {
    const rx = mx - s.blick * 20;
    ctx.fillStyle = '#7a7f8c'; ctx.fillRect(rx - 5, s.y + 12, 10, 20);
    if (!s.amBoden) {
      ctx.fillStyle = Math.floor(zeit * 20) % 2 ? '#ffbf1f' : '#e63946';
      ctx.beginPath(); ctx.moveTo(rx - 4, s.y + 32); ctx.lineTo(rx + 4, s.y + 32); ctx.lineTo(rx, s.y + 44 + (zeit * 40) % 5); ctx.fill();
    }
  }
  ctx.restore();
}

function zeichneTrupp(ctx, s, zeit) {
  NEFFEN_FIGUREN.forEach((id, i) => {
    const x = s.x + s.b / 2 - s.blick * (34 + 26 * i);
    const huepf = Math.abs(Math.sin(zeit * 8 + i)) * 6;
    drawFigur(ctx, id, x, s.y + s.h - huepf, NEFFEN_GROESSE, { t: zeit + i, walk: true, face: s.blick });
  });
}

// Geschützt: die Ente blinkt (abwechselnd sichtbar und unsichtbar).
const blinktAus = (schutz) => schutz > 0 && Math.floor(schutz / BLINK_PERIODE) % 2 === 1;

function zeichneEnte(ctx, s, zeit, figur, wuetend) {
  const zustand = { t: zeit, walk: s.vx !== 0 && s.amBoden, face: s.blick, angry: wuetend };
  drawFigur(ctx, figur, s.x + s.b / 2, s.y + s.h, FIGUREN_GROESSE, zustand);
}

// Kurzer Hinweis über der stehenden Figur nach einem Stolperer.
function zeichneStolperText(ctx, s) {
  ctx.font = 'bold 18px sans-serif'; ctx.textAlign = 'center';
  ctx.lineWidth = 4; ctx.strokeStyle = '#1d1b2e'; ctx.fillStyle = '#fff';
  ctx.strokeText('Stolper!', s.x + s.b / 2, s.y - 8); ctx.fillText('Stolper!', s.x + s.b / 2, s.y - 8);
}

// zeit: Sekunden seit Start (nur für Animation; der Kern kennt keine Uhr).
// figur: Name der gewählten Figur (siehe figuren.js).
export function zeichne(ctx, zustand, zeit = 0, figur = 'reicherErpel') {
  const { ansicht, level, kamera } = zustand;
  STIL.himmel(ctx, ansicht.breite, ansicht.hoehe, -kamera.x * WOLKEN_PARALLAX);
  ctx.save();
  ctx.translate(-Math.round(kamera.x), 0);
  zeichneKacheln(ctx, level, kamera.x, ansicht);
  zeichneZiel(ctx, zustand.ziel, kamera.x, ansicht);
  zeichneSteine(ctx, zustand.stolpersteine, kamera.x, ansicht);
  zeichneTaler(ctx, zustand.taler, kamera.x, ansicht, zeit);
  zeichneNeffen(ctx, zustand.neffen, kamera.x, ansicht, zeit);
  zeichneErfinder(ctx, zustand.erfinder, kamera.x, ansicht, zeit);
  zeichneGegner(ctx, zustand.gegner, kamera.x, ansicht, zeit);
  if (!blinktAus(zustand.schutz)) zeichneEnte(ctx, zustand.spieler, zeit, figur, zustand.wut > 0);
  if (zustand.gadget && !blinktAus(zustand.schutz)) zeichneGadget(ctx, zustand.spieler, zustand.gadget, zeit);
  if (zustand.trupp > 0) zeichneTrupp(ctx, zustand.spieler, zeit);
  if (zustand.halt > 0) zeichneStolperText(ctx, zustand.spieler);
  ctx.restore();
}
