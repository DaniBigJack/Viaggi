# App Viaggi — briefing per Claude

App web (PWA) per i partecipanti ai viaggi di gruppo di Daniele. Online su https://danibigjack.github.io/Viaggi/ (GitHub Pages, repo DaniBigJack/Viaggi), dati condivisi su Firebase (progetto viaggi-daniele). Interfaccia in italiano; con Daniele si parla in inglese.

## Come è fatta
- Nessun framework né build step: HTML/CSS/JS statici. `index.html` carica `loader.js`, che sceglie il viaggio (`?v=<id>`) o mostra l'elenco viaggi (`hub.js`) se manca.
- `viaggi.js`: elenco dei viaggi (id, cartella, date, stato, `ll` e `dove` per il globo). Viaggi attuali: no27 Norvegia, hr27 Croazia, is27a Islanda Selvaggia, is27b Islanda Ring Road, no27b Norvegia Occidentale.
- `trips/<cartella>/trip.js`: tutto il contenuto di un viaggio (giorni con tappe, km, `drive`, quiz, missioni, valigia, guida, emergenze…). `mapdata.js`: forma della mappa. `img/`: foto delle tappe.
- `app.js`: tutti i pannelli del viaggio (Oggi, Programma, Spese, Giochi, Scopri, Info) e il pannello "Entra nel viaggio" (`splash`). `app.css`: stili, chiaro/scuro con `light-dark()` e `data-theme`.
- `hub.js` + `hub-sfondo.js`: elenco viaggi con il trailer di foto (`sfondi/<k>-p.webp` per telefono, `-l.webp` per computer, foto Unsplash). Il globo con le rotte (`globo-dati.js`) è lo sfondo dello splash prima della partenza.
- `store.js` / `config.js`: Firebase. `pwa.js`: installazione e aggiornamenti (pulsante "Controlla aggiornamenti"). `sw.js` è generato: non modificarlo a mano, si modifica `tools/sw-template.js`.
- Strade Islanda: GitHub Action `.github/workflows/strade.yml` ogni 30 minuti scrive `strade-is.json` nel branch `dati`. Se Vegagerðin non risponde salta l'aggiornamento senza errore; dà errore solo se i dati hanno più di 6 ore.
- `esperimenti.js` + `esperimenti.css` (+ font IM Fell in `fonts/`): caricati anche nell'app pubblicata, non solo in anteprima (il commento in testa al file è superato).
  - Sfondi a scelta in Info → Aspetto → Sfondo: Semplice, Foto, Aurora, Disegno, Diario.
  - Il Libro delle saghe (Islanda; per la Croazia "Il libro delle storie"): un libro 3D con copertina, pagine che si girano, titoli "incisi come rune", sigilli per i capitoli letti e la carta del viaggio. Si apre dal pulsante «📖 Leggi la saga/storia» nelle schede di Scopri. I testi dei capitoli (`t` titolo, `s` storia, `f` "Lo sapevi?", `w` avviso) stanno dentro `esperimenti.js`, per tappa; i capitoli in più si agganciano a una tappa del programma. Le tavole sono i disegni di `art.js`, niente foto. **Copertine** (scelta di Daniele, dic 2026): davanti la runa del viaggio in lamina (`medal(..., true)`/`runeIn`), anche sul pulsante di Oggi; sul retro l'animale simbolo (`ANIM`/`BESTIA`: no27 alce, no27b bue muschiato, is27a volpe artica, is27b pulcinella, hr27 dalmata), ripreso nell'ultima pagina. Il libro chiuso si gira con uno swipe e resta sul retro (`tiltTo`); un tocco lo riporta alla copertina. **Scorrimento** (scelta di Daniele, dic 2026): un capitolo = una pagina sola, e scorrendo si muove **tutto il libro** sul tavolo. Provati e scartati: testo che scorre in un libro fermo (sembrava finto) e capitoli divisi su due pagine (non gli piacevano sul telefono). `typeset()` misura l'altezza di ogni pagina (`HS`), `fit()` la dà al libro quando è fermo in cima; `.bk-wrap` è lo scorrimento nativo; `.tall` = libro alto, `.flat` = aperto e fermo, **senza** scena 3D: con `perspective`/`preserve-3d` condivisi Chrome non disegna il fondo delle pagine più alte dello schermo, quindi solo il foglio che gira ha la sua prospettiva.
  - Su iPhone il gesto indietro sfoglia il libro fino a chiuderlo invece di tornare all'elenco viaggi. Le animazioni sono ottimizzate per la scheda grafica e si mettono in pausa mentre si gira pagina.
