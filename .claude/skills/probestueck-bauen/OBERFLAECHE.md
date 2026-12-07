# Probebau für eine Oberfläche

Bau **mehrere ganz verschiedene Varianten** eines Bildschirms auf einer
einzigen Seite, umschaltbar über eine schwebende Leiste unten. Der Mensch
blättert im Browser zwischen den Varianten, wählt eine (oder nimmt sich
Teile aus jeder), und der Rest wird weggeworfen.

Geht es um Logik oder Zustände statt ums Aussehen, ist das die falsche
Form. Nimm [LOGIK.md](LOGIK.md).

## Wann das die richtige Form ist

- „Wie soll diese Seite aussehen?“
- „Ich will ein paar Möglichkeiten für diese Übersicht sehen, bevor ich
  mich festlege.“
- „Probier einen anderen Aufbau für die Seite mit den Einstellungen.“
- Immer, wenn der Mensch sonst einen Tag lang zwischen drei vagen Skizzen
  im Kopf wählen würde.

## Zwei Unterformen: nimm wenn möglich A

Ein Probebau für eine Oberfläche ist viel leichter zu beurteilen, wenn er
**mitten im Rest der App** steht: echter Kopf, echte Seitenleiste, echte
Daten, echte Dichte. Eine Seite zum Wegwerfen ganz für sich ist ein leerer
Raum: Dort sieht jede Variante gut aus. Nimm Unterform A, sobald es eine
passende Seite gibt, in der die Varianten wohnen können. Nimm Unterform B
nur, wenn der Probebau wirklich kein Zuhause in der Nähe hat.

### Unterform A: Änderung an einer Seite, die es gibt (bevorzugt)

Die Seite gibt es schon. Die Varianten erscheinen **auf derselben Seite**,
gesteuert über einen Parameter `?variante=` in der Adresse. Das Laden der
Daten, die Parameter und die Anmeldung bleiben, wie sie sind. Nur was
gezeichnet wird, wechselt. Das ist der Standard; nimm ihn, außer es gibt
einen bestimmten Grund dagegen.

Hat das, was du ausprobierst, noch keine eigene Seite, *würde aber
natürlich in einer wohnen* (ein neuer Teil der Übersicht, eine neue Karte
auf der Seite mit den Einstellungen, ein neuer Schritt in einem Ablauf, den
es gibt), ist es trotzdem Unterform A. Bau die Varianten in die Seite ein.

### Unterform B: eine neue Seite (nur als Ausweg)

Nimm sie nur, wenn das, was du ausprobierst, wirklich keine Seite hat, in
der es wohnen kann (etwa eine ganz neue Oberfläche ganz oben, oder ein
Ablauf, der sich nirgends sinnvoll einbauen lässt).

Leg eine **Seite zum Wegwerfen** an, nach der Art, wie das Projekt seine
Seiten schon ordnet. Erfinde keine neue Struktur ganz oben. Benenn sie so,
dass sie offensichtlich ein Probebau ist (etwa mit dem Wort `probebau` im
Pfad oder Dateinamen). Gleiches Muster mit `?variante=`.

Bevor du dich auf Unterform B festlegst, prüf noch einmal: Gibt es wirklich
keine Seite, in die das passt? Eine leere Seite versteckt Probleme im
Entwurf, die eine gefüllte zeigen würde.

In beiden Unterformen ist die schwebende Leiste unten gleich.

## Ablauf

### 1. Die Frage aufschreiben und die Zahl N wählen

Standard sind **3 Varianten**. Mehr als 5 sind nicht mehr ganz verschieden,
sondern nur noch Rauschen, also höchstens 5.

Schreib den Plan in einer Zeile auf, beim Probebau oder als Kommentar oben
in der Datei:

> „Drei Varianten der Seite mit den Einstellungen, umschaltbar über
> `?variante=`, auf der Seite, die es schon gibt.“

Das geht, ob der Mensch da ist, um zu widersprechen, oder nicht.

### 2. Ganz verschiedene Varianten entwerfen

Entwirf jede Variante. Jede hält sich an:

- den Zweck der Seite und die Daten, an die sie herankommt;
- die Bausteine und die Gestaltung des Projekts (TailwindCSS, shadcn, MUI,
  einfaches CSS, was auch immer);
- einen klaren Namen für den Baustein, etwa `VarianteA`, `VarianteB`,
  `VarianteC`.

Die Varianten müssen sich **im Aufbau unterscheiden**: anderes Layout,
andere Ordnung der Informationen, ein anderes Hauptelement zum Bedienen,
nicht nur andere Farben. Drei leicht veränderte Raster aus Karten sind kein
Probebau, sondern Tapete. Werden zwei Entwürfe zu ähnlich, mach einen neu,
mit der ausdrücklichen Vorgabe „kein Raster aus Karten“.

### 3. Sie zusammenstecken

Bau einen einzigen Umschalter auf der Seite:

