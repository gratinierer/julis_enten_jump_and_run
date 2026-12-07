---
name: plan-pruefen
description: "Prüft ein Vorhaben unter `.vorhaben/`, also seinen `bauplan.md` und seine Aufgaben, gegen den Code und die Regeln der Ablage, und hält das Ergebnis in `plan-pruefung.md` fest. Benutzen, wenn der Mensch bittet, ein Vorhaben, seinen Bauplan oder seine Aufgaben zu prüfen. Prüft Pläne, keinen Code: Für Code gibt es `code-pruefen`. Mit `allein [X]` wechseln sich Prüfung und ein Durchgang von `plan-hinweise-klaeren` mit `allein` bis zu X-mal ab (Standard 3); dabei wird gespeichert, und gefragt wird nur, was der Mensch entscheiden muss."
---

# Plan prüfen

Dieser Skill hat zwei Teile:

- **Für den Agenten**: die genauen Regeln. Sie dürfen technisch sein.
- **Was das Kind sieht**: die Nachrichten, wörtlich als Beispiel. Halte dich
  an ihren Ton und ihre Länge.

---

## Für den Agenten

### Worum es geht

Du prüfst die Plan-Dokumente eines Vorhabens, nicht seinen Code. Das
Ergebnis ist immer die `plan-pruefung.md` des Vorhabens: ein Journal der
Durchläufe und eine bleibende Tabelle der Hinweise.

Der Wert liegt in den späteren Durchläufen: Offene Hinweise werden gegen den
aktuellen Stand neu geprüft, so dass die Tabelle zur Ruhe kommt.

Regeln zur Ablage stehen in `docs/regeln/vorhaben-ablage.md`, besonders im
Abschnitt „Plan-Prüfung“. Was dort steht, gilt.

### Umfang

- **Liest**: in einem ganzen Durchlauf `.vorhaben/<vorhaben>/vorhaben.md`
  (die Idee, die Klärungen und die Zeile `Geschrieben:`),
  `.vorhaben/<vorhaben>/bauplan.md`, `.vorhaben/<vorhaben>/aufgaben/**`
  (auch `fertig/`) und den Code, die Einstellungen und die Dokumente, über
  die das Vorhaben etwas behauptet, dazu die Hilfsdatei
  [MATERIALITY.md](MATERIALITY.md) dieses Skills. In einem teilweisen
  Durchlauf nur, was Schritt 1 vorschreibt. In beiden
  `SICHERHEITS_REGELN.md` im Hauptordner ganz, als Maßstab der Achse
  `regeln` ([rules-axis.md](rules-axis.md)), gelesen von dem, der den
  Durchlauf macht: von dir, wenn du selbst prüfst, vom Helfer-Agenten, wenn
  du ihn schickst. Die Änderungen aus Schritt 0 betreffen nur den Ordner des
  Vorhabens. Für Schritt 3b liest du die Merkzettel in
  `docs/entscheidungen/` und die Hilfsdatei
  [entscheidungen.md](entscheidungen.md) dieses Skills.
- **Schreibt**: nur `.vorhaben/<vorhaben>/plan-pruefung.md` und die
  Merkzettel in `docs/entscheidungen/` (Schritt 3b), und committet sie
  (Schritt 5).
- **Nie**: ändert `bauplan.md`, die Aufgaben oder Code. Ein falscher
  Abschnitt in `bauplan.md` wird ein Hinweis; ihn zu reparieren ist ein
  eigener Schritt, um den der Mensch ausdrücklich bittet.
- **Außer mit `allein`**: `/plan-pruefen <vorhaben> allein [X]` startet
  zwischen den Prüfungen auch `/plan-hinweise-klaeren`, und das ändert das
  Vorhaben und seinen Code. Die Prüf-Schritte schreiben trotzdem nur
  `plan-pruefung.md`. Siehe „Mit `allein`“.
- **Argumente**: das Vorhaben (Nummer, Ordnername oder Pfad), dazu die
  Wörter `allein`, eine Zahl X danach, `ohne-commit` und `ganz`. Diese
  Wörter sind nie ein Vorhaben. `ganz` erzwingt einen ganzen Durchlauf
  (Schritt 0); mit `allein` gilt es nur für die erste Runde, spätere Runden
  sind teilweise. Passt das Argument auf kein Vorhaben oder auf mehrere,
  frag mit K0 nach. Rate nie.

### Regeln für jede Nachricht an das Kind

- Du-Form, kurze Sätze, einfache Wörter. Du sprichst von dir als „ich“.
  Was Helfer-Agenten finden, erzählst du als „meine Helfer“; sie sprechen
  nie selbst mit dem Kind.
- Ein Punkt pro Nachricht. Höchstens eine Frage, am Ende, ohne „oder“.
  Nachrichten, die auf nichts warten, haben keine Frage.
- Bei einer Auswahl gilt der Skill `auswahl-frage`: Die Wahl steht davor als
  Satz, und „Welche Nummer nimmst du?“ ist die einzige Frage.
- Ein Bild nur beim ersten Mal. Das Bild vom Mitschüler, der den Aufsatz
  liest, steht in K2, nur bei der ersten Prüfung dieses Vorhabens (es gibt
  noch keine Journal-Zeile der Art `pruefung`). `commit` erklärst du beim
  ersten Mal als Speicherpunkt im Spiel.
- Keine Technik im Kind-Text: kein sha, kein Worktree, kein Subagent, keine
  Achsen-Namen, keine Git-Befehle, keine Tabellen. Die Regeln, nach denen
  ein Bauplan veraltet ist (der Vergleich mit dem letzten geprüften Stand,
  ganzer oder teilweiser Durchlauf), stehen nur hier im Agenten-Teil; dem
  Kind sagst du höchstens, dass sich seit der letzten Prüfung etwas
  geändert hat.
- Die Hinweis-Nummern `P<n>` darf das Kind sehen: Sie stehen auch in der
  Datei.

### Wer schreibt, prüft nicht selbst

Ein Modell, das einen Plan prüft, den es selbst geschrieben hat, hat
dieselben blinden Flecken, aus denen der Plan entstanden ist. Stell zuerst
fest, wer das Vorhaben geschrieben hat:

1. **Die Zeile `Geschrieben:` in `vorhaben.md`**:
   `Geschrieben: <ISO-Datum> von <Modell>`, oder `von mensch`. Sie gilt: Sie
   reist mit dem Repo.
2. **Fehlt sie**, schau, ob dein Werkzeug eine Sitzungs-Ablage hat, die
   zeigt, welches Modell `bauplan.md` geschrieben hat. Das ist nur ein
   Versuch: Sie liegt nur auf einem Rechner. Findest du nichts, ist der
   Autor unbekannt.

