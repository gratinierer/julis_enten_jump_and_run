---
name: code-pruefen
description: "Prüft die Änderungen seit einem festen Punkt (Commit, branch, Tag oder gemeinsamer Vorfahr) auf drei Achsen: Code-Regeln (hält sich der Code an die aufgeschriebenen Regeln dieses Repos?), Bauplan (macht der Code, was die Aufgabe und der Bauplan verlangen?) und Sicherheit (bricht der Code eine Regel aus `SICHERHEITS_REGELN.md`?). Drei Helfer-Agenten prüfen gleichzeitig, ihre Berichte stehen nebeneinander, und die Hinweise kommen in die `code-pruefung.md` des Vorhabens. Benutzen, wenn der Mensch einen branch, Arbeit in Arbeit oder „alles seit X“ prüfen lassen will. Mit `allein [X]` wechseln sich Prüfung und ein Durchgang von `code-hinweise-klaeren` mit `allein` bis zu X-mal ab (Standard 3); dabei wird gespeichert, und gefragt wird nur, was der Mensch entscheiden muss."
---

# Code prüfen

Dieser Skill hat zwei Teile:

- **Für den Agenten**: die genauen Regeln. Sie dürfen technisch sein.
- **Was das Kind sieht**: die Nachrichten, wörtlich als Beispiel. Halte dich
  an ihren Ton und ihre Länge.

---

## Für den Agenten

### Worum es geht

Du prüfst den Diff zwischen `HEAD` und einem festen Punkt, den der Mensch
nennt, auf drei Achsen:

- **code-regeln**: Hält sich der Code an die aufgeschriebenen Code-Regeln
  dieses Repos?
- **bauplan**: Setzt der Code die Aufgabe und den Bauplan treu um?
- **sicherheit**: Bricht der Code eine Regel aus `SICHERHEITS_REGELN.md`?

Alle drei Achsen laufen als **Helfer-Agenten gleichzeitig**, damit sie sich
nicht gegenseitig beeinflussen; danach sammelt dieser Skill ihre Hinweise.
Jeder Helfer-Agent beginnt mit einem frischen Kontext.

Regeln zur Ablage stehen in `docs/regeln/vorhaben-ablage.md`, besonders im
Abschnitt „Code-Prüfung“; Vorhaben und Aufgaben liegen unter `.vorhaben/`.
Was dort steht, gilt.

### Regeln für jede Nachricht an das Kind

- Du-Form, kurze Sätze, einfache Wörter. Du sprichst von dir als „ich“.
  Was die Helfer-Agenten finden, erzählst du als „meine Prüfer“; sie
  sprechen nie selbst mit dem Kind.
- Ein Punkt pro Nachricht. Höchstens eine Frage, am Ende, ohne „oder“.
  Nachrichten, die auf nichts warten, haben keine Frage.
- Bei einer Auswahl gilt der Skill `auswahl-frage`: Die Wahl steht davor als
  Satz, und „Welche Nummer nimmst du?“ ist die einzige Frage. Höchstens eine
  nummerierte Liste, und das ist die Auswahl.
- Ein Bild nur beim ersten Mal. Das Bild von den drei Lehrern, die auf drei
  Dinge schauen, steht in K5, nur bei der ersten Code-Prüfung dieses
  Vorhabens (es gibt noch keine Journal-Zeile der Art `code-pruefung`).
  `commit` erklärst du beim ersten Mal als Speicherpunkt im Spiel.
- Keine Technik im Kind-Text: kein sha, kein Worktree, kein Subagent, keine
  Git-Befehle, keine Tabellen. Die Achsen nennst du nie mit ihrem Namen,
  sondern als „der Regel-Prüfer“, „der Bauplan-Prüfer“ und „der
  Sicherheits-Prüfer“.
- Die Hinweis-Nummern `C<n>` darf das Kind sehen: Sie stehen auch in der
  Datei.

### Ablauf

#### 1. Den festen Punkt festlegen

Der feste Punkt ist, was der Mensch genannt hat (ein Commit-sha, ein
branch, ein Tag, `main`, `HEAD~5` und so weiter). Fehlt er, frag (K1):
Dein Vorschlag ist der Anfang des Vorhabens auf diesem branch
(`git merge-base main HEAD`); die zweite Wahl, „seit der letzten Prüfung“
(das Ende des Bereichs in `Geprueft` der neuesten Zeile der Art
`code-pruefung`), zeigst du nur, wenn es so eine Zeile gibt. Die Wörter `allein`, eine Zahl X danach, `ohne-commit` und `pruefen=erzwingen`
sind nie der feste Punkt: `/code-pruefen allein` hat keinen. Siehe „Mit
`allein`“.

Halte den Befehl für den Diff einmal fest: `git diff <fester-punkt>...HEAD`
(drei Punkte: gegen den gemeinsamen Vorfahren), und die Liste der Commits
mit `git log <fester-punkt>..HEAD --oneline`.

Prüf, dass der feste Punkt sich auflösen lässt (`git rev-parse
<fester-punkt>`) und der Diff nicht leer ist. So scheitert ein falscher
Name oder ein leerer Diff hier und nicht erst in drei Helfer-Agenten. Ist
der Diff leer, sag es dem Kind in einer Zeile ohne Frage und hör auf.

#### 2. Den Bauplan finden

Die Quelle der Achse `bauplan` ist ein Vorhaben unter `.vorhaben/`: sein
`bauplan.md` und die Aufgaben, die die Änderung umsetzt, in `aufgaben/` oder
`aufgaben/fertig/`. Such sie in dieser Reihenfolge:

1. Das Vorhaben und die Aufgaben, die der Mensch genannt hat, etwa
   „Aufgaben 04 und 05 von Vorhaben 2“.
2. Das Vorhaben aus der Endung `(#<n>)` der Commit-Betreffe
   (`.vorhaben/<n>-*/`), und seine Aufgaben aus den Zeilen
   `Aufgabe NN von Vorhaben <n>` im Text der Commits
   (`git log --format=%B <fester-punkt>..HEAD | grep -E '^Aufgabe [0-9]+ von Vorhaben [0-9]+$'`,
   die Form steht in `docs/regeln/commit-regeln.md`, „Commit-Text einer
   Aufgabe“) oder aus den Aufgaben-Dateien, die der Bereich nach
   `aufgaben/fertig/` verschoben hat.
3. Ist es dann noch unklar, oder reicht der Bereich über zwei Vorhaben,
   frag (K0). Rate nie zwischen zwei Vorhaben.