```tsx
// Pseudo-Code, an das Framework des Projekts anpassen
const variante = searchParams.get('variante') ?? 'A';
return (
  <>
    {variante === 'A' && <VarianteA {...daten} />}
    {variante === 'B' && <VarianteB {...daten} />}
    {variante === 'C' && <VarianteC {...daten} />}
    <ProbebauUmschalter varianten={['A','B','C']} aktuell={variante} />
  </>
);
```

Bei Unterform A (Seite, die es gibt): Lass das ganze Laden der Daten über
dem Umschalter; nur der gezeichnete Teil wechselt je Variante.

Bei Unterform B (neue Seite): Die Seite zum Wegwerfen unter
`probebau/<name>` baut denselben Umschalter ein.

### 4. Die schwebende Leiste bauen

Eine kleine Leiste, fest unten in der Mitte des Bildschirms, mit drei
Teilen:

- **Pfeil links**: geht zur vorigen Variante (nach der ersten kommt die
  letzte).
- **Name der Variante**: zeigt den Buchstaben der aktuellen Variante und,
  wenn die Variante einen Namen hat, auch den, etwa `B (Seitenleiste)`.
- **Pfeil rechts**: geht zur nächsten Variante (nach der letzten kommt die
  erste).

Verhalten:

- Ein Klick auf einen Pfeil ändert den Parameter in der Adresse (über den
  Router des Frameworks, etwa `router.replace` bei Next oder `navigate` bei
  React Router), damit man die Variante weitergeben kann und sie beim Neu
  laden bleibt.
- Tastatur: Auch die Tasten `←` und `→` wechseln. Fang die Pfeiltasten
  nicht ab, wenn ein `<input>`, eine `<textarea>` oder ein Feld mit
  `[contenteditable]` den Fokus hat.
- Sichtbar anders als die Seite (etwa eine Pille mit starkem Kontrast und
  leichtem Schatten), damit klar ist, dass sie nicht zum Entwurf gehört.
- Im fertigen Programm versteckt: an `process.env.NODE_ENV !== 'production'`
  oder etwas Gleichwertiges binden, damit ein Probebau, der aus Versehen
  zusammengeführt wird, die Leiste nicht zu den Benutzern bringt.

Leg den Umschalter in einen einzigen gemeinsamen Baustein, damit beide
Unterformen ihn nutzen können. Leg ihn dorthin, wo im Projekt die
gemeinsamen Bausteine der Oberfläche liegen.

### 5. Übergeben

Nenn die Adresse (und die Buchstaben für `?variante=`). Der Mensch blättert
durch, wann er dazu kommt. Die spannende Rückmeldung ist meist „Ich will
den Kopf von B mit der Seitenleiste von C“: Das ist der Entwurf, den er
wirklich will.

### 6. Die Antwort festhalten und aufräumen

Hat eine Variante gewonnen, halte die Antwort fest (welche Variante und
warum), übernimm die Gewinnerin in den echten Code und halte dann den
Probebau so fest, wie es Regel 6 der [SKILL.md](SKILL.md) beschreibt. Der
Haupt-branch hatte ihn nie, also landet der Commit auf dem branch
`probe/…`:

- **Unterform A**: Die Gewinnerin kommt in die Seite, die es gibt; die
  anderen Varianten und der Umschalter bleiben auf dem branch `probe/…`.
- **Unterform B**: Die Gewinnerin wird eine echte Seite; die Seite zum
  Wegwerfen und der Umschalter bleiben auf dem branch `probe/…`.

Alle Varianten zusammen sind die Quelle aus erster Hand. Darum bleiben sie
auf dem branch `probe/…` committet und kommen nicht in den Müll. Der
Haupt-branch behält weder die Varianten noch den Umschalter; sie würden
schnell veralten und den nächsten Leser verwirren.

## Was du nicht tun sollst

- **Varianten, die sich nur in Farbe oder Text unterscheiden.** Das ist
  eine Kleinigkeit, kein Probebau. Echte Varianten sind sich über den
  Aufbau uneinig.
- **Zu viel gemeinsamer Code zwischen den Varianten.** Ein gemeinsamer
  `<Header>` ist in Ordnung; ein gemeinsames `<Layout>` macht den Sinn
  kaputt. Jede Variante soll das Layout wegwerfen dürfen.
- **Varianten, die echte Daten ändern.** Probebauten, die nur lesen, sind
  in Ordnung. Muss eine Variante etwas ändern, lass sie auf einen Platzhalter
  zeigen: Die Frage ist „Wie soll das aussehen?“, nicht „Funktioniert der
  Server?“.
- **Den Probebau direkt in das fertige Programm übernehmen.** Der Code der
  Variante entstand unter den Regeln eines Probebaus (keine Tests, kaum
  Fehlerbehandlung). Schreib ihn richtig neu, wenn du ihn übernimmst.