Dann:

- **Ein Mensch hat es geschrieben** → kein Problem. Prüf selbst.
- **Ein anderes Modell hat es geschrieben** → prüf selbst und schreib beide
  Modelle in die Spalte `Von`.
- **Du selbst hast es geschrieben** (dasselbe Modell) → prüf **nicht**
  selbst. Gib den Durchlauf an einen frischen Helfer-Agenten auf einem
  anderen Modell und übernimm seine Hinweise. Sag dem Kind, welches Modell
  prüft und warum (K2). Nur ein ausdrückliches „prüf trotzdem mit demselben
  Modell“ hebt das auf; eine Warnung allein reicht nicht, denn Warnungen
  werden weggeklickt.
- **Autor unbekannt, oder kein anderes Modell da** → sag, was davon
  zutrifft, empfiehl einen Lauf von `/plan-pruefen` in einer Sitzung mit
  einem anderen Modell, und mach nur nach einem Ja des Kindes weiter (K2b).
  Schreib den Kompromiss in die Spalte `Notizen`, damit ein späterer Leser
  weiß, dass der Durchlauf nicht unabhängig war.

Der Helfer-Agent ist **frisch**: kein Wissen aus der Sitzung, die das
Vorhaben geschrieben oder besprochen hat, also nie eine Abspaltung dieser
Sitzung. Er läuft auf einem Modell, das **nicht** der Autor ist. Ein Modell
eines **anderen Herstellers** ist besser (Autor `claude-*` → etwa `gpt-*`
oder `gemini-*`). Sonst geht ein anderes Modell desselben Herstellers
(`claude-opus-5-5` → `claude-sonnet-5-5`), mit schwächerer Unabhängigkeit;
schreib das in die `Notizen`. Nenn die Wahl immer.

Der Helfer-Agent **findet**, dieser Skill **schreibt**: So bleibt die Form
der Datei fest, und offensichtlich falsche Hinweise fallen auf, bevor sie
festgehalten werden. Die Spalte `Von` nennt beide Seiten, etwa
`gpt-6-sol (geschickt; Vorhaben geschrieben von claude-sonnet-5-5)`.

Diese Regel gilt nur für `plan-pruefen`. `plan-hinweise-klaeren` braucht sie
im Gespräch nicht: Dort entscheidet das Kind bei jedem Hinweis mit.

Mit `allein` ist das Kind nicht dabei, und ab Runde 2 hat das steuernde
Modell die Reparaturen geschrieben, die geprüft werden. Darum geht dort
**jede** Prüf-Runde an einen frischen Helfer-Agenten auf einem Modell, das
weder das Vorhaben geschrieben hat noch die Schleife steuert, auch bei einem
Vorhaben, das ein Mensch geschrieben hat. Siehe „Mit `allein`“.

### 0. Speichern, Grundlage, Änderungen

**Zuerst speichern, in jeder Art von Lauf.** Haben `vorhaben.md`,
`bauplan.md`, `aufgaben/**` oder `plan-pruefung.md` des Vorhabens nicht
gespeicherte Änderungen (`git status --porcelain -- .vorhaben/<vorhaben>`,
das zeigt auch neue Dateien), speichere sie vor dem Durchlauf ohne zu fragen
auf dem branch des Vorhabens (Schritt 5), jede Datei mit Namen, mit dem
Betreff `Dokumente von Vorhaben <n> vor der Prüfung speichern (#<n>)`, und
sag es dem Kind (K1, keine Frage). Hat das Kind `ohne-commit` mitgegeben,
beginnt der Durchlauf nicht (K1b): Einen ungespeicherten Stand prüfst du
nicht.

**Grundlage.** Der sha in der Spalte `Geprueft` der neuesten Journal-Zeile
der Art `pruefung` (mindestens 10 Zeichen; eine Zeile der Art `durchgang`
zählt nie).

**Regel-Datei.** Mach jetzt die Prüfung der Regel-Datei aus
[rules-axis.md](rules-axis.md). Sie warnt und hält nie an (K4). Sagt das
Kind darauf, dass du das Datum eintragen sollst, mach es wie in
„Das Datum auf das Wort des Menschen“ dort (K4b); der Durchlauf, der schon
lief, bleibt, wie er ist.

**Ganzer Durchlauf statt teilweise**, mit dem Grund in den `Notizen` der
Journal-Zeile, wenn:

- das Wort `ganz` mitgegeben wurde;
- es noch keine Zeile der Art `pruefung` gibt;
- die neueste Zeile der Art `pruefung` keinen sha hat;
- der sha kein Vorfahr von `HEAD` ist
  (`git merge-base --is-ancestor <sha> HEAD` schlägt fehl, etwa nach einem
  Rebase oder Squash);
- die Änderungen groß sind: mehr als die Hälfte der Dateien des Vorhabens
  geändert, oder mehr als die Hälfte seiner Bytes (vergleich die Größe der
  geänderten Dateien mit `wc -c` über das Vorhaben);
- die `Notizen` der neuesten Zeile der Art `pruefung`
  `sicherheit uebersprungen` sagen und die Regel-Datei jetzt gilt (sie ist
  in Ordnung, oder warnt mit 31 bis 40 Tagen).

**Befehl für die Änderungen**, von dir ausgeführt:

```bash
git diff -M --name-status <sha>..HEAD -- .vorhaben/<vorhaben> ':!.vorhaben/<vorhaben>/plan-pruefung.md'
```

Dann ein Diff pro geänderter Datei. Bei einer Umbenennung (`R<n>`) ein Diff
mit altem und neuem Pfad, weil der neue Pfad allein die ganze Datei als neu
zeigt:

```bash
git diff -M <sha>..HEAD -- <alt> <neu>
```

`plan-pruefung.md` ist ausgenommen, damit die Commits der Prüfung selbst
nicht als Änderung zählen. Eine Aufgabe, die nach `aufgaben/fertig/`
umbenannt wurde, heißt **abgeschlossen** (beim Abschluss fällt auch ihre
Zeile `Wer:` weg): Lies sie nicht ganz neu, aber lies ihre geänderten
Stellen, die Änderung beim Abschluss und jede andere Änderung in diesem
Commit.

