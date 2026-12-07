# plan-pruefen: der nächste Schritt

Diese Datei ist für Agenten. `SKILL.md` liest sie im Abschnitt „Braucht und
danach“, am Ende eines Laufs, den das Kind selbst gestartet hat.

Nach dem Commit (ein Durchlauf) oder den Abschluss-Nachrichten (`allein`)
endet der Lauf mit dem ersten Angebot, das passt. Es ist immer eine eigene
Nachricht, nach dem Rückblick:

- **Ein Hinweis ist `offen`**: Als Nächstes käme, die Hinweise zu klären.
  Biete die zwei Wege als Auswahl an (Skill `auswahl-frage`), jeden mit dem
  Aufruf, den seine Nummer startet (K12):
  1. `/plan-hinweise-klaeren <vorhaben> allein` (mein Vorschlag): arbeitet
     die Hinweise ohne Rückfrage ab, speichert nach jedem und lässt offen,
     was das Kind selbst entscheiden muss;
  2. `/plan-hinweise-klaeren <vorhaben>`: geht die Hinweise einzeln mit dem
     Kind durch;
  3. Jetzt nicht.

  Nummer 1 oder ein einfaches Ja startet den ersten Weg, Nummer 2 den
  zweiten.
- **Sonst, wenn das Vorhaben noch keine Aufgaben zum Bauen hat**
  (`SKILL.md` Schritt 0, „Noch keine Aufgaben“), mit oder ohne Bauplan:
  „**Fertig mit plan-pruefen.** Als Nächstes käme `/in-aufgaben-teilen
  <vorhaben>`“ und „Sollen wir gleich weitermachen?“ (K12b).
- **Sonst**: „**Fertig mit plan-pruefen.** Als Nächstes käme
  `/bauen <vorhaben>`“ (die Prüfung ist sauber) und „Sollen wir gleich
  weitermachen?“ (K12c).

Der gewählte Schritt läuft in dieser Sitzung, als Aufruf durch das Kind.
Jede andere Antwort beendet den Lauf; sag dann in einer Zeile ohne Frage,
mit welchem Befehl es später weitergeht.
