// Konfiguration: alle Spielregel-Zahlen an einer Stelle (Einheiten: Pixel, Sekunden).
export const SCHRITT_DAUER = 1 / 60; // fester Rechenschritt des Kerns
export const ANSICHT = Object.freeze({ breite: 640, hoehe: 360 });

export const ENTE = Object.freeze({ breite: 26, hoehe: 30 });
export const SCHWERKRAFT = 1800;
export const LAUFTEMPO = 220;
export const SPRUNGKRAFT = 620;
export const MAX_FALLTEMPO = 900;
export const KOJOTENZEIT = 0.08; // so lange nach dem Kantenverlassen geht noch ein Sprung
export const ABGRUND_TIEFE = 100; // so weit unter dem Level gilt die Ente als gefallen

export const KAMERA_VORSPRUNG = 0.4; // Anteil der Bildbreite links der Ente
export const KAMERA_FOLGE = 0.15; // Anteil des Abstands, den die Kamera je Schritt aufholt

// Grafik (nur Anzeige, keine Spielregel)
export const PIXEL_BLOECKE = 48; // Blöcke pro Figurenhöhe (leichte Verpixelung)
export const FIGUREN_GROESSE = 52; // Höhe einer erwachsenen Ente in Spielpixeln (≈56 px bei 390 px Bildhöhe)
export const KACHEL_BLOCK = FIGUREN_GROESSE / PIXEL_BLOECKE; // gleiche Blockgröße für Himmel und Kacheln
export const PLATTFORM_MAX_HOEHE = 24; // Feststoffe bis zu dieser Höhe sind Ziegel-Plattformen, höhere Boden