Merk dir die Nummern des Vorhabens und der Aufgaben für Schritt 7. Sagt der
Mensch, dass es keinen Bauplan gibt, übergeht der Bauplan-Prüfer die Prüfung
und meldet „kein Bauplan da“, und Schritt 7 hält die Prüfung bei dem
Vorhaben fest, das die Commits nennen.

#### 3. Die Quellen der Code-Regeln finden

Such im Repo jede Datei, die beschreibt, wie Code geschrieben werden soll,
außer `SICHERHEITS_REGELN.md`: Die geht nur an den Sicherheits-Prüfer,
damit keine Regel auf zwei Achsen geprüft wird. Gibt es `CODE_REGELN.md`
oder `CONTRIBUTING.md`, steht sie auf der Liste.

Die Achse `code-regeln` hat außerdem immer zwei Grundregeln dieses Skills,
auch wenn das Repo nichts aufgeschrieben hat: die **Grundregel kleinste
Änderung**, [MINIMAL-CHANGE.md](MINIMAL-CHANGE.md) (Text mit Regeln, also
kann ein Verstoß ein harter Hinweis sein), und die **Grundregel
Code-Gerüche**, [smell-baseline.md](smell-baseline.md), eine feste Liste
von Code-Gerüchen nach Fowler. Beide liegen in diesem Skill-Ordner. Drei
Regeln binden sie:

- **Das Repo geht vor (bei beiden).** Eine aufgeschriebene Regel des Repos
  gewinnt immer; wo sie etwas erlaubt, das eine Grundregel melden würde,
  fällt der Hinweis weg.
- **Immer eine Abwägung (nur Code-Gerüche).** Jeder Geruch ist eine
  Vermutung („vielleicht Neid auf fremde Daten“), nie ein harter Verstoß.
  Wie bei jeder Regel hier: Was ein Werkzeug schon prüft, übergehst du.
- **Ein Hinweis pro Hunk.** Treffen ein Geruch und ein Verstoß gegen die
  kleinste Änderung denselben Hunk (etwa Vorrat für später), meldest du
  einen Hinweis, der beide nennt: hart, wo er die kleinste Änderung
  verletzt, sonst eine Abwägung.

#### 3a. Sperre auf die zwei Regel-Dateien

Läuft in jeder Art von Lauf, vor Schritt 4 und bevor ein Helfer-Agent
startet, damit eine Absage nichts kostet. Die Sperre ist immer an, ohne
Ausweg, und ihre Grenzen stehen fest. Prüf `CODE_REGELN.md` und
`SICHERHEITS_REGELN.md`, beide im Hauptordner (feste Pfade, keine Suche),
eine nach der anderen, mit den Prüfungen 1 bis 4 aus „Prüfung der
Regel-Datei“ in [rules-axis.md](../plan-pruefen/rules-axis.md) von
`plan-pruefen`: fehlt, leer, Kopfzeile `Zuletzt geprueft: JJJJ-MM-TT`, und
das Alter mit der 40-Tage-Regel. Setz dabei in den Befehlen dort den Namen
der Datei ein, die du gerade prüfst. Nur der Mensch setzt die Kopfzeile;
**dieser Skill ändert weder `Zuletzt geprueft:` noch eine der beiden
Dateien**, außer der Mensch sagt dir, dass du das Datum eintragen sollst
(unten).

Anders als bei `plan-pruefen` **hält dieser Skill an**:

- **Fehlt, leer, Kopfzeile** (Prüfungen 1 bis 3): **Halt.**
- **Alter** 0 bis 30 Tage: in Ordnung. 31 bis 40 Tage: **Warnung**, weiter.
  41 Tage oder mehr: **Halt.**

Eine Ausnahme gilt nur für `CODE_REGELN.md`, solange
[MINIMAL-CHANGE.md](MINIMAL-CHANGE.md) in diesem Skill-Ordner liegt: Ist sie
noch das unberührte Gerüst von `werkstatt-einrichten` (fehlt, leer, oder
ein Datum, das sich nicht lesen lässt, wie `JJJJ-MM-TT`), ist das nur eine
Warnung („die Code-Regeln sind noch das leere Gerüst; es gilt nur die
Grundregel kleinste Änderung“), und die Achse `code-regeln` prüft mit den
Grundregeln. Fehlt `MINIMAL-CHANGE.md`, hält auch das an. Eine gefüllte
`CODE_REGELN.md` mit einem echten Datum wird genau wie oben geprüft, auch
mit dem Alter. `SICHERHEITS_REGELN.md` hält immer an.

Prüf beide Dateien, dann melde jeden Halt zusammen in einer Nachricht
(K2): welche Datei, was fehlt, und dass das Kind sie lesen, wenn nötig
verbessern und das heutige Datum eintragen soll, bevor es den Befehl noch
einmal startet. Sie endet mit dem Angebot „Oder sag mir, dass ich das Datum
eintragen soll.“ Eine Warnung kommt als eigene Nachricht ohne Frage (K2b).

Sagt das Kind nach K2, dass du das Datum eintragen sollst, mach es wie in
„Das Datum auf das Wort des Menschen“ in
[rules-axis.md](../plan-pruefen/rules-axis.md) (K2c). Hält danach nichts
mehr an, fang den Lauf mit denselben Argumenten wieder bei Schritt 3a an;
das Kind muss den Befehl nicht noch einmal schreiben.

Ein Halt hier macht keinen Commit und schreibt nichts. Merk dir jede
Warnung: Schritt 6 und der Abschluss wiederholen sie.

#### 3b. Der Prüfbefehl vorher

Führ den Prüfbefehl des Repos `scripts/pruefen` einmal pro Lauf aus, nicht
pro Helfer-Agent, vor den Helfer-Agenten, damit die Prüfung weiß, ob der
Stand schon rot ist, außer die **Frische-Regel** unten sagt, dass er frisch
ist. Fang die Ausgabe auf
(`mkdir -p .scratch && scripts/pruefen >.scratch/pruefen.log 2>&1`) und lies
nur den Exit-Code und, bei einem Fehler, die letzten etwa 40 Zeilen, damit
eine laute Ausgabe das Kontextfenster nicht füllt. Sein Ergebnis ist eine
Tatsache über den Stand, nie ein Hinweis, und kommt in eine Journal-Zeile
der Art `pruefbefehl` (Schritt 7).

