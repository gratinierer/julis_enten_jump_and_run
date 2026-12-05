// Ablauf: Bildschirmabfolge des Kapitels, reine Logik ohne DOM.
// Figurenwahl -> Level n -> Levelziel -> Figurenwahl n+1 (nach dem letzten Level: Kapitelende).
// Alle Leben weg -> Figurenwahl desselben Levels. Das Level selbst rechnet kern.js.

import { neuesSpiel, schritt, restSekunden } from './kern.js';
import { START_LEBEN, FIGUREN_WAHL, ERSTE_FIGUR } from './konfig.js';

export const KEINE_MENUEEINGABE = Object.freeze({
  auswahlLinks: false, auswahlRechts: false, bestaetigen: false, karte: null,
});

// Karten der Figurenwahl: Name und kurze Regel (sichtbarer Text, deutsch).
export const FIGUREN_KARTEN = Object.freeze({
  reicherErpel: { name: 'Reicher Erpel', regel: 'Läuft und springt normal.' },
  hitzkopf: {
    name: 'Hitzkopf',
    regel: 'Stolpert über Steine. 3× gestolpert = 10 s Wut: höher, schneller, aber keine Taler.',
  },
});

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
    taler: spiel ? spiel.talerDauerhaft + spiel.talerLevel : a.uebernahme.talerDauerhaft,
  };
}

export function neuerAblauf(kapitel) {
  return mitAnzeige({
    kapitel, levelNr: 0, bildschirm: 'wahl', auswahl: ERSTE_FIGUR, figur: null,
    uebernahme: ANFANG, spiel: null, ereignisse: [],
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
  return {
    ...a, bildschirm: 'level', figur: a.auswahl,
    spiel: neuesSpiel(a.kapitel[a.levelNr], a.uebernahme, a.auswahl), ereignisse: ['levelStart'],
  };
}

// Das Level ist zu Ende: zurück zur Figurenwahl (gleiches Level) oder weiter zum nächsten.
function levelEnde(a) {
  const { spiel } = a;
  if (spiel.ausgang === 'verloren') {
    const uebernahme = { talerDauerhaft: spiel.talerDauerhaft, schwellen: spiel.schwellen };
    return { ...a, bildschirm: 'wahl', auswahl: a.figur, uebernahme, spiel: null };
  }
  const uebernahme = { talerDauerhaft: spiel.talerDauerhaft + spiel.talerLevel, schwellen: spiel.schwellen };
  const levelNr = a.levelNr + 1;
  const bildschirm = levelNr < a.kapitel.length ? 'wahl' : 'ende';
  return { ...a, bildschirm, levelNr, auswahl: a.figur, uebernahme, spiel: null };
}

export function ablaufSchritt(a, eingabe, menue = KEINE_MENUEEINGABE) {
  if (a.bildschirm === 'wahl') {
    const b = waehle(a, menue);
    return mitAnzeige(menue.bestaetigen ? startLevel(b) : { ...b, ereignisse: [] });
  }
  if (a.bildschirm === 'ende') {
    // Kapitel geschafft: Enter/LOS! beginnt von vorn.
    return mitAnzeige(menue.bestaetigen ? { ...neuerAblauf(a.kapitel), ereignisse: ['neuesKapitel'] } : { ...a, ereignisse: [] });
  }
  const spiel = schritt(a.spiel, eingabe);
  const b = { ...a, spiel, ereignisse: spiel.ereignisse };
  return mitAnzeige(spiel.ausgang ? levelEnde(b) : b);
}
