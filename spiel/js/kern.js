// Spielkern: reine Logik ohne DOM, Canvas oder Audio.
// schritt(zustand, eingabe) rechnet einen festen Schritt von 1/60 s und
// liefert einen neuen Zustand; der alte bleibt unverändert.

import {
  SCHRITT_DAUER, ANSICHT, ENTE, SCHWERKRAFT, LAUFTEMPO, SPRUNGKRAFT, MAX_FALLTEMPO,
  KOJOTENZEIT, ABGRUND_TIEFE, KAMERA_VORSPRUNG, KAMERA_FOLGE,
  START_LEBEN, TALER_RADIUS, TALER_SCHWELLE, SCHUTZZEIT, RENNSCHNECKE, ABPRALL_KRAFT, DRAUFSPRING_TOLERANZ,
  STOLPER_BIS_WUT, STOLPER_HALT, WUT_DAUER, KEINE_WIRKUNG, WUT_WIRKUNG,
  TRUPP_DAUER, TRUPP_RADIUS_FIGUREN, NEFFEN_BREITE, NEFFEN_HOEHE,
  GADGET_DAUER, GADGET_WIRKUNG, JETPACK_SCHUB, JETPACK_STEIGTEMPO, ERFINDER_BREITE, ERFINDER_HOEHE,
} from './konfig.js';

export { SCHRITT_DAUER, ANSICHT };
export const KEINE_EINGABE = Object.freeze({ links: false, rechts: false, springen: false, ruf: false });

// Gemeinsame Hilfen (auch für boss.js): Rechtecke überlappen sich; waagrechte Mitte eines Rechtecks.
export const ueberlappt = (a, b) =>
  a.x < b.x + b.b && a.x + a.b > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
export const mitteX = (o) => o.x + o.b / 2;

export const inSchritten = (sekunden) => Math.round(sekunden / SCHRITT_DAUER);
// Restzeit in ganzen Sekunden für die Anzeige (aufgerundet).
export const restSekunden = (schritte) => Math.max(0, Math.ceil(schritte * SCHRITT_DAUER - 1e-9));

// Wirkungen auf Sprung und Tempo: pro Wert gilt der stärkste (Wut und Gadgets addieren sich nicht).
export function wirksameFaktoren(wirkungen) {
  return wirkungen.reduce((m, w) => ({
    sprung: Math.max(m.sprung, w.sprung), tempo: Math.max(m.tempo, w.tempo),
  }), KEINE_WIRKUNG);
}

// Alle gerade aktiven Wirkungen der Figur: Wut und das gewählte Gadget.
const aktiveWirkungen = (zustand) => [
  ...(zustand.wut > 0 ? [WUT_WIRKUNG] : []),
  ...(zustand.gadget ? [GADGET_WIRKUNG[zustand.gadget.art]] : []),
];

// Für die Anzeige: woher kommt der gerade geltende Wert je Eigenschaft ('wut', 'gadget' oder null)?
export function wirksameQuellen(zustand) {
  const wut = zustand.wut > 0 ? WUT_WIRKUNG : KEINE_WIRKUNG;
  const gadget = zustand.gadget ? GADGET_WIRKUNG[zustand.gadget.art] : KEINE_WIRKUNG;
  const quelle = (wert) => {
    if (gadget[wert] > 1 && gadget[wert] >= wut[wert]) return 'gadget';
    return wut[wert] > 1 ? 'wut' : null;
  };
  return { sprung: quelle('sprung'), tempo: quelle('tempo') };
}

// Der Jetpack fliegt, solange das Gadget läuft und Sprung gehalten wird.
const jetpackAktiv = (zustand) => zustand.gadget?.art === 'jetpack';

// Der Spieler hat im Erfinder-Fenster ein Gadget gewählt: das Spiel läuft weiter.
export function waehleGadget(zustand, art) {
  if (!zustand.erfinderOffen || !(art in GADGET_DAUER)) return zustand;
  return { ...zustand, erfinderOffen: false, gadget: { art, rest: inSchritten(GADGET_DAUER[art]) }, ereignisse: ['gadgetGewaehlt'] };
}

// Wer Taler einsammelt: die Figur (nicht in der Wut) und der Trupp (auch in der Wut).
// Ein Sammler ist eine Funktion: erreicht er diesen Taler?
function talerSammler(zustand, spieler) {
  const sammler = zustand.wut > 0 ? [] : [(t) => ueberlappt(spieler, t)];
  if (zustand.trupp > 0) {
    const umkreis = TRUPP_RADIUS_FIGUREN * ENTE.hoehe;
    const mx = mitteX(spieler);
    const my = spieler.y + spieler.h / 2;
    sammler.push((t) => Math.hypot(mitteX(t) - mx, t.y + t.h / 2 - my) <= umkreis);
  }
  return sammler;
}

