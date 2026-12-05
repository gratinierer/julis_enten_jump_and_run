// Eingabe: übersetzt Tastatur und Touch-Knöpfe in die logischen Tasten des Kerns.
// Touch: jeder Finger (Pointer) wird dem Knopf unter ihm zugeordnet, so geht
// Mehrfinger und Gleiten von ◀ nach ▶.
const TASTEN = { ArrowLeft: 'links', ArrowRight: 'rechts', ArrowUp: 'springen', Enter: 'ruf' };

export function erstelleEingabe(wurzel, knoepfe) {
  const eingabe = { links: false, rechts: false, springen: false, ruf: false };
  const tastatur = { links: false, rechts: false, springen: false, ruf: false };
  const finger = new Map(); // pointerId -> Taste oder null

  function aktualisiere() {
    const fingerTasten = new Set(finger.values());
    for (const name of Object.keys(eingabe)) {
      eingabe[name] = tastatur[name] || fingerTasten.has(name);
    }
    for (const knopf of knoepfe) knopf.classList.toggle('an', eingabe[knopf.dataset.taste]);
  }

  function knopfBei(e) {
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const knopf = el && el.closest('.knopf');
    return knopf ? knopf.dataset.taste : null;
  }

  wurzel.addEventListener('keydown', (e) => {
    const taste = TASTEN[e.key];
    // Enter ist nur im laufenden Level RUF; in Menüs bestätigt es (siehe main.js).
    if (!taste || (taste === 'ruf' && document.body.dataset.bildschirm !== 'level')) return;
    tastatur[taste] = true; e.preventDefault(); aktualisiere();
  });
  wurzel.addEventListener('keyup', (e) => {
    const taste = TASTEN[e.key];
    if (!taste) return;
    tastatur[taste] = false; e.preventDefault(); aktualisiere();
  });
  wurzel.addEventListener('blur', () => {
    for (const name of Object.keys(tastatur)) tastatur[name] = false;
    finger.clear(); aktualisiere();
  });

  const dokument = document;
  dokument.addEventListener('pointerdown', (e) => {
    if (!e.target.closest('.knopf')) return;
    finger.set(e.pointerId, knopfBei(e)); aktualisiere();
  });
  dokument.addEventListener('pointermove', (e) => {
    if (finger.has(e.pointerId)) { finger.set(e.pointerId, knopfBei(e)); aktualisiere(); }
  });
  for (const art of ['pointerup', 'pointercancel']) {
    dokument.addEventListener(art, (e) => { finger.delete(e.pointerId); aktualisiere(); });
  }
  // iOS Safari: Pinch-Zoom und Kontextmenü (Long-Press) unterdrücken
  dokument.addEventListener('gesturestart', (e) => e.preventDefault());
  dokument.addEventListener('contextmenu', (e) => e.preventDefault());
  return eingabe;
}
