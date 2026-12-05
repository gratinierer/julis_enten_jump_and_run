// Start: verbindet Kern, Level, Eingabe und Renderer; Schleife mit festem 60-Hz-Takt.
import { neuesSpiel, SCHRITT_DAUER } from './kern.js';
import { KAPITEL, BOSS_ARENA } from './level.js';
import { neuerAblauf, ablaufSchritt, setzePause, imBoss, FIGUREN_KARTEN, GADGET_KARTEN, GADGET_ANZEIGE, KEINE_MENUEEINGABE } from './ablauf.js';
import { FIGUREN_WAHL, RAEUBER_TREFFER, STOLPER_BIS_WUT, WUT_DAUER, WUT_WARNUNG, TRUPP_DAUER, TRUPP_WARNUNG,
  GADGET_WAHL, GADGET_DAUER, GADGET_WARNUNG, JETPACK_HINWEIS_DAUER } from './konfig.js';
import { starteAudio, spielEreignisse } from './sound.js';
import { drawFigur } from './figuren.js';
import { erstelleEingabe } from './eingabe.js';
import { knopfLayout } from './knoepfe.js';
import { zeichne, zeichneSieg } from './renderer.js';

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
const QUELLEN_TEXT = { sprung: 'Sprung', tempo: 'Tempo' };
// Nennt die Eigenschaften, bei denen diese Quelle gerade gilt (nur wenn Wut und Gadget zusammen laufen).
const wirktBei = (quellen, quelle) =>
  Object.keys(QUELLEN_TEXT).filter((wert) => quellen[wert] === quelle).map((wert) => QUELLEN_TEXT[wert]).join(' + ');

// Füllt einen Zeitbalken (anteil 0..1) in Prozent seiner Breite.
const fuelleBalken = (fuellung, anteil) => { fuellung.style.width = `${Math.round(anteil * 100)}%`; };

function zeigeWut(sekunden, anteil, hervorhebung) {
  const an = sekunden > 0;
  wutAnzeige.hidden = !an; wutRand.hidden = !an;
  talerAnzeige.classList.toggle('grau', an);
  wutAnzeige.classList.toggle('wirksam', an && hervorhebung !== '');
  if (!an) return;
  wutText.textContent = `WUT ${sekunden} s${hervorhebung ? ` · ${hervorhebung}` : ''}`;
  fuelleBalken(wutFuellung, anteil);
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
  fuelleBalken(truppFuellung, anteil);
  truppAnzeige.classList.toggle('blinkt', sekunden <= TRUPP_WARNUNG);
}

// Gadget-Balken unter dem TRUPP-Balken (letzte Sekunden blinkend); der Sprungknopf wird beim
// Jetpack zu FLIEGEN mit Restzeit-Ring, der Hinweis dazu erscheint nur beim ersten Mal.
const gadgetAnzeige = document.getElementById('gadget');
const gadgetText = document.getElementById('gadget-text');
const gadgetFuellung = document.getElementById('gadget-fuellung');
const sprungKnopf = document.querySelector('.knopf[data-taste=springen]');
const hinweis = document.getElementById('hinweis');
let hinweisGezeigt = false;
let hinweisBis = 0;
function zeigeGadget(art, sekunden, anteil, hervorhebung) {
  const an = art !== null;
  gadgetAnzeige.hidden = !an;
  gadgetAnzeige.classList.toggle('wirksam', an && hervorhebung !== '');
  const fliegen = art === 'jetpack';
  sprungKnopf.classList.toggle('fliegen', fliegen);
  const beschriftung = fliegen ? 'FLIEGEN' : '▲';
  if (sprungKnopf.textContent !== beschriftung) sprungKnopf.textContent = beschriftung;
  sprungKnopf.style.setProperty('--anteil', anteil.toFixed(3));
  if (fliegen && !hinweisGezeigt) {
    hinweisGezeigt = true; hinweisBis = performance.now() + JETPACK_HINWEIS_DAUER * 1000;
    hinweis.textContent = 'Sprung halten zum Fliegen';
  }
  hinweis.hidden = !(performance.now() < hinweisBis && fliegen);
  if (!an) return;
  gadgetText.textContent = `${GADGET_ANZEIGE[art]} ${sekunden} s${hervorhebung ? ` · ${hervorhebung}` : ''}`;
  fuelleBalken(gadgetFuellung, anteil);
  gadgetAnzeige.classList.toggle('blinkt', sekunden <= GADGET_WARNUNG);
}

