// Sound: spielt die Klänge aus klangplan.js mit Web Audio ab. Es verbraucht nur Ereignisse
// des Spiels (spielEreignisse) und enthält keine Spiellogik. Erst nach der ersten Nutzergeste
// („LOS!“) wird der AudioContext angelegt; vorher ist alles still.
import { klangFuer, KLAENGE, MUSIK_START, MUSIK_STOPP, MELODIE, MELODIE_SCHLAG, BASS } from './klangplan.js';

const LAUTSTAERKE = 0.5;
const MUSIK_PEGEL = 0.07;
const VORAUS = 0.4; // so weit im Voraus werden Melodie-Noten eingeplant (s)

let ctx = null;
let master = null;
let rauschen = null;
let musikAn = false;
let naechsteNote = 0;
let notenNr = 0;
let planer = null;

// Legt den AudioContext an bzw. weckt ihn auf; nur aus einer Nutzergeste aufrufen.
export function starteAudio() {
  const Kontext = window.AudioContext || window.webkitAudioContext;
  if (!Kontext) return;
  if (!ctx) {
    ctx = new Kontext();
    master = ctx.createGain();
    master.gain.value = LAUTSTAERKE;
    master.connect(ctx.destination);
    rauschen = rauschenPuffer();
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
}

function rauschenPuffer() {
  const puffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const daten = puffer.getChannelData(0);
  for (let i = 0; i < daten.length; i++) daten[i] = Math.random() * 2 - 1;
  return puffer;
}

// Spielt einen Ton mit schnellem Anstieg und sanftem Ausklingen.
function spieleTon({ form, von, bis, ab, dauer, pegel }, start, ziel = master) {
  const t0 = start + ab;
  const huelle = ctx.createGain();
  huelle.gain.setValueAtTime(0.0001, t0);
  huelle.gain.linearRampToValueAtTime(pegel, t0 + 0.01);
  huelle.gain.exponentialRampToValueAtTime(0.0001, t0 + dauer);
  let quelle;
  let kette = huelle;
  if (form === 'rauschen') {
    quelle = ctx.createBufferSource();
    quelle.buffer = rauschen;
    quelle.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(von, t0);
    filter.frequency.exponentialRampToValueAtTime(bis, t0 + dauer);
    quelle.connect(filter);
    filter.connect(huelle);
  } else {
    quelle = ctx.createOscillator();
    quelle.type = form;
    quelle.frequency.setValueAtTime(von, t0);
    quelle.frequency.exponentialRampToValueAtTime(bis, t0 + dauer);
    quelle.connect(huelle);
  }
  kette.connect(ziel);
  quelle.start(t0);
  quelle.stop(t0 + dauer + 0.05);
}

function spieleKlang(name) {
  const jetzt = ctx.currentTime;
  for (const t of KLAENGE[name]) spieleTon(t, jetzt);
}

// Plant die nächsten Melodie-Noten ein, solange die Musik läuft.
function planeMelodie() {
  if (!musikAn) return;
  while (naechsteNote < ctx.currentTime + VORAUS) {
    const hoehe = MELODIE[notenNr % MELODIE.length];
    if (hoehe) spieleTon({ form: 'triangle', von: hoehe, bis: hoehe, ab: 0, dauer: MELODIE_SCHLAG * 0.9, pegel: MUSIK_PEGEL }, naechsteNote);
    if (notenNr % 2 === 0) {
      const tief = BASS[(notenNr / 2) % BASS.length];
      spieleTon({ form: 'sine', von: tief, bis: tief, ab: 0, dauer: MELODIE_SCHLAG * 1.8, pegel: MUSIK_PEGEL }, naechsteNote);
    }
    naechsteNote += MELODIE_SCHLAG;
    notenNr += 1;
  }
}

function musikStart() {
  if (musikAn) return;
  musikAn = true;
  notenNr = 0;
  naechsteNote = ctx.currentTime + 0.1;
  planeMelodie();
  planer = setInterval(planeMelodie, 100);
}

function musikStopp() {
  musikAn = false;
  clearInterval(planer);
  planer = null;
}

// Nimmt die Ereignisliste eines Spielschritts entgegen und spielt die passenden Klänge.
export function spielEreignisse(ereignisse) {
  if (!ctx || ctx.state !== 'running') return;
  for (const e of ereignisse) {
    if (MUSIK_STOPP.includes(e)) musikStopp();
    const klang = klangFuer(e);
    if (klang) spieleKlang(klang);
    if (MUSIK_START.includes(e)) musikStart();
  }
}
