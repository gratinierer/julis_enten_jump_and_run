// Start: verbindet Kern, Level, Eingabe und Renderer; Schleife mit festem 60-Hz-Takt.
import { neuesSpiel, SCHRITT_DAUER } from './kern.js';
import { KAPITEL } from './level.js';
import { neuerAblauf, ablaufSchritt, FIGUREN_KARTEN, KEINE_MENUEEINGABE } from './ablauf.js';
import { FIGUREN_WAHL, STOLPER_BIS_WUT, WUT_DAUER, WUT_WARNUNG, TRUPP_DAUER, TRUPP_WARNUNG } from './konfig.js';
import { drawFigur } from './figuren.js';
import { erstelleEingabe } from './eingabe.js';
import { zeichne } from './renderer.js';

const leinwand = document.getElementById('leinwand');
const ctx = leinwand.getContext('2d');
const eingabe = erstelleEingabe(window, document.querySelectorAll('.knopf'));
const lebenAnzeige = document.getElementById('leben');
let ablauf = neuerAblauf(KAPITEL);
let vorschau = neuesSpiel(KAPITEL[0]); // Hintergrund der Figurenwahl
let menueEingabe = { ...KEINE_MENUEEINGABE }; // einmalige Menü-Eingaben bis zum nächsten Schritt
const talerAnzeige = document.getElementById('taler');
let angezeigteLeben = -1;
let angezeigteTaler = -1;

// Herzen oben links (DOM, damit die Safe-Area per CSS gilt); nur bei Änderung neu aufbauen.
function zeigeLeben(leben) {
  if (leben === angezeigteLeben) return;
  angezeigteLeben = leben;
  lebenAnzeige.textContent = '♥'.repeat(leben);
  lebenAnzeige.setAttribute('aria-label', `Leben: ${leben}`);
}

// Talerstand oben links neben den Herzen; ebenfalls nur bei Änderung.
function zeigeTaler(stand) {
  if (stand === angezeigteTaler) return;
  angezeigteTaler = stand;
  talerAnzeige.textContent = `● ${stand}`;
  talerAnzeige.setAttribute('aria-label', `Taler: ${stand}`);
}

// Stolperzähler (nur Hitzkopf): ●●○ je nach Stand, null blendet ihn aus.
const stolpernAnzeige = document.getElementById('stolpern');
function zeigeStolpern(zaehler) {
  stolpernAnzeige.hidden = zaehler === null;
  if (zaehler === null) return;
  const text = `Stolpern ${'●'.repeat(zaehler)}${'○'.repeat(Math.max(0, STOLPER_BIS_WUT - zaehler))}`;
  if (stolpernAnzeige.textContent === text) return;
  stolpernAnzeige.textContent = text;
  stolpernAnzeige.setAttribute('aria-label', text);
}

// WUT-Balken rechts oben mit Sekunden (letzte Sekunden blinkend), roter Rand und grauer Talerzähler.
const wutAnzeige = document.getElementById('wut');
const wutText = document.getElementById('wut-text');
const wutFuellung = document.getElementById('wut-fuellung');
const wutRand = document.getElementById('wutrand');
function zeigeWut(sekunden, anteil) {
  const an = sekunden > 0;
  wutAnzeige.hidden = !an; wutRand.hidden = !an;
  talerAnzeige.classList.toggle('grau', an);
  if (!an) return;
  wutText.textContent = `WUT ${sekunden} s`;
  wutFuellung.style.width = `${Math.round(anteil * 100)}%`;
  wutAnzeige.classList.toggle('blinkt', sekunden <= WUT_WARNUNG);
}

// TRUPP-Balken unter dem WUT-Balken (letzte Sekunden blinkend) und der RUF-Knopf:
// grau ohne Ruf, leuchtend mit Ruf, Ring mit Restzeit solange der Trupp sammelt.
const truppAnzeige = document.getElementById('trupp');
const truppText = document.getElementById('trupp-text');
const truppFuellung = document.getElementById('trupp-fuellung');
const rufKnopf = document.querySelector('.knopf[data-taste=ruf]');
function zeigeTrupp(sekunden, anteil, rufBereit) {
  const an = sekunden > 0;
  truppAnzeige.hidden = !an;
  rufKnopf.classList.toggle('bereit', rufBereit && !an);
  rufKnopf.classList.toggle('laeuft', an);
  rufKnopf.style.setProperty('--anteil', anteil.toFixed(3));
  if (!an) return;
  truppText.textContent = `TRUPP ${sekunden} s`;
  truppFuellung.style.width = `${Math.round(anteil * 100)}%`;
  truppAnzeige.classList.toggle('blinkt', sekunden <= TRUPP_WARNUNG);
}

