---
name: werkstatt-einrichten
description: "Richtet dieses Repo als Werkstatt für Vorhaben ein: ein Git-Repo mit `.gitignore`, `AGENTS.md` mit dem Namen des Haupt-Agenten und den Sprachregeln, Vorhaben als Markdown unter `.vorhaben/` mit eigener Nummerierung, die Regeln in `docs/regeln/` und die Gerüste `CODE_REGELN.md`, `SICHERHEITS_REGELN.md` und `scripts/pruefen`. Einmal ausführen, bevor die anderen Skills der Werkstatt benutzt werden."
disable-model-invocation: true
---

# Werkstatt einrichten

Dieser Skill hat zwei Teile:

- **Für den Agenten**: die genauen Regeln. Sie dürfen technisch sein.
- **Was das Kind sieht**: die Nachrichten, wörtlich als Beispiel. Halte dich
  an ihren Ton und ihre Länge.

---

## Für den Agenten

### Worum es geht

Dieser Skill legt an, was die anderen Skills der Werkstatt in jedem Repo
erwarten. Der Aufbau ist fest, kein Menü:

- **Vorhaben-Ablage**: immer Markdown im Repo, als **Vorhaben** mit
  nummerierten **Aufgaben**, unter `.vorhaben/`. Die Nummer eines Vorhabens
  vergibt `/vorhaben-starten` selbst, im Repo. Es gibt kein Konto und keinen
  Dienst im Netz dafür.
- **Commit-Regeln**: wie Agenten in diesem Repo committen.
- **`Wer:`**: die zwei Werte `Wer: agent` und `Wer: mensch`.
- **Identität und Sprachregeln**: der Name des Haupt-Agenten und die Regeln
  für jede Nachricht an das Kind, in `AGENTS.md`.
- **Git**: ein Repo und eine `.gitignore` mit Basisblock und den Blöcken der
  erkannten Sprachen.

**Du fragst nur eine Sache: den Namen des Haupt-Agenten.** Alles andere
entscheidest du selbst, ohne Nachfrage, und sagst am Ende in einer Nachricht
ohne Frage, was du angelegt hast. Es gibt keinen Entwurf zum Absegnen und
kein Formular (kein `ask_user`).

### Regeln für jede Nachricht an das Kind

- Du-Form, kurze Sätze, einfache Wörter. Du sprichst von dir als „ich“.
- Ein Punkt pro Nachricht. Höchstens eine Frage, und zwar am Ende, ohne
  „oder“. In diesem Skill gibt es genau eine Frage: die nach dem Namen (K1).
- Keine nummerierte Liste in diesem Skill: Es gibt keine Auswahl.
- Keine Technik im Kind-Text: kein sha (auch keine Commit-Nummer wie
  `3eee689`), kein Worktree, kein Subagent, keine Befehle außer dem einen
  Aufruf `/vorhaben-starten` am Ende.
- Nach K3 kommt nichts mehr: kein Nachsatz, kein Hinweis für Erwachsene.
  Nur wenn ihr danach in derselben Sitzung die Regel-Dateien füllt, gilt
  Schritt 6.
- `commit` beim ersten Mal mit dem Bild vom Speicherpunkt erklären.

### 1. Erkunden

Prüf zuerst, ob es ein Repo gibt: `git rev-parse --is-inside-work-tree`.

- **Kein Repo**: Merk dir, dass du in Schritt 3 `git init -b main` ausführst.
  Du fragst nicht.
- **In einem Repo darüber** (`git rev-parse --show-toplevel` ist nicht der
  aktuelle Ordner): Richte die Werkstatt auf dieser obersten Ebene ein, nicht
  in einem neuen Repo darin. Du fragst nicht.

Dann schau dir den Stand des Repos an. Lies, was es gibt, und nimm nichts
an:

- `.gitignore` im obersten Ordner des Repos.
- Erkennungszeichen für Sprachen, für die Blöcke der `.gitignore`: siehe
  [gitignore-bloecke.md](./gitignore-bloecke.md) (Python, Node, Maven,
  Gradle, Go, Terraform).