// Gadget-Fenster beim Erfinder: drei Karten, Antippen wählt sofort.
const gadgetFenster = document.getElementById('gadgetfenster');
const gadgetKartenEl = new Map();
for (const id of GADGET_WAHL) {
  const el = document.createElement('div');
  el.className = 'karte';
  const name = document.createElement('div');
  name.className = 'name'; name.textContent = GADGET_KARTEN[id].name;
  const regel = document.createElement('div');
  regel.className = 'regel'; regel.textContent = GADGET_KARTEN[id].regel;
  const dauer = document.createElement('div');
  dauer.className = 'dauer'; dauer.textContent = `${GADGET_DAUER[id]} s`;
  el.append(name, regel, dauer);
  el.addEventListener('pointerdown', () => { menueEingabe.karte = id; });
  document.getElementById('gadgetkarten').append(el);
  gadgetKartenEl.set(id, el);
}

// Trefferanzeige der Räuberbande (nur im Bosskampf): je Räuber zwei Kästchen, und die Ansage mitten im Kampf.
const raeuberAnzeige = document.getElementById('raeuber');
const ansageAnzeige = document.getElementById('ansage');
function zeigeRaeuber(treffer) {
  raeuberAnzeige.hidden = treffer === null;
  if (treffer === null) return;
  const text = `Räuber ${treffer.map((t) => '■'.repeat(t) + '□'.repeat(Math.max(0, RAEUBER_TREFFER - t))).join('  ')}`;
  if (raeuberAnzeige.textContent === text) return;
  raeuberAnzeige.textContent = text;
  raeuberAnzeige.setAttribute('aria-label', `Treffer an der Räuberbande: ${treffer.join(', ')} von je ${RAEUBER_TREFFER}`);
}
function zeigeAnsage(text) {
  ansageAnzeige.hidden = text === null;
  if (text !== null && ansageAnzeige.textContent !== text) ansageAnzeige.textContent = text;
}

// Figurenwahl und Siegbildschirm: DOM über dem Canvas, Texte nur per textContent.
const menue = document.getElementById('menue');
const menueTitel = document.getElementById('menue-titel');
const karten = document.getElementById('karten');
const losKnopf = document.getElementById('los');
const startKnopf = document.getElementById('zumstart');
const menueInfo = document.getElementById('menue-info');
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

// „LOS!“ ist die Nutzergeste, die Browser für Vollbild und Audio verlangen.
// Vollbild nur, wenn die API existiert (Android; iPhone hat sie nicht) und es noch nicht läuft.
function vollbild() {
  const wurzel = document.documentElement;
  if (!wurzel.requestFullscreen || document.fullscreenElement) return;
  try { wurzel.requestFullscreen({ navigationUI: 'hide' }).catch(() => {}); } catch { /* egal */ }
}
function beiLosGeste() {
  vollbild();
  starteAudio(); // Browser erlauben Ton erst nach der ersten Nutzergeste
}

losKnopf.addEventListener('click', () => { beiLosGeste(); menueEingabe.bestaetigen = true; });
startKnopf.addEventListener('click', () => { menueEingabe.zumStart = true; });
window.addEventListener('keydown', (e) => {
  if (ablauf.bildschirm === 'level' || e.repeat) return; // Enter im Level ist RUF (eingabe.js)
  if (e.key === 'ArrowLeft') menueEingabe.auswahlLinks = true;
  else if (e.key === 'ArrowRight') menueEingabe.auswahlRechts = true;
  else if (e.key === 'Enter') { beiLosGeste(); menueEingabe.bestaetigen = true; }
  else return;
  e.preventDefault();
});

