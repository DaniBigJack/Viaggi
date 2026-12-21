# App Viaggi — briefing per Claude

App web (PWA) per i partecipanti ai viaggi di gruppo di Daniele. Online su https://danibigjack.github.io/Viaggi/ (GitHub Pages, repo DaniBigJack/Viaggi), dati condivisi su Firebase (progetto viaggi-daniele). Interfaccia in italiano; con Daniele si parla in inglese.

## Come è fatta
- Nessun framework né build step: HTML/CSS/JS statici. `index.html` carica `loader.js`, che sceglie il viaggio (`?v=<id>`) o mostra l'elenco viaggi (`hub.js`) se manca.
- `viaggi.js`: elenco dei viaggi (id, cartella, date, stato, `ll` e `dove` per il globo). Viaggi attuali: no27 Norvegia, hr27 Croazia, is27a Islanda Selvaggia, is27b Islanda Ring Road, no27b Norvegia Occidentale.
- `trips/<cartella>/trip.js`: tutto il contenuto di un viaggio (giorni con tappe, km, `drive`, quiz, missioni, valigia, guida, emergenze…). `mapdata.js`: forma della mappa. `img/`: foto delle tappe.
- `app.js`: tutti i pannelli del viaggio (Oggi, Programma, Spese, Giochi, Scopri, Info) e il pannello "Entra nel viaggio" (`splash`). `app.css`: stili, chiaro/scuro con `light-dark()` e `data-theme`.
- `hub.js` + `hub-sfondo.js`: elenco viaggi con il trailer di foto (`sfondi/<k>-p.webp` per telefono, `-l.webp` per computer, foto Unsplash). Il globo con le rotte (`globo-dati.js`) è lo sfondo dello splash prima della partenza.
- `store.js` / `config.js`: Firebase. `pwa.js`: installazione e aggiornamenti (pulsante "Controlla aggiornamenti"). `sw.js` è generato: non modificarlo a mano, si modifica `tools/sw-template.js`.
- Strade Islanda: GitHub Action `.github/workflows/strade.yml` ogni 30 minuti scrive `strade-is.json` nel branch `dati`.

## Flusso di lavoro
1. `git pull --rebase origin main` prima di tutto: anche altre sessioni di Claude pubblicano su questo repo.
2. Modifica, poi `python3 tools/build.py` (rigenera `sw.js` con l'elenco dei file e la versione) e `bash tools/anteprima.sh` (copia di prova in `/anteprima/`).
3. Prova in locale: `python3 -m http.server 8765` nella cartella del repo e Playwright (Chromium) a 390×844 per il telefono e 1440×900 per il computer. Per saltare il benvenuto: `localStorage['trip:<id>:ui:me']='"daniele"'` e `['trip:<id>:ui:welcomed']='true'`, con `&demo` nell'indirizzo. Per l'elenco viaggi da organizzatore: `localStorage['org-device']='1'`.
4. Commit e push su `main` (messaggi in italiano). GitHub Pages pubblica in circa un minuto: verifica che ogni file elencato nel `sw.js` online risponda 200.

## Regole
- Il repo è pubblico: niente telefoni o indirizzi degli host, email dell'organizzatore, numeri di prenotazione, PIN, password o chiavi. Gli alloggi vanno solo nel database, tramite l'importazione dell'organizzatore.
- Le foto da Wikimedia Commons danno errore 429 da qui; Unsplash e Pexels funzionano (si cerca nel browser, si scarica da images.unsplash.com con `w`/`h`).
- Ogni file nuovo nella radice finisce nella precache del service worker: le cartelle pesanti (foto, audio, sfondi, vendor) vanno escluse in `tools/build.py` e messe in cache al primo uso in `tools/sw-template.js`.
- Prima di modificare un pannello, guarda come appare su telefono: quasi tutti i partecipanti usano l'iPhone.
