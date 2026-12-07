# Merkzettel für wichtige Entscheidungen

Ein Merkzettel hält eine wichtige Entscheidung fest: was entschieden wurde,
warum, und was daraus folgt. Er liegt in `docs/entscheidungen/` und heißt
`NNNN-<kurzname>.md`, mit fortlaufender Nummer: `0001-<kurzname>.md`,
`0002-<kurzname>.md` und so weiter. Der Kurzname ist ASCII, klein, mit
Bindestrichen.

Leg den Ordner `docs/entscheidungen/` erst an, wenn der erste Merkzettel
gebraucht wird.

## Wann ein Merkzettel kommt

Alle drei Bedingungen müssen stimmen:

1. **Schwer rückgängig zu machen**: Es kostet später spürbar Arbeit, es
   sich anders zu überlegen.
2. **Ohne Erklärung überraschend**: Ein späterer Leser schaut auf den Code
   und fragt sich: „Warum um alles in der Welt ist das so gemacht?“
3. **Eine echte Abwägung**: Es gab wirkliche andere Möglichkeiten, und eine
   wurde aus bestimmten Gründen gewählt.

Ist eine Entscheidung leicht rückgängig zu machen, schreib keinen
Merkzettel: Man macht sie einfach rückgängig. Überrascht sie nicht, fragt
sich niemand, warum. Gab es keine echte andere Möglichkeit, gibt es nichts
festzuhalten außer „wir haben das Naheliegende gemacht“.

### Was passt

- **Die Form des Ganzen.** „Alle Daten liegen in einer einzigen Datei.“
  „Das Spiel läuft nur im Browser, ohne Server.“
- **Wie Teile miteinander reden.** „Der Rechner und die Anzeige reden nur
  über Ereignisse, nie direkt.“
- **Technik, an die man gebunden ist.** Die Art der Speicherung, die
  Sprache, wo das Programm läuft. Nicht jede Bibliothek: nur die, deren
  Wechsel Wochen kosten würde.
- **Grenzen und was nicht dazugehört.** Die ausdrücklichen Neins sind so
  wertvoll wie die Jas.
- **Bewusste Abweichungen vom naheliegenden Weg.** „Wir rechnen in Cent
  statt in Euro, weil …“ Alles, wo ein vernünftiger Leser das Gegenteil
  annehmen würde. Das hält den Nächsten davon ab, etwas zu „reparieren“, das
  Absicht war.
- **Bedingungen, die man im Code nicht sieht.** „Das Programm muss ohne
  Internet laufen, weil es auf dem Schul-Laptop läuft.“
- **Verworfene Möglichkeiten, wenn der Grund nicht offensichtlich ist.**
  Sonst schlägt sie jemand in einem halben Jahr wieder vor.

### Was nicht passt

Das bleibt im `bauplan.md` des Vorhabens und bekommt keinen Merkzettel:

- Beispiel- und Testdaten.
- Entscheidungen, die nur dieses eine Vorhaben betreffen.
- Eine Gewohnheit in nur einem Teil des Codes.
- Alles, was leicht rückgängig zu machen ist.

## Vorlage

```md
# <Kurzer Titel der Entscheidung>

Vorhaben: <n>-<kurzname>
Datum: <ISO-Datum>

## Entscheidung

- <Eine feste Regel: muss / nie / immer.>
- <Noch eine Regel.>

## Warum

<Der Grund, und was dazu geführt hat.>

## Was daraus folgt

<Die Folgen, nur wenn es welche gibt, die nicht schon in der Entscheidung
stehen.>
```

- **Pflicht**: der Titel, die Zeilen `Vorhaben:` und `Datum:` und der
  Abschnitt `## Entscheidung`.
- **Entscheidung** enthält nur feste Regeln: höchstens etwa zehn Punkte,
  jeder eine Regel, ohne Begründung. Die Begründung steht unter `## Warum`.
- **`## Was daraus folgt`** nur, wenn es etwas sagt. Was bindet, gehört in
  die Entscheidung.
- **Die Überschriften sind immer diese deutschen**, damit andere Skills sie
  finden.

## Ein Merkzettel wird nie geändert

Ein Merkzettel ist ein Stück Geschichte, kein lebendes Dokument. Sein Text
bleibt, wie er ist.

- **Umgeworfen**: Wird eine frühere Entscheidung ganz oder zum Teil
  umgeworfen, bekommt die neue einen neuen Merkzettel mit der nächsten
  Nummer. Er nennt unter dem Titel den alten mit der Zeile
  `Ersetzt: NNNN`. Der alte bleibt stehen und bekommt nur eine einzige
  Zeile direkt unter dem Titel: `Ersetzt durch: NNNN`. Wird nur ein Teil
  umgeworfen, sagt die Zeile das: `Ersetzt durch: NNNN (nur: <Teil>)`; der
  Rest des alten gilt weiter.
- **Ergänzt**: Kommt zu einer Entscheidung nur eine Regel dazu, oder wird
  eine Regel strenger, und der Rest bleibt, bekommt die Ergänzung auch einen
  neuen Merkzettel, mit der Zeile `Ergaenzt: NNNN` unter dem Titel. Der alte
  bleibt ganz unverändert, auch ohne neue Zeile, denn er gilt ja weiter.

Ein Merkzettel ohne Zeile `Ersetzt durch:` gilt.

## Nummer

Such in `docs/entscheidungen/` die höchste Nummer und zähl eins dazu. Gibt
es den Ordner noch nicht, ist die Nummer `0001`.