let angezeigterBildschirm = null;
function zeigeMenue() {
  const { bildschirm, levelNr } = ablauf;
  const sieg = bildschirm === 'sieg';
  if (sieg) menueInfo.textContent = `Taler gesamt: ${ablauf.taler}`;
  document.body.dataset.bildschirm = bildschirm;
  menue.hidden = bildschirm === 'level' || bildschirm === 'gadget';
  gadgetFenster.hidden = bildschirm !== 'gadget';
  for (const [id, el] of gadgetKartenEl) el.classList.toggle('gewaehlt', id === ablauf.gadgetAuswahl);
  if (bildschirm !== angezeigterBildschirm) {
    angezeigterBildschirm = bildschirm;
    menueTitel.textContent = sieg ? 'Kapitel 1 geschafft!'
      : imBoss(ablauf) ? 'Bosskampf – Wähle deine Figur' : `Level ${levelNr + 1} – Wähle deine Figur`;
    karten.hidden = sieg;
    menueInfo.hidden = !sieg;
    startKnopf.hidden = !sieg;
    losKnopf.textContent = sieg ? 'Bosskampf nochmal' : 'LOS!';
    vorschau = neuesSpiel(imBoss(ablauf) ? BOSS_ARENA : KAPITEL[levelNr]);
  }
  for (const [id, el] of kartenEl) el.classList.toggle('gewaehlt', id === ablauf.auswahl);
}

// Knopfgrößen wachsen mit der Bildschirmhöhe; das CSS liest sie aus --k-<taste>-… (knoepfe.js).
function setzeKnoepfe() {
  const stil = document.documentElement.style;
  for (const [taste, k] of Object.entries(knopfLayout(window.innerHeight))) {
    for (const [name, wert] of Object.entries(k)) stil.setProperty(`--k-${taste}-${name}`, `${wert}px`);
  }
}

// Hochformat auf dem Handy: Hinweis „Bitte dreh dein Handy quer.“ (CSS) und das Spiel pausiert.
const hochformat = window.matchMedia('(orientation: portrait) and (pointer: coarse)');
const pauseUmschalten = () => { ablauf = setzePause(ablauf, hochformat.matches); };
hochformat.addEventListener('change', pauseUmschalten);
pauseUmschalten();

function anpassen() {
  setzeKnoepfe();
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
    spielEreignisse(ablauf.ereignisse);
    menueEingabe = { ...KEINE_MENUEEINGABE };
    rest -= SCHRITT_DAUER;
    if (ablauf.bildschirm !== vorher) break; // Bildschirmwechsel zuerst anzeigen
  }
  zeigeMenue();
  zeigeLeben(ablauf.leben);
  zeigeTaler(ablauf.taler);
  zeigeStolpern(ablauf.stolpern);
  zeigeRaeuber(ablauf.raeuberTreffer);
  zeigeAnsage(ablauf.ansage);
  const beide = ablauf.wutSekunden > 0 && ablauf.gadgetArt !== null;
  const nur = (quelle) => (beide ? wirktBei(ablauf.quellen, quelle) : '');
  zeigeWut(ablauf.wutSekunden, ablauf.spiel ? ablauf.spiel.wut * SCHRITT_DAUER / WUT_DAUER : 0, nur('wut'));
  zeigeGadget(ablauf.gadgetArt, ablauf.gadgetSekunden, ablauf.gadgetAnteil, nur('gadget'));
  zeigeTrupp(ablauf.truppSekunden, ablauf.spiel ? ablauf.spiel.trupp * SCHRITT_DAUER / TRUPP_DAUER : 0, ablauf.rufBereit);
  if (ablauf.bildschirm === 'sieg') zeichneSieg(ctx, vorschau, jetzt / 1000, ablauf.figur);
  else zeichne(ctx, ablauf.spiel ?? vorschau, jetzt / 1000, ablauf.figur ?? ablauf.auswahl);
  requestAnimationFrame(bild);
}
requestAnimationFrame(bild);
