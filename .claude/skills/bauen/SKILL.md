---
name: bauen
description: "Baut den Bauplan und die Aufgaben eines Vorhabens unter `.vorhaben/` auf dem branch des Vorhabens: Bau-Helfer bauen die Aufgaben eine nach der anderen, jeder mit `erst-testen`, dann prüft ein Lauf von `code-pruefen` alles, und die fertigen Aufgaben werden abgeschlossen. Nur benutzen, wenn der Mensch darum bittet, ein Vorhaben zu bauen, oder `bauen` aufruft; nie ungefragt starten, etwa gleich nach `in-aufgaben-teilen`."
---

# Bauen

Dieser Skill hat zwei Teile:

- **Für den Agenten**: die genauen Regeln. Sie dürfen technisch sein.
- **Was das Kind sieht**: die Nachrichten, wörtlich als Beispiel. Halte dich
  an ihren Ton und ihre Länge.

---

## Für den Agenten

### Worum es geht

Ein Vorhaben hat einen Bauplan (`bauplan.md`) und Aufgaben, die sagen, wie
er gebaut wird. Das Ziel ist der ganze Bauplan, gebaut auf dem branch des
Vorhabens (dem **Sammel-branch**), und jede Aufgabe so abgeschlossen, wie
die Ablage es verlangt.

Die Regeln zur Ablage stehen in `docs/regeln/vorhaben-ablage.md`, besonders
in „Vor dem Bauen“, „Wartet auf“, „Code-Prüfung“, „Abschluss einer Aufgabe
und eines Vorhabens“ und „Worktrees“. Die Regeln zum Speichern stehen in
`docs/regeln/commit-regeln.md`. Lies beide. Was dort steht, gilt.

Die Aufgaben sind keine Liste von Schritten, sondern ein **Netz** mit
`Wartet auf:`-Zeilen. Es gibt darum immer eine **Front**: die Aufgaben, die
gerade frei sind.

- Starte jeden Helfer-Agenten mit einem frischen Kontext.
- Sprich mit den Helfer-Agenten sparsam, vor allem über **Verweise** auf
  den Bauplan, die Aufgaben, Notizen und frühere Commits. Wiederhole nicht,
  was ein Verweis schon liefert.
- **Bau-Helfer laufen einer nach dem anderen**, nie gleichzeitig
  (Schritt 6).
- Helfer-Agenten sprechen nie mit dem Kind. Was sie melden, erzählst du als
  „meine Helfer“.

### Regeln für jede Nachricht an das Kind

- Du-Form, kurze Sätze, einfache Wörter. Du sprichst von dir als „ich“.
- Ein Punkt pro Nachricht. Höchstens eine Frage, am Ende, ohne „oder“.
  Nachrichten, die auf nichts warten, haben keine Frage.
- Bei einer Auswahl gilt der Skill `auswahl-frage`: Die Wahl steht davor als
  Satz, und „Welche Nummer nimmst du?“ ist die einzige Frage. Höchstens eine
  nummerierte Liste, und das ist die Auswahl.
- Ein Bild nur beim ersten Mal: das Baumhaus in K3, der Platten in K2.
  `commit` erklärst du beim ersten Mal als Speicherpunkt im Spiel, `branch`
  als zweiten Spielstand.
- Keine Technik im Kind-Text: kein sha, kein Worktree, keine Front, kein
  Helfer-Agent, kein Merge-Befehl, kein `Wartet auf:`, keine Tabellen. Die
  Sperren erklärst du in einem Satz; ihre Feinheiten bleiben hier.

### Ablauf

#### 0. Zuerst die Sperre auf die Regel-Dateien