**Gemischte Commits.** Such die Commits in `<sha>..HEAD`, die den Ordner des
Vorhabens und andere Pfade ändern
(`git log --format=%h <sha>..HEAD -- .vorhaben/<vorhaben>`, dann für jeden
`git show --name-only --format= <commit>`). Gibt es welche, warne im
Rückblick und in den `Notizen` und nenn die shas und die anderen Pfade (dem
Kind ohne sha: „Ein paar Speicherpunkte haben auch Dateien außerhalb des
Vorhabens geändert.“). Nur warnen, nie anhalten. Reine Code-Commits, die das
Vorhaben nicht berühren, bleiben still. Die Commits dieses Skills, die nur
`plan-pruefung.md` und Merkzettel in `docs/entscheidungen/` ändern (Schritt
5), sind nicht gemischt.

**Noch keine Aufgaben.** Das Vorhaben hat noch keine Aufgaben zum Bauen,
wenn weder `aufgaben/` noch `aufgaben/fertig/` eine Aufgabe ohne Kopfzeile
`Art:` enthält (siehe „Aufgaben mit `Art:`“ in der Ablage). Gibt es dann
schon einen `bauplan.md`, warne im Rückblick und in den `Notizen`, dass nach
dem Teilen in Aufgaben eine zweite Prüfung nötig ist. Nur warnen, nie
anhalten und nie fragen, in jeder Art von Lauf, `allein` eingeschlossen. Das
Angebot am Ende ist dann `/in-aufgaben-teilen`, wenn keine Zeile `offen`
ist.

**Anstoß.** Waren die letzten drei Zeilen der Art `pruefung` alle
teilweise (ihre `Notizen` sagen `teilweise`), sagt der Rückblick, dass ein
ganzer Durchlauf (`ganz`) fällig sein könnte: Behauptungen, die sich nicht
geändert haben, aber nicht mehr zum Code passen, findet nur ein ganzer
Durchlauf.

### 1. Lesen

Lies auch `docs/regeln/vorhaben-ablage.md` (die Regeln, denen das Vorhaben
folgen soll) und schau dir den Stand des Repos an: den aktuellen branch,
`git status`, die letzten Commits zum Thema des Vorhabens.

**Ganzer Durchlauf**: jede Datei des Vorhabens, auch `aufgaben/fertig/`;
abgeschlossene Aufgaben tragen die Entscheidungen, die die offenen erklären.

**Teilweiser Durchlauf**: lies nur

- die Zeile `Geschrieben:` in `vorhaben.md` (für „Wer schreibt, prüft nicht
  selbst“);
- `SICHERHEITS_REGELN.md` ganz, außer Schritt 0 hat sie übersprungen (von
  dem, der den Durchlauf macht);
- die geänderten Stellen aus Schritt 0;
- den Abschnitt der Datei, der jede geänderte Stelle umschließt (die
  nächste Überschrift darüber bis zur nächsten Überschrift derselben
  Ebene);
- ausdrückliche Verweise in diesen Stellen und in offenen Zeilen, nur einen
  Schritt weit: Aufgaben-Nummern, Entscheidungen, genannte Pfade;
- für offene Zeilen und für Abschlüsse, die Schritt 2 nachprüft: den
  Abschnitt, den die Zeile oder der Abschluss nennt, plus den umschließenden
  Abschnitt, und die ganze Datei nur, wenn sie keine Stelle nennt, die man
  finden kann.

Alles Weitere heißt ganzer Durchlauf. Lies in einem teilweisen Durchlauf nie
eine ganze Datei des Vorhabens, weil sie „wichtig sein könnte“. Code,
Einstellungen und Dokumente liest du nur, um eine Behauptung zu prüfen, die
in einer geänderten Stelle, in einem offenen Hinweis oder im Beleg eines
nachgeprüften Abschlusses steht. Ein teilweiser Durchlauf sucht im Code
nicht nach Abweichungen; Code gegen Bauplan ist Sache von `/code-pruefen`.

**Übergabe an einen Helfer-Agenten.** Geht der Durchlauf an einen
Helfer-Agenten (siehe „Wer schreibt, prüft nicht selbst“ und „Mit
`allein`“), machst du Schritt 0 und gibst ihm die Liste der geänderten
Dateien, die Diffs und die offenen und kürzlich geschlossenen Zeilen mit.
`MATERIALITY.md` und `rules-axis.md` nennst du mit absolutem Pfad,
`SICHERHEITS_REGELN.md` mit dem Pfad im Repo (oder stattdessen die Warnung
aus Schritt 0, dass sie übersprungen wird). **Verweise, keine Kopien**: Ein
Auftrag nennt Dateien, er enthält sie nicht. Dateien im Repo nennst du mit
dem Pfad im Repo, Dateien des Skills mit absolutem Pfad, gebildet aus dem
Ordner dieses Skills, wie das Werkzeug ihn meldet. Was keine Datei ist (die
Liste der geänderten Dateien, die Diffs, die Zeilen, die Warnung aus Schritt
0), schreibst du in den Auftrag. Der Auftrag sagt: „Kannst du eine Datei
nicht lesen, die dieser Auftrag nennt, hör auf: Melde den Pfad und den
Fehler und prüf nichts; prüf nie ohne sie.“ Darüber hinaus liest der
Helfer-Agent nur, um einem Verweis aus einer Stelle oder einem Hinweis zu
folgen. Die Regeln zur Unabhängigkeit bleiben.

Meldet der Helfer-Agent eine Datei, die er nicht lesen konnte, ist der
Durchlauf gescheitert: Sag dem Kind, welche Datei fehlt (K3b), schreib keine
Journal-Zeile, keine Hinweise und keinen Merkzettel (Schritte 3b, 4 und 5
fallen weg) und committe nichts. Mit `allein` endet die Schleife dort.

### 2. Zuerst die alten Hinweise neu prüfen

Gibt es `plan-pruefung.md` schon mit Zeilen, prüf die festgehaltenen
Hinweise gegen den *aktuellen* Stand, bevor du nach Neuem suchst: erst die
offenen Zeilen, dann die Abschlüsse.

**Offene Zeilen.** Nimm jede Zeile mit dem Status `offen`:

- Repariert → `erledigt`, mit einem Kommentar mit Datum, was sie repariert
  hat.
- Durch eine spätere Entscheidung überflüssig, nicht repariert →
  `ersetzt`, mit der Entscheidung.
- Bewusst so gelassen → `bleibt-so`, nur wenn der Mensch es sagt.
- Stimmt noch → bleibt `offen`; schreib einen Kommentar dazu, wenn sich der
  Beleg geändert hat.

Kein Agent stuft eine Zeile von `offen` auf `tipp` herab: Sonst könnte ein
Prüfer die Sperre leeren, statt Hinweise zu klären. Das tut nur der Mensch,
mit einer direkten Anweisung, und es wird unter „Tipps“ unten
festgehalten.

