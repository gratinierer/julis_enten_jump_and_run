// Bosskampf: reine Zustandsmaschine ohne DOM, Canvas oder Audio.
// Die Figur läuft, springt und sammelt Taler wie im Level (kern.js, mit der Arena als Level);
// hier kommen nur die Räuber dazu: drei nacheinander, je 2 Treffer durch Draufspringen.
// Ablauf: Intro -> Kampf (Räuber 1) -> Pause -> Kampf (Räuber 2) -> Pause -> Kampf (Räuber 3) -> Pause -> Sieg.
// Ausgang: 'verloren' (alle Leben weg) oder 'sieg'. Kein Zufall: alle Zeiten sind feste Konstanten.

import { neuesSpiel, schritt, inSchritten, SCHRITT_DAUER } from './kern.js';
import {
  SCHWERKRAFT, TALER_RADIUS, SCHUTZZEIT, ABPRALL_KRAFT, DRAUFSPRING_TOLERANZ,
  BOSS_INTRO, BOSS_PAUSE, RAEUBER_TREFFER, RAEUBER_SCHUTZ, BOSS_TALER_PRO_TREFFER, BOSS_TALER_MAX,
  BOSS_TALER_ABSTAND, BOSS_TALER_SCHWEBE, BOSS_RUECKSTOSS, RAEUBER_FOLGE, RAEUBER_MASSE,
  FLINKE_TEMPO, FLINKE_LAUFZEIT, FLINKE_ANKUENDIGUNG, FLINKE_HUEPFER_KRAFT, FLINKE_HUEPFER_TEMPO,
  WERFER_AUSHOLEN, WERFER_WUERFE, WERFER_STAMPFZEIT, WERFER_RUNTER_TEMPO,
  SACK_BREITE, SACK_FLUGZEIT, SACK_LIEGEZEIT, SACK_LANDE_TOLERANZ, DICKE_SCHARREN, DICKE_STURMTEMPO, DICKE_BENOMMEN,
} from './konfig.js';

const dt = SCHRITT_DAUER;
const ueberlappt = (a, b) => a.x < b.x + b.b && a.x + a.b > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
const mitteX = (o) => o.x + o.b / 2;

// Erster Modus je Räuber und was jeder Modus meldet (Ankündigungen für den Sound).
const ERSTER_MODUS = { derFlinke: 'laufen', derWerfer: 'ausholen', derDicke: 'scharren' };
const MODUS_EREIGNIS = {
  hocke: 'ankuendigungHocke', ausholen: 'ankuendigungWurf', scharren: 'ankuendigungScharren',
  huepfer: 'huepfer', sturm: 'sturmlauf', einsammeln: 'werferUnten', benommen: 'benommen',
};
// Dauer der zeitgesteuerten Modi (Sekunden); die anderen enden durch Bewegung (Landung, Wand).
const MODUS_DAUER = {
  laufen: FLINKE_LAUFZEIT, hocke: FLINKE_ANKUENDIGUNG, ausholen: WERFER_AUSHOLEN,
  einsammeln: WERFER_STAMPFZEIT, scharren: DICKE_SCHARREN, benommen: DICKE_BENOMMEN,
};
// Nur in diesen Modi zählt Draufspringen als Treffer (das Verwundbarkeitsfenster).
const VERWUNDBAR = {
  derFlinke: ['laufen', 'hocke', 'huepfer'], derWerfer: ['einsammeln'], derDicke: ['benommen'],
};

export const istVerwundbar = (r) => r.schutz === 0 && VERWUNDBAR[r.art].includes(r.modus);

const richtungZu = (r, ziel, sonst) => (ziel > mitteX(r) ? 1 : ziel < mitteX(r) ? -1 : sonst);

// Wechselt den Modus; meldet die Ankündigung des neuen Modus.
function setzeModus(r, modus, ziel) {
  const dauer = MODUS_DAUER[modus];
  const neu = { ...r, modus, rest: dauer ? inSchritten(dauer) : 0 };
  if (modus === 'scharren') neu.richtung = richtungZu(r, ziel, r.richtung);
  return { r: neu, ereignisse: MODUS_EREIGNIS[modus] ? [MODUS_EREIGNIS[modus]] : [] };
}

