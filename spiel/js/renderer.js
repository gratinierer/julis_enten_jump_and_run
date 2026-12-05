// Renderer: zeichnet den Spielzustand auf ein Canvas (nur Anzeige, keine Regeln).
const FARBEN = { himmel: '#9fd3f5', wolke: '#c9e7fa', erde: '#7a4f2a', gras: '#4caf50',
  koerper: '#6fa8dc', schnabel: '#f2a33a', schal: '#2e7d32' };

function zeichneEnte(ctx, s) {
  ctx.save();
  ctx.translate(s.x + s.b / 2, s.y + s.h);
  ctx.scale(s.blick, 1);
  ctx.fillStyle = FARBEN.schnabel;
  ctx.fillRect(-8, -4, 6, 4);
  ctx.fillRect(2, -4, 6, 4);
  ctx.fillStyle = FARBEN.koerper;
  ctx.beginPath(); ctx.ellipse(0, -12, 13, 9, 0, 0, 7); ctx.fill();
  ctx.fillStyle = FARBEN.schal;
  ctx.fillRect(-6, -21, 14, 4);
  ctx.fillStyle = FARBEN.koerper;
  ctx.beginPath(); ctx.arc(4, -26, 7, 0, 7); ctx.fill();
  ctx.fillStyle = FARBEN.schnabel;
  ctx.beginPath(); ctx.moveTo(10, -27); ctx.lineTo(18, -24); ctx.lineTo(10, -22); ctx.fill();
  ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.arc(6, -28, 1.6, 0, 7); ctx.fill();
  ctx.restore();
}

export function zeichne(ctx, zustand) {
  const { ansicht, level, kamera } = zustand;
  ctx.fillStyle = FARBEN.himmel;
  ctx.fillRect(0, 0, ansicht.breite, ansicht.hoehe);
  ctx.save();
  ctx.translate(-Math.round(kamera.x), 0);
  ctx.fillStyle = FARBEN.wolke;
  for (let x = 0; x < level.breite; x += 400) ctx.fillRect(x + 100, 60, 90, 24);
  for (const f of level.feststoffe) {
    ctx.fillStyle = FARBEN.erde; ctx.fillRect(f.x, f.y, f.b, f.h);
    ctx.fillStyle = FARBEN.gras; ctx.fillRect(f.x, f.y, f.b, 5);
  }
  zeichneEnte(ctx, zustand.spieler);
  ctx.restore();
}