Für eine Zeile der Achse `regeln` gelten auch „Hinweise“ und „Ausnahmen“ aus
[rules-axis.md](rules-axis.md): wie sie eingestuft, geschlossen, so gelassen
und nachgeprüft wird.

**Abschlüsse seit der letzten Prüfung.** Jeder darf einen Hinweis schließen
(ein Agent beim Bauen, ein Durchgang von `/plan-hinweise-klaeren`); dieser
Skill *prüft* diese Wechsel *nach*. Nimm jede Zeile, die seit der neuesten
Journal-Zeile der Art `pruefung` geschlossen wurde (`erledigt`,
`bleibt-so`, `ersetzt`), und prüf, ob der Beleg im Kommentar hält:

- Der Beleg hält → die Zeile bleibt zu; kein Kommentar nötig.
- Der Beleg hält nicht → **öffne die ursprüngliche Zeile wieder**, mit
  Datum und dem Grund, warum der Abschluss nicht belegt war. Leg dasselbe
  Problem nie unter einer neuen `P`-Nummer an: Ein falscher Abschluss, der
  als `P23` wiederkommt, versteckt, dass `P7` zu Unrecht geschlossen wurde,
  und genau das ist wissenswert.
- Als **Aufgabe aufgeschrieben** (die Arbeit ist in eine Aufgabe des
  Vorhabens gewandert) → prüf, dass es die Aufgabe gibt und dass sie die
  Arbeit trägt. Verlang **nicht**, dass sie schon gebaut ist: Das
  Aufschreiben erledigt den *Hinweis*, und die Aufgabe hat ihr eigenes
  Leben. Eine Zeile der Achse `regeln`, die als Aufgabe aufgeschrieben
  wurde, öffnest du stattdessen wieder: [rules-axis.md](rules-axis.md),
  „Ausnahmen“.
- Als `bleibt-so` geschlossen → prüf, dass der Kommentar den Grund des
  Menschen nennt, nicht den des Agenten. Ein `bleibt-so`, das sich ein
  Agent selbst eingeredet hat, ist ein eigener Hinweis.

Zeilen, die vor dieser Journal-Zeile geschlossen wurden, hat der
Durchlauf danach schon nachgeprüft; lass sie in Ruhe. Dieser Schritt ist in
teilweisen und ganzen Durchläufen gleich.

**Tipps.** Ein `tipp` ist festgehalten, nicht geschuldet. Prüf ihn nach wie
ein `bleibt-so`: Ein ganzer Durchlauf prüft **alle**, ein teilweiser die,
deren umschließender Abschnitt (der Abschnitt, den `Betrifft` nennt) sich
geändert hat. Besteht ein Tipp den Beleg-Test jetzt doch (er nennt eine
Quelle, gegen die er verstößt, oder sein Fehler lässt sich jetzt zeigen),
ist das ein eigener Hinweis: Leg einen neuen wichtigen Hinweis an, der auf
die Zeile verweist, und ändere die Zeile nie selbst. Tipps bleiben als
Protokoll in der Tabelle.

Lösch nie eine Zeile und nummerier nie um. `P4` bleibt für immer `P4`.

### 3. Neue Hinweise suchen, auf sechs Achsen

Gib jedem Hinweis genau eine Achse, damit eine Prüfung bei der Sache bleibt
und nicht in Wortklauberei abdriftet:

- **fakten**: Eine Behauptung im Vorhaben widerspricht dem Code: Anzahlen,
  Dateipfade, Verhalten einer Schnittstelle, „X ist noch nicht gespeichert“.
  Prüf Zahlen durch Zählen, nicht, indem du dem Vorhaben glaubst.
- **stimmigkeit**: Das Vorhaben widerspricht sich selbst: eine
  Zusammenfassung von Entscheidungen, die noch eine zurückgenommene Antwort
  nennt, ein `Wartet auf:` mit einer Aufgabe, die es nicht gibt, zwei
  Aufgaben, die dieselbe Arbeit beanspruchen, eine Entscheidung, die einem
  Merkzettel in `docs/entscheidungen/` widerspricht, ohne zu sagen, dass sie
  ihn umwirft (Schritt 3b). Ein `Wartet auf:` mit einer
  *abgeschlossenen* Aufgabe ist kein Hinweis; genau so sieht „frei“ aus.
  Ein `Wartet auf:`, das gar keine Aufgaben-Nummer nennt (einen Abschnitt
  des Bauplans, eine Entscheidung), ist `ablage`, unten.
- **vollstaendigkeit**: Arbeit, die das Vorhaben verlangt, aber keiner
  Aufgabe gibt: eine Entscheidung, die keine Aufgabe ausführt, eine
  Abhängigkeit, die niemandem gehört, eine Abnahme, die keine Aufgabe
  erfüllen kann. Nur in ganzen Durchläufen, weil ein teilweiser nicht die
  ganze `vorhaben.md` und den ganzen `bauplan.md` liest: Jeder Punkt unter
  „Unklar“ der Idee steht im Bauplan als geklärt oder ausdrücklich als
  „Nicht drin“.
- **ablage**: Verstoß gegen `docs/regeln/vorhaben-ablage.md`: Zeilen `Wer:`,
  Nummern ab `01`, abgeschlossene Aufgaben in `fertig/`, `Wartet auf:` mit
  Aufgaben-Nummern, wo `bauplan.md` und `plan-pruefung.md` liegen.
- **veraltet**: Das Vorhaben beschreibt eine Welt, die weitergezogen ist:
  Der branch ist schon zusammengeführt, die Zwischenlösung wurde verworfen,
  eine Datei, auf die es sich stützt, gibt es nicht mehr.
- **regeln**: Eine Entscheidung in `bauplan.md` oder in einer Aufgabe
  verlangt oder bringt mit sich, dass eine Regel aus `SICHERHEITS_REGELN.md`
  gebrochen wird, wie [rules-axis.md](rules-axis.md) es festlegt. Die
  Code-Regeln gehören zu keiner Achse.

Nimm lieber Hinweise, die jemanden einen Tag kosten würden; ein Hinweis,
nach dem niemand handeln würde, ist Lärm in einer Tabelle, die so lange
lesbar bleiben muss, wie das Vorhaben lebt.

**Stuf jeden neuen Hinweis ein, wenn du ihn anlegst**, nach dem Beleg-Test
in `MATERIALITY.md`: *wichtig* (`offen`) oder *Tipp* (`tipp`, seine
`Beschreibung` endet mit einer Zeile `Test nicht bestanden: <Grund>`). Keine
Hinweise ist ein voller Erfolg; füll einen Durchlauf nie auf. Die Einstufung
macht nur der Prüfer, mit dem Beleg in der Hand; ein Helfer-Agent stuft
seine eigenen Hinweise ein, und du schreibst sie ab und stufst nie um.