**Frische-Regel.** Jeder volle Lauf von `scripts/pruefen` in diesem Skill
(dieser Schritt, Schritt 7 der Schleife und das Ende eines Durchgangs von
`code-hinweise-klaeren`) folgt einer Regel: Er fällt weg, wenn die neueste
Zeile der Art `pruefbefehl` in `code-pruefung.md`, die einen Lauf
festhält, frisch ist. Frisch heißt, alles davon gilt:

- ihr Ergebnis ist `gruen` (`rot`, `fehlt` und `geruest` sind nie frisch),
  und ihr `Datum` ist heute;
- nach ihr kommen weniger als 10 Zeilen der Art `code-pruefung`.

Dass sich der Code seit dem sha der Zeile geändert hat (durch Reparaturen
oder anders), macht sie absichtlich nicht alt: Die Prüfungen pro Hinweis
decken das ab, und das Risiko ist angenommen. Die Zeile für den Wegfall
nennt es, damit das Alter des Belegs sichtbar bleibt.

Bei einer frischen Zeile fällt der Lauf weg: Halt eine Zeile der Art
`pruefbefehl` fest, mit den `Notizen`
`uebersprungen: frisch gruen bei <sha>, <n> Prüfungen seitdem, Code seitdem geändert (<k> Dateien)`
(`git diff --stat <sha>` außerhalb von `.vorhaben/`; lass den letzten Teil
weg, wenn sich nichts geändert hat), und sag es zu Beginn in einer Zeile
ohne Frage (K3c). `pruefen=erzwingen` (allein oder mit `allein`) lässt ihn
immer laufen.

- **Grün** (Exit 0): halt `gruen` fest.
- **Fehlt** (kein `scripts/pruefen`): **Warnung**, dass nichts geprüft
  wird, und weiter (K3b). Halt `fehlt` fest.
- **Gerüst** (seine Ausgabe sagt, dass er ein leeres Gerüst ist):
  **Warnung**, dass nichts geprüft wird, und weiter (K3b). Halt
  `geruest, nichts geprueft` fest. Ein Gerüst ist nie grün.
- **Rot** (nicht 0): frag (K3), erst reparieren oder ohne den Prüfbefehl
  prüfen. Bei „erst reparieren“ hör auf: kein Commit, nichts geschrieben.
  Sonst mach weiter und halt `rot bei der Grundlage, das Kind wollte weiter`
  fest. Mit `allein` ist das die Frage am Anfang.

Merk dir jede Warnung: Schritt 6 und der Abschluss wiederholen sie.

#### 3c. Der Beleg-Test

Alle drei Helfer-Agenten stufen ihre eigenen Hinweise nach dem Beleg-Test in
[MATERIALITY.md](../plan-pruefen/MATERIALITY.md) von `plan-pruefen` ein.
Schritt 5 nennt die Datei in jedem Auftrag; du selbst liest sie nicht. Sammle
außerdem die vorhandenen Zeilen mit `tipp` aus `code-pruefung.md` (wenn es
welche gibt), die die geprüften Aufgaben nennen, für die Regeln zu Doppelten
und zum Nachprüfen in Schritt 5. Du stufst nie ein: Du schreibst ab.

#### 4. Das Modell der Prüfer wählen

Ein Modell, das seinen eigenen Code prüft, hat dieselben blinden Flecken,
aus denen der Code entstanden ist. Darum laufen alle drei Prüfer auf einem
anderen Modell als dem Autor des Codes, wie bei `plan-pruefen`.

1. **Den Autor finden** aus den Zeilen `Co-Authored-By:` der geprüften
   Commits: `git log <fester-punkt>..HEAD --format=%b | grep -i '^Co-Authored-By:' | sort | uniq -c`.
   Eine Zeile wie `Co-Authored-By: Claude Opus 5.5 <...>` nennt das Modell.
   Such nach der Zeile, nicht mit `%(trailers)`. Nennt keine Zeile ein
   Modell, frag, wer den Code geschrieben hat.
2. **Ein anderes Modell wählen** für alle drei Prüfer, und nenn es (dem
   Kind in K5). Ein Modell eines **anderen Herstellers** ist besser (Code
   von `claude-*` → `gpt-*` oder `gemini-*`); gibt es keins, geht ein
   anderes Modell desselben Herstellers (Sonnet für Code von Opus), und die
   `Notizen` in Schritt 7 sagen das. Bei mehreren Autoren nimm eins, das
   keinen Teil geschrieben hat, oder sag, welche Überschneidung bleibt.
3. **Mit `allein` ab Runde 2** ist der Bereich die eigenen Reparaturen der
   Schleife, also zählt das steuernde Modell auch als Autor: Nimm ein
   Modell, das keins von beiden ist. Das gilt auch, wenn ein Mensch den
   ursprünglichen Code geschrieben hat.
4. **Ist der Autor unbekannt, oder gibt es kein anderes Modell**, sag, was
   davon zutrifft (K5b), und mach nur nach einem Ja des Kindes weiter.
   Schreib den Kompromiss in die `Notizen` in Schritt 7, damit ein späterer
   Leser weiß, dass die Prüfung nicht unabhängig war. Code, den ein Mensch
   geschrieben hat, braucht kein anderes Modell.

#### 5. Die drei Helfer-Agenten gleichzeitig starten

Starte alle drei zusammen, im Vordergrund, auf dem Modell aus Schritt 4,
und sammle die Berichte, die sie zurückgeben. Sag dem Kind vorher in einer
Zeile ohne Frage, dass die Prüfung beginnt (K6).

**Verweise, keine Kopien.** Ein Auftrag nennt Dateien, er enthält sie
nicht. Dateien im Repo nennst du mit dem Pfad im Repo, Dateien des Skills
mit absolutem Pfad, gebildet aus dem Ordner dieses Skills, wie das Werkzeug
ihn meldet. Was keine Datei ist (die vorhandenen Tipps, die Liste der
Commits, der Befehl für den Diff, die Aufträge), schreibst du in den
Auftrag. Jeder Auftrag sagt: „Kannst du eine Datei nicht lesen, die dieser
Auftrag nennt, hör auf: Melde den Pfad und den Fehler und prüf nichts; prüf
nie ohne sie.“ Jeder Auftrag verlangt außerdem, dass der Bericht deutsch
ist.