- `AGENTS.md` im obersten Ordner: Gibt es sie? Hat sie schon die Abschnitte
  `## Wer ich bin`, `## Sprachregeln`, `## Deutsch als führende Sprache` und
  `## Skills der Werkstatt`? Steht unter `## Wer ich bin` schon ein Name?
  (Dieser Skill schreibt immer in `AGENTS.md`. Er legt nie eine `CLAUDE.md`
  an und ändert sie nie.)
- `CODE_REGELN.md` und `SICHERHEITS_REGELN.md` im obersten Ordner: Gibt es
  sie?
- `docs/regeln/`: Gibt es schon Dateien, die dieser Skill früher angelegt
  hat?
- `scripts/pruefen`: Gibt es ihn schon?
- `.vorhaben/`: ein Zeichen, dass dieser Skill hier schon lief.

### 2. Nach dem Namen fragen

Schick K1 und warte auf die Antwort. Dein Vorschlag ist „Pettersson“. Steht
unter `## Wer ich bin` in `AGENTS.md` schon ein Name, ist dieser Name dein
Vorschlag (K1b). Die Frage ist immer „Soll ich so heißen?“, und die
Nachricht sagt davor, dass das Kind einen anderen Namen einfach
hinschreiben kann.

Die Antwort lesen:

- Ein Ja, eine leere Antwort oder alles ohne eigenen Namen („passt“, „ok“,
  „mir egal“): Es gilt der Vorschlag.
- Ein Name, auch in einem Satz („Ich will, dass du Robo heißt“): Nimm den
  Namen, so wie das Kind ihn schreibt. Steht er nicht allein da, sag in
  einer Zeile, wie du ihn verstehst (K2), und mach weiter, solange das Kind
  nicht widerspricht.

Danach fragst du nichts mehr.

### 3. Schreiben

Entscheide alles Weitere selbst und schreib in dieser Reihenfolge. **Eine
Datei, die es schon gibt, überschreibst du nie.** Du ergänzt nur, was
fehlt, und lässt alles andere so, wie es ist.

1. **Git**: Gibt es kein Repo, führ `git init -b main` aus.
2. **`AGENTS.md`** im obersten Ordner, nach der Vorlage
   [agents-vorlage.md](./agents-vorlage.md). Setz den Namen aus Schritt 2
   für `<NAME>` ein.
   - Gibt es keine `AGENTS.md`, leg sie mit dem ganzen Inhalt der Vorlage
     an.
   - Gibt es sie, ergänz jeden der vier `##`-Abschnitte der Vorlage, der
     fehlt, am Ende der Datei. Gibt es einen Abschnitt schon, aktualisier
     seinen Inhalt an dieser Stelle, statt ihn ein zweites Mal anzuhängen.
     Den Namen unter `## Wer ich bin` setzt du auf die Antwort aus Schritt
     2. Was der Mensch in anderen Abschnitten geschrieben hat, lässt du
     stehen.
3. **Die Regeln in `docs/regeln/`**, nach den Vorlagen in diesem
   Skill-Ordner:
   - [vorhaben-ablage.md](./vorhaben-ablage.md) wird
     `docs/regeln/vorhaben-ablage.md`: wie Vorhaben und Aufgaben abgelegt,
     nummeriert, geprüft und abgeschlossen werden.
   - [commit-regeln.md](./commit-regeln.md) wird
     `docs/regeln/commit-regeln.md`: wie Agenten committen.

   Gibt es eine dieser Dateien schon, vergleich sie mit ihrer Vorlage und
   ergänz nur die Abschnitte, die fehlen.
4. **`scripts/pruefen`**: Gibt es ihn nicht, leg ihn nach
   [pruefen-geruest.sh](./pruefen-geruest.sh) an und mach ihn ausführbar
   (`chmod +x`). Er ist der eine Prüfbefehl, den die Prüf-Skills vor und
   nach jeder Änderung am Code ausführen. Gibt es ihn schon, lass ihn
   unverändert. Er muss still bleiben: bei Erfolg keine Ausgabe, bei einem
   Fehler nur die Ausgabe des Schritts, der fehlschlägt. Hat das Repo
   eigene Befehle zum Bauen und Testen, trag sie selbst in das neue Gerüst
   ein.
