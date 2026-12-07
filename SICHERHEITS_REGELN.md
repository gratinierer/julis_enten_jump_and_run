# Sicherheits-Regeln

<!-- Feste Regeln, die die Achse `sicherheit` von /code-pruefen prüft. -->

Zuletzt geprueft: 2026-12-05

Dieses Repo ist ein statisches JavaScript-Spiel, das über GitHub Pages
ausgeliefert wird. Die Regeln gelten für den Spielcode, die Tests, die
Skripte und den GitHub-Actions-Workflow.

1. **Keine Geheimnisse im Repo.** Keine Tokens, Passwörter, API-Schlüssel
   oder privaten Schlüssel in Dateien, Commits oder Workflow-Definitionen.
   Wird ein Geheimnis gebraucht, kommt es aus GitHub Secrets.
2. **Kein fremder Code zur Laufzeit.** Das Spiel lädt keine Skripte, Styles,
   Schriften oder Bilder von fremden Servern (keine CDNs). Alles, was das
   Spiel braucht, liegt im Repo und wird von derselben Herkunft ausgeliefert.
3. **Kein Tracking, keine Analytics, keine Werbung.** Keine Dienste von
   Dritten, die Besucher erfassen oder zählen.
4. **Keine Netzwerk-Anfragen aus dem Spiel.** Kein `fetch`, `XMLHttpRequest`,
   `WebSocket` oder `sendBeacon` zu anderen Servern. Erlaubt ist nur das
   Laden der eigenen Spieldateien.
5. **Keine persönlichen Daten.** Das Spiel fragt keine Namen, E-Mail-Adressen
   oder anderen persönlichen Daten ab und speichert keine; kein Zugriff auf
   Kamera, Mikrofon, Standort oder Kontakte.
6. **Kein ausführbarer Text aus veränderlichen Daten.** Kein `eval`,
   `new Function`, `setTimeout`/`setInterval` mit Text-Argument, und kein
   `innerHTML`/`outerHTML`/`insertAdjacentHTML`/`document.write` mit Inhalten,
   die nicht fest im Code stehen. Texte werden über `textContent` gesetzt.
7. **Sparsamer Workflow.** Der GitHub-Actions-Workflow bekommt nur die Rechte,
   die er für die Veröffentlichung braucht (`permissions` explizit gesetzt,
   standardmäßig nur lesend). Fremde Actions werden auf eine feste Version
   (Commit-SHA oder Versions-Tag einer offiziellen GitHub-Action) gepinnt.
8. **Nur die Spieldateien veröffentlichen.** Auf GitHub Pages landen nur die
   Dateien, die das Spiel zum Laufen braucht – nicht `.vorhaben/`, `docs/`,
   `.claude/`, Tests oder Skripte.
9. **Keine Laufzeit-Abhängigkeiten aus Paketquellen.** Keine npm-Pakete im
   ausgelieferten Spiel; Werkzeuge für Tests nutzen nur, was Node selbst
   mitbringt.
