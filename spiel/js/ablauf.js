// Ablauf: Bildschirmabfolge des Kapitels, reine Logik ohne DOM.
// Figurenwahl -> Level n -> Levelziel -> Figurenwahl n+1 (nach dem letzten Level: Figurenwahl
// für den Bosskampf -> Bosskampf (boss.js) -> Siegbildschirm). Den Bosskampf erkennt man an
// levelNr >= kapitel.length; er läuft auf dem Bildschirm 'level'.
// Trifft die Figur den Erfinder, pausiert das Level ('gadget') bis ein Gadget gewählt ist.
// Pause von außen (Handy im Hochformat, setzePause): solange a.pausiert gilt, ändert sich nichts.
// Alle Leben weg -> Figurenwahl desselben Levels. Das Level selbst rechnet kern.js.

import { neuesSpiel, schritt, SCHRITT_DAUER, restSekunden, waehleGadget, wirksameQuellen } from './kern.js';
import { neuerBosskampf, bossSchritt } from './boss.js';
import { BOSS_ARENA } from './level.js';
import { RAEUBER_FOLGE, START_LEBEN, FIGUREN_WAHL, ERSTE_FIGUR, GADGET_WAHL, GADGET_DAUER } from './konfig.js';

export const KEINE_MENUEEINGABE = Object.freeze({
  auswahlLinks: false, auswahlRechts: false, bestaetigen: false, karte: null, zumStart: false,
});

export const RAEUBER_NAMEN = Object.freeze({ derFlinke: 'der Flinke', derWerfer: 'der Werfer', derDicke: 'der Dicke' });

export const imBoss = (a) => a.levelNr >= a.kapitel.length;

// Ansage mitten im Kampf (sichtbarer Text, deutsch) oder null.
function bossAnsage(boss) {
  if (boss.stufe === 'intro') return 'Die Räuberbande!';
  if (boss.stufe !== 'pause') return null;
  const naechster = RAEUBER_FOLGE[boss.phase + 1];
  return naechster ? `Jetzt kommt ${RAEUBER_NAMEN[naechster]}!` : 'Die Bande ist besiegt!';
}

// Karten der Figurenwahl: Name und kurze Regel (sichtbarer Text, deutsch).
export const FIGUREN_KARTEN = Object.freeze({
  reicherErpel: { name: 'Reicher Erpel', regel: 'Läuft und springt normal.' },
  hitzkopf: {
    name: 'Hitzkopf',
    regel: 'Stolpert über Steine. 3× gestolpert = 10 s Wut: höher, schneller, aber keine Taler.',
  },
});

// Karten der Gadget-Auswahl beim Erfinder: Name und kurze Wirkung (sichtbarer Text, deutsch).
export const GADGET_KARTEN = Object.freeze({
  supersprung: { name: 'Supersprung-Stiefel', regel: 'Höher springen.' },
  turbo: { name: 'Turbo-Stiefel', regel: 'Schneller laufen.' },
  jetpack: { name: 'Jetpack', regel: 'Sprung halten = fliegen.' },
});
export const GADGET_ANZEIGE = Object.freeze({ supersprung: 'SPRUNG+', turbo: 'TURBO', jetpack: 'JETPACK' });

const ANFANG = Object.freeze({ talerDauerhaft: 0, schwellen: 0 });

// Zahlen für die kleine Anzeige (Herzen, Taler, Stolperzähler, Wut) auf Figurenwahl und im Level.
function mitAnzeige(a) {
  const spiel = a.spiel;
  return {
    ...a,
    leben: spiel ? spiel.leben : START_LEBEN,
    stolpern: spiel && spiel.figur === 'hitzkopf' ? spiel.stolpern : null, // null = kein Zähler
    wutSekunden: spiel ? restSekunden(spiel.wut) : 0,
    rufBereit: spiel ? spiel.ruf > 0 : false,
    truppSekunden: spiel ? restSekunden(spiel.trupp) : 0,
    gadgetArt: spiel?.gadget ? spiel.gadget.art : null,
    gadgetSekunden: spiel?.gadget ? restSekunden(spiel.gadget.rest) : 0,
    gadgetAnteil: spiel?.gadget ? spiel.gadget.rest * SCHRITT_DAUER / GADGET_DAUER[spiel.gadget.art] : 0,
    quellen: spiel ? wirksameQuellen(spiel) : { sprung: null, tempo: null },
    raeuberTreffer: spiel?.boss ? spiel.boss.treffer : null, // Treffer je Räuber, null = kein Bosskampf
    ansage: spiel?.boss ? bossAnsage(spiel.boss) : null,
    taler: spiel ? spiel.talerDauerhaft + spiel.talerLevel : a.bildschirm === 'sieg' ? a.siegTaler : a.uebernahme.talerDauerhaft,
  };
}