Bevor du Aufgaben liest oder einen Helfer-Agenten startest: Wende Schritt 3a
des Skills `code-pruefen` auf `CODE_REGELN.md` und `SICHERHEITS_REGELN.md`
im Hauptordner an und **halt an**, wo er anhält. Melde jeden Halt zusammen
in einer Nachricht (K1) und schreib nichts. Nach Schritt 3a ist ein
`CODE_REGELN.md`, das noch das unberührte Gerüst ist, nur eine Warnung,
solange `../code-pruefen/MINIMAL-CHANGE.md` da ist (vom Ordner dieses Skills
aus); `SICHERHEITS_REGELN.md` hält trotzdem an. Merk dir die Warnungen für
den Abschlussbericht (K1b dort).

K1 endet mit dem Angebot „Oder sag mir, dass ich das Datum eintragen soll.“
Sagt das Kind das, mach es wie in „Das Datum auf das Wort des Menschen“ in
`../plan-pruefen/rules-axis.md`, aber speichere die Datei noch nicht:
Schritt 2 speichert sie mit den anderen Dokumenten auf dem branch des
Vorhabens. Sag es in einer Nachricht ohne Frage (K1c). Hält danach nichts
mehr an, fang den Lauf mit demselben Argument wieder bei Schritt 0 an.

Dann führ `scripts/pruefen` einmal als **Grundlage** aus, wie in Schritt 3b
von `code-pruefen` (Ausgabe aufgefangen). Ist er rot, frag, ob erst
repariert oder trotzdem gebaut wird (K2). Bei „erst reparieren“ hör auf.

#### 1. Das Vorhaben finden

Aus dem Argument: eine Nummer (`4`), ein Ordnername
(`4-taschengeld-rechner`) oder ein Pfad, der auf genau einen Ordner
`.vorhaben/<vorhaben>/` passt. Vergleich die Nummer mit dem folgenden `-`,
damit `4` nie zu `42-…` passt. Passt es auf keinen oder mehrere, oder fehlt
das Argument, frag (K0). **Hör auf** ohne Vorhaben: Dieser Skill ist für
Vorhaben unter `.vorhaben/`. Für Arbeit außerhalb davon gibt es
`/erst-testen` und `/code-pruefen`.

#### 2. Die Sperre vor dem Bauen und alle Fragen vorher

Immer noch vor jedem Helfer-Agenten. Wende „Vor dem Bauen“ in
`docs/regeln/vorhaben-ablage.md` an: Halt an und frag in jedem seiner drei
Fälle (keine oder leere `plan-pruefung.md`, ein `offen`er Hinweis, eine
veraltete Prüfung) und schreib nichts. Dem Kind erklärst du die Sperre in
einem Satz mit dem Bild vom Baumhaus (K3); welcher Fall es ist und wie du ihn
gefunden hast, bleibt hier. Ein Ja des Kindes hebt die Sperre auf.

Dann kläre gleich alles, was der Lauf und `code-pruefen` mit `allein`
später brauchen, und frag danach nichts davon noch einmal:

- den **branch**, nach Schritt 3;
- das **Modell der Prüfer**: eins, das weder du bist noch die Bau-Helfer
  sind. Gibt es keins, sag es (K5) und hör auf;
- **ungespeicherte Dokumente des Vorhabens** (`vorhaben.md`, `bauplan.md`,
  `aufgaben/**`, `code-pruefung.md`) und ungespeicherte Änderungen an
  `CODE_REGELN.md` und `SICHERHEITS_REGELN.md`: Die Bau-Helfer sehen nur
  Gespeichertes. Speichere sie ohne zu fragen, nach Schritt 3 auf dem
  branch des Vorhabens, jede Datei mit Namen, Betreff
  `Dokumente von Vorhaben <n> vor dem Bauen speichern (#<n>)`, und sag es
  dem Kind (K6, keine Frage);
- die **Grundlage**: das Ergebnis von `scripts/pruefen` aus Schritt 0, mit
  der Antwort des Kindes bei einem roten. Gib es `code-pruefen` mit, dazu
  das Vorhaben, seine Aufgaben und die Endung `(#<n>)` der Commits.

#### 3. Der branch