// Ausgangsstellung eines Räubers (Flinker und Dicker am Boden, Werfer auf seinem Posten).
function aufstellen(arena, art, ziel) {
  const m = RAEUBER_MASSE[art];
  const r = { art, b: m.breite, h: m.hoehe, x: 0, y: arena.boden - m.hoehe, vx: 0, vy: 0,
    richtung: -1, modus: 'wartet', rest: 0, wuerfe: 0, schutz: 0 };
  if (art === 'derWerfer') { r.x = arena.werferPosten[0] - r.b / 2; r.y = arena.werferPosten[1] - r.h; r.richtung = 1; }
  else r.x = arena.raeuberStart - r.b / 2;
  return setzeModus(r, ERSTER_MODUS[art], ziel);
}

// Nach einem Treffer beginnt der Räuber sein Muster neu (blinkend, harmlos).
function nachTreffer(arena, r, ziel) {
  const neu = { ...r, schutz: inSchritten(RAEUBER_SCHUTZ), vx: 0, vy: 0, wuerfe: 0, y: arena.boden - r.h };
  if (r.art === 'derWerfer') {
    neu.x = arena.werferPosten[0] - r.b / 2; neu.y = arena.werferPosten[1] - r.h;
  }
  return setzeModus(neu, ERSTER_MODUS[r.art], ziel).r;
}

export function neuerBosskampf(arena, uebernahme, figur) {
  const spiel = neuesSpiel(arena, uebernahme, figur);
  const { r } = aufstellen(arena, RAEUBER_FOLGE[0], 0);
  return {
    ...spiel,
    boss: {
      stufe: 'intro', // 'intro' | 'kampf' | 'pause' | 'sieg'
      rest: inSchritten(BOSS_INTRO),
      phase: 0, // Index in RAEUBER_FOLGE
      raeuber: { ...r, modus: 'wartet', rest: 0 }, // im Intro regungslos und harmlos
      besiegt: [], // schon besiegte Räuber (für die Anzeige)
      treffer: RAEUBER_FOLGE.map(() => 0), // Treffer je Räuber (Trefferanzeige im HUD)
      saecke: [],
      talerAusgegeben: 0,
    },
  };
}

// ---------- Säcke des Werfers ----------
function wirfSack(r, spieler) {
  const start = { x: mitteX(r) - SACK_BREITE / 2, y: r.y };
  const ziel = { x: mitteX(spieler) - SACK_BREITE / 2, y: spieler.y + spieler.h - SACK_BREITE };
  return {
    x: start.x, y: start.y, b: SACK_BREITE, h: SACK_BREITE,
    vx: (ziel.x - start.x) / SACK_FLUGZEIT,
    vy: (ziel.y - start.y - 0.5 * SCHWERKRAFT * SACK_FLUGZEIT ** 2) / SACK_FLUGZEIT,
    liegt: false, rest: 0,
  };
}

// Ein Sack fliegt im Bogen, landet auf Boden oder Plattform (von oben) und liegt dann SACK_LIEGEZEIT.
function bewegeSack(arena, sack) {
  if (sack.liegt) return sack.rest > 1 ? { ...sack, rest: sack.rest - 1 } : null;
  const vy = sack.vy + SCHWERKRAFT * dt;
  let x = sack.x + sack.vx * dt;
  const y = sack.y + vy * dt;
  let vx = sack.vx;
  if (x < 0 || x + sack.b > arena.breite) { x = Math.max(0, Math.min(arena.breite - sack.b, x)); vx = 0; }
  const unten = sack.y + sack.h;
  for (const [fx, fy, fb] of arena.feststoffe) {
    if (vy > 0 && unten <= fy + SACK_LANDE_TOLERANZ && x < fx + fb && x + sack.b > fx && y + sack.h >= fy) {
      return { ...sack, x, y: fy - sack.h, vx: 0, vy: 0, liegt: true, rest: inSchritten(SACK_LIEGEZEIT) };
    }
  }
  return { ...sack, x, y, vx, vy };
}

// ---------- ein Schritt eines Räubers ----------
// Jeder Räuber hat eine eigene Schrittfunktion. Sie bekommt den Räuber r (schon kopiert, Zeiten
// heruntergezählt) und k: fertig (Zeit des Modus gerade abgelaufen), ziel (Mitte der Ente),
// spieler, boden (y des Räubers am Boden), ergebnis und wechsle(modus).

