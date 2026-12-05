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
