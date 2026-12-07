# Probebau für eine Logik

Eine einzige HTML-Datei, die alles selbst enthält (eine **Vorführung zum
Weitergeben**), mit der jeder einen Ablauf mit Zuständen durch Klicks auf
Knöpfe steuern kann. Nimm diese Form, wenn es um **Regeln dahinter,
Wechsel zwischen Zuständen oder die Form der Daten** geht: um Dinge, die
auf Papier vernünftig aussehen und sich erst falsch anfühlen, wenn man
echte Fälle hindurchschiebt.

Weil es eine Datei ist und man nichts installieren muss, kannst du sie
jemandem ohne Programmier-Wissen geben (einem Kind, einer Designerin, einem
Fachmann), und er spürt den Ablauf selbst. Darum spricht sie seine Sprache,
nicht die des Codes.

## Wann das die richtige Form ist

- „Ich weiß nicht, ob der Ablauf den Fall schafft, in dem erst X und dann Y
  passiert.“
- „Kann ich mit diesem Datenmodell wirklich den Fall darstellen, in dem …“
- „Ich will spüren, wie die Schnittstelle aussehen soll, bevor ich sie
  schreibe.“
- Alles, wo jemand **Knöpfe drücken und zusehen will, wie sich der Zustand
  ändert**.

Lautet die Frage „Wie soll das aussehen?“, ist das die falsche Form. Nimm
[OBERFLAECHE.md](OBERFLAECHE.md).

## Ablauf

### 1. Die Frage aufschreiben

Bevor du Code schreibst, schreib auf, welchen Ablauf und welche Frage du
ausprobierst. Ein Absatz, oben in der Vorführung (sichtbar als Einleitung,
nicht nur als Kommentar). Ein Logik-Probebau, der die falsche Frage
beantwortet, ist reine Verschwendung. Darum steht die Frage ausdrücklich
da, damit man sie später prüfen kann, ob der Mensch gerade zusieht oder
erst später darauf zurückkommt.

### 2. Die Logik in ein Modul zum Mitnehmen packen

Leg die eigentliche Logik (den Teil, der die Frage beantwortet) in einen
einzigen `<script>`-Block, geschrieben als kleines, reines Modul, das man
später herausheben und in den echten Code legen könnte. Die Seite drumherum
ist zum Wegwerfen; dieses Modul nicht.

Die richtige Form hängt von der Frage ab:

- **Ein reiner Reducer**: `(zustand, aktion) => zustand`. Gut, wenn
  Aktionen einzelne Ereignisse sind und der Zustand ein einziger Wert ist.
- **Eine Zustandsmaschine**: ausdrückliche Zustände und Übergänge. Gut,
  wenn „Welche Aktionen sind gerade überhaupt erlaubt?“ Teil der Frage ist.
- **Ein paar reine Funktionen** über einem einfachen Datentyp. Gut, wenn es
  keinen versteckten aktuellen Zustand gibt, nur Umwandlungen.
- **Eine Klasse oder ein Modul mit klaren Methoden**, wenn die Logik
  wirklich einen laufenden inneren Zustand besitzt.

Nimm die Form, die am besten zur Frage passt, *nicht* die, die sich am
leichtesten an eine Seite hängen lässt. Halte sie rein: kein DOM, kein
`document`, keine Knopf-Handler, die hineingreifen. Die Seite ruft das
Modul auf; nichts fließt in die andere Richtung. Das macht den Probebau
über sein eigenes Leben hinaus nützlich: Ist die Frage beantwortet, wandert
der bestätigte Reducer, die Maschine oder die Funktionen für sich allein in
das echte Modul.

### 3. Die HTML-Datei zum Weitergeben bauen

Eine Datei, einfaches HTML, CSS und JavaScript: kein Framework, kein
Bundler, kein Server, alles direkt in der Datei, damit sie mit einem
Doppelklick aufgeht und es übersteht, per E-Mail weitergeschickt zu werden.
Jeder soll sie starten können, indem er sie öffnet.

Schreib sie für jemanden ohne Programmier-Wissen, auf Deutsch. Jede
Beschriftung ist in der **Sprache der Sache**, nicht des Codes: Knöpfe und
Zustand lesen sich wie das, worum es geht, nicht wie der Reducer. Erklär
in einfachen Worten, was passiert.