// Der Flinke: läuft hin und her, hockt sich hin (Ankündigung) und hüpft zur Ente.
function schrittFlinker(arena, r, k) {
  if (r.modus === 'laufen') {
    const [links, rechts] = arena.flinkeStrecke;
    r.x += r.richtung * FLINKE_TEMPO * dt;
    if (r.x < links) { r.x = links; r.richtung = 1; }
    if (r.x + r.b > rechts) { r.x = rechts - r.b; r.richtung = -1; }
    if (k.fertig) k.wechsle('hocke');
  } else if (r.modus === 'hocke') {
    if (k.fertig) {
      r.richtung = richtungZu(r, k.ziel, r.richtung); r.vx = r.richtung * FLINKE_HUEPFER_TEMPO; r.vy = -FLINKE_HUEPFER_KRAFT;
      k.wechsle('huepfer');
    }
  } else if (r.modus === 'huepfer') {
    r.vy += SCHWERKRAFT * dt;
    r.x = Math.max(0, Math.min(arena.breite - r.b, r.x + r.vx * dt));
    r.y += r.vy * dt;
    if (r.y >= k.boden) { r.y = k.boden; r.vx = 0; r.vy = 0; k.wechsle('laufen'); }
  }
}

// Der Werfer: holt aus und wirft Säcke, springt dann herunter und sammelt sie ein.
function schrittWerfer(arena, r, k) {
  if (r.modus === 'ausholen') {
    if (k.fertig) {
      k.ergebnis.saecke.push(wirfSack(r, k.spieler)); k.ergebnis.ereignisse.push('wurf');
      r.wuerfe += 1;
      if (r.wuerfe >= WERFER_WUERFE) { r.vy = 0; r.richtung = richtungZu(r, arena.breite / 2, 1); k.wechsle('runter'); }
      else k.wechsle('ausholen');
    }
  } else if (r.modus === 'runter') {
    r.vy += SCHWERKRAFT * dt;
    r.x += r.richtung * WERFER_RUNTER_TEMPO * dt;
    r.y += r.vy * dt;
    if (r.y >= k.boden) { r.y = k.boden; r.vy = 0; k.ergebnis.saeckeWeg = true; k.wechsle('einsammeln'); }
  } else if (r.modus === 'einsammeln') {
    if (k.fertig) {
      r.x = arena.werferPosten[0] - r.b / 2; r.y = arena.werferPosten[1] - r.h; r.wuerfe = 0;
      k.wechsle('ausholen');
    }
  }
}

// Der Dicke: scharrt (Ankündigung), stürmt bis zur Wand und ist dann benommen.
function schrittDicker(arena, r, k) {
  if (r.modus === 'scharren') {
    if (k.fertig) k.wechsle('sturm');
  } else if (r.modus === 'sturm') {
    r.x += r.richtung * DICKE_STURMTEMPO * dt;
    if (r.x <= 0 || r.x + r.b >= arena.breite) {
      r.x = Math.max(0, Math.min(arena.breite - r.b, r.x)); k.ergebnis.ereignisse.push('wandprall'); k.wechsle('benommen');
    }
  } else if (r.modus === 'benommen') {
    if (k.fertig) k.wechsle('scharren');
  }
}

const RAEUBER_SCHRITT = { derFlinke: schrittFlinker, derWerfer: schrittWerfer, derDicke: schrittDicker };

// Liefert den neuen Räuber, Ereignisse, neue Säcke und ob der Werfer seine Säcke eingesammelt hat.
function bewegeRaeuber(arena, r0, spieler) {
  const r = { ...r0, schutz: Math.max(0, r0.schutz - 1), rest: Math.max(0, r0.rest - 1) };
  const ergebnis = { r, ereignisse: [], saecke: [], saeckeWeg: false };
  const ziel = mitteX(spieler);
  // Ein Moduswechsel ersetzt den Räuber im Ergebnis (mit allem, was bis dahin an r geändert wurde).
  const wechsle = (modus) => { const w = setzeModus(r, modus, ziel); ergebnis.r = w.r; ergebnis.ereignisse.push(...w.ereignisse); };
  const k = { fertig: r0.rest === 1, ziel, spieler, boden: arena.boden - r.h, ergebnis, wechsle };
  RAEUBER_SCHRITT[r.art](arena, r, k);
  return ergebnis;
}

