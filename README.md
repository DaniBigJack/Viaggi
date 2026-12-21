# I viaggi di Daniele — vetrina pubblica

Il sito pubblico con i viaggi: mappamondo con le rotte dall'Italia, schede dei viaggi, stagione mese per mese, pagina di ogni viaggio con la mappa che si disegna giorno per giorno, quiz "Che viaggio fa per te?", leggende dal Libro delle saghe, "Chi sono" e modulo "Mi interessa".

## Com'è fatta
- Pagine statiche, nessun framework: `index.html`, `style.css`, `app.js` (interfaccia), `globe.js` (mappamondo).
- `data/viaggi.js` è **generato** dai dati dell'app dei partecipanti: `node tools/estrai.js <cartella del repo Viaggi>`. Copia solo i dati pubblici (programma, tappe, foto, leggende), mai prenotazioni, cose da fare, viaggiatori o orari dei ritrovi. Si rilancia ogni volta che cambia un programma.
- `data/extra.js` si modifica a mano: **contatti** (WhatsApp, Instagram, email), testo del "Chi sono", Lapponia (non ha ancora il programma nell'app), il viaggio fatto in Islanda nel 2026, le domande del quiz.
- `art.js` (illustrazioni) e `data/globo-dati.js` (terre del mappamondo) vengono dall'app.
- Indirizzi: `#viaggio-<id>` apre un viaggio (es. `#viaggio-is27b`), `#quiz` apre il quiz.

## Prima di renderla pubblica
1. Compilare `window.CONTATTI` in `data/extra.js`.
2. Rileggere "Chi sono" e le leggende (i testi del Libro delle saghe erano marcati "da rileggere prima di pubblicarli").
3. Controllare stati e numeri: "raccolgo adesioni", massimo 8 persone per gruppo.
