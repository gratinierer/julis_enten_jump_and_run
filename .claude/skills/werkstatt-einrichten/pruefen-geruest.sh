#!/usr/bin/env bash
# Der eine Prüfbefehl dieses Repos: was jede Änderung bestehen muss.
# Die Prüf-Skills (/plan-pruefen allein, /code-pruefen allein und die
# *-hinweise-klaeren-Skills) rufen ihn vor und nach jeder Änderung am Code auf.
#
# Das ist ein leeres Gerüst. Es prüft noch nichts und endet mit 0.
# Agenten: Wenn ihr wisst, wie dieses Repo gebaut und getestet wird, füllt es
# aus. Schreibt die Schritte in der Reihenfolge, in der sie laufen sollen
# (erzeugen, bauen, Stil prüfen, Abhängigkeiten prüfen, testen), lasst
# `set -euo pipefail` stehen, damit es beim ersten Fehler stoppt, und sagt dem
# Menschen, was ihr eingetragen habt.
# Bleibt still: bei Erfolg keine Ausgabe, bei einem Fehler nur die Ausgabe des
# Schritts, der fehlschlägt. So füllt sich das Kontextfenster der Agenten
# nicht.
set -euo pipefail
cd "$(dirname "$0")/.."

echo "pruefen: scripts/pruefen ist ein leeres Gerüst, nichts wurde geprüft" >&2