// ---------- Taler aus dem Beutesack ----------
function beuteTaler(arena, r, schonAusgegeben) {
  const anzahl = Math.min(BOSS_TALER_PRO_TREFFER, BOSS_TALER_MAX - schonAusgegeben);
  const taler = [];
  for (let i = 0; i < anzahl; i++) {
    const mx = Math.max(TALER_RADIUS, Math.min(arena.breite - TALER_RADIUS, mitteX(r) + (i - 2) * BOSS_TALER_ABSTAND));
    taler.push({ x: mx - TALER_RADIUS, y: arena.boden - 2 * TALER_RADIUS - BOSS_TALER_SCHWEBE, b: 2 * TALER_RADIUS, h: 2 * TALER_RADIUS, genommen: false });
  }
  return taler;
}

// ---------- ein Schritt des Kampfes ----------
export function bossSchritt(zustand, eingabe) {
  if (zustand.ausgang) return { ...zustand, ereignisse: [] };
  const arena = zustand.quelle;
  const kern = schritt(zustand, eingabe); // Laufen, Springen, Taler, Stolpern, Schutzzeit
  if (kern.ausgang) return kern;
  let { stufe, rest, phase, raeuber, besiegt, treffer, saecke, talerAusgegeben } = zustand.boss;
  treffer = [...treffer];
  let { spieler, leben, schutz, taler } = kern;
  let ausgang = null;
  const ereignisse = [...kern.ereignisse];

  if (stufe === 'intro' || stufe === 'pause') {
    rest -= 1;
    if (rest <= 0 && stufe === 'intro') {
      const w = aufstellen(arena, RAEUBER_FOLGE[0], mitteX(spieler)); raeuber = w.r; ereignisse.push(...w.ereignisse); stufe = 'kampf';
    } else if (rest <= 0 && phase + 1 < RAEUBER_FOLGE.length) {
      phase += 1;
      const w = aufstellen(arena, RAEUBER_FOLGE[phase], mitteX(spieler)); raeuber = w.r; ereignisse.push('phase', ...w.ereignisse); stufe = 'kampf';
    } else if (rest <= 0) {
      stufe = 'sieg'; ausgang = 'sieg'; ereignisse.push('sieg');
    }
  } else if (stufe === 'kampf') {
    const lauf = bewegeRaeuber(arena, raeuber, spieler);
    raeuber = lauf.r; ereignisse.push(...lauf.ereignisse);
    saecke = saecke.map((s) => bewegeSack(arena, s)).filter(Boolean);
    if (lauf.saeckeWeg) saecke = [];
    saecke = [...saecke, ...lauf.saecke];

    const trifftEnte = () => { // Ente verliert ein Leben, 2 s Schutz, kleiner Hüpfer
      leben -= 1; schutz = SCHUTZZEIT; ereignisse.push('treffer');
      spieler = { ...spieler, vy: -BOSS_RUECKSTOSS, amBoden: false };
    };
    // Berührung mit dem Räuber: von oben = Abprall (Treffer nur im Verwundbarkeitsfenster), sonst Schaden.
    if (ueberlappt(spieler, raeuber)) {
      const vonOben = spieler.vy > 0 && spieler.y + spieler.h - spieler.vy * dt <= raeuber.y + DRAUFSPRING_TOLERANZ;
      if (vonOben) {
        spieler = { ...spieler, vy: -ABPRALL_KRAFT, amBoden: false };
        if (istVerwundbar(raeuber)) {
          treffer[phase] += 1; ereignisse.push('raeuberTreffer');
          const neu = beuteTaler(arena, raeuber, talerAusgegeben);
          taler = [...taler, ...neu]; talerAusgegeben += neu.length;
          if (treffer[phase] >= RAEUBER_TREFFER) {
            besiegt = [...besiegt, raeuber.art]; raeuber = null; saecke = [];
            stufe = 'pause'; rest = inSchritten(BOSS_PAUSE); ereignisse.push('raeuberBesiegt');
          } else raeuber = nachTreffer(arena, raeuber, mitteX(spieler));
        }
      } else if (raeuber.schutz === 0 && schutz <= 0) trifftEnte();
    }
    if (schutz <= 0) { // Säcke (fliegend oder liegend) verletzen die Ente und verschwinden dabei
      const getroffen = saecke.find((s) => ueberlappt(spieler, s));
      if (getroffen) { saecke = saecke.filter((s) => s !== getroffen); trifftEnte(); }
    }
  }

  if (leben <= 0) { ausgang = 'verloren'; ereignisse.push('verloren'); }
  return {
    ...kern, spieler, leben, schutz, taler, ausgang, ereignisse,
    boss: { stufe, rest, phase, raeuber, besiegt, treffer, saecke, talerAusgegeben },
  };
}