**Doppelte.** Bring einen Punkt nie als neuen Hinweis, solange eine Zeile
mit `tipp` ihn abdeckt, außer der Abschnitt aus ihrem `Betrifft` hat sich
geändert oder der Mensch hat sie zu `offen` gemacht.

Prüf Tatsachen selbst: Lies die Dateien, zähl die Stellen, führ die Suche
aus. Ein Helfer-Agent ist in Ordnung für eine abgeschlossene, breite Suche
(etwa „verlangt irgendeine Aufgabe einen Schlüssel im Code?“); der Schluss
muss trotzdem auf einer Ausgabe stehen, die du gesehen hast.

### 3b. Wichtige Entscheidungen auf Merkzettel schreiben

Am Ende jedes Durchlaufs, ganz oder teilweise, schaust du, ob der Bauplan
eine Entscheidung enthält, die einen Merkzettel braucht. Das machst immer
du selbst, auch wenn ein Helfer-Agent geprüft hat: Ein Merkzettel hält fest,
was entschieden ist; er prüft nichts. Die Regeln, die Vorlage und die
Nummern stehen in [entscheidungen.md](entscheidungen.md).

- **Wo du suchst**: in `bauplan.md` unter „Entscheidungen zum Bauen“,
  „Entscheidungen zum Testen“ und „Nicht drin“, dazu in den `## Klärungen`
  von `vorhaben.md`. In einem teilweisen Durchlauf nur in den geänderten
  Stellen aus Schritt 0. Gibt es noch keinen `bauplan.md`, fällt der Schritt
  weg.
- **Wann**: nur, wenn eine Entscheidung alle drei Bedingungen aus
  `entscheidungen.md` erfüllt. Sonst schreibst du keinen. Keiner ist das
  normale Ergebnis; such nie einen, um etwas zu haben.
- **Schon da**: Hält ein Merkzettel, der gilt, dieselbe Entscheidung schon
  fest, schreibst du keinen neuen.
- **Neu**: Schreib den Merkzettel nach der Vorlage, mit der nächsten Nummer.
  `Vorhaben:` ist dieses Vorhaben, `Datum:` das Datum von heute. Schreib nur,
  was im Vorhaben steht; erfinde keinen Grund dazu. Steht kein Grund da,
  schreibst du keinen Merkzettel; in einem ganzen Durchlauf wird das ein
  Hinweis der Achse `vollstaendigkeit`: „Die Entscheidung … braucht einen
  Grund im Bauplan.“
- **Umgeworfen**: Widerspricht eine Entscheidung einem Merkzettel, der gilt,
  und sagt das Vorhaben ausdrücklich, dass es diesen umwirft, schreibst du
  einen neuen Merkzettel mit `Ersetzt: NNNN` und gibst dem alten nur die
  Zeile `Ersetzt durch: NNNN`. Sein Text bleibt sonst, wie er ist. Sagt das
  Vorhaben es nicht, schreibst du keinen Merkzettel und änderst den alten
  nicht: Das wird ein wichtiger Hinweis der Achse `stimmigkeit`, der beide
  nennt. Nur der Mensch entscheidet, ob die alte Entscheidung fällt.
- Einen Hinweis aus diesem Schritt legst du selbst an, mit
  `<datum>: gefunden in Schritt 3b` als Kommentar.

Nenn jeden neuen Merkzettel in den `Notizen` der Journal-Zeile
(`merkzettel 0003`, `merkzettel 0004 ersetzt 0002`). Dem Kind sagst du dazu
höchstens einen Satz mit dem Bild vom Merkzettel, warum wir es so bauen, im
Rückblick (K5, mit `allein` K8). Er hat nie eine Frage.

### 4. `plan-pruefung.md` schreiben, dann berichten

Erst festhalten, dann reden: Eine Prüfung, die nicht gespeichert ist, ist
weg, wenn die Sitzung abbricht. Fehlt die Datei, leg sie nach der Vorlage
[plan-pruefung.md](plan-pruefung.md) dieses Skills an (siehe „Dateiform“).
Dann schick den Bericht als mehrere Nachrichten:

1. **K5, der Rückblick**, ohne Frage: wie viele neue Hinweise, wie viele
   jetzt erledigt, wie viele noch offen, und jeder offene Hinweis als
   Aufzählung ohne Nummern-Liste: `P<n>`, worum es geht, in einem kurzen
   Satz. Wichtige Hinweise zuerst. Dazu, in einfachen Worten, jede Warnung
   aus Schritt 0 (Regel-Datei, gemischte Commits, noch keine Aufgaben, ganzer
   Durchlauf fällig) und der eine Satz zu neuen Merkzetteln aus Schritt 3b.
   Keine Hinweise ist ein voller Erfolg: Sag das so.
2. **K6, die Tipps**, als eigene Nachricht ohne Frage, nur wenn es Tipps
   gibt: alle auf einmal, als Aufzählung. Sie brauchen keine Antwort. Sagt
   das Kind, dass ein Tipp doch wichtig ist, wird er `offen`, mit dem Grund
   des Kindes.
3. **Das Angebot** nach [next.md](next.md), als eigene Nachricht, erst nach
   dem Commit (Schritt 5).

Zeilen sind bleibend, aber nicht unfehlbar: Das Kind kann jeden Hinweis
danach auf `bleibt-so` bringen; das ist ein normales Ergebnis, kein Fehler
der Prüfung.

### 5. `plan-pruefung.md` speichern

Committe sie ohne zu fragen, außer `ohne-commit` wurde mitgegeben: Diesen
Skill zu starten, ist die ausdrückliche Bitte darum (siehe „Speichern ohne Rückfrage“ in
`docs/regeln/commit-regeln.md`).

- Sorg vor dem Durchlauf für den branch, nicht danach: Steht der Lauf
  nicht auf dem branch des Vorhabens, wechselt er selbst dorthin und legt
  ihn an, wenn er fehlt, nach „Der feste Weg“ in
  `docs/regeln/commit-regeln.md`. Du fragst nicht danach.
