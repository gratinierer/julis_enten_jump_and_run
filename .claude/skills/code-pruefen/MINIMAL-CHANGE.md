# Die kleinste Änderung

Diese Datei ist für Agenten. Die **kleinste vollständige Änderung** ist die
Grundregel für jede Änderung, die ein Agent schreibt oder prüft. Sie gehört
zum Skill `code-pruefen` und gilt in jedem Repo, egal was in
`CODE_REGELN.md` steht; die Datei des Repos ergänzt sie nur. Eine
aufgeschriebene Regel des Repos geht einer Regel hier vor, wo beide über
dasselbe sprechen.

Die Regeln sind frei nach den Regeln von ponytail (Dietrich Gebert, MIT)
übertragen; übernommen ist nur der Inhalt, nicht seine Art der Sitzung,
seine Rolle oder seine Stufen. Mehr dazu in `HERKUNFT.md` neben den Skills.

## Reihenfolge der Wiederverwendung

Nimm die erste Stufe, die funktioniert:

1. Muss es das überhaupt geben? Wenn nicht, schreib nichts.
2. Eine Hilfsfunktion oder ein Muster, das es in diesem Code schon gibt.
3. Etwas aus der Standardbibliothek oder der Plattform.
4. Eine Abhängigkeit, die schon installiert ist.
5. Eine Zeile, die ein Leser auf einen Blick versteht.
6. Der kleinste Code, der funktioniert.

## Regeln

- Keine Abstraktion, keine Hülle, keine Option, keine Einstellung und kein
  Code „für später“ auf Vorrat. Bau für die Anforderung, die da ist.
- Löschen schlägt Hinzufügen. Entfern Code, den die Änderung überflüssig
  macht.
- Behalt den Aufbau, den der Code schon hat: seine Ordnung, seine Namen und
  seine Muster.
- Vor dem Reparieren eines Fehlers: Such jede Stelle, die die geänderte
  Funktion aufruft, und repariere die Ursache einmal im gemeinsamen Code,
  statt jede Aufrufstelle einzeln zu flicken.
- Verschobener oder zusammengelegter Code behält seine Fehlerbehandlung und
  seine Prüfung der Eingaben.
- Eine Abkürzung mit einer bekannten Grenze trägt einen Kommentar:
  `Abkuerzung: <die Grenze>, <wann es besser werden muss>`.
- Streich nie die Prüfung der Eingaben, eine Fehlerbehandlung, die
  Datenverlust verhindert, oder Sicherheit.

Tests regelt diese Datei nicht: Dafür gibt es `/erst-testen`.