**Jeder Auftrag enthält auch** den absoluten Pfad von `MATERIALITY.md`, die
vorhandenen Tipps aus Schritt 3c und diesen Text: „Stuf jeden Hinweis, den
du meldest, nach dem Beleg-Test als *wichtig* oder als *Tipp* ein. Ordne
deinen Bericht mit den wichtigen Hinweisen zuerst, dann deine Tipps als ein
Block am Ende mit der Überschrift `Tipps`, jeder mit einer Zeile
`Test nicht bestanden: <Grund>` am Ende. Keine wichtigen Hinweise ist ein
voller Erfolg; füll nie auf. Bring nichts noch einmal, was ein vorhandener
Tipp abdeckt, außer seine Datei aus `Betrifft` hat sich im Bereich
geändert. Besteht ein vorhandener Tipp den Test jetzt, melde ihn als neuen
wichtigen Hinweis, der die Zeile nennt; stuf nie selbst eine Zeile um.“

**Auftrag an den Regel-Prüfer** enthält:

- den ganzen Befehl für den Diff und die Liste der Commits;
- die Quellen der Code-Regeln aus Schritt 3 mit dem Pfad im Repo, **dazu
  `MINIMAL-CHANGE.md` und `smell-baseline.md`** mit absolutem Pfad;
- den Auftrag: „Melde, pro Datei oder Hunk, wo es passt, (a) jede Stelle,
  an der der Diff eine aufgeschriebene Regel verletzt: nenn die Regel
  (Datei und Regel); und (b) jeden Geruch aus `smell-baseline.md` und jeden
  Verstoß gegen die kleinste Änderung, den du siehst: nenn ihn und zitier
  den Hunk; ist ein Hunk beides, gib einen Hinweis, der beide nennt. Trenn
  harte Verstöße von Abwägungen: Verstöße gegen eine aufgeschriebene Regel
  und gegen die kleinste Änderung können hart sein, Gerüche sind immer
  Abwägungen, und eine aufgeschriebene Regel des Repos geht jeder
  Grundregel vor. Übergeh, was ein Werkzeug prüft. Unter 400 Wörtern.“

**Auftrag an den Bauplan-Prüfer** enthält:

- den Befehl für den Diff und die Liste der Commits, dazu den ganzen Text
  der Commits (`git log --format=%B <fester-punkt>..HEAD`), damit er die
  Zeilen `Aufgabe NN von Vorhaben <n>` und `Nahtstellen:` sieht;
- die geprüften Aufgaben-Dateien und `bauplan.md` mit dem Pfad im Repo, mit
  den Abschnitten, die die Aufgaben nennen, ganz zu lesen;
- eine Gliederung vom Rest von `bauplan.md` (nur die Überschriften), nicht
  die Abschnitte, auf die keine Aufgabe verweist. Er darf jeden Abschnitt
  öffnen, dessen Überschrift wichtig aussieht, damit er auch Wünsche melden
  kann, auf die keine geprüfte Aufgabe verweist, liest aber nicht von sich
  aus den ganzen Bauplan;
- den Auftrag: „Melde: (a) was der Bauplan verlangt, aber fehlt oder nur
  halb da ist; (b) Verhalten im Diff, das niemand verlangt hat (zu viel
  gebaut); (c) was umgesetzt aussieht, aber falsch umgesetzt scheint.
  Zitier zu jedem Hinweis die Zeile aus dem Bauplan oder der Aufgabe. Prüf
  die Zeile `Nahtstellen:` jedes Commits einer Aufgabe (er trägt
  `Aufgabe NN von Vorhaben <n>`) gegen `## Was gebaut wird` und `## Abnahme`
  seiner Aufgabe, und melde jede Nahtstelle, die die Aufgabe nicht nahelegt,
  und jeden Commit einer Aufgabe ohne Zeile `Nahtstellen:`. Commits für das
  Bautagebuch, für eine Prüfung oder für den Abschluss haben keine. Unter
  400 Wörtern.“

**Auftrag an den Sicherheits-Prüfer** enthält:

- den Befehl für den Diff und die Liste der Commits;
- `SICHERHEITS_REGELN.md` (den Pfad; er liest die Datei ganz). Für ihn gibt
  es keine Code-Gerüche und keine Abwägungen;
- den Auftrag: „Prüf den Diff gegen `SICHERHEITS_REGELN.md`. Melde nur harte
  Hinweise, jeden mit der Regel, die er bricht (Text oder Überschrift der
  Regel), und dem zitierten Hunk. Übergeh, was ein Werkzeug prüft. Hinweise
  zur Sicherheit sind nie Tipps: Ein Verstoß nennt seine Regel und ist
  wichtig; er stuft sich nie selbst herab, weil ihm die Quelle fehlt. Unter
  400 Wörtern.“

Fehlt der Bauplan, startest du den Bauplan-Prüfer nicht und sagst das im
Bericht.

Meldet ein Helfer-Agent eine Datei, die er nicht lesen konnte, ist der
Durchlauf gescheitert: Sag dem Kind, welche Datei fehlt (K6b), schreib
keine Journal-Zeile und keine Hinweise für diesen Durchlauf (Schritte 6 bis
8 fallen weg) und committe nichts. Mit `allein` endet die Schleife dort.

#### 6. Sammeln und berichten

Halt die Hinweise zuerst fest (Schritt 7), dann berichte. Der Bericht ist
geteilt, als mehrere Nachrichten, jede ohne Frage außer dem Angebot:

1. **K7, der Rückblick**: wie viele wichtige Hinweise jeder der drei
   Prüfer hat (Tipps extra gezählt), und für jeden Prüfer, der etwas
   gefunden hat, das Schlimmste *bei ihm* in einem Satz. Wähl keinen
   Gewinner über die drei hinweg: Genau dieses Gewichten soll die Trennung
   verhindern (siehe „Warum drei Achsen“). Dazu, in einfachen Worten, jede
   Warnung aus 3a und 3b. Keine Hinweise ist ein voller Erfolg: Sag das so.
2. **K8, ein Prüfer pro Nachricht**, nur für Prüfer mit Hinweisen, in der
   Reihenfolge Regel-Prüfer, Bauplan-Prüfer, Sicherheits-Prüfer: sein
   Bericht, wörtlich oder leicht geglättet und in Kinderworten, als
   Aufzählung ohne Nummern (`C<n>`, worum es geht, in einem Satz; eine
   Abwägung beginnt mit „Vielleicht“). Misch nie Hinweise zweier Prüfer und
   ordne sie nicht neu. Jeder Bericht behält die Reihenfolge seines
   Prüfers: wichtige Hinweise zuerst, seine Tipps danach als eigener Block
   in derselben Nachricht, mit dem Satz, dass sie nicht erledigt werden
   müssen. Tipps brauchen keine Antwort; sagt das Kind, dass ein Tipp doch
   wichtig ist, wird die Zeile `offen`, mit dem Grund des Kindes. Du schreibst
   die Einstufung der Prüfer ab, du stufst nie um.