Bau auf dem branch des Vorhabens, `<n>-<kurzname>`. Stehst du auf einem
anderen branch, etwa auf `main`, wechselst du selbst dorthin und legst ihn
an, wenn er fehlt, wie „Der feste Weg“ in `docs/regeln/commit-regeln.md` es
sagt; du fragst nicht. Hat das Kind von sich aus gesagt, dass das Vorhaben
auf diesem branch gebaut wird, bleibst du (siehe „Welche Nummer ein Commit
trägt“ dort), und die Commits tragen trotzdem `(#<n>)`. Klappt der Wechsel
nicht, halt an und sag dem Kind ohne Frage, was im Weg ist (K4). Jeder
Bau-Helfer arbeitet in seinem eigenen Worktree auf einem branch, der vom
Sammel-branch abzweigt, und ein **Zusammenführ-Helfer** führt ihn zurück.

**Bautagebuch.** Steht der branch fest, häng
`- <ISO-Datum> Lauf begonnen bei <sha>` an
`.vorhaben/<vorhaben>/bautagebuch.md` an. `<sha>` ist `git rev-parse HEAD`
des branches vor dem Commit dieser Zeile. Fehlt die Datei, leg sie mit der
Überschrift `# <n>: Bautagebuch` an. Häng immer nur an: Frühere Zeilen
bleiben, wie sie sind. Committe nur diese Datei, mit Namen, mit dem Betreff
`Bauen von Vorhaben <n> beginnen (#<n>)`. Bei einem **fortgesetzten Lauf**
(die Datei hat schon eine Zeile) sind Aufgaben in `aufgaben/fertig/` und
Aufgaben, deren Commits schon im branch sind, **fertig gebaut**: Sie gehören
nicht mehr zur Front und halten keine andere Aufgabe mehr auf.

**Grundlage der Prüfung.** Das Ende des Bereichs in `Geprueft`
(`<aufgaben> @ <fester-punkt>..<HEAD>`, sein `<HEAD>`) der neuesten
Journal-Zeile der Art `code-pruefung` in `code-pruefung.md`, oder, wenn es
keine gibt, der `<sha>` der ersten Zeile im Bautagebuch (nicht der
Überschrift). Ein fortgesetzter Lauf prüft nur, was keine Zeile der Art
`code-pruefung` abdeckt. Die **offenen Aufgaben früherer Läufe** sind die
offenen Aufgaben des Vorhabens mit einem Commit einer Aufgabe seit dem
`<sha>` dieser ersten Zeile, gefunden mit
`git log <sha>..HEAD --grep='^Aufgabe [0-9]* von Vorhaben <n>$'`. Diese
Zeile im Text markiert einen **Commit einer Aufgabe**; Commits für das
Bautagebuch, für eine Prüfung oder für den Abschluss tragen sie nicht. Merk
dir beides vor dem ersten Zusammenführen.

#### 4. Das Netz der Aufgaben lesen

Lies `bauplan.md` und die Aufgaben in `aufgaben/`. Zähl die offenen Aufgaben
mit `Wer: mensch` auf, zusammen mit den Aufgaben, die auf sie warten
(`Wartet auf:`): Sie werden nicht gebaut, und der Abschlussbericht sagt,
dass das Vorhaben darum noch nicht fertig werden kann. Aufgaben mit einer
Kopfzeile `Art:` (wie `Wer:`) sind Aufgaben zu Unklarem, keine Aufgaben zum
Bauen: Nimm sie nie, aber wer auf sie wartet, wartet weiter, bis sie in
`aufgaben/fertig/` liegen.

#### 5. Erkunden (nach Bedarf)

Brauchen die Aufgaben Erkundung (Dateien im Code, Dokumentation von außen),
nimm einen **Erkundungs-Helfer**. Er muss Dateien speichern können: Seine
Notizen kommen als Markdown unter `.scratch/` im Arbeitsordner. Der Ordner
ist in `.gitignore` (trag ihn ein, wenn er fehlt), und jeder spätere
Helfer-Agent kann ihn lesen. So können sich die Bau-Helfer aufs Bauen
konzentrieren.

#### 6. Die Front nacheinander bauen