- `animali.js` + `animali.css` (dic 2026, voluta da Daniele dopo la chiusura dell'app): **Gli animali**, ritratti a tutto schermo. Si apre dalla scheda in Oggi e in Scopri, sotto quella del libro. Ogni animale ha un poster con un pulsante che cambia il disegno e svela una curiosità, una leggenda illustrata e una storia con le fonti.
  - Ogni viaggio mostra solo i suoi animali: `VIAGGI_ANIMALI` in cima al file (id viaggio → animale → frase "Nel nostro viaggio", con le date: **da aggiornare se cambia il programma**). Il primo è quello sulla scheda, lo stesso del retro del libro. Un viaggio può anche portarsi i suoi con `TRIP.animali`; senza elenco la scheda non compare. Orso, lince e lupo hanno testi scritti per la Croazia: non metterli negli altri viaggi senza riscriverli.
  - Testi in `TESTI` (verificati sulle fonti), disegni in `R`/`NUOVI`/`CRO`, leggende disegnate in `EMB`. Niente giochi, punti o figurine: Daniele ha scartato quelle versioni.
  - **Musica** (dic 2026): `audio/animali.m4a`/`.webm`, un minuto in ciclo, composta con `python3 tools/musica-saga.py animali out.wav` (kalimba, basso pizzicato, fischio), uguale per tutti i viaggi. Parte aprendo gli animali (`suona()`/`zitta()`), si ferma chiudendoli o lasciando l'app. Pulsante con la nota: scelta in `localStorage['animali-musica']`, e finché non si tocca segue quella del libro (`saga-musica`).
  - `inquadra()` misura lo spazio e tiene il disegno fuori dalle scritte su ogni schermo; gli sfondi (neve, acqua, roccia) hanno la classe `sf` e non contano. Si anima solo l'animale in vista (`.viva`). Il gesto indietro va leggenda → ritratto → parete → app.
- `README.md` (in italiano) descrive anche notifiche e promemoria: due servizi Cloud Run (`notify`, `promemoria`) con Cloud Scheduler ogni 15 minuti; le regole di sicurezza stanno nella console Firebase.

## Scelte già fatte (non riproporle)
- Elenco viaggi: solo il trailer di foto (24 foto, 70% dai nostri viaggi e 30% dal mondo); le schede partono dall'alto; titolo, frase e nome del luogo restano fissi in alto sul telefono.
- Pannello "Entra nel viaggio": prima della partenza lo sfondo è il globo con le rotte dalle città italiane alla meta (Reykjavík per l'Islanda), con il selettore "Parto da" (ricordato sul telefono); durante e dopo il viaggio resta la foto del giorno.
- Mappa di Oggi: solo il percorso con le frecce, "Partenza" e i posti dove si dorme con il nome; niente tappe né città di riferimento.
- Tutti e cinque i viaggi sono `attivo` (visibili agli ospiti); ogni partecipante vede solo i viaggi a cui è invitato.
- Tema Automatico / Chiaro / Scuro in Info → Aspetto. Intestazione: sotto i 700 px lo stato dei dati («Condiviso») è un pallino.
- Aggiornamenti: controllo ogni 2 minuti e al ritorno nell'app, senza cache del browser, più il pulsante "Controlla aggiornamenti" con la versione dell'app.
- Islanda (dic 2026): Selvaggia 30 ago–9 set e Ring Road 10–20 set, 11 giorni ciascuno; alloggi importati nel database. Scopri ha 14 e 16 luoghi con foto Unsplash, e ogni luogo ha il suo capitolo nel Libro delle saghe. Le chiavi `foto` delle tappe senza foto non si vedono da nessuna parte: non serve riempirle.
- Cose aperte: la notte del 6 settembre (Selvaggia) è ancora da definire, Hveravellir o Kerlingarfjöll; alcuni dettagli sono "da verificare".

## Stato: app chiusa (dicembre 2026)
Daniele ha deciso di fermare le nuove funzioni (unica eccezione: Gli animali, chiesta da lui il 23 dicembre): l'app si usa così fino alla Norway Expedition di maggio 2027, il primo viaggio vero. Da proporre solo correzioni e aggiornamenti dei programmi; nuove idee dopo il viaggio, in base a cosa usano davvero i partecipanti. Prossimi passi fuori dall'app: QR code dell'app nelle brochure e capitoli del Libro delle saghe come contenuti per Instagram.

## Flusso di lavoro
1. `git pull --rebase origin main` prima di tutto: anche altre sessioni di Claude pubblicano su questo repo.
2. Modifica, poi `python3 tools/build.py` (rigenera `sw.js` con l'elenco dei file e la versione) e `bash tools/anteprima.sh` (copia di prova in `/anteprima/`). In anteprima c'è anche la bozza Albania (`al27`, ramo `prova-albania`): lo script lanciato da `main` la cancella, quindi l'anteprima va generata da una copia di `main` unita a quel ramo.
3. Prova in locale: `python3 -m http.server 8765` nella cartella del repo e Playwright (Chromium) a 390×844 per il telefono e 1440×900 per il computer. Per saltare il benvenuto: `localStorage['trip:<id>:ui:me']='"daniele"'` e `['trip:<id>:ui:welcomed']='true'`, con `&demo` nell'indirizzo. Per l'elenco viaggi da organizzatore: `localStorage['org-device']='1'`.
4. Commit e push su `main` (messaggi in italiano). GitHub Pages pubblica in circa un minuto: verifica che ogni file elencato nel `sw.js` online risponda 200.

## Regole
- Il repo è pubblico: niente telefoni o indirizzi degli host, email dell'organizzatore, numeri di prenotazione, PIN, password o chiavi. Gli alloggi vanno solo nel database, tramite l'importazione dell'organizzatore.
- Le foto da Wikimedia Commons danno errore 429 da qui; Unsplash e Pexels funzionano (si cerca nel browser, si scarica da images.unsplash.com con `w`/`h`).
- Ogni file nuovo nella radice finisce nella precache del service worker: le cartelle pesanti (foto, audio, sfondi, vendor) vanno escluse in `tools/build.py` e messe in cache al primo uso in `tools/sw-template.js`.
- Prima di modificare un pannello, guarda come appare su telefono: quasi tutti i partecipanti usano l'iPhone.