// Figurenwahl und Kapitelende: DOM über dem Canvas, Texte nur per textContent.
const menue = document.getElementById('menue');
const menueTitel = document.getElementById('menue-titel');
const karten = document.getElementById('karten');
const losKnopf = document.getElementById('los');
const kartenEl = new Map();
for (const id of FIGUREN_WAHL) {
  const el = document.createElement('div');
  el.className = 'karte';
  const bild = document.createElement('canvas');
  bild.width = 96; bild.height = 96;
  drawFigur(bild.getContext('2d'), id, 48, 92, 84, { t: 0, walk: false, face: 1, angry: false });
  const name = document.createElement('div');
  name.className = 'name'; name.textContent = FIGUREN_KARTEN[id].name;
  const regel = document.createElement('div');
  regel.className = 'regel'; regel.textContent = FIGUREN_KARTEN[id].regel;
  el.append(bild, name, regel);
  el.addEventListener('pointerdown', () => { menueEingabe.karte = id; });
  karten.append(el);
  kartenEl.set(id, el);
}

// Hier startet später die Audio-Wiedergabe (Ticket 15) und der Vollbildmodus (Ticket 16):
// „LOS!“ ist die Nutzergeste, die Browser dafür verlangen.
function beiLosGeste() {}

losKnopf.addEventListener('click', () => { beiLosGeste(); menueEingabe.bestaetigen = true; });
window.addEventListener('keydown', (e) => {
  if (ablauf.bildschirm === 'level' || e.repeat) return;
  if (e.key === 'ArrowLeft') menueEingabe.auswahlLinks = true;
  else if (e.key === 'ArrowRight') menueEingabe.auswahlRechts = true;
  else if (e.key === 'Enter') { beiLosGeste(); menueEingabe.bestaetigen = true; }
  else return;
  e.preventDefault();
});

let angezeigterBildschirm = null;
function zeigeMenue() {
  const { bildschirm, levelNr } = ablauf;
  document.body.dataset.bildschirm = bildschirm;
  menue.hidden = bildschirm === 'level';
  if (bildschirm !== angezeigterBildschirm) {
    angezeigterBildschirm = bildschirm;
    const ende = bildschirm === 'ende';
    menueTitel.textContent = ende ? 'Geschafft! Das Kapitel ist zu Ende.' : `Level ${levelNr + 1} – Wähle deine Figur`;
    karten.hidden = ende;
    losKnopf.textContent = ende ? 'Nochmal' : 'LOS!';
    if (!ende) vorschau = neuesSpiel(KAPITEL[levelNr]);
  }
  for (const [id, el] of kartenEl) el.classList.toggle('gewaehlt', id === ablauf.auswahl);
}

function anpassen() {
  const { breite, hoehe } = vorschau.ansicht;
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
  while (rest >= SCHRITT_DAUER) {
    const vorher = ablauf.bildschirm;
    ablauf = ablaufSchritt(ablauf, eingabe, menueEingabe);
    menueEingabe = { ...KEINE_MENUEEINGABE };
    rest -= SCHRITT_DAUER;
    if (ablauf.bildschirm !== vorher) break; // Bildschirmwechsel zuerst anzeigen
  }
  zeigeMenue();
  zeigeLeben(ablauf.leben);
  zeigeTaler(ablauf.taler);
  zeigeStolpern(ablauf.stolpern);
  zeigeWut(ablauf.wutSekunden, ablauf.spiel ? ablauf.spiel.wut * SCHRITT_DAUER / WUT_DAUER : 0);
  zeigeTrupp(ablauf.truppSekunden, ablauf.spiel ? ablauf.spiel.trupp * SCHRITT_DAUER / TRUPP_DAUER : 0, ablauf.rufBereit);
  zeichne(ctx, ablauf.spiel ?? vorschau, jetzt / 1000, ablauf.figur ?? ablauf.auswahl);
  requestAnimationFrame(bild);
}
requestAnimationFrame(bild);