Immer eine Aufgabe mit `Wer: agent`, die Schritt 4 nicht übergangen hat,
nie zwei Bau-Helfer zugleich. Parallele Worktrees würden jeder kalt bauen
und prüfen und sich Rechenzeit und Platte streitig machen, für wenig
Gewinn. Jede Aufgabe bekommt einen frischen **Bau-Helfer** in seinem
eigenen Worktree `bau`, auf einem eigenen branch, der vom Sammel-branch
abzweigt; Pfad und Name stehen in „Worktrees“ in
`docs/regeln/vorhaben-ablage.md` (`../<repo>-bau-<n>-<NN>` auf
`bau/<n>-<NN>-<kurzname>`). Die Commits auf diesen branches und die des
Zusammenführ-Helfers sind die eigenen Commits dieses Skills; ihn zu starten
ist die Bitte darum (siehe „Speichern ohne Rückfrage“ in `docs/regeln/commit-regeln.md`),
nicht ums Pushen. Jeder Bau-Helfer:

- prüft, bevor er anfängt, dass sein Worktree auf dem Sammel-branch steht,
  und setzt ihn sonst darauf zurück;
- liest `CODE_REGELN.md` und `SICHERHEITS_REGELN.md` (Verweise, keine
  Kopien) und hält sich daran, dazu an die Grundregel kleinste Änderung in
  `../code-pruefen/MINIMAL-CHANGE.md`, vom Ordner dieses Skills aus (gib ihm
  den absoluten Pfad);
- endet seinen Bericht mit einem Schlussteil: was er übergangen oder nicht
  geprüft hat, und jedes Risiko, das du dem Kind nennen musst;
- startet mit dem Skill-Tool `erst-testen`, um die Aufgabe zu bauen. Er
  findet sie über den Verweis auf ihre Datei unter
  `.vorhaben/<vorhaben>/aufgaben/` (der Auftrag kopiert die Aufgabe nicht);
- **Prüfstellen**: Die Aufgaben-Datei ersetzt die Bestätigung durch das
  Kind, die `erst-testen` sonst holt und die ein Lauf ohne das Kind nicht
  bekommt. Er nimmt die Prüfstellen, die die Aufgabe nahelegt, und nennt
  sie im Commit-Text in der Zeile `Nahtstellen: …`; der Bauplan-Prüfer von
  `code-pruefen` prüft sie. Lässt die Aufgabe eine Prüfstelle unklar, hört
  er auf, committet nichts und meldet die unklare Prüfstelle. Die Aufgabe
  bleibt offen;
- **Commits**: Der Betreff endet mit `(#<n>)`, der Text hat die Zeilen
  `Aufgabe NN von Vorhaben <n>` und `Nahtstellen: …`, und die Trailer sind
  die der Commit-Regeln (`Assisted-by: AI`) plus eine Zeile
  `Co-Authored-By: <Modell> <noreply-Adresse>`, die das Modell nennt, das
  committet. Daraus liest `code-pruefen` den Autor und die Aufgaben;
- führt die Spitze des Sammel-branches in seinen eigenen branch zusammen
  und lässt `scripts/pruefen` laufen (wenn es ihn gibt und er kein Gerüst
  ist; Ausgabe aufgefangen, gelesen werden nur der Exit-Code und bei einem
  Fehler die letzten etwa 40 Zeilen), bevor er „fertig“ meldet. Hat das
  Kind bei einer roten Grundlage „trotzdem bauen“ gewählt, zählen nur
  Fehler, die die Grundlage nicht schon zeigte. Bei einem Fehler repariert
  er und lässt ihn noch einmal laufen; ein zweiter Fehler hält die Aufgabe
  an.

Sag dem Kind vor der ersten Aufgabe in einer Nachricht ohne Frage, dass du
jetzt baust (K7), und nach jeder Aufgabe in einer Zeile, dass sie gebaut
ist (K8).

#### 7. Zusammenführen