- Ungespeicherte Dokumente des Vorhabens hat Schritt 0 schon erledigt.
- Stage nur `plan-pruefung.md` und die Merkzettel aus Schritt 3b, jede
  Datei mit Namen. Der Betreff ist
  `Plan von Vorhaben <n> prüfen, P<a>-P<b> festgehalten (#<n>)`, oder
  `Plan von Vorhaben <n> prüfen, keine neuen Hinweise (#<n>)`. Der Text sagt,
  was das Nachprüfen der Abschlüsse ergeben hat, ob der Durchlauf ganz
  oder teilweise war und welche Merkzettel dazugekommen sind; die Trailer
  folgen den Commit-Regeln. Push nie.

### Mit `allein`

`/plan-pruefen <vorhaben> allein [X]` prüft, klärt die Hinweise mit
`/plan-hinweise-klaeren <vorhaben> allein` und prüft wieder, ohne Rückfrage.
Gefragt wird nur, was das Kind selbst entscheiden muss. Ein Autopilot der
Kommandozeile ist **nicht** `allein`, nur das Argument. Wählt das Kind beim
Angebot eines Skills die Nummer, die den Aufruf mit `allein` zeigt, zählt
das wie getippt.

**Argumente**

- **X** ist die größte Zahl von Durchgängen, eine ganze Zahl ab 1, Standard
  3. Die Schleife läuft `Prüfung, (Durchgang, Prüfung) × bis zu X`, endet
  also immer mit einer Prüfung: Die letzten Reparaturen werden geprüft, und
  `plan-pruefung.md` ist für die Sperre vor dem Bauen nicht veraltet.
- `allein 0`, `allein -1`, `allein foo`: ungültig, danach wird am Anfang
  gefragt.
- `allein ohne-commit` lehnst du am Anfang ab (K7b): Die Schleife braucht
  Commits, um Fortschritt zu messen. Ein einfaches `ohne-commit` geht für
  einen einzelnen Durchlauf.

**Am Anfang fragen, dann allein**

Frag alles, was die Schleife brauchen könnte, vor Runde 1, eine Frage pro
Nachricht, und nie mitten in der Schleife:

- ein Argument, das nicht genau ein Vorhaben unter `.vorhaben/` trifft (K0);
- ein ungültiges X, oder `allein ohne-commit`, wie oben;
- das Prüf-Modell: eins, das weder das Vorhaben geschrieben hat **noch** die
  Schleife steuert, wie in „Wer schreibt, prüft nicht selbst“. Gibt es keins,
  sag das und hör auf;
- die **Grundlage**: Führ `scripts/pruefen` einmal aus, weil ein Durchgang
  neben den Dokumenten auch Code ändern kann. Gibt es das Skript nicht, sag
  in einer Zeile, dass ohne Prüfbefehl gearbeitet wird, und mach weiter.
  Schlägt es schon jetzt fehl, frag (K7): erst reparieren, oder ohne
  Prüfbefehl weiter. Im zweiten Fall machen die Durchgänge eine Reparatur
  nicht rückgängig für einen Fehler, den die Grundlage schon zeigte.

**Die Schleife**

1. **Prüfen**: Schritte 1 bis 5, an einen frischen Helfer-Agenten auf dem
   gewählten Modell, ohne das Angebot am Ende; Schritt 3b machst du
   selbst. Schritt 0 läuft wie geschrieben (Runde 1 beachtet `ganz`), und du gibst die Diffs an den
   Helfer-Agenten. `Geprueft` ist der kurze sha (mindestens 10 Zeichen) von
   `HEAD` vor dem eigenen Commit der Prüfung. Eine Prüfung, die an einer
   unlesbaren Datei gescheitert ist (Schritt 1, „Übergabe an einen
   Helfer-Agenten“), beendet die Schleife sofort: kein Durchgang.
2. **Ende, sauber**, wenn keine Zeile `offen` ist.
3. **Ende, Grenze**, wenn X Durchgänge gelaufen sind.
4. **Ende, kein Fortschritt**, ohne Durchgang, wenn jede offene Zeile als
   „wartet noch“ übersprungen würde (siehe „Überspring, was noch wartet“ in
   `plan-hinweise-klaeren`): Der Durchgang könnte sich nur wiederholen.
5. **Durchgang**: Starte `/plan-hinweise-klaeren <vorhaben> allein` in
   dieser Sitzung, mit dem Skill-Tool, damit diese Sitzung die einzige
   bleibt, die `plan-pruefung.md` und die Commits schreibt. Er committet pro
   Hinweis und gibt seine Ergebnisse zurück, dazu, ob er **Fortschritt**
   gemacht hat: eine andere Datei als `plan-pruefung.md` geändert und die
   Änderung behalten.
6. **Ende, kein Fortschritt**, wenn er keinen gemacht hat. Alles, was
   übrig ist, braucht das Kind, also würde eine neue Prüfung sich
   wiederholen; `bauplan.md` und `aufgaben/` sind seit der letzten Prüfung
   gleich, also ist sie nicht veraltet.
7. **Prüfbefehl**, wenn der Durchgang eine Datei außerhalb von `.vorhaben/`
   und `docs/` geändert hat: Führ `scripts/pruefen` aus, wenn es das gibt.
   Schlägt es fehl, über die Grundlage hinaus, hör nach der nächsten Prüfung
   auf und nenn den Fehler als etwas, das das Kind braucht.
8. Weiter mit 1.

Tipps halten die Schleife nie am Laufen: Eine Runde, die nur Tipps bringt,
endet mit „Ende, sauber“, weil ein Tipp nicht `offen` ist. Der Durchgang
übergeht sie, und der Abschluss nennt sie.

Der Durchgang lässt offen, was das Kind braucht (Entscheidungen zum Bauen
oder zum Inhalt, die das Vorhaben nicht festhält, Unklares, Ausnahmen,
zerstörende Reparaturen oder solche außerhalb des Auftrags, wichtige
Hinweise, Dateien mit fremden ungespeicherten Änderungen, Reparaturen, nach
denen der Prüfbefehl fehlschlug), und macht weiter.

**Abschluss mit `allein`**

Mehrere Nachrichten, in dieser Reihenfolge, jede ohne Frage außer dem
Angebot:

1. **K8, der Rückblick**: wie viele Runden, warum die Schleife endete
   (sauber, Grenze, kein Fortschritt, ein fehlgeschlagener Prüfbefehl, oder
   eine gescheiterte Prüfung mit der fehlenden Datei), wie viele
   Speicherpunkte (Commits) es gab, mit ihren Betreffen als Aufzählung
   (ohne sha), jede Warnung zur Regel-Datei aus Schritt 0 und der eine Satz
   zu neuen Merkzetteln aus Schritt 3b.
2. **K9, je ein Hinweis, der das Kind braucht**, eine Nachricht pro
   Hinweis: `P<n>`, worum es geht, und warum das Kind entscheiden muss.
   Dazu zählen die Zeilen, die Schritt 4 als „wartet noch“ fand.
