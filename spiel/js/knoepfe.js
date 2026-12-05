// Knopf-Layout: Größe und Lage der Touch-Knöpfe aus der Bildschirmgröße (ohne DOM, testbar).
// Maße in CSS-Pixeln, Abstände vom sicheren Rand (Safe-Area kommt im CSS dazu).
import { KNOPF_RAND, KNOPF_ABSTAND, KNOPF_MAX, KNOPF_PFEIL, KNOPF_SPRUNG, KNOPF_RUF, KNOPF_RUF_HOEHE } from './konfig.js';

const groesse = (art, hoehe) => Math.round(Math.min(KNOPF_MAX, Math.max(art.min, art.anteil * hoehe)));

export function knopfLayout(hoehe) {
  const pfeil = groesse(KNOPF_PFEIL, hoehe);
  const sprung = groesse(KNOPF_SPRUNG, hoehe);
  const ruf = groesse(KNOPF_RUF, hoehe);
  return {
    links: { groesse: pfeil, links: KNOPF_RAND, unten: KNOPF_RAND },
    rechts: { groesse: pfeil, links: KNOPF_RAND + pfeil + KNOPF_ABSTAND, unten: KNOPF_RAND },
    springen: { groesse: sprung, rechts: KNOPF_RAND, unten: KNOPF_RAND },
    ruf: { groesse: ruf, rechts: KNOPF_RAND + sprung + KNOPF_ABSTAND, unten: KNOPF_RAND + Math.round(sprung * KNOPF_RUF_HOEHE) },
  };
}

// Anteil der Bildfläche (Kreise der vier Knöpfe), den die Knöpfe verdecken.
export function verdeckterAnteil(breite, hoehe) {
  const flaeche = Object.values(knopfLayout(hoehe)).reduce((summe, k) => summe + Math.PI * (k.groesse / 2) ** 2, 0);
  return flaeche / (breite * hoehe);
}