Ist ein Bau-Helfer fertig, führt ein **Zusammenführ-Helfer** seinen branch
in den Sammel-branch, mit Commits nach der Regel aus Schritt 6. Dann
entfernst du den Worktree und den branch dieses Bau-Helfers. Eine
**angehaltene** Aufgabe (unklare Prüfstelle oder zweimal roter Prüfbefehl)
wird nicht zusammengeführt: Sie bleibt offen, ihr Worktree und ihr branch
bleiben für den Abschlussbericht, und Aufgaben, die auf sie warten,
warten weiter. Sag dem Kind, warum sie angehalten ist (K8b).

#### 8. Die nächste Aufgabe

Ändert sich die Front, nimm die nächste Aufgabe, die `Wer: agent` hat,
weder fertig gebaut noch angehalten ist und auf keine Aufgabe wartet, die
weder zusammengeführt (in diesem Lauf oder einem früheren) noch in
`aufgaben/fertig/` ist, und geh zurück zu Schritt 6. Die kleinste Nummer
kommt zuerst. Eine angehaltene Aufgabe beendet den Lauf nicht: Spätere
Aufgaben, die nicht auf sie warten, laufen trotzdem.

#### 9. Prüfen, was zusammengeführt ist

Läuft, wenn die Front leer ist, auch wenn noch Aufgaben offen sind (sie
warten auf ein anderes Vorhaben, haben `Wer: mensch` oder sind angehalten).
Prüf zuerst, ob es etwas zu prüfen gibt: einen Commit einer Aufgabe (wie in
Schritt 3 gefunden, mit der Grundlage der Prüfung als `<sha>`) nach der
Grundlage der Prüfung. Ein fortgesetzter Lauf, der nichts Neues
zusammengeführt hat, prüft trotzdem frühere Zusammenführungen nach dieser
Grundlage, die noch keine Prüfung abdeckt. Gibt es keinen, melde „kein
Commit einer Aufgabe nach der Grundlage der Prüfung“, lass die Prüfung weg,
lass jede Aufgabe offen und geh zu Schritt 11.

Sonst starte mit dem Skill-Tool `/code-pruefen <grundlage> allein 6` auf dem
Sammel-branch. Gib in demselben Aufruf als einfachen Text mit, was
`code-pruefen` mit `allein` sonst am Anfang fragt: das Vorhaben und die
Aufgaben (die dieses Laufs und die offenen Aufgaben früherer Läufe aus
Schritt 3), etwa „Aufgaben 01, 02 von Vorhaben 4“, das Modell der Prüfer,
das Ergebnis der Grundlage und dass seine Commits auf `(#<n>)` enden. Der
Bauplan-Prüfer prüft die Zeile `Nahtstellen:` jedes Commits einer Aufgabe
gegen `## Was gebaut wird` und `## Abnahme` seiner Aufgabe; das tut
`code-pruefen` schon von sich aus. Es prüft, klärt die Hinweise mit
`code-hinweise-klaeren` und prüft die Reparaturen wieder. Weil `/bauen` es
gestartet hat, macht es am Ende kein Angebot.

#### 10. Abschließen

Schließ erst ab, wenn `code-pruefen` sauber endet (kein Hinweis zu den
geprüften Aufgaben ist `offen`). Verschieb dann jede zusammengeführte
Aufgabe, gegen die kein Hinweis `offen` ist, nach `aufgaben/fertig/`, nach
„Abschluss einer Aufgabe und eines Vorhabens“ in
`docs/regeln/vorhaben-ablage.md`:

- Ändern ihre Commits Dateien außerhalb von `.vorhaben/` und `docs/`, muss
  vorher eine Journal-Zeile der Art `code-pruefung` in `code-pruefung.md`
  die Aufgabe nennen und mit ihrem Bereich bis zum letzten solchen Commit der
  Aufgabe reichen, und kein Hinweis gegen sie darf `offen` sein. Sonst
  bleibt sie offen.
- Lösch beim Verschieben ihre Zeile `Wer:`.

