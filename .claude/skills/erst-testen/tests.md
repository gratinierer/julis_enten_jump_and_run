# Gute und schlechte Tests

Diese Datei ist für Agenten. Die Beispiele zeigen die Regeln aus
„Was ein guter Test ist“ im Skill `erst-testen`.

## Gute Tests

**Wie im echten Gebrauch**: Teste über die echten Schnittstellen, nicht über
Mocks von inneren Teilen.

```typescript
// GUT: Prüft Verhalten, das man von außen sieht
test("mit einem gültigen Warenkorb kann man bezahlen", async () => {
  const korb = neuerWarenkorb();
  korb.legeHinein(produkt);
  const ergebnis = await bezahleKorb(korb, bezahlArt);
  expect(ergebnis.status).toBe("bestaetigt");
});
```

Woran man sie erkennt:

- Sie prüfen Verhalten, das Menschen oder Aufrufern wichtig ist.
- Sie benutzen nur die öffentliche Schnittstelle.
- Sie überstehen einen Umbau im Inneren.
- Sie beschreiben, WAS passiert, nicht WIE.
- Eine Aussage pro Test.

## Schlechte Tests

**Tests von Einzelheiten im Inneren**: am inneren Aufbau festgemacht.

```typescript
// SCHLECHT: Prüft Einzelheiten im Inneren
test("bezahleKorb ruft bezahlDienst.abbuchen auf", async () => {
  const ersatz = jest.mock(bezahlDienst);
  await bezahleKorb(korb, bezahlArt);
  expect(ersatz.abbuchen).toHaveBeenCalledWith(korb.summe);
});
```

Warnzeichen:

- Mocks für Teile, die innen zusammenarbeiten
- Tests für private Funktionen
- Aussagen darüber, wie oft oder in welcher Reihenfolge etwas aufgerufen wird
- Der Test bricht bei einem Umbau, obwohl sich das Verhalten nicht ändert.
- Der Name des Tests beschreibt, WIE etwas passiert, nicht WAS.
- Nachprüfen auf einem Umweg statt über die Schnittstelle

```typescript
// SCHLECHT: Geht an der Schnittstelle vorbei
test("legeNutzerAn speichert in der Datenbank", async () => {
  await legeNutzerAn({ name: "Alice" });
  const zeile = await db.query("SELECT * FROM nutzer WHERE name = ?", ["Alice"]);
  expect(zeile).toBeDefined();
});

// GUT: Prüft über die Schnittstelle
test("ein angelegter Nutzer lässt sich wieder holen", async () => {
  const nutzer = await legeNutzerAn({ name: "Alice" });
  const geholt = await holeNutzer(nutzer.id);
  expect(geholt.name).toBe("Alice");
});
```

**Tests, die sich selbst nachrechnen**: Die Erwartung wiederholt den Code,
also besteht der Test immer.

```typescript
// SCHLECHT: Die Erwartung wird so ausgerechnet wie im Code
test("gesamtSumme zählt die Posten zusammen", () => {
  const posten = [{ preis: 10 }, { preis: 5 }];
  const erwartet = posten.reduce((summe, p) => summe + p.preis, 0);
  expect(gesamtSumme(posten)).toBe(erwartet);
});

// GUT: Die Erwartung ist ein fester, bekannter Wert
test("gesamtSumme zählt die Posten zusammen", () => {
  expect(gesamtSumme([{ preis: 10 }, { preis: 5 }])).toBe(15);
});
```