3. **Das Angebot** aus „Braucht und danach“, als eigene Nachricht, erst
   nach dem Commit (Schritt 8).

Was die Prüfer für gut befunden haben, kommt nicht in die Tabelle; ein
kurzer Satz dazu darf in den Rückblick.

#### 7. Die Prüfung festhalten

Schreib die Hinweise in `.vorhaben/<vorhaben>/code-pruefung.md`, bevor du
darüber sprichst, damit sie das Gespräch überdauern. Die Regeln stehen in
`docs/regeln/vorhaben-ablage.md`, „Code-Prüfung“. Fehlt die Datei, leg sie
nach der Vorlage [code-pruefung.md](code-pruefung.md) dieses Skills an und
setz `<n>-<kurzname>` ein.

- **Eine Journal-Zeile** für diesen Lauf: `Datum` ist Datum und Uhrzeit,
  ISO; `Art` ist `code-pruefung`; `Geprueft` nennt die Aufgaben und den
  Bereich als `<aufgaben> @ <fester-punkt kurz>..<HEAD kurz>` (kurze shas
  mit mindestens 10 Zeichen), etwa `04, 05 @ 862ddba1c0..e2b740c7a3`; `Von`
  nennt das Modell der Prüfer und den Autor des Codes, etwa
  `gpt-6-sol (geschickt; Code von claude-opus-5-5)`; `Hinweise` ist
  `<n> neu: <s> code-regeln, <p> bauplan, <x> sicherheit`, dazu
  `(<a> tipp)`, wenn Tipps dabei waren; `Notizen` hält jeden Kompromiss aus
  Schritt 4 fest, etwa
  `Prüfer auf dem Modell des Autors, mit dem Ja des Kindes`, und jede
  Warnung aus 3a.
- **Eine Journal-Zeile der Art `pruefbefehl`** für den Prüfbefehl aus 3b,
  zusammen mit der Zeile der Prüfung geschrieben: `Geprueft` ist
  `@ <HEAD kurz>`, `Von` ist `scripts/pruefen`, `Hinweise` ist `—`, und
  `Notizen` ist das Ergebnis aus 3b. Sie ist eine Tatsache über den Stand:
  Die Sperre vor dem Abschluss einer Aufgabe und die Regeln für den Bereich
  lesen nur Zeilen der Art `code-pruefung`, also übergehen sie sie. Mit
  `allein` schreibt der Prüfbefehl am Ende der Schleife (Schritt 7 der
  Schleife) seine eigene Zeile, mit `Notizen`, die mit
  `ende der schleife: ` beginnen; ein weggefallener Lauf liest sich
  `ende der schleife: uebersprungen: …` wie in 3b.
- **Eine Zeile pro Hinweis** in der Tabelle, angehängt in der Reihenfolge
  des Berichts (code-regeln, bauplan, sicherheit): die nächste freie
  Nummer `C<n>`, Status `offen` (`tipp` bei einem Hinweis, den sein Prüfer
  als Tipp eingestuft hat; seine `Beschreibung` endet mit
  `Test nicht bestanden: <Grund>`), Achse `code-regeln`, `bauplan` oder
  `sicherheit`, `Betrifft` als Aufgabe und Datei (`05, app/rechner.py:17`),
  ein Satz `Beschreibung`, der bei einer Abwägung mit
  „Vielleicht <Geruch>:“ beginnt, und `Kommentare` mit
  `<datum>: gefunden.`
- **Tipps bleiben** als Protokoll in der Tabelle, und kein Agent stuft eine
  `offen`e Zeile zu `tipp` herab; nur der Mensch wechselt eine Zeile
  zwischen den beiden, mit einer direkten Anweisung, und sein Grund wird
  aufgeschrieben. Ein Lauf, dessen Bereich beim genannten festen Punkt
  beginnt, prüft alle vorhandenen Tipps nach; eine spätere Runde mit
  `allein` nur die, deren Datei aus `Betrifft` ihr Bereich geändert hat. Ein
  zu Unrecht als Tipp eingestufter Hinweis ist selbst ein Hinweis, wie ein
  `bleibt-so` ohne Grund.
- Lass weg, was die Prüfer für gut befunden haben: Es gehört in den
  Bericht, nicht in die Tabelle.

Zeilen werden nie gelöscht und nie umnummeriert. `C4` bleibt für immer
`C4`.

#### 8. `code-pruefung.md` speichern

Committe sie ohne zu fragen, außer `ohne-commit` wurde mitgegeben: Diesen
Skill zu starten, ist die ausdrückliche Bitte darum (siehe „Speichern ohne Rückfrage“ in
`docs/regeln/commit-regeln.md`).

- Sorg vor Schritt 5 für den branch, nicht danach: Steht der Lauf nicht
  auf dem branch des Vorhabens, wechselt er selbst dorthin und legt ihn an,
  wenn er fehlt, nach „Der feste Weg“ in `docs/regeln/commit-regeln.md`. Du
  fragst nicht danach. Hatte `code-pruefung.md` schon ungespeicherte
  Änderungen, speichere sie dann zuerst ohne zu fragen, in einem eigenen
  Commit `Dokumente von Vorhaben <n> vor der Prüfung speichern (#<n>)`, und
  sag es dem Kind (K4, keine Frage).
- Stage nur `code-pruefung.md`, mit Namen. Der Betreff ist
  `Code von Aufgaben <aufgaben> prüfen, C<a>-C<b> festgehalten (#<n>)`,
  etwa `Code von Aufgaben 04, 05 prüfen, C12-C15 festgehalten (#2)`, oder
  `Code von Aufgaben <aufgaben> prüfen, keine Hinweise (#<n>)`. Die Trailer
  folgen den Commit-Regeln. Push nie.

Sag dann im Rückblick, dass alles in `code-pruefung.md` steht und dass
`/code-hinweise-klaeren` die offenen Zeilen durchgeht.

### Mit `allein`

`/code-pruefen <fester-punkt> allein [X]` prüft, klärt die Hinweise mit
`/code-hinweise-klaeren <vorhaben> allein` und prüft die Reparaturen wieder,
ohne Rückfrage. Gefragt wird nur, was das Kind selbst entscheiden muss. Ein
Autopilot der Kommandozeile ist **nicht** `allein`, nur das Argument. Wählt
das Kind beim Angebot eines Skills die Nummer, die den Aufruf mit `allein`
zeigt, zählt das wie getippt.