Ordne sie klar, von oben nach unten:

1. **Titel und ein Satz Erklärung**, was man mit dieser Vorführung
   erkunden kann (die Frage aus Schritt 1).
2. **Aktueller Zustand**: der ganze wichtige Zustand, als lesbares Feld
   (beschriftete Felder, keine rohe JSON-Ausgabe), nach jedem Klick neu
   gezeichnet, damit die Änderung sichtbar ist. Wo es hilft, heb hervor,
   was sich gerade geändert hat.
3. **Knöpfe zum freien Spielen**: ein Knopf pro Aktion, immer verfügbar,
   damit jeder den Ablauf in beliebiger Reihenfolge anstoßen kann. Jeder
   Klick führt seine Aktion aus und zeichnet den Zustand neu.
4. **Geführte Durchgänge**: eine Reihe von **Szenarien**, eines pro Reiter.
   Jeder Reiter hat eine kurze Beschreibung in einfacher Sprache (welche
   Lage er herstellt und worauf man achten soll) und darunter die
   **Knöpfe, die man drücken soll**, in ihrer Reihenfolge. Jeder Schritt
   ist ein echter Knopf: Ein Klick führt die Aktion aus und geht zum
   nächsten Schritt. Ein Durchgang beginnt immer im selben Anfangszustand,
   damit das Szenario jedes Mal gleich läuft.

Wähl Szenarien, die die schwierigen Fälle zeigen, die auf Papier schwer zu
durchdenken sind: den glatten Weg, einen kniffligen Grenzfall und einen
Versuch, etwas zu tun, das verboten sein sollte.

Mach sie schön, aber schlicht: saubere Schrift, viel Abstand, eine
Akzentfarbe. Keine Animationen, keine Spielereien: nichts, was mit dem
Zustand und den Knöpfen um Aufmerksamkeit kämpft.

### 4. Übergeben

Gib dem Menschen die Datei, oder öffne sie für ihn. Er klickt sich durch
die Durchgänge und spielt frei, wann er dazu kommt. Spannend wird es, wenn
er sagt „Moment, das dürfte gar nicht gehen“ oder „Komisch, ich dachte, X
wäre anders“: Das sind die Fehler in der *Idee*, und um die geht es. Will
er neue Aktionen oder ein neues Szenario, bau sie ein. Probebauten wachsen.

### 5. Die Antwort und den Probebau festhalten

Hat der Probebau seine Frage beantwortet, halte die Antwort fest und dann
den Probebau so, wie es die [SKILL.md](SKILL.md) beschreibt (Regel 6). Was
das bei einer Logik heißt: Der bestätigte Reducer, die Maschine oder die
Funktionen wandern in das echte Modul (die übernommene Entscheidung); die
HTML-Hülle kommt mit auf den branch zum Wegwerfen, der den Probebau als
Quelle aus erster Hand aufhebt. Weil sie eine Datei ist, die alles selbst
enthält, lässt sie sich dort jederzeit wieder starten.

## Was du nicht tun sollst

- **Keine Tests dazuschreiben.** Ein Probebau, der Tests braucht, ist kein
  Probebau mehr.
- **Nicht an die echte Datenbank hängen.** Nimm Zustand im Speicher, außer
  die Frage dreht sich genau ums Speichern.
- **Nicht verallgemeinern.** Kein „Was, wenn wir später X können wollen“.
  Der Probebau beantwortet eine Frage.
- **Logik und Seite nicht vermischen.** Greift das reine Modul auf das DOM,
  auf `document` oder auf Knopf-Handler zu, kann man es nicht mehr
  herausheben. Halte die Seite als dünne Hülle um ein reines Modul.
- **Kein Framework, kein Bundler, kein Server.** Eine Datei, die man
  doppelt anklickt; eine React-App oder ein Entwicklungs-Server macht das
  Weitergeben kaputt.
- **Die HTML-Hülle nie in den echten Code übernehmen.** Die Seite ist
  dafür gemacht, von Hand durchgeklickt zu werden. Das Logik-Modul
  dahinter ist der Teil, der sich lohnt.
