# Grundregel Code-Gerüche

Diese Datei ist für Agenten. Sie ist eine feste Liste von Code-Gerüchen
nach Martin Fowler (_Refactoring_, Kapitel 3), die zweite Grundregel der
Achse `code-regeln` von `code-pruefen`, die immer gilt. Die Regeln, die sie
binden, stehen in `SKILL.md`, Schritt 3.

Jeder Geruch liest sich *was er ist* → *wie man ihn behebt*; halt ihn gegen
den Diff:

- **Rätselhafter Name**: eine Funktion, eine Variable oder ein Typ, deren
  Name nicht verrät, was sie tut oder enthält. → Benenn sie um; fällt kein
  ehrlicher Name ein, ist der Entwurf trüb.
- **Doppelter Code**: dieselbe Form von Logik steht in mehr als einem Hunk
  oder einer Datei der Änderung. → Zieh die gemeinsame Form heraus und ruf
  sie von beiden Stellen auf.
- **Neid auf fremde Daten**: eine Methode greift mehr auf die Daten eines
  anderen Objekts zu als auf ihre eigenen. → Verschieb die Methode zu den
  Daten, die sie beneidet.
- **Datenklumpen**: dieselben paar Felder oder Parameter reisen immer
  zusammen (ein Typ, der geboren werden will). → Pack sie in einen Typ und
  gib den weiter.
- **Besessenheit von einfachen Typen**: eine Zahl oder ein Text steht für
  einen Begriff, der einen eigenen Typ verdient. → Gib dem Begriff einen
  eigenen kleinen Typ.
- **Wiederholte Fallunterscheidungen**: dasselbe `switch` oder dieselbe
  Kette von `if` über denselben Typ kommt in der Änderung mehrmals vor. →
  Ersetz sie durch Polymorphie oder durch eine Tabelle, die beide Stellen
  teilen.
- **Schrotflinten-Änderung**: eine einzige logische Änderung braucht
  verstreute Änderungen in vielen Dateien des Diffs. → Sammle, was sich
  zusammen ändert, in einem Modul.
- **Auseinanderlaufende Änderung**: eine Datei oder ein Modul wird aus
  mehreren Gründen geändert, die nichts miteinander zu tun haben. → Teil
  sie, so dass sich jedes Modul aus einem Grund ändert.
- **Vorrat für später**: Abstraktion, Parameter oder Haken für Bedürfnisse,
  die der Bauplan nicht hat. → Lösch sie; bau zurück, bis ein echtes
  Bedürfnis da ist.
- **Nachrichtenketten**: lange Wege wie `a.b().c().d()`, von denen der
  Aufrufer nicht abhängen sollte. → Versteck den Weg hinter einer Methode
  am ersten Objekt.
- **Mittelsmann**: eine Klasse oder Funktion, die fast nur weitergibt. →
  Streich sie und ruf das echte Ziel direkt auf.
- **Ausgeschlagenes Erbe**: eine Unterklasse, die das meiste, was sie erbt,
  übergeht oder überschreibt. → Lass das Erben weg und setz zusammen.