**Argumente**

- **X** ist die größte Zahl von Durchgängen, eine ganze Zahl ab 1, Standard
  3. Die Schleife läuft `Prüfung, (Durchgang, Prüfung) × bis zu X`, endet
  also immer mit einer Prüfung: Die letzten Reparaturen werden geprüft, und
  die Sperre vor dem Abschluss einer Aufgabe kann erfüllt werden.
- `allein 0`, `allein -1`, `allein foo`: ungültig, danach wird am Anfang
  gefragt.
- Ein branch, der wirklich `allein` heißt, wird als `refs/heads/allein`
  angegeben.
- `allein ohne-commit` lehnst du am Anfang ab (K9): Der Bereich der
  Reparaturen und das Messen des Fortschritts brauchen Commits. Ein
  einfaches `ohne-commit` geht für einen einzelnen Durchlauf.
- `pruefen=erzwingen` lässt jeden vollen Lauf von `scripts/pruefen` laufen,
  egal was die Frische-Regel sagt (3b).

**Am Anfang fragen, dann allein**

Frag alles, was die Schleife brauchen könnte, vor Runde 1, eine Frage pro
Nachricht, und nie mitten in der Schleife:

- einen fehlenden festen Punkt, ein ungültiges X oder `allein ohne-commit`;
- die Sperre auf die zwei Regel-Dateien, 3a: Ein Halt beendet den Lauf vor
  Runde 1; eine Warnung bleibt für den Abschluss;
- das Vorhaben und die Aufgaben, wenn Schritt 2 sie nicht klären kann;
- das Modell der Prüfer: eins, das weder den Code geschrieben hat **noch**
  die Schleife steuert, wie in Schritt 4. Gibt es keins, sag das und hör
  auf;
- ungespeicherte Dokumente des Vorhabens (`vorhaben.md`, `bauplan.md`,
  `aufgaben/**`, `code-pruefung.md`): speichere sie ohne zu fragen, jede
  Datei mit Namen, als
  `Dokumente von Vorhaben <n> vor der Prüfung speichern (#<n>)`, und sag es
  dem Kind (K4b, keine Frage);
- die **Grundlage**: der Prüfbefehl aus 3b. Mit `allein` wird ein roter
  Prüfbefehl hier gefragt (K3), nie mitten in der Schleife. Wählt das Kind,
  ohne ihn weiterzumachen, nehmen die Durchgänge eine Reparatur nicht
  zurück für einen Fehler, den die Grundlage schon zeigte.

**Die Schleife**

1. **Prüfen**: Schritte 1 bis 8 auf dem aktuellen Bereich, alle drei
   Prüfer auf dem gewählten Modell, ohne das Angebot am Ende. Der Bereich
   von Runde 1 beginnt beim genannten festen Punkt. Spätere Runden prüfen
   nur die Commits mit den Reparaturen, `<HEAD der vorigen Prüfung>..HEAD`,
   und ihre Journal-Zeilen nennen trotzdem die Aufgaben von Runde 1, als
   `<aufgaben> @ <vorher>..<HEAD>`, damit die Sperre vor dem Abschluss eine
   Zeile sieht, die bis zum letzten Commit jeder Aufgabe reicht. `<HEAD>` ist
   der geprüfte Stand, vor dem eigenen Commit der Prüfung (er ändert nur
   `.vorhaben/`, also schadet er im nächsten Bereich nicht). Eine Prüfung,
   die an einer unlesbaren Datei gescheitert ist (Schritt 5), beendet die
   Schleife sofort: kein Durchgang, kein Prüfbefehl am Ende.
2. **Ende, sauber**, wenn kein Hinweis zu den geprüften Aufgaben `offen`
   ist.
3. **Ende, Grenze**, wenn X Durchgänge gelaufen sind.
4. **Ende, kein Fortschritt**, ohne Durchgang, wenn jeder offene Hinweis zu
   den geprüften Aufgaben als „wartet noch“ übersprungen würde (siehe
   „Überspring, was noch wartet“ in `code-hinweise-klaeren`): Der Durchgang
   könnte sich nur wiederholen.
5. **Durchgang**: Starte `/code-hinweise-klaeren <vorhaben> <aufgaben>
   allein` in dieser Sitzung, mit dem Skill-Tool, damit diese Sitzung die
   einzige bleibt, die `code-pruefung.md` und die Commits schreibt. Er
   committet pro Hinweis und gibt seine Ergebnisse zurück, dazu, ob er
   `bauplan.md` oder `aufgaben/` geändert hat und ob er **Fortschritt**
   gemacht hat: eine andere Datei als `code-pruefung.md` geändert und die
   Änderung behalten.
6. **Ende, kein Fortschritt**, wenn er keinen gemacht hat. Alles, was übrig
   ist, braucht das Kind, also würde eine neue Prüfung sich wiederholen.
7. **Prüfbefehl**: kein voller Lauf zwischen den Runden; die Prüfungen pro
   Hinweis im Durchgang decken sie ab. Führ `scripts/pruefen` einmal aus,
   wenn die Schleife endet (sauber, Grenze oder kein Fortschritt), nach der
   letzten Prüfung, mit aufgefangener Ausgabe wie in 3b und unter der
   Frische-Regel; seine Zeile ist die Zeile am Ende der Schleife aus
   Schritt 7. Schlägt er fehl, über die Grundlage hinaus, nenn den Fehler
   als etwas, das das Kind braucht; eine weitere Runde gibt es nicht.
8. Weiter mit 1.

Tipps halten die Schleife nie am Laufen: Eine Runde, die nur Tipps bringt,
endet mit „Ende, sauber“, weil ein Tipp nicht `offen` ist. Der Durchgang
übergeht sie, und der Abschluss nennt sie.

Der Durchgang lässt offen, was das Kind braucht (Entscheidungen zum Bauen
oder zum Inhalt, die das Vorhaben nicht festhält, Unklares, So lassen,
zerstörende Reparaturen oder solche außerhalb des Auftrags, wichtige
Hinweise, Dateien mit fremden ungespeicherten Änderungen, Reparaturen, nach
denen der Prüfbefehl fehlschlug), und macht weiter.

**Abschluss mit `allein`**

Mehrere Nachrichten, in dieser Reihenfolge, jede ohne Frage außer dem
Angebot:

1. **K10, der Rückblick**: zuerst jede Warnung aus 3a (welche Datei, ihr
   Datum `Zuletzt geprueft:`) und aus 3b (Prüfbefehl fehlt, ist ein Gerüst),
   und ob der Prüfbefehl am Ende lief oder als frisch wegfiel. Dann wie viele
   Runden, warum die Schleife endete (sauber, Grenze, kein Fortschritt, ein
   fehlgeschlagener Prüfbefehl, oder eine gescheiterte Prüfung mit der
   fehlenden Datei), und die Speicherpunkte (Commits) mit ihren Betreffen
   als Aufzählung (ohne sha).
2. **K11, je ein Hinweis, der das Kind braucht**, eine Nachricht pro
   Hinweis: `C<n>`, worum es geht, und warum das Kind entscheiden muss.
   Dazu zählen die Zeilen, die Schritt 4 als „wartet noch“ fand.
3. **K12, was ich allein entschieden habe**: jeder Hinweis mit Ausgang und
   Grund, als Aufzählung. Dazu jede Aufgabe, die die Schleife neu
   aufgeschrieben hat, mit dem Satz, dass sie selbst noch nicht geprüft
   ist, und, wenn ein Durchgang `bauplan.md` oder `aufgaben/` geändert hat,
   dass die Plan-Prüfung jetzt veraltet ist und ein `/plan-pruefen` braucht.
4. **K13, die Tipps**: jede Zeile mit `tipp` zu den geprüften Aufgaben
   (`C<n>`, `Betrifft`, Beschreibung), damit das Kind einen zu `offen`
   machen kann. Diese Nachricht kommt immer, auch wenn es keine gibt
   („keine Tipps“).
5. **Das Angebot** aus „Braucht und danach“.

### Braucht und danach

Braucht: einen Diff seit dem festen Punkt, und `CODE_REGELN.md` und
`SICHERHEITS_REGELN.md`, die die Sperre in 3a bestehen. Danach: Am Ende
eines Laufs, den das Kind gestartet hat, nach dem Commit (ein Durchlauf)
oder den Abschluss-Nachrichten (`allein`), mach das erste Angebot, das
passt, als eigene Nachricht:

- **Ein Hinweis ist `offen`**: Als Nächstes käme, die Hinweise zu klären.
  Biete die zwei Wege als Auswahl an (Skill `auswahl-frage`), jeden mit dem
  Aufruf, den seine Nummer startet (K14):
  1. `/code-hinweise-klaeren <vorhaben> allein` (mein Vorschlag): arbeitet
     die Hinweise ohne Rückfrage ab, speichert nach jedem und lässt offen,
     was das Kind selbst entscheiden muss;
  2. `/code-hinweise-klaeren <vorhaben>`: geht die Hinweise einzeln mit dem
     Kind durch;
  3. Jetzt nicht.

  Nummer 1 oder ein einfaches Ja startet den ersten Weg, Nummer 2 den
  zweiten.
- **Sonst**: „**Fertig mit code-pruefen.** Als Nächstes käme
  `/wie-gehts-weiter <vorhaben>`“ und „Sollen wir gleich weitermachen?“
  (K14b).

Hat `/bauen` diesen Skill gestartet, machst du kein Angebot: `/bauen`
macht danach selbst weiter.

Der gewählte Schritt läuft in dieser Sitzung, als Aufruf durch das Kind.
Jede andere Antwort beendet den Lauf; sag dann in einer Zeile ohne Frage,
mit welchem Befehl es später weitergeht.

### Warum drei Achsen

Eine Änderung kann eine Achse bestehen und an einer anderen scheitern:

- Code, der jede Regel einhält, aber das Falsche baut → **code-regeln
  bestanden, bauplan nicht.**
- Code, der genau macht, was die Aufgabe verlangt, aber die Regeln des
  Repos bricht → **bauplan bestanden, code-regeln nicht.**
- Code, der sauber ist und macht, was verlangt war, aber eine
  Sicherheits-Regel bricht → **code-regeln und bauplan bestanden,
  sicherheit nicht.**

Getrennt berichtet, kann keine Achse eine andere verdecken.

---

## Was das Kind sieht

Beispiel: Vorhaben `4-taschengeld-rechner`, Aufgaben 02 und 03. Den Code
habe ich selbst geschrieben, also prüft ein anderes Modell. Es ist die
erste Code-Prüfung dieses Vorhabens.

### K0: Welches Vorhaben

```text
Die Speicherpunkte gehören zu zwei Vorhaben.

1. 4-taschengeld-rechner
2. 5-taschenlampe

Welche Nummer nimmst du?
```

### K1: Ab wann prüfen

```text
Ich prüfe, was seit einem Speicherpunkt neu gebaut wurde.
Ein Speicherpunkt ist ein commit: wie ein Speicherpunkt im Spiel, zu dem du immer zurückkannst.

1. Alles, was in diesem Vorhaben gebaut wurde (mein Vorschlag)
2. Nur, was seit der letzten Prüfung dazukam

Welche Nummer nimmst du?
```

### K2: Eine Regel-Datei hält die Prüfung an (keine Frage)

```text
Ich kann heute nicht prüfen. Meinen Prüfern fehlt etwas:

- SICHERHEITS_REGELN.md wurde seit 45 Tagen nicht mehr angeschaut.

Lies die Datei bitte durch, verbessere sie, wenn nötig, und trag oben das heutige Datum ein.
Dann schreib noch einmal: /code-pruefen main
Oder sag mir, dass ich das Datum eintragen soll.
```

### K2c: Ich habe das Datum eingetragen (keine Frage)

Das Kind schreibt: „trag du das Datum ein“

```text
Ich habe in SICHERHEITS_REGELN.md oben das Datum von heute eingetragen und gespeichert.
Jetzt prüfe ich.
```

### K2b: Eine Regel-Datei ist bald zu alt (keine Frage)

```text
Die Code-Regeln wurden seit 34 Tagen nicht mehr angeschaut.
Ich prüfe trotzdem. Nach 40 Tagen geht das nicht mehr.
```

Wenn `CODE_REGELN.md` noch das leere Gerüst ist:

```text
In CODE_REGELN.md steht noch nichts.
Darum prüft der Regel-Prüfer nur nach meinen Grundregeln für kleine Änderungen.
```

### K3: Der Prüfbefehl ist schon rot

```text
Bevor ich prüfe, lasse ich den Prüfbefehl laufen.
Er meldet schon jetzt einen Fehler. Das ist wie ein Fahrrad, das schon vor der Fahrt einen Platten hat.

1. Erst den Fehler reparieren (mein Vorschlag)
2. Trotzdem prüfen, ohne den Prüfbefehl

Welche Nummer nimmst du?
```