3. **K10, was ich allein entschieden habe**: jeder Hinweis mit Ausgang und
   Grund, als Aufzählung, und jede Aufgabe, die die Schleife neu
   aufgeschrieben hat, mit dem Satz, dass sie selbst noch nicht geprüft
   ist.
4. **K11, die Tipps**: jede Zeile mit `tipp` (`P<n>`, `Betrifft`,
   Beschreibung), damit das Kind einen zu `offen` machen kann. Diese
   Nachricht kommt immer, auch wenn es keine gibt („keine Tipps“).
5. **Das Angebot** nach [next.md](next.md).

### Braucht und danach

Braucht: nichts; es prüft, was das Vorhaben enthält. Danach: Am Ende eines
Laufs, den das Kind gestartet hat, mach das Angebot, das [next.md](next.md)
auswählt.

### Dateiform

Die Vorlage ist die Datei [plan-pruefung.md](plan-pruefung.md) in diesem
Skill-Ordner. Sie ist die einzige Quelle: Auch `vorhaben-starten` legt die
leere Datei danach an. Kopier sie, wenn die Datei im Vorhaben fehlt, und
setz `<n>-<kurzname>` ein.

**Journal**: eine Zeile pro Durchlauf, die neueste unten.

- `Datum`: Datum und Uhrzeit des Durchlaufs, ISO.
- `Art`: `pruefung` oder `durchgang`. `pruefung` heißt: Dieser Skill hat das
  Vorhaben und den Stand geprüft. `durchgang` heißt:
  `/plan-hinweise-klaeren` ist die vorhandenen Hinweise durchgegangen und hat
  die Dokumente geändert, ohne sie neu zu prüfen. Nur eine Zeile der Art
  `pruefung` belegt eine Prüfung, und die Sperre vor dem Bauen vergleicht mit
  der neuesten Zeile der Art `pruefung`: Ein Durchgang darf ein Vorhaben nie
  frisch geprüft aussehen lassen.
- `Geprueft`: der sha, den der Durchlauf geprüft hat (`HEAD` bei seinem
  Start, mindestens 10 Zeichen), die Grundlage des nächsten teilweisen
  Durchlaufs. Nie `Arbeitsstand`: Ein ungespeichertes Vorhaben wird zuerst
  gespeichert (Schritt 0).
- `Von`: der Agent oder das Modell, das ihn gemacht hat, oder der Mensch.
  Ein kurzer Blick eines Menschen und ein Durchlauf eines Modells sind nicht
  derselbe Beleg.
- `Hinweise`: `3 neu, 2 erledigt, 4 noch offen`. Dazu `1 wieder geöffnet`,
  wenn das Nachprüfen eine Zeile wieder geöffnet hat, damit ein unbelegter
  Abschluss schon im Journal sichtbar ist. Tipps zählst du extra:
  `2 neu (1 tipp)`.
- `Notizen`: ein Satzteil dazu, was sich seit dem letzten Durchlauf
  geändert hat, wenn etwas; der Grund für einen ganzen Durchlauf (Schritt
  0), Warnungen zu gemischten Commits und zur Regel-Datei
  (`sicherheit uebersprungen: …` bei einem Wegfall), und `ganz` oder
  `teilweise`.

**Hinweise**: eine Zeile pro Hinweis, angehängt in der Reihenfolge, in der
sie gefunden wurden.

- `#`: `P1`, `P2`, … nie zweimal vergeben, nie umnummeriert.
- `Status`: `offen` / `erledigt` / `bleibt-so` / `ersetzt` / `tipp`
  (festgehalten, nicht geschuldet; vom Prüfer bei einem neuen Hinweis
  gesetzt, der den Beleg-Test von `MATERIALITY.md` nicht besteht, nie bei
  einer schon `offen`en Zeile). Nur der Mensch wechselt zwischen `offen` und
  `tipp`, mit einer direkten Anweisung; der Durchlauf schreibt den Wechsel
  mit dem Grund des Menschen auf.
- `Achse`: eine der sechs.
- `Betrifft`: die Aufgabe(n) oder die Datei, um die es geht: `02`,
  `bauplan.md`, `01, 04`.
- `Beschreibung`: der Hinweis in einem Satz, genau genug, um danach zu
  handeln. Nenn die Datei und die Stelle. Ein `tipp` endet mit
  `Test nicht bestanden: <Grund>`.
- `Kommentare`: Notizen mit Datum, die neueste hinten: was ihn erledigt
  hat, wer ihn so gelassen hat, welcher Beleg sich geändert hat. Jede kurz.

Jede Zelle ist eine Zeile. Braucht ein Hinweis einen Code-Block oder
mehrere Absätze, bekommt er unter den Tabellen einen Abschnitt
`## Notizen zu P<n>`, und die `Beschreibung` der Zeile verweist darauf.

### Jeder darf eine Zeile erledigen

Ein Agent, der `P4` beim Bauen von Aufgabe `02` repariert, setzt `P4` sofort
auf `erledigt`, mit einem Kommentar mit Datum; sonst verschwendet die
nächste Prüfung einen Durchlauf darauf, einen toten Hinweis neu
herzuleiten. `/plan-pruefen` *prüft* diese Wechsel *nach*, es ist nicht das
Einzige, das sie machen darf: Schritt 2 prüft jeden Abschluss seit der
letzten Zeile der Art `pruefung` und öffnet jeden wieder, dessen Beleg nicht
hält.

---

## Was das Kind sieht

Beispiel: Vorhaben `4-taschengeld-rechner`. Den Bauplan habe ich selbst
geschrieben, also prüft ein anderes Modell. Es ist die erste Prüfung dieses
Vorhabens.

### K0: Welches Vorhaben

```text
Ich habe zwei Vorhaben gefunden, die passen könnten.

1. 4-taschengeld-rechner
2. 5-taschenlampe

Welche Nummer nimmst du?
```

### K1: Erst gespeichert (keine Frage)

```text
Im Vorhaben „Taschengeld-Rechner“ gab es Änderungen, die noch nicht gespeichert waren.
Geprüft wird nur, was gespeichert ist. Darum habe ich sie gespeichert.
Das ist wie ein Speicherpunkt im Spiel: Du kannst immer dorthin zurück.
```

### K1b: Das Kind will nicht speichern (keine Frage)

Nur, wenn das Kind `ohne-commit` mitgegeben hat und es Ungespeichertes gibt:

