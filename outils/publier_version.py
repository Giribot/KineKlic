#!/usr/bin/env python3
"""Génère version.json (version, date, notes, empreintes SHA-256 des fichiers de l'application) avant de publier sur GitHub.
Usage : python3 outils/publier_version.py 6.10 "notes de version"
N'inclut jamais les données (gsaisie.json, image/, sauvegardes/…)."""
import hashlib, json, os, sys, datetime
racine = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOP = ['index.html', 'aide.html', 'README.md', 'LICENSE', 'BIBLIOGRAPHIE.md', 'VERIFICATION.md', 'base-neuve.json']
DIRS = ['fonts', 'img/angles', 'img/items', 'img/aide', 'modeles-a-importer', 'organisation', 'outils']
JS = ['js/ergo.js', 'js/gildas-data.js']
def sha(p): return hashlib.sha256(open(os.path.join(racine, p), 'rb').read()).hexdigest()
fichiers = list(TOP) + JS
for d in DIRS:
    for base, _, noms in os.walk(os.path.join(racine, d)):
        for n in noms: fichiers.append(os.path.relpath(os.path.join(base, n), racine).replace(os.sep, '/'))
manifest = {f: sha(f) for f in sorted(set(fichiers)) if os.path.isfile(os.path.join(racine, f))}
version = sys.argv[1] if len(sys.argv) > 1 else '0'
notes = sys.argv[2] if len(sys.argv) > 2 else ''
json.dump({'version': version, 'date': datetime.date.today().isoformat(), 'notes': notes, 'fichiers': manifest},
          open(os.path.join(racine, 'version.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(manifest), 'fichiers dans version.json')
