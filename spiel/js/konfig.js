// Konfiguration: alle Spielregel-Zahlen an einer Stelle (Einheiten: Pixel, Sekunden).
export const SCHRITT_DAUER = 1 / 60; // fester Rechenschritt des Kerns
export const ANSICHT = Object.freeze({ breite: 640, hoehe: 360 });

// Hitbox ≈ gezeichneter Körper (Figur wird mit FIGUREN_GROESSE = 52 gezeichnet).
export const ENTE = Object.freeze({ breite: 34, hoehe: 48 });
export const SCHWERKRAFT = 1800;
export const LAUFTEMPO = 220;
export const SPRUNGKRAFT = 620;
export const MAX_FALLTEMPO = 900;
export const KOJOTENZEIT = 0.08; // so lange nach dem Kantenverlassen geht noch ein Sprung
export const ABGRUND_TIEFE = 100; // so weit unter dem Level gilt die Ente als gefallen

export const START_LEBEN = 3;
export const TALER_RADIUS = 12; // Taler werden bei Berührung dieser Hitbox eingesammelt
export const TALER_SCHWELLE = 100; // alle so viele Taler gibt es ein Extraleben (jede Schwelle nur einmal)
export const SCHUTZZEIT = 2; // Sekunden Schutz (blinkend) nach einem Treffer
export const BLINK_PERIODE = 0.16; // Sekunden je Sichtbar/Unsichtbar-Wechsel beim Blinken
export const RENNSCHNECKE = Object.freeze({ breite: 40, hoehe: 28, tempo: 70 });
export const ABPRALL_KRAFT = 480; // Sprungkraft nach dem Draufspringen
export const DRAUFSPRING_TOLERANZ = 10; // so tief darf die Ente-Unterkante schon in der Schnecke stecken

// Hitzkopf: Stolpern und Wut
export const STOLPER_BIS_WUT = 3; // so viele Stolperer füllen den Zähler und lösen die Wut aus
export const STOLPER_HALT = 0.5; // Sekunden, die die Figur nach einem Stolperer anhält
export const WUT_DAUER = 10; // Sekunden Wut
export const WUT_WARNUNG = 3; // so viele letzte Sekunden blinkt der WUT-Balken
// Wirkung als Faktoren auf Sprungkraft und Lauftempo. Mehrere Wirkungen (Wut, später Gadgets)
// zählen nicht zusammen: pro Wert gilt der stärkste (siehe wirksameFaktoren in kern.js).
export const KEINE_WIRKUNG = Object.freeze({ sprung: 1, tempo: 1 });
export const WUT_WIRKUNG = Object.freeze({ sprung: 1.15, tempo: 1.35 });

// Erfinder und Gadgets: Wahl in Kartenreihenfolge, Dauer in Sekunden, Wirkung als Faktoren.
// Supersprung springt höher als die Wut, läuft aber langsamer; Turbo läuft schneller als die Wut,
// springt aber niedriger: mit Wut gilt je Wert der stärkere (siehe wirksameFaktoren in kern.js).
export const GADGET_WAHL = Object.freeze(['supersprung', 'turbo', 'jetpack']);
export const GADGET_DAUER = Object.freeze({ supersprung: 20, turbo: 20, jetpack: 10 });
export const GADGET_WARNUNG = 3; // so viele letzte Sekunden blinkt der Gadget-Balken
export const GADGET_WIRKUNG = Object.freeze({
  supersprung: Object.freeze({ sprung: 1.3, tempo: 1 }),
  turbo: Object.freeze({ sprung: 1, tempo: 1.6 }),
  jetpack: KEINE_WIRKUNG,
});
export const JETPACK_SCHUB = 3200; // Beschleunigung nach oben bei gehaltenem Sprung (größer als SCHWERKRAFT)
export const JETPACK_STEIGTEMPO = 260; // so schnell steigt die Figur höchstens
export const ERFINDER_BREITE = 50; // Breite der Begegnungszone des Erfinders (Hitbox, Unterkante = y)
export const ERFINDER_HOEHE = 48;
export const ERFINDER_GROESSE = 52; // gezeichnete Höhe des Erfinders
export const JETPACK_HINWEIS_DAUER = 2; // Sekunden, die der einmalige Hinweis zum Jetpack steht (Anzeige)

// Pfadfinder-Ruf: Neffen geben einen Ruf, der Trupp sammelt Taler um die Figur
export const TRUPP_DAUER = 15; // Sekunden, die der gerufene Trupp Taler einsammelt
export const TRUPP_WARNUNG = 3; // so viele letzte Sekunden blinkt der TRUPP-Balken
export const TRUPP_RADIUS_FIGUREN = 2; // Sammelumkreis in Figurenhöhen (ENTE.hoehe) um die Figurenmitte
export const NEFFEN_BREITE = 60; // Breite der Begegnungszone der drei Neffen (Hitbox, Unterkante = y)
export const NEFFEN_HOEHE = 48;
export const NEFFEN_GROESSE = 35; // gezeichnete Höhe eines Neffen (0,68 × FIGUREN_GROESSE)
export const NEFFEN_FIGUREN = Object.freeze(['neffeOrange', 'neffeLila', 'neffeTuerkis']);

