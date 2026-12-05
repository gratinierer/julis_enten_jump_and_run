// Spielkern: reine Logik ohne DOM, Canvas oder Audio.
// schritt(zustand, eingabe) rechnet einen festen Schritt von 1/60 s und
// liefert einen neuen Zustand; der alte bleibt unverändert.

import {
  SCHRITT_DAUER, ANSICHT, ENTE, SCHWERKRAFT, LAUFTEMPO, SPRUNGKRAFT, MAX_FALLTEMPO,
  KOJOTENZEIT, ABGRUND_TIEFE, KAMERA_VORSPRUNG, KAMERA_FOLGE,
} from './konfig.js';

export { SCHRITT_DAUER, ANSICHT };
export const KEINE_EINGABE = Object.freeze({ links: false, rechts: false, springen: false });

const ueberlappt = (a, b) =>
  a.x < b.x + b.b && a.x + a.b > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

export function neuesSpiel(level) {
  const feststoffe = level.feststoffe.map(([x, y, b, h]) => ({ x, y, b, h }));
  return {
    level: { breite: level.breite, hoehe: level.hoehe, start: level.start, feststoffe },
    ansicht: ANSICHT,
    spieler: {
      x: level.start[0], y: level.start[1], b: ENTE.breite, h: ENTE.hoehe,
      vx: 0, vy: 0, amBoden: false, blick: 1, luftzeit: 0, sprungGehalten: false,
    },
    kamera: { x: 0 },
  };
}

export function schritt(zustand, eingabe) {
  const dt = SCHRITT_DAUER;
  const { level, ansicht } = zustand;
  const s = { ...zustand.spieler };

  s.vx = ((eingabe.rechts ? 1 : 0) - (eingabe.links ? 1 : 0)) * LAUFTEMPO;
  if (s.vx !== 0) s.blick = Math.sign(s.vx);

  s.luftzeit = s.amBoden ? 0 : s.luftzeit + dt;
  if (eingabe.springen && !s.sprungGehalten && s.luftzeit <= KOJOTENZEIT) {
    s.vy = -SPRUNGKRAFT;
    s.luftzeit = KOJOTENZEIT + 1; // kein zweiter Sprung
  }
  s.sprungGehalten = eingabe.springen;
  s.vy = Math.min(s.vy + SCHWERKRAFT * dt, MAX_FALLTEMPO);

  // Achsen getrennt bewegen, damit Wände und Böden sauber unterscheidbar sind.
  s.x += s.vx * dt;
  for (const f of level.feststoffe) {
    if (ueberlappt(s, f)) s.x = s.vx > 0 ? f.x - s.b : f.x + f.b;
  }
  s.x = Math.max(0, Math.min(level.breite - s.b, s.x));

  s.y += s.vy * dt;
  s.amBoden = false;
  for (const f of level.feststoffe) {
    if (!ueberlappt(s, f)) continue;
    if (s.vy > 0) { s.y = f.y - s.h; s.amBoden = true; } else { s.y = f.y + f.h; }
    s.vy = 0;
  }

  if (s.y > level.hoehe + ABGRUND_TIEFE) {
    s.x = level.start[0]; s.y = level.start[1]; s.vx = 0; s.vy = 0; s.amBoden = false;
  }

  // Kamera: folgt mit Vorsprung, bleibt in den Levelgrenzen.
  const ziel = s.x - ansicht.breite * KAMERA_VORSPRUNG;
  const kameraX = zustand.kamera.x + (ziel - zustand.kamera.x) * KAMERA_FOLGE;
  const kamera = { x: Math.max(0, Math.min(level.breite - ansicht.breite, kameraX)) };

  return { ...zustand, spieler: s, kamera };
}