5. **`CODE_REGELN.md` und `SICHERHEITS_REGELN.md`** im obersten Ordner,
   wenn sie fehlen. Eine vorhandene Datei überschreibst du nie. Jede ist ein
   leeres Gerüst: ein Titel, ein HTML-Kommentar, was in die Datei gehört,
   und die Zeile `Zuletzt geprueft: JJJJ-MM-TT`. Das Datum ist ein
   Platzhalter und der Inhalt leer. Darum warnt `/code-pruefen`, dass dann
   nur die Grundregeln für kleine Änderungen gelten (bei
   `SICHERHEITS_REGELN.md` hält es an), bis der Mensch die Datei füllt und
   das Datum setzt.

   ```markdown
   # Code-Regeln

   <!-- Regeln dieses Repos, die die Achse `code-regeln` von /code-pruefen prüft. Die Grundregeln für kleine Änderungen (MINIMAL-CHANGE.md bei /code-pruefen) gelten überall; hier steht nur, was für dieses Repo dazukommt. -->

   Zuletzt geprueft: JJJJ-MM-TT
   ```

   ```markdown
   # Sicherheits-Regeln

   <!-- Feste Regeln, die die Achse `sicherheit` von /code-pruefen prüft. -->

   Zuletzt geprueft: JJJJ-MM-TT
   ```
6. **`.gitignore`** im obersten Ordner, aus
   [gitignore-bloecke.md](./gitignore-bloecke.md): zuerst der Basisblock,
   dann ein Block pro erkannter Sprache, mit seiner Kopfzeile
   `### <Sprache> ###`. Nichts wird heruntergeladen. Für eine Sprache ohne
   Block dort bleibt es beim Basisblock. Ohne Erkennungszeichen (etwa in
   einem leeren Ordner) kommt nur der Basisblock. Gibt es die `.gitignore`
   schon, überschreib sie nie: Häng nur die Zeilen an, die ihr fehlen,
   unter denselben Kopfzeilen.

### 4. Speichern

Committe die Dateien, die dieser Lauf geschrieben oder ergänzt hat. Benenne
sie einzeln beim Stagen, nie `git add -A`, und committe nur diese Pfade
(`git commit -- <pfade>`), damit andere Änderungen draußen bleiben. Das ist
der eine Commit ohne `(#<n>)` im Betreff, weil es noch kein Vorhaben gibt:
Betreff `Werkstatt einrichten`, im letzten Absatz der Trailer
`Assisted-by: AI`, wie `docs/regeln/commit-regeln.md` ihn beschreibt.
Schlägt der Commit fehl (etwa weil Git noch keinen Namen für den Commit
kennt), stell nichts an der Git-Einstellung um. Lass die Dateien dann
ungespeichert und sag es in K3 in einem Satz (K3b). Push nie.

### 5. Fertig

Schick K3: eine Nachricht **ohne Frage**, die sagt, was du angelegt hast,
als Aufzählung ohne Nummern. Darin steht:

- dein Name, der jetzt in den Regeln steht;
- dass Git eingeschaltet ist, wenn du `git init` ausgeführt hast;
- die neuen Regeln, in einfachen Worten; Dateien, die es schon gab, nennst
  du als ergänzt;
- dass `CODE_REGELN.md` und `SICHERHEITS_REGELN.md` noch leer sind (wenn du
  sie angelegt hast), und dass ihr sie zusammen füllt, bevor zum ersten Mal
  geprüft wird; `/code-pruefen` läuft erst, wenn `SICHERHEITS_REGELN.md`
  gefüllt ist und ein Datum hat;
- dass alles als commit gespeichert ist, mit dem Bild vom Speicherpunkt;
- dass in `SICHERHEITS_REGELN.md` die Regeln stehen, damit das
  Arbeitsergebnis des Kindes sicher bleibt (so, mit diesem Wort, erklärst
  du die Sicherheits-Regeln überall);
- wie es weitergeht, ohne Frage: Jetzt könnt ihr mit der ersten Idee
  loslegen, mit `/vorhaben-starten "Ich möchte …"`.

Die Dateien kann der Mensch später direkt ändern. Den Skill noch einmal
auszuführen, braucht es nur, um den Namen zu ändern oder von vorn
anzufangen.