export const KAMERA_VORSPRUNG = 0.4; // Anteil der Bildbreite links der Ente
export const KAMERA_FOLGE = 0.15; // Anteil des Abstands, den die Kamera je Schritt aufholt

// Grafik (nur Anzeige, keine Spielregel)
export const PIXEL_BLOECKE = 48; // Blöcke pro Figurenhöhe (leichte Verpixelung)
export const FIGUREN_GROESSE = 52; // Höhe einer erwachsenen Ente in Spielpixeln (≈56 px bei 390 px Bildhöhe)
export const KACHEL_BLOCK = FIGUREN_GROESSE / PIXEL_BLOECKE; // gleiche Blockgröße für Himmel und Kacheln
export const PLATTFORM_MAX_HOEHE = 24; // Feststoffe bis zu dieser Höhe sind Ziegel-Plattformen, höhere Boden
export const SCHNECKEN_GROESSE = 36; // Höhe der gezeichneten Rennschnecke

// Figurenwahl: die wählbaren Figuren in Kartenreihenfolge (Texte stehen in ablauf.js)
export const FIGUREN_WAHL = Object.freeze(['reicherErpel', 'hitzkopf']);
export const ERSTE_FIGUR = 'reicherErpel'; // Vorauswahl im ersten Level

// Bosskampf gegen die Räuberbande (Zeiten in Sekunden, Tempo in Pixel pro Sekunde)
export const BOSS_INTRO = 2; // „Die Räuberbande!“, die Räuber rühren sich noch nicht
export const BOSS_PAUSE = 1; // Pause nach einem besiegten Räuber, bis der nächste kommt
export const RAEUBER_TREFFER = 2; // Treffer je Räuber
export const RAEUBER_SCHUTZ = 1.5; // Sekunden blinkend, unverwundbar und harmlos nach einem Treffer
export const BOSS_TALER_PRO_TREFFER = 5; // Taler aus dem Beutesack je Treffer
export const BOSS_TALER_MAX = 30; // höchstens so viele Taler im ganzen Kampf
export const BOSS_TALER_ABSTAND = 26; // Abstand der herausfallenden Taler
export const BOSS_TALER_SCHWEBE = 6; // so hoch über dem Boden schweben die Beute-Taler
export const BOSS_RUECKSTOSS = 300; // kleiner Hüpfer der Ente nach einem Treffer
export const RAEUBER_FOLGE = Object.freeze(['derFlinke', 'derWerfer', 'derDicke']);
export const RAEUBER_MASSE = Object.freeze({ // Hitbox je Räuber
  derFlinke: Object.freeze({ breite: 30, hoehe: 44 }),
  derWerfer: Object.freeze({ breite: 36, hoehe: 50 }),
  derDicke: Object.freeze({ breite: 56, hoehe: 62 }),
});
export const FLINKE_TEMPO = 90;
export const FLINKE_LAUFZEIT = 3; // so lange läuft er, dann kündigt er den Hüpfer an
export const FLINKE_ANKUENDIGUNG = 1; // Hocke mit „!“
export const FLINKE_HUEPFER_KRAFT = 380;
export const FLINKE_HUEPFER_TEMPO = 200;
export const WERFER_AUSHOLEN = 1;
export const WERFER_WUERFE = 3; // Würfe, dann springt er herunter
export const WERFER_STAMPFZEIT = 3; // so lange sammelt er unten Säcke ein und ist stampfbar
export const WERFER_RUNTER_TEMPO = 80; // Seitwärtstempo beim Herunterspringen
export const SACK_BREITE = 20;
export const SACK_FLUGZEIT = 0.9; // Flugdauer eines Wurfs bis zum Ziel
export const SACK_LIEGEZEIT = 2; // so lange bleibt ein Sack als Hindernis liegen
export const SACK_LANDE_TOLERANZ = 6; // so weit darf ein Sack schon unter der Oberkante sein und landet noch darauf
export const DICKE_SCHARREN = 1.5;
export const DICKE_STURMTEMPO = 330;
export const DICKE_BENOMMEN = 2;

// Touch-Knöpfe (Pixel; Größen wachsen mit der Bildschirmhöhe, siehe knoepfe.js)
export const KNOPF_RAND = 12; // Abstand zum sicheren Rand (Notch, Home-Balken)
export const KNOPF_ABSTAND = 12; // Lücke zwischen Knöpfen
export const KNOPF_MAX = 110;
export const KNOPF_PFEIL = Object.freeze({ min: 64, anteil: 0.18 }); // ◀ ▶: Anteil der Bildschirmhöhe
export const KNOPF_SPRUNG = Object.freeze({ min: 80, anteil: 0.23 });
export const KNOPF_RUF = Object.freeze({ min: 56, anteil: 0.145 });
export const KNOPF_RUF_HOEHE = 0.6; // RUF sitzt auf dieser Höhe (Anteil der Sprungknopf-Größe) über dem Rand
export const VERDECKT_MAX = 0.10; // höchstens so viel vom Spielbild darf von Knöpfen verdeckt sein