Committe nur die Verschiebungen, mit Namen, mit dem Betreff
`Gebaute Aufgaben von Vorhaben <n> abschließen (#<n>)`. Nach der Grenze der
Schleife, ohne Fortschritt oder bei einem roten Prüfbefehl verschiebst du
nichts und berichtest, was die Prüfung für das Kind übrig lässt. Aufgaben,
die nicht zusammengeführt sind (sie warten, haben `Wer: mensch` oder sind
angehalten), bleiben offen.

Schließen die Verschiebungen die letzte offene Aufgabe des Vorhabens, ist
das Angebot am Ende, das Vorhaben abzuschließen (K12b). Erst nach einem Ja:
Prüf auf doppelte Nummern (siehe „Doppelte Nummern“ in der Ablage) und
nummerier bei einem Fund um, bevor du den Ordner verschiebst; sag dem Kind
dann in einer Nachricht ohne Frage die neue Nummer (K13b). Dann
`git mv .vorhaben/<vorhaben> .vorhaben/fertig/<vorhaben>` und ein Commit mit
dem Betreff `Vorhaben <n> abschließen (#<n>)`. Es gibt keinen Dienst im
Netz, bei dem etwas geschlossen wird.

#### 11. Bericht

Der Bericht ist geteilt, wie im Bauplan verlangt, als mehrere Nachrichten:

1. **K10, der Rückblick, ohne Frage**: der branch, die Speicherpunkte mit
   ihren Betreffen (ohne sha), wie die Prüfung ausging, welche Aufgaben
   fertig sind und welche offen bleiben und warum (angehaltene mit dem
   Hinweis, dass ihr Stand aufgehoben ist), dazu jede Warnung aus Schritt 0
   (K1b).
2. **K10b, wie man das Ergebnis benutzt, ohne Frage**: wo das Ergebnis
   liegt (Ordner oder Datei), wie das Kind es öffnet oder startet, in
   einfachen Schritten als Aufzählung ohne Nummern (die eine nummerierte
   Liste bleibt der Auswahl im Angebot vorbehalten), und als Aussage der Satz „Wenn du magst, starte ich
   es für dich. Schreib dann einfach: starte es.“ Lies das aus dem Bauplan,
   den Aufgaben und dem gebauten Code ab. Ist in diesem Lauf keine Aufgabe
   gebaut worden, lass die Nachricht weg.
3. **K11, je ein Punkt pro Nachricht, ohne Frage**: jeder Fund außerhalb des
   Auftrags und jedes Risiko aus den Schlussteilen der Bau-Helfer (was
   übergangen oder nicht geprüft wurde), eine Nachricht pro Punkt.
4. **Das Angebot** aus „Braucht und danach“, als letzte Nachricht.

Schreibt das Kind „starte es“, starte oder öffne das Ergebnis so, wie es in
K10b steht, sag in einer Zeile ohne Frage, was du gestartet hast, und zeig
dann das Angebot noch einmal.

Push nie, außer das Kind bittet ausdrücklich darum.

#### 12. Aufräumen

Prüf, dass kein Worktree und kein branch eines zusammengeführten Bau-Helfers
übrig ist; Schritt 7 sagt, welche bleiben.

### Braucht und danach

Braucht: eine aktuelle Plan-Prüfung ohne `offen`en Hinweis (die Sperre in
Schritt 2). Danach mach das erste Angebot, das passt:

- **`code-pruefung.md` oder `plan-pruefung.md` hat noch eine Zeile `offen`**:
  „**Fertig mit bauen.** Als Nächstes käme, die Hinweise zu klären, die dich
  brauchen.“ Als Auswahl (Skill `auswahl-frage`), eine Nummer pro Datei mit
  einer `offen`en Zeile, in dieser Reihenfolge, dann „Jetzt nicht“ (K12):
  `/code-hinweise-klaeren <vorhaben>` (geht die offenen Code-Hinweise einzeln
  mit dem Kind durch), `/plan-hinweise-klaeren <vorhaben>` (dasselbe für die
  Plan-Hinweise). Die erste Nummer ist `(mein Vorschlag)`. Nummer 1 oder ein
  einfaches Ja startet sie.