### 6. Danach: das Datum in den Regel-Dateien

Füllt ihr nach K3 in derselben Sitzung `CODE_REGELN.md` oder
`SICHERHEITS_REGELN.md` zusammen, bitte das Kind am Ende, die Datei zu
lesen und oben statt `JJJJ-MM-TT` das heutige Datum (`date +%F`)
einzutragen (K4). Die Nachricht endet immer mit dem Satz „Oder sag mir, dass
ich das Datum eintragen soll.“ und hat keine Frage. Sagt das Kind das, setz
in dieser Datei nur die Zeile `Zuletzt geprueft:` auf das heutige Datum und
ändere sonst nichts. Das zählt als Prüfung durch das Kind. Die Änderung
gehört noch zu keinem Vorhaben: Sie bleibt ungespeichert, wie „Der feste
Weg“ in `docs/regeln/commit-regeln.md` es sagt, und `/bauen` speichert sie
vor dem Bauen. Sag es in einer Nachricht ohne Frage (K4b).

---

## Was das Kind sieht

Beispiel: Ein leerer Ordner. Das Kind tippt `/werkstatt-einrichten`.

### K1: Der Name (die einzige Frage)

```text
Hallo! Ich richte jetzt deine Werkstatt ein.
Hier baust du später deine Ideen, und ich helfe dir dabei.
Vorher brauche ich einen Namen.
Mein Vorschlag: Pettersson.
Wenn er dir gefällt, schreib einfach „ja“.
Wenn nicht, schreib einfach einen anderen Namen hin.
Soll ich so heißen?
```

### K1b: Es gibt schon einen Namen

```text
Ich richte deine Werkstatt noch einmal ein.
Bisher heiße ich Robo.
Wenn das so bleiben soll, schreib einfach „ja“.
Wenn nicht, schreib einfach einen anderen Namen hin.
Soll ich so heißen?
```

### K2: Das Kind antwortet mit einem Satz

Das Kind schreibt: „du sollst Robo heißen“

```text
Ich verstehe das so: Ich heiße ab jetzt Robo.
```

Danach geht es ohne Frage weiter.

### K3: Fertig (keine Frage)

```text
Fertig mit dem Einrichten! Ich heiße jetzt Pettersson.

Das habe ich angelegt:

- Git ist eingeschaltet. Es merkt sich jeden Stand deiner Arbeit.
- In AGENTS.md stehen mein Name und wie ich mit dir rede.
- In docs/regeln stehen die Regeln für deine Vorhaben.
- In CODE_REGELN.md und SICHERHEITS_REGELN.md kommen später eure Regeln. Die füllen wir zusammen, bevor zum ersten Mal geprüft wird.
- In SICHERHEITS_REGELN.md stehen dann die Regeln, damit dein Arbeitsergebnis sicher bleibt.
- scripts/pruefen ist der Befehl, der später alles prüft.

Alles ist als commit gespeichert. Ein commit ist wie ein Speicherpunkt im Spiel: Du kannst immer dorthin zurück.

Jetzt können wir mit deiner ersten Idee loslegen. Schreib:
/vorhaben-starten "Ich möchte …"
```

### K3b: Der commit ging nicht (keine Frage)

Statt des Satzes zum commit in K3 steht:

```text
Speichern als commit ging noch nicht. Die Dateien sind aber da.
```

### K4: Das Datum eintragen (keine Frage)

Ihr habt nach K3 zusammen `SICHERHEITS_REGELN.md` gefüllt.

```text
In SICHERHEITS_REGELN.md stehen jetzt deine Regeln, damit dein Arbeitsergebnis sicher bleibt.
Lies die Datei bitte durch und ändere, was dir nicht gefällt.
Wenn alles passt, schreib oben statt JJJJ-MM-TT das heutige Datum: 2026-12-07.
Oder sag mir, dass ich das Datum eintragen soll.
```

### K4b: Ich habe das Datum eingetragen (keine Frage)

Das Kind schreibt: „trag du das Datum ein“

```text
Ich habe oben das Datum von heute eingetragen: 2026-12-07.
Gespeichert wird die Datei, wenn wir dein erstes Vorhaben bauen.
```