```text
Im Vorhaben gibt es Änderungen, die noch nicht gespeichert sind. Du willst heute nicht speichern.
Darum prüfe ich heute nicht.
Wenn du so weit bist, schreib: /plan-pruefen 4
```

### K2: Wer prüft (beim ersten Mal mit Bild, keine Frage)

```text
Den Bauplan habe ich selbst geschrieben. Darum prüfe ich ihn nicht selbst.
Das ist wie bei einem Aufsatz: Wer die Hausaufgabe gemacht hat, korrigiert sie nicht selbst.
Ein Mitschüler sieht andere Fehler als du.
Darum liest ein anderer Prüfer den Plan: das Modell gpt-6-sol.
```

Bei einer späteren Prüfung fällt das Bild weg:

```text
Den Bauplan prüft wieder ein anderer Prüfer: das Modell gpt-6-sol.
```

### K2b: Ich weiß nicht, wer den Plan geschrieben hat

```text
Ich weiß nicht, wer diesen Bauplan geschrieben hat.
Vielleicht war ich es selbst. Dann sehe ich meine eigenen Fehler nicht gut.
Besser prüft ihn ein anderes Modell, in einer neuen Sitzung.

1. Hier aufhören, später mit einem anderen Modell prüfen (mein Vorschlag)
2. Trotzdem jetzt prüfen

Welche Nummer nimmst du?
```

### K3: Ich fange an (keine Frage)

```text
Ich prüfe jetzt den Bauplan und die Aufgaben von Vorhaben 4.
Das dauert einen Moment.
```

### K3b: Die Prüfung ist gescheitert (keine Frage)

```text
Mein Prüfer konnte eine Datei nicht lesen: SICHERHEITS_REGELN.md
Ohne sie prüfe ich lieber nicht. Ich habe nichts aufgeschrieben.
```

### K4: Die Sicherheits-Regeln sind zu alt (keine Frage)

```text
Die Sicherheits-Regeln wurden seit 45 Tagen nicht mehr angeschaut.
Darum prüfe ich diesmal nicht, ob der Plan sie einhält.
Lies bitte SICHERHEITS_REGELN.md durch und trag das heutige Datum oben ein.
Oder sag mir, dass ich das Datum eintragen soll.
```

### K4b: Ich habe das Datum eingetragen (keine Frage)

Das Kind schreibt: „trag du das Datum ein“

```text
Ich habe in SICHERHEITS_REGELN.md oben das Datum von heute eingetragen und gespeichert.
Beim nächsten Prüfen achte ich wieder auf deine Sicherheits-Regeln.
```

### K5: Rückblick (keine Frage)

```text
Mein Prüfer hat 2 Hinweise gefunden.
Ein Hinweis ist wie ein Strich am Rand, den die Lehrerin macht.

- P1: Im Bauplan fehlt, was bei einem leeren Feld passiert.
- P2: Aufgabe 03 wartet auf Aufgabe 06, aber die gibt es nicht.

Alles steht hier: `.vorhaben/4-taschengeld-rechner/plan-pruefung.md`
```

Ohne Hinweise:

```text
Mein Prüfer hat nichts gefunden. Der Plan passt.
```

Mit einem neuen Merkzettel (Schritt 3b) kommt ein Satz dazu:

```text
Mein Prüfer hat nichts gefunden. Der Plan passt.
Ich habe einen Merkzettel geschrieben, warum wir es so bauen: docs/entscheidungen/0001-in-cent-rechnen.md
```

### K6: Tipps (keine Frage)

```text
Dazu gibt es einen Tipp. Er muss nicht erledigt werden.

- P3: Der Name „Rechne“ für den Knopf könnte klarer sein.

Wenn du ihn doch wichtig findest, sag es mir.
```

### K7: Mit `allein`: der Prüfbefehl ist schon rot

```text
Bevor ich anfange, lasse ich den Prüfbefehl laufen.
Er meldet schon jetzt einen Fehler. Das ist wie ein Fahrrad, das schon vor der Fahrt einen Platten hat.

1. Erst den Fehler reparieren (mein Vorschlag)
2. Trotzdem anfangen, ohne den Prüfbefehl

Welche Nummer nimmst du?
```

### K7b: `allein` mit `ohne-commit` (keine Frage)

```text
Allein und ohne Speichern geht nicht zusammen.
Ich brauche die Speicherpunkte, um zu sehen, ob es vorangeht.
Für eine Prüfung ohne Speichern schreib: /plan-pruefen 4 ohne-commit
```

### K8: Mit `allein`: Rückblick (keine Frage)

```text
Ich habe 2 Runden gemacht: prüfen, reparieren, noch einmal prüfen.
Jetzt ist nur noch ein Hinweis offen, und den musst du entscheiden.
Ich habe 3 Speicherpunkte gemacht:

- P1 klären: leeres Feld heißt 0 Euro
- Plan von Vorhaben 4 prüfen, P1-P2 festgehalten
- Plan von Vorhaben 4 prüfen, keine neuen Hinweise
```

### K9: Mit `allein`: ein Hinweis für dich (keine Frage)

```text
P2 braucht dich: Aufgabe 03 wartet auf Aufgabe 06, aber die gibt es nicht.
Ob die Zinsen in dieses Vorhaben gehören, kannst nur du entscheiden.
```

### K10: Mit `allein`: was ich allein entschieden habe (keine Frage)

```text
Das habe ich allein entschieden:

- P1 repariert: Im Bauplan steht jetzt, dass ein leeres Feld 0 Euro heißt.

Neue Aufgaben habe ich keine aufgeschrieben.
```

### K11: Mit `allein`: die Tipps (keine Frage)

```text
Tipps gibt es keine.
```

### K12: Weiter, wenn ein Hinweis offen ist

```text
**Fertig mit plan-pruefen.** Als Nächstes käme, die Hinweise zu klären.

1. /plan-hinweise-klaeren 4 allein (mein Vorschlag: Ich repariere, was ich allein kann. Dich frage ich nur, was du entscheiden musst.)
2. /plan-hinweise-klaeren 4 (wir gehen jeden Hinweis zusammen durch)
3. Jetzt nicht

Welche Nummer nimmst du?
```

### K12b: Weiter, wenn es noch keine Aufgaben gibt

```text
**Fertig mit plan-pruefen.** Als Nächstes käme: /in-aufgaben-teilen 4
Danach prüfe ich den Plan noch einmal, mit den Aufgaben.
Sollen wir gleich weitermachen?
```

### K12c: Weiter, wenn alles passt

```text
**Fertig mit plan-pruefen.** Als Nächstes käme das Bauen: /bauen 4
Sollen wir gleich weitermachen?
```
