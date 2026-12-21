#!/usr/bin/env python3
"""Prepara la pubblicazione: scrive sw.js con l'elenco dei file e una versione nuova.
Uso: python3 tools/build.py <cartella>   (la radice del sito o anteprima/)"""
import hashlib, json, os, sys
root = sys.argv[1] if len(sys.argv) > 1 else '.'
SKIP_DIRS = {'.git', 'tools', 'rules', 'anteprima', 'node_modules', 'test'}
SKIP = {'sw.js', 'README.md', 'CLAUDE.md', '.gitignore', '.nojekyll', 'firebase.json', '.firebaserc'}
files, h = [], hashlib.sha256()
for d, ds, fs in os.walk(root):
    ds[:] = sorted(x for x in ds if x not in SKIP_DIRS and not x.startswith('.'))   # cartelle nascoste: GitHub Pages non le pubblica
    for f in sorted(fs):
        if f in SKIP or f.startswith('.'): continue
        p = os.path.join(d, f)
        rel = os.path.relpath(p, root).replace(os.sep, '/')
        if (rel.startswith('trips/') and '/img/' in rel) or rel.startswith('vendor/maplibre-') or rel.startswith('audio/') or rel.startswith('sfondi/'):   # foto e motore della mappa: si salvano quando servono
            with open(p, 'rb') as fh: h.update(rel.encode()); h.update(fh.read())
            continue
        files.append('./' + rel)
        with open(p, 'rb') as fh: h.update(rel.encode()); h.update(fh.read())
files = ['./'] + sorted(files)
ver = h.hexdigest()[:10]
tpl = open(os.path.join(os.path.dirname(__file__), 'sw-template.js'), encoding='utf-8').read()
h.update(tpl.encode())
ver = h.hexdigest()[:10]
open(os.path.join(root, 'sw.js'), 'w', encoding='utf-8').write(tpl.replace('__VERSION__', ver).replace('__FILES__', json.dumps(files, indent=2)))
print('sw.js', ver, len(files), 'file')
