# Viaggi

L'app dei viaggi di gruppo: programma del giorno, ritrovi, alloggi, spese condivise, foto, giochi e il Rewind di fine viaggio.

- **App:** https://danibigjack.github.io/Viaggi/ (si entra con il link d'invito del viaggio)
- **Copia di prova:** https://danibigjack.github.io/Viaggi/anteprima/ (dati separati, per provare le modifiche prima di pubblicarle)

## Com'è fatta
- Pagine statiche pubblicate da GitHub Pages. Un solo codice per tutti i viaggi:
  - `viaggi.js`: l'elenco dei viaggi (id, cartella, stato `attivo` o `bozza`);
  - `loader.js`: sceglie il viaggio (link `?v=ID`, ultimo aperto, o l'elenco "I miei viaggi") e carica i suoi file;
  - `trips/<viaggio>/trip.js` (giorni, tappe, giochi, numeri utili), `trips/<viaggio>/mapdata.js` (contorno della mappa), `trips/<viaggio>/img/` (foto);
  - `app.js` (interfaccia), `store.js` (dati), `hub.js` ("I miei viaggi").
- Dati, foto e accessi su Firebase (progetto `viaggi-daniele`, Belgio), separati per viaggio (`trips/<id>/…`). Le regole di sicurezza stanno nella console di Firebase.
- Notifiche e promemoria automatici: due piccoli servizi su Google Cloud Run (`notify`, `promemoria`) e un timer di Cloud Scheduler ogni 15 minuti.
- Indirizzi e telefoni degli alloggi **non** stanno nel codice: si importano dall'app e restano nel database.
- Funziona anche senza rete (service worker) e si installa sul telefono.

## Aggiungere un viaggio
1. Copia `trips/norvegia-2027` in una nuova cartella e cambia `id`, date e contenuti in `trip.js`.
2. Aggiungilo in `viaggi.js` con `stato: 'bozza'` (lo vedi solo tu); quando è pronto passa a `'attivo'`.
3. Aprilo con `?v=<id>`, accedi con Google e manda il link d'invito che trovi in Info.

## Pubblicare una modifica
1. `sh tools/anteprima.sh` copia tutto in `anteprima/` e rigenera i service worker: prova la copia di prova.
2. Quando va bene, `python3 tools/build.py .` e pubblica.
