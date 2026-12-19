# Aggiornamento automatico (GitHub Actions, ogni mezz'ora): condizioni delle strade islandesi da Vegagerðin,
# solo per i tratti sui percorsi dei nostri viaggi (tools/strade/mappa-is.json). Dati aperti: gagnaveita.vegagerdin.is
import json, sys, urllib.request, datetime
M = json.load(open('tools/strade/mappa-is.json'))
ids = {i for t in M.values() for l in t.values() for i in l}
req = urllib.request.Request('https://gagnaveita.vegagerdin.is/api/faerd2017_1', headers={'User-Agent': 'ViaggiApp/1.0 (github.com/DaniBigJack/Viaggi)'})
data = json.load(urllib.request.urlopen(req, timeout=60))
S = {}
for x in data:
    i = int(x['IdButur'])
    if i not in ids: continue
    S[i] = [x.get('FulltNafnButs') or x.get('StuttNafnButs') or '', x.get('AstandYfirbord') or '', x.get('AstandLysingEn') or '',
            x.get('AsthungiAudkenni') or '', x.get('DagsSkrad') or '']
out = {'t': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'), 'fonte': 'Vegagerðin (umferdin.is)', 'map': M, 's': S}
json.dump(out, open(sys.argv[1] if len(sys.argv) > 1 else 'strade-is.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(S), 'tratti')
