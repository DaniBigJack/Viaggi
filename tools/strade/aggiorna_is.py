# Aggiornamento automatico (GitHub Actions, ogni mezz'ora): condizioni delle strade islandesi da Vegagerðin,
# solo per i tratti sui percorsi dei nostri viaggi (tools/strade/mappa-is.json). Dati aperti: gagnaveita.vegagerdin.is
import json, os, sys, datetime
M = json.load(open('tools/strade/mappa-is.json'))
ids = {i for t in M.values() for l in t.values() for i in l}
import subprocess
# curl con IPv4 e tentativi ripetuti: dai server di GitHub il collegamento a volte è lento
r = subprocess.run(['curl', '-4', '-sS', '--fail', '--retry', '4', '--retry-delay', '10', '--retry-all-errors', '--connect-timeout', '40', '-m', '150',
                    '-A', 'ViaggiApp/1.0 (github.com/DaniBigJack/Viaggi)', os.environ.get('STRADE_URL', 'https://gagnaveita.vegagerdin.is/api/faerd2017_1')], capture_output=True, text=True)
OUT = sys.argv[1] if len(sys.argv) > 1 else 'strade-is.json'
def esito(ok):   # dice al passo successivo del workflow se c'è un file nuovo da pubblicare
    gh = os.environ.get('GITHUB_OUTPUT')
    if gh: open(gh, 'a').write(f'nuovo={1 if ok else 0}\n')
if r.returncode:
    # Il server di Vegagerðin ogni tanto non risponde ai server di GitHub. Un aggiornamento saltato non è un errore:
    # nel ramo "dati" resta l'ultimo file buono e l'app mostra a che ora risale. Si segnala un errore (con l'email)
    # solo se i dati pubblicati sono più vecchi di MAX_ORE.
    MAX_ORE = 6
    err = r.stderr.strip().splitlines()[-1:] or ['nessuna risposta']
    eta = None
    f = subprocess.run(['git', 'fetch', '-q', '--depth=1', 'origin', 'dati'], capture_output=True, text=True)
    if not f.returncode:
        try:
            t = json.loads(subprocess.run(['git', 'show', 'FETCH_HEAD:strade-is.json'], capture_output=True, text=True).stdout)['t']
            eta = (datetime.datetime.now(datetime.timezone.utc) - datetime.datetime.strptime(t, '%Y-%m-%dT%H:%M:%SZ').replace(tzinfo=datetime.timezone.utc)).total_seconds() / 3600
        except Exception:
            pass
    esito(False)
    if eta is not None and eta < MAX_ORE:
        print(f'::warning::Vegagerðin non risponde ({err[0]}). Resta il dato di {eta:.1f} ore fa; si riprova tra mezz\'ora.')
        sys.exit(0)
    sys.exit(f'Vegagerðin non risponde da più di {MAX_ORE} ore ({err[0]}); ultimo dato: ' + (f'{eta:.1f} ore fa' if eta is not None else 'non trovato'))
data = json.loads(r.stdout)
S = {}
for x in data:
    i = int(x['IdButur'])
    if i not in ids: continue
    S[i] = [x.get('FulltNafnButs') or x.get('StuttNafnButs') or '', x.get('AstandYfirbord') or '', x.get('AstandLysingEn') or '',
            x.get('AsthungiAudkenni') or '', x.get('DagsSkrad') or '']
out = {'t': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'), 'fonte': 'Vegagerðin (umferdin.is)', 'map': M, 's': S}
json.dump(out, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
esito(True)
print(len(S), 'tratti')
