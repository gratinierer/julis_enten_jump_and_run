# Code-Regeln

<!-- Regeln dieses Repos, die die Achse `code-regeln` von /code-pruefen prüft. Die Grundregeln für kleine Änderungen (MINIMAL-CHANGE.md bei /code-pruefen) gelten überall; hier steht nur, was für dieses Repo dazukommt. -->

Zuletzt geprueft: 2026-12-05

1. **Reines JavaScript, kein Build.** Moderne JavaScript-Module (`import`/`export`),
   die der Browser direkt lädt. Kein TypeScript, kein Bundler, kein Transpiler,
   keine npm-Pakete.
2. **Spielkern ohne Browser.** Die Spiellogik (Physik, Regeln, Abfolge) greift
   nie auf `window`, `document`, Canvas, Audio oder Zeitfunktionen zu. Sie
   bekommt Zustand und Eingabe und liefert den neuen Zustand; Zeichnen, Eingabe
   und Sound hängen nur außen dran.
3. **Feste Zeitschritte.** Der Kern rechnet in festen 1/60-s-Schritten; Zeiten
   (Wut, Gadgets, Trupp, Schutz) werden in Schritten oder Sekunden aus diesen
   Schritten gezählt, nie aus der Uhrzeit.
4. **Kein Zufall im Kern.** Level und Begegnungen sind feste Daten. Wo doch
   Zufall nötig wird, kommt er aus einem übergebenen, setzbaren Zufallsgenerator.
5. **Level als Daten.** Level, Arena und Begegnungen sind Datenobjekte; neue
   Level brauchen keinen neuen Code.
6. **Spielregel-Zahlen an einer Stelle.** Dauern, Geschwindigkeiten,
   Sprunghöhen und Schwellen stehen als benannte Konstanten in einer
   Konfiguration, nicht verstreut im Code.
7. **Tests am Kern.** Jede Spielregel hat einen Test mit dem eingebauten
   Test-Runner von Node, der den Kern über gescriptete Eingaben treibt und nur
   sichtbaren Zustand und Ereignisse prüft. `scripts/pruefen` muss grün sein.
8. **Deutsch für das Spiel, Englisch für Werkzeuge erlaubt.** Alle sichtbaren
   Texte sind deutsch. Namen im Code dürfen deutsch oder englisch sein, aber
   innerhalb eines Moduls einheitlich.
9. **Lesbar für Julian.** Kurze Funktionen, sprechende Namen, ein Kommentar
   über jedem Modul, der sagt, wofür es da ist. Keine Tricks, wo eine einfache
   Lösung reicht.
