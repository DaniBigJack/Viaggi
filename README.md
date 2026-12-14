# Viaggi

L'app dei viaggi di gruppo: programma del giorno, ritrovi, alloggi, spese condivise, foto, giochi e il Rewind di fine viaggio.

- **App:** https://danibigjack.github.io/Viaggi/ (si entra con il link d'invito del viaggio)
- **Copia di prova:** https://danibigjack.github.io/Viaggi/anteprima/ (dati separati, per provare le modifiche prima di pubblicarle)

## Com'è fatta
- Pagine statiche pubblicate da GitHub Pages: `index.html`, `app.js` (interfaccia), `trip.js` (il viaggio: giorni, tappe, giochi), `store.js` (dati).
- Dati, foto e accessi su Firebase (progetto `viaggi-daniele`, Belgio). Le regole di sicurezza stanno nella console di Firebase.
- Indirizzi e telefoni degli alloggi **non** stanno nel codice: si importano dall'app e restano nel database.
- Funziona anche senza rete (service worker) e si installa sul telefono.

## Pubblicare una modifica
1. Modifica i file in `anteprima/`, poi `python3 tools/build.py anteprima` e prova la copia di prova.
2. Quando va bene, copia i file nella radice e `python3 tools/build.py .`