- **Die letzte offene Aufgabe ist abgeschlossen**: „**Fertig mit bauen.**
  Als Nächstes käme, das Vorhaben abzuschließen.“ und „Sollen wir gleich
  weitermachen?“ (K12b). Ein Ja schließt es ab wie in Schritt 10; danach
  eine Zeile ohne Frage (K13).
- **Sonst**: „**Fertig mit bauen.** Als Nächstes käme
  `/wie-gehts-weiter <vorhaben>`“ und „Sollen wir gleich weitermachen?“
  (K12c).

Der gewählte Schritt läuft in dieser Sitzung, als Aufruf durch das Kind.
Jede andere Antwort beendet den Lauf; sag dann in einer Zeile ohne Frage,
mit welchem Befehl es später weitergeht.

---

## Was das Kind sieht

Beispiel: Vorhaben `4-taschengeld-rechner` mit den Aufgaben 01 und 02. Es
ist das erste Bauen dieses Vorhabens.

### K0: Welches Vorhaben

```text
Ich habe zwei Vorhaben gefunden, die passen könnten.

1. 4-taschengeld-rechner
2. 5-taschenlampe

Welche Nummer nimmst du?
```

### K1: Eine Regel-Datei hält das Bauen an (keine Frage)

```text
Ich kann heute nicht bauen. Mir fehlt etwas:

- SICHERHEITS_REGELN.md wurde seit 45 Tagen nicht mehr angeschaut.

Lies die Datei bitte durch, verbessere sie, wenn nötig, und trag oben das heutige Datum ein.
Dann schreib noch einmal: /bauen 4
Oder sag mir, dass ich das Datum eintragen soll.
```

### K1c: Ich habe das Datum eingetragen (keine Frage)

Das Kind schreibt: „trag du das Datum ein“

```text
Ich habe in SICHERHEITS_REGELN.md oben das Datum von heute eingetragen.
Jetzt baue ich.
```

### K1b: Eine Regel-Datei ist bald zu alt (keine Frage)

```text
Die Code-Regeln wurden seit 34 Tagen nicht mehr angeschaut.
Ich baue trotzdem. Nach 40 Tagen geht das nicht mehr.
```

### K2: Der Prüfbefehl ist schon rot

```text
Bevor ich baue, lasse ich den Prüfbefehl laufen.
Er meldet schon jetzt einen Fehler. Das ist wie ein Fahrrad, das schon vor der Fahrt einen Platten hat.

1. Erst den Fehler reparieren (mein Vorschlag)
2. Trotzdem bauen

Welche Nummer nimmst du?
```

### K3: Die Sperre vor dem Bauen (beim ersten Mal mit Bild)

Der Plan wurde noch nie geprüft:

```text
Bevor man ein Baumhaus baut, schaut ein Erwachsener auf den Plan. Dein Bauplan wurde noch nicht geprüft.
Mein Vorschlag: Erst prüfen mit /plan-pruefen 4.
Soll ich trotzdem jetzt bauen?
```

Ein Hinweis ist noch offen:

```text
Im geprüften Plan ist noch ein Hinweis offen: P2, die Anzeige bei 0 Euro fehlt.
Mein Vorschlag: Erst den Hinweis klären mit /plan-hinweise-klaeren 4.
Soll ich trotzdem jetzt bauen?
```

Der Plan hat sich seit der Prüfung geändert:

```text
Der Bauplan hat sich geändert, seit er geprüft wurde.
Mein Vorschlag: Ihn noch einmal prüfen mit /plan-pruefen 4.
Soll ich trotzdem jetzt bauen?
```

### K4: Ich komme nicht auf den Spielstand des Vorhabens (keine Frage)

```text
Ich wollte auf den Spielstand von Vorhaben 4 wechseln. Ein branch ist wie ein zweiter Spielstand.
Das geht gerade nicht: In diesem Spielstand gibt es Änderungen, die noch nicht gespeichert sind.
Darum baue ich heute nicht.
```