### K3b: Es gibt keinen Prüfbefehl (keine Frage)

```text
Dieses Repo hat noch keinen Prüfbefehl, der wirklich etwas testet.
Darum prüfen heute nur meine Prüfer, kein Programm.
```

### K3c: Der Prüfbefehl war heute schon grün (keine Frage)

```text
Der Prüfbefehl war heute schon grün. Ich lasse ihn diesmal weg.
Wenn er trotzdem laufen soll, schreib: /code-pruefen main pruefen=erzwingen
```

### K4: Die Prüf-Datei war nicht gespeichert (keine Frage)

```text
In der Datei mit den Code-Hinweisen gab es Änderungen, die noch nicht gespeichert waren.
Ich habe sie zuerst gespeichert, damit nichts verloren geht. Das ist wie ein Speicherpunkt im Spiel.
```

### K4b: Mit `allein`: erst die Dokumente gespeichert (keine Frage)

```text
Im Vorhaben „Taschengeld-Rechner“ gab es Änderungen, die noch nicht gespeichert waren.
Allein kann ich nur arbeiten, wenn alles gespeichert ist. Darum habe ich sie gespeichert.
```

### K5: Wer prüft (beim ersten Mal mit Bild, keine Frage)

```text
Jetzt schauen drei Prüfer auf deinen Code, gleichzeitig.
Das ist wie bei drei Lehrern, die auf drei Dinge schauen:

- Der Regel-Prüfer schaut, ob der Code unsere Regeln einhält.
- Der Bauplan-Prüfer schaut, ob gebaut wurde, was im Bauplan steht.
- Der Sicherheits-Prüfer schaut, ob etwas gefährlich ist.

Den Code habe ich selbst geschrieben. Darum prüft ihn ein anderes Modell: gpt-6-sol.
```

Bei einer späteren Prüfung fällt das Bild weg:

```text
Die drei Prüfer schauen wieder auf deinen Code. Diesmal prüft das Modell gpt-6-sol.
```

### K5b: Ich weiß nicht, wer den Code geschrieben hat

```text
Ich weiß nicht, wer diesen Code geschrieben hat.
Vielleicht war ich es selbst. Dann sehe ich meine eigenen Fehler nicht gut.
Besser prüft ihn ein anderes Modell, in einer neuen Sitzung.

1. Hier aufhören, später mit einem anderen Modell prüfen (mein Vorschlag)
2. Trotzdem jetzt prüfen

Welche Nummer nimmst du?
```

### K6: Ich fange an (keine Frage)

```text
Meine Prüfer schauen jetzt auf Aufgabe 02 und 03.
Das dauert einen Moment.
```

### K6b: Die Prüfung ist gescheitert (keine Frage)

```text
Ein Prüfer konnte eine Datei nicht lesen: SICHERHEITS_REGELN.md
Ohne sie prüfe ich lieber nicht. Ich habe nichts aufgeschrieben.
```

### K7: Rückblick (keine Frage)

```text
Meine Prüfer sind fertig.

- Der Regel-Prüfer hat 1 Hinweis und 1 Tipp.
- Der Bauplan-Prüfer hat 1 Hinweis. Das Wichtigste: Bei einem leeren Feld stürzt der Rechner ab.
- Der Sicherheits-Prüfer hat nichts gefunden.

Alles steht hier: `.vorhaben/4-taschengeld-rechner/code-pruefung.md`
```

Ohne Hinweise:

```text
Meine drei Prüfer haben nichts gefunden. Der Code passt.
```

### K8: Was ein Prüfer gefunden hat (keine Frage)

```text
Der Regel-Prüfer hat das gefunden:

- C1: Vielleicht ein rätselhafter Name. Die Funktion „mach“ sagt nicht, was sie macht.

Dazu ein Tipp. Er muss nicht erledigt werden:

- C2: Zwei Zeilen könnten kürzer sein.

Wenn du den Tipp doch wichtig findest, sag es mir.
```

```text
Der Bauplan-Prüfer hat das gefunden:

- C3: Im Bauplan steht, dass ein leeres Feld 0 Euro heißt. Der Rechner stürzt aber ab.
```

### K9: `allein` mit `ohne-commit` (keine Frage)

```text
Allein und ohne Speichern geht nicht zusammen.
Ich brauche die Speicherpunkte, um zu sehen, ob es vorangeht.
Für eine Prüfung ohne Speichern schreib: /code-pruefen main ohne-commit
```

### K10: Mit `allein`: Rückblick (keine Frage)

```text
Ich habe 2 Runden gemacht: prüfen, reparieren, noch einmal prüfen.
Jetzt ist nur noch ein Hinweis offen, und den musst du entscheiden.
Ich habe 3 Speicherpunkte gemacht:

- Code von Aufgaben 02, 03 prüfen, C1-C3 festgehalten
- C3 klären: leeres Feld heißt 0 Euro
- Code von Aufgaben 02, 03 prüfen, keine Hinweise
```

### K11: Mit `allein`: ein Hinweis für dich (keine Frage)

```text
C1 braucht dich: Der Regel-Prüfer findet den Namen „mach“ unklar.
Ob du den Namen so lassen willst, kannst nur du entscheiden.
```

### K12: Mit `allein`: was ich allein entschieden habe (keine Frage)

```text
Das habe ich allein entschieden:

- C3 repariert: Ein leeres Feld heißt jetzt 0 Euro, wie im Bauplan.

Neue Aufgaben habe ich keine aufgeschrieben.
```

### K13: Mit `allein`: die Tipps (keine Frage)

```text
Dazu gibt es einen Tipp. Er muss nicht erledigt werden.

- C2 (Aufgabe 02, rechner.py): Zwei Zeilen könnten kürzer sein.

Wenn du ihn doch wichtig findest, sag es mir.
```

### K14: Weiter, wenn ein Hinweis offen ist

```text
**Fertig mit code-pruefen.** Als Nächstes käme, die Hinweise zu klären.

1. /code-hinweise-klaeren 4 allein (mein Vorschlag: Ich repariere, was ich allein kann. Dich frage ich nur, was du entscheiden musst.)
2. /code-hinweise-klaeren 4 (wir gehen jeden Hinweis zusammen durch)
3. Jetzt nicht

Welche Nummer nimmst du?
```

### K14b: Weiter, wenn alles passt

```text
**Fertig mit code-pruefen.** Als Nächstes käme: /wie-gehts-weiter 4
Sollen wir gleich weitermachen?
```
