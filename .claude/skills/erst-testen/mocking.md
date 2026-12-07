# Wann du Teile ersetzt (Mocks)

Diese Datei ist für Agenten. Ein **Mock** ist ein Ersatzteil im Test: Es
steht für ein echtes Teil und antwortet so, wie der Test es braucht.

Ersetz Teile nur an den **Grenzen des Systems**:

- Dienste von außen (Bezahlen, E-Mail und so weiter)
- Datenbanken (manchmal; besser eine Test-Datenbank)
- Zeit und Zufall
- das Dateisystem (manchmal)

Ersetz nicht:

- deine eigenen Klassen und Module
- Teile, die innen zusammenarbeiten
- irgendetwas, das du selbst in der Hand hast

## So baust du, damit sich Teile ersetzen lassen

An den Grenzen des Systems baust du Schnittstellen, die sich leicht
ersetzen lassen:

**1. Gib Abhängigkeiten von außen hinein**

Reich Abhängigkeiten von außen als Argument hinein, statt sie innen
anzulegen:

```typescript
// Leicht zu ersetzen
function bezahlen(bestellung, bezahlDienst) {
  return bezahlDienst.abbuchen(bestellung.summe);
}

// Schwer zu ersetzen
function bezahlen(bestellung) {
  const dienst = new BezahlDienst(process.env.BEZAHL_SCHLUESSEL);
  return dienst.abbuchen(bestellung.summe);
}
```

**2. Lieber eine Funktion pro Aufgabe als ein allgemeines Holen**

Schreib für jeden Zugriff nach außen eine eigene Funktion, statt einer
allgemeinen Funktion mit Fallunterscheidungen:

```typescript
// GUT: Jede Funktion lässt sich für sich ersetzen
const dienst = {
  holeNutzer: (id) => fetch(`${basis}/nutzer/${id}`),
  holeBestellungen: (nutzerId) => fetch(`${basis}/nutzer/${nutzerId}/bestellungen`),
  legeBestellungAn: (daten) => fetch(`${basis}/bestellungen`, { method: "POST", body: daten }),
};

// SCHLECHT: Das Ersatzteil braucht selbst Fallunterscheidungen
const dienst = {
  hole: (pfad, optionen) => fetch(pfad, optionen),
};
```

So hat das:

- Jedes Ersatzteil gibt genau eine Form zurück.
- Der Aufbau des Tests braucht keine Fallunterscheidungen.
- Man sieht leichter, welche Zugriffe ein Test benutzt.
- Jeder Zugriff hat seine eigenen Typen.