### K5: Es gibt keinen zweiten Prüfer (keine Frage)

```text
Ich finde kein anderes Modell, das meinen Code prüfen kann.
Selbst prüfen will ich ihn nicht, darum baue ich heute nicht.
```

### K6: Ich habe das Vorhaben gespeichert (keine Frage)

```text
Im Vorhaben „Taschengeld-Rechner“ gab es Änderungen, die noch nicht gespeichert waren.
Ich habe sie gespeichert, damit meine Helfer sie beim Bauen sehen. Das ist wie ein Speicherpunkt im Spiel: Du kannst immer dorthin zurück.
```

### K7: Ich fange an (keine Frage)

```text
Ich baue jetzt Aufgabe für Aufgabe, zuerst Aufgabe 01.
Zu jeder Aufgabe schreibe ich erst einen Test und baue dann.
Das dauert eine Weile.
```

### K8: Eine Aufgabe ist gebaut (keine Frage)

```text
Aufgabe 01 ist gebaut, getestet und gespeichert.
```

### K8b: Eine Aufgabe ist angehalten (keine Frage)

```text
Aufgabe 02 habe ich angehalten.
In der Aufgabe steht nicht klar, wo der Test nachschauen soll. Raten will ich nicht.
Mein Stand ist aufgehoben. Ich mache mit den anderen Aufgaben weiter.
```

### K10: Rückblick (keine Frage)

```text
Ich bin fertig mit dem Bauen von Vorhaben 4.

- Aufgabe 01 und 02 sind gebaut, geprüft und liegen in „fertig“.
- Meine drei Prüfer haben nichts mehr gefunden, das offen ist.

Ich habe 4 Speicherpunkte gemacht:

- Bauen von Vorhaben 4 beginnen
- Zinsen pro Woche ausrechnen
- Sparziel anzeigen
- Gebaute Aufgaben von Vorhaben 4 abschließen
```

### K10b: So benutzt du das Ergebnis (keine Frage)

```text
Dein Taschengeld-Rechner liegt im Ordner „taschengeld-rechner“.

So startest du ihn:

- Öffne den Ordner „taschengeld-rechner“.
- Mach die Datei „index.html“ mit einem Doppelklick auf.
- Gib ein, wie viel du sparen willst.

Wenn du magst, starte ich es für dich. Schreib dann einfach: starte es.
```

### K11: Ein Punkt für dich (keine Frage)

```text
Das ist mir beim Bauen aufgefallen:
Der Rechner zeigt Beträge ohne Cent. Das stand nicht in den Aufgaben, darum habe ich es so gelassen.
```

### K12: Weiter, wenn noch etwas offen ist

```text
**Fertig mit bauen.** Als Nächstes käme, die Hinweise zu klären, die dich brauchen.

1. /code-hinweise-klaeren 4 (mein Vorschlag: wir gehen die Code-Hinweise zusammen durch)
2. /plan-hinweise-klaeren 4 (wir gehen die Plan-Hinweise zusammen durch)
3. Jetzt nicht

Welche Nummer nimmst du?
```

### K12b: Weiter, wenn alle Aufgaben fertig sind

```text
**Fertig mit bauen.** Als Nächstes käme, das Vorhaben abzuschließen. Dann liegt es im Ordner „fertig“.
Sollen wir gleich weitermachen?
```

### K12c: Weiter, sonst

```text
**Fertig mit bauen.** Als Nächstes käme: /wie-gehts-weiter 4
Sollen wir gleich weitermachen?
```

### K13: Das Vorhaben ist abgeschlossen (keine Frage)

```text
Vorhaben 4 liegt jetzt im Ordner „fertig“. Du hast es geschafft!
```

### K13b: Das Vorhaben hat eine neue Nummer (keine Frage)

```text
Ein anderes Vorhaben hatte schon die Nummer 4.
Damit nichts durcheinanderkommt, heißt dein Vorhaben jetzt Vorhaben 6.
```
