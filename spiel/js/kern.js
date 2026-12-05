// Spielkern: reine Logik ohne DOM, Canvas oder Audio.
// schritt(zustand, eingabe) rechnet einen festen Schritt von 1/60 s und
// liefert einen neuen Zustand; der alte bleibt unverändert.

import {
  SCHRITT_DAUER, ANSICHT, ENTE, SCHWERKRAFT, LAUFTEMPO, SPRUNGKRAFT, MAX_FALLTEMPO,
  KOJOTENZEIT, ABGRUND_TIEFE, KAMERA_VORSPRUNG, KAMERA_FOLGE,
  START_LEBEN, TALER_RADIUS, TALER_SCHWELLE, SCHUTZZEIT, RENNSCHNECKE, ABPRALL_KRAFT, DRAUFSPRING_TOLERANZ,
} from './konfig.js';

export { SCHRITT_DAUER, ANSICHT };
export const KEINE_EINGABE = Object.freeze({ links: false, rechts: false, springen: false });

const ueberlappt = (a, b) =>
  a.x < b.x + b.b && a.x + a.b > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

// uebernahme: was ein Neustart behält, nämlich Taler früherer Level und schon vergebene Schwellen.
export function neuesSpiel(level, uebernahme = { talerDauerhaft: 0, schwellen: 0 }) {
  const taler = (level.taler ?? []).map(([x, y]) => ({
    x: x - TALER_RADIUS, y: y - TALER_RADIUS, b: 2 * TALER_RADIUS, h: 2 * TALER_RADIUS, genommen: false,
  }));
  const feststoffe = level.feststoffe.map(([x, y, b, h]) => ({ x, y, b, h }));
  const gegner = (level.gegner ?? []).map((g) => ({
    art: g.art, x: g.x, y: g.y - RENNSCHNECKE.hoehe, b: RENNSCHNECKE.breite, h: RENNSCHNECKE.hoehe,
    links: g.links, rechts: g.rechts, richtung: 1, lebt: true,
  }));
  return {
    quelle: level,
    level: { breite: level.breite, hoehe: level.hoehe, start: level.start, feststoffe },
    ansicht: ANSICHT,
    spieler: {
      x: level.start[0], y: level.start[1], b: ENTE.breite, h: ENTE.hoehe,
      vx: 0, vy: 0, amBoden: false, blick: 1, luftzeit: 0, sprungGehalten: false,
    },
    leben: START_LEBEN,
    taler, // einsammelbare Taler dieses Levels
    talerDauerhaft: uebernahme.talerDauerhaft, // Stand aus früheren Leveln
    talerLevel: 0, // in diesem Level eingesammelt (verfällt beim Neustart)
    schwellen: uebernahme.schwellen, // so viele Hunderterschwellen gaben schon ein Extraleben
    schutz: 0, // verbleibende Schutzzeit in Sekunden
    sicher: level.start,
    gegner,
    ereignisse: [], // was in diesem Schritt geschah: 'abgrund', 'treffer', 'besiegt', 'taler', 'extraleben', 'ziel', 'verloren'
    ziel: level.ziel ? { x: level.ziel[0], y: level.ziel[1], b: level.ziel[2], h: level.ziel[3] } : null,
    ausgang: null, // null = läuft; 'ziel' = Levelziel erreicht; 'verloren' = alle Leben weg (danach rechnet schritt nicht mehr)
    kamera: { x: 0 },
  };
}

// Rennschnecken laufen zwischen ihren Grenzen hin und her.
function bewegeGegner(gegner) {
  return gegner.map((g) => {
    if (!g.lebt) return g;
    let { x, richtung } = g;
    x += richtung * RENNSCHNECKE.tempo * SCHRITT_DAUER;
    if (x <= g.links) { x = g.links; richtung = 1; }
    if (x + g.b >= g.rechts) { x = g.rechts - g.b; richtung = -1; }
    return { ...g, x, richtung };
  });
}

// Letzte sichere Stelle: der letzte Punkt aus den Level-Daten, den die Ente erreicht hat.
function sichereStelle(level, quelle, x) {
  let ort = level.start;
  for (const p of quelle.sicherePunkte ?? []) if (p[0] <= x) ort = p;
  return ort;
}

export function schritt(zustand, eingabe) {
  if (zustand.ausgang) return { ...zustand, ereignisse: [] };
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

  let leben = zustand.leben;
  let schutz = Math.max(0, zustand.schutz - dt);
  let sicher = zustand.sicher;
  const ereignisse = [];
  if (s.amBoden) sicher = sichereStelle(level, zustand.quelle, s.x);

  if (s.y > level.hoehe + ABGRUND_TIEFE) {
    leben -= 1; ereignisse.push('abgrund');
    s.x = sicher[0]; s.y = sicher[1]; s.vx = 0; s.vy = 0; s.amBoden = false;
  }

  const gegner = bewegeGegner(zustand.gegner).map((g) => {
    if (!g.lebt || !ueberlappt(s, g)) return g;
    const vonOben = s.vy > 0 && s.y + s.h - s.vy * dt <= g.y + DRAUFSPRING_TOLERANZ;
    if (vonOben) {
      s.vy = -ABPRALL_KRAFT; s.amBoden = false; ereignisse.push('besiegt');
      return { ...g, lebt: false };
    }
    if (schutz <= 0) { leben -= 1; schutz = SCHUTZZEIT; ereignisse.push('treffer'); }
    return g;
  });

  // Taler einsammeln; jede neue Hunderterschwelle des Gesamtstands gibt ein Extraleben.
  let talerLevel = zustand.talerLevel;
  const taler = zustand.taler.map((t) => {
    if (t.genommen || !ueberlappt(s, t)) return t;
    talerLevel += 1; ereignisse.push('taler');
    return { ...t, genommen: true };
  });
  let schwellen = zustand.schwellen;
  const erreicht = Math.floor((zustand.talerDauerhaft + talerLevel) / TALER_SCHWELLE);
  if (erreicht > schwellen) {
    leben += erreicht - schwellen; schwellen = erreicht; ereignisse.push('extraleben');
  }

  // Ausgang: alle Leben weg (der Ablauf geht zur Figurenwahl) oder Ziel erreicht.
  let ausgang = null;
  if (leben <= 0) { ausgang = 'verloren'; ereignisse.push('verloren'); }
  else if (zustand.ziel && ueberlappt(s, zustand.ziel)) { ausgang = 'ziel'; ereignisse.push('ziel'); }

  // Kamera: folgt mit Vorsprung, bleibt in den Levelgrenzen.
  const ziel = s.x - ansicht.breite * KAMERA_VORSPRUNG;
  const kameraX = zustand.kamera.x + (ziel - zustand.kamera.x) * KAMERA_FOLGE;
  const kamera = { x: Math.max(0, Math.min(level.breite - ansicht.breite, kameraX)) };

  return { ...zustand, spieler: s, kamera, leben, schutz, sicher, gegner, taler, talerLevel, schwellen, ausgang, ereignisse };
}