// Nimmt alle Taler, die ein Sammler erreicht; liefert die neue Liste und die Zahl neuer Taler.
function sammleTaler(taler, sammler) {
  let anzahl = 0;
  const neu = taler.map((t) => {
    if (t.genommen || !sammler.some((erreicht) => erreicht(t))) return t;
    anzahl += 1;
    return { ...t, genommen: true };
  });
  return { taler: neu, anzahl };
}

// uebernahme: was ein Neustart behält, nämlich Taler früherer Level und schon vergebene Schwellen.
export function neuesSpiel(level, uebernahme = { talerDauerhaft: 0, schwellen: 0 }, figur = 'reicherErpel') {
  const taler = (level.taler ?? []).map(([x, y]) => ({
    x: x - TALER_RADIUS, y: y - TALER_RADIUS, b: 2 * TALER_RADIUS, h: 2 * TALER_RADIUS, genommen: false,
  }));
  const feststoffe = level.feststoffe.map(([x, y, b, h]) => ({ x, y, b, h }));
  const gegner = (level.gegner ?? []).map((g) => ({
    art: g.art, x: g.x, y: g.y - RENNSCHNECKE.hoehe, b: RENNSCHNECKE.breite, h: RENNSCHNECKE.hoehe,
    links: g.links, rechts: g.rechts, richtung: 1, lebt: true,
  }));
  // wiederholbareSteine (Arena): ein Stein lässt wieder stolpern, sobald die Figur ihn verlassen hat.
  const stolpersteine = (level.stolpersteine ?? []).map(([x, y, b, h]) => ({ x, y, b, h, gestolpert: false, wiederholbar: level.wiederholbareSteine === true }));
  const neffen = level.neffen
    ? { x: level.neffen[0] - NEFFEN_BREITE / 2, y: level.neffen[1] - NEFFEN_HOEHE, b: NEFFEN_BREITE, h: NEFFEN_HOEHE, getroffen: false }
    : null;
  const erfinder = level.erfinder
    ? { x: level.erfinder[0] - ERFINDER_BREITE / 2, y: level.erfinder[1] - ERFINDER_HOEHE, b: ERFINDER_BREITE, h: ERFINDER_HOEHE, getroffen: false }
    : null;
  return {
    quelle: level,
    figur,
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
    stolpersteine, // sichtbare Steine am Boden; jeder lässt den Hitzkopf nur einmal stolpern
    stolpern: 0, // Stolperzähler (nur Hitzkopf)
    halt: 0, // verbleibende Schritte, in denen die Figur nach einem Stolperer steht
    wut: 0, // verbleibende Wut-Schritte (restSekunden für die Anzeige)
    ereignisse: [], // was in diesem Schritt geschah: 'sprung', 'stolpern', 'wut', 'wutEnde', 'rufErhalten', 'trupp', 'truppEnde', 'erfinder', 'gadgetGewaehlt', 'gadgetEnde', 'abgrund', 'treffer', 'besiegt', 'taler', 'extraleben', 'ziel', 'verloren'
    ziel: level.ziel ? { x: level.ziel[0], y: level.ziel[1], b: level.ziel[2], h: level.ziel[3] } : null,
    ausgang: null, // null = läuft; 'ziel' = Levelziel erreicht; 'verloren' = alle Leben weg (danach rechnet schritt nicht mehr)
    neffen, // feste Begegnung mit den drei Neffen (null = keine); gibt genau 1 Ruf
    ruf: 0, // verfügbare Pfadfinder-Rufe (0 oder 1)
    trupp: 0, // verbleibende Schritte, in denen der Trupp Taler sammelt
    rufGehalten: false, // Ruf-Taste im letzten Schritt gedrückt (Auslösung nur bei frischem Druck)
    erfinder, // feste Begegnung mit dem Erfinder (null = keiner); pausiert das Spiel genau einmal
    erfinderOffen: false, // true = Auswahlfenster offen, schritt rechnet nicht, bis waehleGadget aufgerufen wird
    gadget: null, // gewähltes Gadget { art, rest } mit Restschritten, oder null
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

// ---------- Teilschritte von schritt ----------
// Jeder Teilschritt bekommt den alten Zustand und das, was vorher schon berechnet wurde,
// und liefert nur die Felder, die er ändert. Ereignisse hängt er an die gemeinsame Liste.

// Laufen, Springen, Jetpack und Schwerkraft; danach Bewegung mit Zusammenstößen.
function bewegeSpieler(zustand, eingabe, faktor, ereignisse) {
  const dt = SCHRITT_DAUER;
  const { level } = zustand;
  const s = { ...zustand.spieler };
  const steht = zustand.halt > 0; // nach einem Stolperer kurz stehen
  const springen = eingabe.springen && !steht;
  s.vx = steht ? 0 : ((eingabe.rechts ? 1 : 0) - (eingabe.links ? 1 : 0)) * LAUFTEMPO * faktor.tempo;
  if (s.vx !== 0) s.blick = Math.sign(s.vx);

  s.luftzeit = s.amBoden ? 0 : s.luftzeit + dt;
  if (springen && !jetpackAktiv(zustand) && !s.sprungGehalten && s.luftzeit <= KOJOTENZEIT) {
    s.vy = -SPRUNGKRAFT * faktor.sprung;
    s.luftzeit = KOJOTENZEIT + 1; // kein zweiter Sprung
    ereignisse.push('sprung');
  }
  s.sprungGehalten = springen;
  if (jetpackAktiv(zustand) && springen) s.vy = Math.max(s.vy - JETPACK_SCHUB * dt, -JETPACK_STEIGTEMPO);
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
  return s;
}

// Abgrund und Rennschnecken: kosten Leben, geben Schutzzeit; Draufspringen besiegt die Schnecke.
// Ändert die Figur s (Rücksetzen, Abprall).
function gefahren(zustand, s, ereignisse) {
  let leben = zustand.leben;
  let schutz = Math.max(0, zustand.schutz - SCHRITT_DAUER);
  const sicher = s.amBoden ? sichereStelle(zustand.level, zustand.quelle, s.x) : zustand.sicher;

  if (s.y > zustand.level.hoehe + ABGRUND_TIEFE) { // in der Schutzzeit kostet ein Sturz kein Leben
    if (schutz <= 0) leben -= 1;
    ereignisse.push('abgrund');
    s.x = sicher[0]; s.y = sicher[1]; s.vx = 0; s.vy = 0; s.amBoden = false;
  }

  const gegner = bewegeGegner(zustand.gegner).map((g) => {
    if (!g.lebt || !ueberlappt(s, g)) return g;
    const vonOben = s.vy > 0 && s.y + s.h - s.vy * SCHRITT_DAUER <= g.y + DRAUFSPRING_TOLERANZ;
    if (vonOben) {
      s.vy = -ABPRALL_KRAFT; s.amBoden = false; ereignisse.push('besiegt');
      return { ...g, lebt: false };
    }
    if (schutz <= 0) { leben -= 1; schutz = SCHUTZZEIT; ereignisse.push('treffer'); }
    return g;
  });
  return { leben, schutz, sicher, gegner };
}

// Taler einsammeln; jede neue Hunderterschwelle des Gesamtstands gibt ein Extraleben.
function talerSchritt(zustand, s, leben, ereignisse) {
  const gesammelt = sammleTaler(zustand.taler, talerSammler(zustand, s));
  const talerLevel = zustand.talerLevel + gesammelt.anzahl;
  for (let i = 0; i < gesammelt.anzahl; i++) ereignisse.push('taler');
  let schwellen = zustand.schwellen;
  const erreicht = Math.floor((zustand.talerDauerhaft + talerLevel) / TALER_SCHWELLE);
  if (erreicht > schwellen) {
    leben += erreicht - schwellen; schwellen = erreicht; ereignisse.push('extraleben');
  }
  return { taler: gesammelt.taler, talerLevel, schwellen, leben };
}

// Neffen treffen gibt einen Ruf; frischer Druck auf RUF ruft den Trupp (nur ohne laufenden Trupp).
function rufSchritt(zustand, eingabe, s, ereignisse) {
  let { neffen, ruf, trupp } = zustand;
  if (neffen && !neffen.getroffen && ueberlappt(s, neffen)) {
    neffen = { ...neffen, getroffen: true }; ruf += 1; ereignisse.push('rufErhalten');
  }
  if (eingabe.ruf && !zustand.rufGehalten && ruf > 0 && trupp === 0) {
    ruf -= 1; trupp = inSchritten(TRUPP_DAUER); ereignisse.push('trupp');
  } else if (trupp > 0 && zustand.trupp > 0) { // Trupp läuft (nicht gerade neu gerufen)
    trupp -= 1;
    if (trupp === 0) ereignisse.push('truppEnde');
  }
  return { neffen, ruf, trupp, rufGehalten: eingabe.ruf };
}

// Hitzkopf: über einen Stolperstein laufen gibt einen Stolperer, der dritte löst die Wut aus.
function stolperSchritt(zustand, s, ereignisse) {
  let { stolpern, halt, wut } = zustand;
  halt = Math.max(0, halt - 1);
  const stolpersteine = zustand.stolpersteine.map((st) => {
    if (st.wiederholbar && st.gestolpert && !ueberlappt(s, st)) return { ...st, gestolpert: false };
    if (zustand.figur !== 'hitzkopf' || wut > 0 || st.gestolpert || !s.amBoden || !ueberlappt(s, st)) return st;
    stolpern += 1; halt = inSchritten(STOLPER_HALT); ereignisse.push('stolpern');
    if (stolpern >= STOLPER_BIS_WUT) { wut = inSchritten(WUT_DAUER); ereignisse.push('wut'); }
    return { ...st, gestolpert: true };
  });
  if (zustand.wut > 0 && wut === zustand.wut) { // Wut läuft (nicht gerade neu begonnen)
    wut -= 1;
    if (wut === 0) { stolpern = 0; ereignisse.push('wutEnde'); }
  }
  return { stolpersteine, stolpern, halt, wut };
}

// Erfinder treffen öffnet einmal die Gadget-Auswahl; das gewählte Gadget läuft ab.
function erfinderSchritt(zustand, s, ereignisse) {
  let { erfinder, erfinderOffen, gadget } = zustand;
  if (erfinder && !erfinder.getroffen && ueberlappt(s, erfinder)) {
    erfinder = { ...erfinder, getroffen: true }; erfinderOffen = true; ereignisse.push('erfinder');
  }
  if (gadget) {
    gadget = { ...gadget, rest: gadget.rest - 1 };
    if (gadget.rest <= 0) { gadget = null; ereignisse.push('gadgetEnde'); }
  }
  return { erfinder, erfinderOffen, gadget };
}

// Ausgang: alle Leben weg (der Ablauf geht zur Figurenwahl) oder Ziel erreicht.
function ausgangPruefen(zustand, s, leben, ereignisse) {
  if (leben <= 0) { ereignisse.push('verloren'); return 'verloren'; }
  if (zustand.ziel && ueberlappt(s, zustand.ziel)) { ereignisse.push('ziel'); return 'ziel'; }
  return null;
}

// Kamera: folgt mit Vorsprung, bleibt in den Levelgrenzen.
function kameraSchritt(zustand, s) {
  const { level, ansicht } = zustand;
  const ziel = s.x - ansicht.breite * KAMERA_VORSPRUNG;
  const kameraX = zustand.kamera.x + (ziel - zustand.kamera.x) * KAMERA_FOLGE;
  return { x: Math.max(0, Math.min(level.breite - ansicht.breite, kameraX)) };
}

export function schritt(zustand, eingabe) {
  if (zustand.ausgang || zustand.erfinderOffen) return { ...zustand, ereignisse: [] };
  const ereignisse = [];
  const faktor = wirksameFaktoren(aktiveWirkungen(zustand));
  const spieler = bewegeSpieler(zustand, eingabe, faktor, ereignisse);
  // Jeder Teilschritt liefert ein Bündel geänderter Felder (…Teil), die am Ende zusammenkommen.
  const gefahrenTeil = gefahren(zustand, spieler, ereignisse);
  const talerTeil = talerSchritt(zustand, spieler, gefahrenTeil.leben, ereignisse);
  const rufTeil = rufSchritt(zustand, eingabe, spieler, ereignisse);
  const stolperTeil = stolperSchritt(zustand, spieler, ereignisse);
  const erfinderTeil = erfinderSchritt(zustand, spieler, ereignisse);
  const ausgang = ausgangPruefen(zustand, spieler, talerTeil.leben, ereignisse);
  if (ausgang) erfinderTeil.gadget = null; // Gadgets verfallen am Levelende
  return {
    ...zustand, ...gefahrenTeil, ...talerTeil, ...rufTeil, ...stolperTeil, ...erfinderTeil,
    spieler, kamera: kameraSchritt(zustand, spieler), ausgang, ereignisse,
  };
}
