#!/bin/sh
# Copia il sito nella cartella anteprima/ (stesso codice, dati di prova separati) e rigenera i service worker.
# Uso: sh tools/anteprima.sh   (dalla radice del sito)
set -e
cp anteprima/manifest.webmanifest /tmp/manifest-anteprima.webmanifest
find anteprima -mindepth 1 -maxdepth 1 ! -name manifest.webmanifest -exec rm -rf {} +
for f in *; do
  case "$f" in anteprima|tools|README.md|manifest.webmanifest) ;; *) cp -r "$f" anteprima/ ;; esac
done
cp /tmp/manifest-anteprima.webmanifest anteprima/manifest.webmanifest
python3 tools/build.py . && python3 tools/build.py anteprima