export function neuerAblauf(kapitel) {
  return mitAnzeige({
    kapitel, levelNr: 0, bildschirm: 'wahl', auswahl: ERSTE_FIGUR, figur: null, gadgetAuswahl: GADGET_WAHL[0],
    uebernahme: ANFANG, spiel: null, siegTaler: 0, ereignisse: [], pausiert: false,
  });
}

function waehle(a, menue) {
  let nr = FIGUREN_WAHL.indexOf(a.auswahl);
  if (menue.auswahlLinks) nr -= 1;
  if (menue.auswahlRechts) nr += 1;
  if (menue.karte && FIGUREN_WAHL.includes(menue.karte)) nr = FIGUREN_WAHL.indexOf(menue.karte);
  nr = Math.max(0, Math.min(FIGUREN_WAHL.length - 1, nr));
  return { ...a, auswahl: FIGUREN_WAHL[nr] };
}

function startLevel(a) {
  const boss = imBoss(a);
  return {
    ...a, bildschirm: 'level', figur: a.auswahl,
    spiel: boss ? neuerBosskampf(BOSS_ARENA, a.uebernahme, a.auswahl) : neuesSpiel(a.kapitel[a.levelNr], a.uebernahme, a.auswahl),
    ereignisse: [boss ? 'bossStart' : 'levelStart'],
  };
}

// Das Level ist zu Ende: zurück zur Figurenwahl (gleiches Level, auch im Bosskampf: von vorn),
// weiter zum nächsten Level bzw. zum Bosskampf, oder nach dem Sieg der Siegbildschirm.
function levelEnde(a) {
  const { spiel } = a;
  if (spiel.ausgang === 'verloren') {
    const uebernahme = { talerDauerhaft: spiel.talerDauerhaft, schwellen: spiel.schwellen };
    return { ...a, bildschirm: 'wahl', auswahl: a.figur, uebernahme, spiel: null };
  }
  if (imBoss(a)) { // Sieg: die Übernahme bleibt vor dem Kampf, damit „Bosskampf nochmal“ keine Taler anhäuft
    return { ...a, bildschirm: 'sieg', siegTaler: spiel.talerDauerhaft + spiel.talerLevel, auswahl: a.figur, spiel: null };
  }
  const uebernahme = { talerDauerhaft: spiel.talerDauerhaft + spiel.talerLevel, schwellen: spiel.schwellen };
  return { ...a, bildschirm: 'wahl', levelNr: a.levelNr + 1, auswahl: a.figur, uebernahme, spiel: null };
}

// Gadget-Fenster: Antippen einer Karte wählt sofort, ←/→ bewegt den Rahmen, Enter wählt.
function gadgetSchritt(a, menue) {
  let nr = GADGET_WAHL.indexOf(a.gadgetAuswahl);
  if (menue.auswahlLinks) nr -= 1;
  if (menue.auswahlRechts) nr += 1;
  nr = Math.max(0, Math.min(GADGET_WAHL.length - 1, nr));
  const art = GADGET_WAHL.includes(menue.karte) ? menue.karte : menue.bestaetigen ? GADGET_WAHL[nr] : null;
  if (!art) return mitAnzeige({ ...a, gadgetAuswahl: GADGET_WAHL[nr], ereignisse: [] });
  const spiel = waehleGadget(a.spiel, art);
  return mitAnzeige({ ...a, bildschirm: 'level', gadgetAuswahl: art, spiel, ereignisse: spiel.ereignisse });
}

export const setzePause = (a, pausiert) => ({ ...a, pausiert, ereignisse: [] });

export function ablaufSchritt(a, eingabe, menue = KEINE_MENUEEINGABE) {
  if (a.pausiert) return { ...a, ereignisse: [] };
  if (a.bildschirm === 'gadget') return gadgetSchritt(a, menue);
  if (a.bildschirm === 'wahl') {
    const b = waehle(a, menue);
    return mitAnzeige(menue.bestaetigen ? startLevel(b) : { ...b, ereignisse: [] });
  }
  if (a.bildschirm === 'sieg') {
    // Kapitel geschafft: „Zum Start“ beginnt von vorn, Enter/„Bosskampf nochmal“ wählt die Figur für den Boss.
    if (menue.zumStart) return mitAnzeige({ ...neuerAblauf(a.kapitel), ereignisse: ['neuesKapitel'] });
    return mitAnzeige(menue.bestaetigen ? { ...a, bildschirm: 'wahl', ereignisse: [] } : { ...a, ereignisse: [] });
  }
  const spiel = (imBoss(a) ? bossSchritt : schritt)(a.spiel, eingabe);
  const b = { ...a, spiel, ereignisse: spiel.ereignisse };
  if (spiel.ausgang) return mitAnzeige(levelEnde(b));
  return mitAnzeige(spiel.erfinderOffen ? { ...b, bildschirm: 'gadget', gadgetAuswahl: GADGET_WAHL[0] } : b);
}
