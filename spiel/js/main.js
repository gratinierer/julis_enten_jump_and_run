// Start: verbindet Kern, Level, Eingabe und Renderer; Schleife mit festem 60-Hz-Takt.
import { neuesSpiel, schritt, SCHRITT_DAUER } from './kern.js';
import { TESTLEVEL } from './level.js';
import { erstelleEingabe } from './eingabe.js';
import { zeichne } from './renderer.js';

const leinwand = document.getElementById('leinwand');
const ctx = leinwand.getContext('2d');
const eingabe = erstelleEingabe(window, document.querySelectorAll('.knopf'));
const lebenAnzeige = document.getElementById('leben');
let zustand = neuesSpiel(TESTLEVEL);
let angezeigteLeben = -1;

// Herzen oben links (DOM, damit die Safe-Area per CSS gilt); nur bei Änderung neu aufbauen.
function zeigeLeben(leben) {
  if (leben === angezeigteLeben) return;
  angezeigteLeben = leben;
  lebenAnzeige.textContent = '♥'.repeat(leben);
  lebenAnzeige.setAttribute('aria-label', `Leben: ${leben}`);
}

function anpassen() {
  const { breite, hoehe } = zustand.ansicht;
  const dpr = window.devicePixelRatio || 1;
  const faktor = Math.min(window.innerWidth / breite, window.innerHeight / hoehe);
  leinwand.style.width = `${breite * faktor}px`;
  leinwand.style.height = `${hoehe * faktor}px`;
  leinwand.width = Math.round(breite * faktor * dpr);
  leinwand.height = Math.round(hoehe * faktor * dpr);
  ctx.setTransform(faktor * dpr, 0, 0, faktor * dpr, 0, 0);
}
window.addEventListener('resize', anpassen);
anpassen();

let letzte = performance.now();
let rest = 0;
function bild(jetzt) {
  rest += Math.min(0.1, (jetzt - letzte) / 1000);
  letzte = jetzt;
  while (rest >= SCHRITT_DAUER) { zustand = schritt(zustand, eingabe); rest -= SCHRITT_DAUER; }
  zeigeLeben(zustand.leben);
  zeichne(ctx, zustand, jetzt / 1000);
  requestAnimationFrame(bild);
}
requestAnimationFrame(bild);
