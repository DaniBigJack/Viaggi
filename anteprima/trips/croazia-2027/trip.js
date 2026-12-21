// Dati del viaggio: Croazia 2027 (di gruppo, 22–29 giugno, 8 persone, due auto).
// Stessa struttura di trips/norvegia-2027/trip.js.
//
// Tappa: n nome · ll [lat,lng] · c categoria · h orario · p descrizione
//        s stato: 'check' (da verificare) | 'risk' (a rischio) · why motivo
//        opt: attività facoltativa {id, prezzo, entro, alt}
// Giorno: d data · t titolo · base dove si dorme · ll coordinate base · drive guida
//         rit ritrovo del mattino {h, dove} · b piano B · sap curiosità "Lo sapevi?"
//
// Prezzi: Krka dal listino ufficiale 2027; Plitvice, Vranjača, Rastoke e Zeleni vir dai listini 2026
// (quelli 2027 non sono ancora usciti). Tempi di guida indicativi.

window.TRIP = {
  id: 'hr27',
  versione: '1.0',
  titolo: 'Croazia 2027',
  motto: 'laghi, cascate, canyon',
  start: '2027-06-22',
  end: '2027-06-29',
  tz: 'Europe/Zagreb',
  paese: 'Croazia',
  lingua: 'croato',
  giro: 'Plitvice, Krka, la Cetina, Rastoke, il Gorski kotar e Zagabria',
  benvenuto: ['laghi', 'krka'],
  // Pannello d'ingresso: foto di copertina e frasi (una diversa ogni giorno)
  copertina: 'plit',
  grazie: 'Hvala!',
  // Nomi delle città sulla mappa grande di Oggi
  etichette: [['Zagabria', 45.815, 15.982, 'c'], ['Zara', 44.119, 15.231, 'c'], ['Spalato', 43.508, 16.440, 'c'], ['Fiume', 45.327, 14.442, 'c'], ['Karlovac', 45.487, 15.548, 'c']],
  slogan: ['La Croazia che non sta sul mare: laghi, cascate e canyon.', 'Sedici laghi turchesi, una settimana da raccontare.', 'Acqua ovunque, e nemmeno una spiaggia in vista.', 'Otto giorni in cui è l\'acqua a decidere la strada.'],
  formula: 'anello da Zagabria in auto',
  rewind: 'Da Zagabria ai laghi di Plitvice, giù fino alla Krka e alla Cetina, poi su per Rastoke e i canyon del Gorski kotar, e ritorno.',
  valuta: { cod: 'EUR', simbolo: '€', nome: 'euro', cambio: 1 },
  viaggiatori: [
    { id: 'daniele', nome: 'Daniele', org: true }
  ],
  prossimi: [
    { t: 'Islanda Selvaggia', d: '30 agosto – 9 settembre 2027', p: 'Fiordi Occidentali, Askja e Highlands, per chi c\'è già stato' },
    { t: 'Islanda Ring Road', d: '10–20 settembre 2027', p: 'Il giro completo dell\'isola, Fiordi Occidentali compresi' },
    { t: 'Norvegia Occidentale', d: '24 settembre – 4 ottobre 2027', p: 'Preikestolen, Sognefjord, Geiranger e Trollstigen' }
  ],
  categorie: {
    lago: 'Lago', cascata: 'Cascata', grotta: 'Grotta', canyon: 'Canyon', fortezza: 'Fortezza',
    citta: 'Città', battello: 'Battello', natura: 'Natura', volo: 'Volo', auto: 'Auto'
  },
  // Numeri del Rewind di fine viaggio
  numeri: [['cascate', ['cascata']], ['laghi e sorgenti', ['lago']], ['grotte', ['grotta']], ['canyon', ['canyon']]],

  days: [
    { d: '2027-06-22', art: 'arrivo', t: 'Arrivo e porte di Plitvice', base: 'Smoljanac', ll: [44.944, 15.647], drive: '~2h', km: 145,
      stops: [
        { n: 'Atterraggio a Zagabria', c: 'volo', ll: [45.743, 16.069], p: 'Volo da Palermo, poi ritiro delle due auto all\'aeroporto.', s: 'check', why: 'orari del volo da confermare' },
        { n: 'Trasferimento a Smoljanac', c: 'auto', ll: [44.944, 15.647], p: 'Circa 150 km e 2 ore di guida verso sud. L\'host ci accoglie sul posto: il check-in è dalle 15 alle 23, l\'orario va concordato.', s: 'check', why: 'avvisare l\'host dell\'orario' },
        { n: 'Cena e riposo', c: 'natura', ll: [44.944, 15.647], p: 'Serata tranquilla: domattina si entra a Plitvice all\'apertura. Smoljanac è a circa 6 km dall\'ingresso 1.' }
      ],
      sap: [
        'La Croazia usa l\'euro ed è entrata nell\'area Schengen il 1° gennaio 2023: niente cambio e niente controlli alla frontiera.',
        'La cravatta viene dai soldati croati al servizio della Francia nel Seicento: il fazzoletto che portavano al collo diventò la "cravate", da "Croate".',
        'Il dalmata, il cane a macchie bianche e nere, prende il nome dalla Dalmazia, la regione che attraverseremo scendendo verso Skradin.',
        'A Zagabria Slavoljub Penkala brevettò nel 1906 la matita meccanica e l\'anno dopo una penna stilografica.',
        'La Croazia ha oltre mille isole e isolotti, ma questo viaggio è tutto nell\'entroterra: laghi, fiumi e canyon.'
      ] },

    { d: '2027-06-23', art: 'laghi', t: 'Laghi di Plitvice', base: 'Skradin', ll: [43.829, 15.905], drive: '~2h15', km: 210,
      rit: { h: '07:00', dove: 'Davanti all\'alloggio, bagagli già in auto' },
      stops: [
        { n: 'Parco nazionale dei laghi di Plitvice', foto: 'plit', c: 'lago', h: '07:30', ll: [44.905, 15.611], p: 'Dall\'ingresso 1: laghi inferiori con il Veliki slap, battello elettrico sul lago Kozjak e laghi superiori, tutto su passerelle di legno. Biglietto 40 € fino alle 16 (prezzo 2026), compreso battello e trenino. Online va scelto l\'ingresso e l\'orario.', s: 'check', why: 'biglietti online con orario d\'ingresso', trek: { km: '~8 km', su: 'leggero', ore: '4–6 h', diff: 'Facile' } },
        { n: 'Veliki slap', foto: 'plit2', c: 'cascata', ll: [44.903, 15.609], p: 'La Grande cascata: 78 metri di salto, la più alta della Croazia. Il belvedere sopra i laghi inferiori è a pochi minuti dall\'ingresso 1.' },
        { n: 'Trasferimento a Skradin', c: 'auto', ll: [43.829, 15.905], p: 'Circa 2h15 verso sud, in buona parte in autostrada. Check-in ai Panorama Apartments dalle 11:30 alle 23:30, con l\'host sul posto.' },
        { n: 'Prima sera a Skradin', foto: 'skradin', c: 'citta', ll: [43.818, 15.923], p: 'Passeggiata sul lungofiume, tra le barche, e cena in paese.' }
      ],
      b: 'Se c\'è troppa coda o piove forte: si fa solo il giro dei laghi inferiori (2–3 ore) e si parte prima per Skradin.',
      sap: [
        'Plitvice è il parco nazionale più antico e più grande della Croazia: è nato nel 1949 e dal 1979 è patrimonio UNESCO.',
        'I 16 laghi sono separati da barriere di travertino: il calcare sciolto nell\'acqua si deposita su muschi e alghe e costruisce dighe naturali che continuano a crescere.',
        'Il Veliki slap salta per 78 metri: è la cascata più alta della Croazia.',
        'Negli anni Sessanta a Plitvice si girarono i film di Winnetou, tratti dai romanzi di Karl May: i laghi facevano da Far West.',
        'Nei laghi è vietato fare il bagno: creme e oli danneggerebbero il travertino che tiene in piedi le cascate.',
        'Il Kozjak è il lago più grande del parco: lo attraversa il battello elettrico che collega i laghi inferiori a quelli superiori.'
      ] },

    { d: '2027-06-24', art: 'krka', t: 'Krka da Skradin', base: 'Skradin', ll: [43.829, 15.905], drive: 'in battello', km: 25,
      rit: { h: '08:15', dove: 'Sulla riva di Skradin, davanti all\'ufficio del parco' },
      stops: [
        { n: 'Battello Skradin – Skradinski buk', c: 'battello', h: '08:30', ll: [43.818, 15.923], p: 'Il battello risale la Krka fino alle cascate ed è compreso nel biglietto. Con il biglietto online si sale direttamente.' },
        { n: 'Skradinski buk', foto: 'krka', c: 'cascata', ll: [43.805, 15.964], p: 'La cascata più lunga della Krka: un anello di passerelle tra i salti d\'acqua, i vecchi mulini e la centrale di Jaruga. Biglietto 40 € (listino 2027), 30 € dopo le 15. Il parco apre alle 8.', s: 'check', why: 'comprare i biglietti online' },
        { n: 'Battello per Visovac', foto: 'visovac', c: 'battello', ll: [43.861, 15.973], p: 'Due ore da Skradinski buk, con 30 minuti sull\'isolotto del monastero francescano.',
          opt: { id: 'visovac', prezzo: '15 € a persona (listino 2027), oltre al biglietto del parco', entro: 'Si prende al molo di Skradinski buk, nessuna prenotazione', alt: 'Chi non va: rientro a Skradin con il battello e pomeriggio libero in paese.' }, s: 'check', why: 'orari delle partenze sul posto' },
        { n: 'Pomeriggio a Skradin', c: 'citta', ll: [43.818, 15.923], p: 'Vicoli in pietra, la fortezza sopra il paese e un aperitivo sulla riva.' }
      ],
      b: 'Se il battello è pieno: si va in auto all\'ingresso di Lozovac (parcheggio gratuito) e da lì in navetta o a piedi fino alle cascate.',
      sap: [
        'Il 28 agosto 1895, accanto a Skradinski buk, entrò in funzione la centrale Krka: una delle prime al mondo a corrente alternata, due giorni dopo quella del Niagara. Illuminava le strade di Šibenik.',
        'Dal 1° gennaio 2021 a Skradinski buk è vietato fare il bagno, per proteggere il travertino e la vita del fiume. Già quell\'anno sono tornate a deporre le uova le testuggini palustri.',
        'Skradinski buk è l\'ultima delle sette barriere di travertino della Krka, a 49 km dalla sorgente, ed è la più lunga.',
        'Le cascate di Skradinski buk scendono su 17 gradini di travertino.',
        'Il corso della Krka tra Knin e Skradin è parco nazionale dal 1985.',
        'Sull\'isolotto di Visovac c\'è un monastero francescano, abitato dai frati da oltre cinque secoli.'
      ] },

    { d: '2027-06-25', art: 'grotta', t: 'Grotta, fortezza e l\'Occhio della Terra', base: 'Skradin', ll: [43.829, 15.905], drive: '~4h', km: 225,
      rit: { h: '08:00', dove: 'Davanti agli appartamenti, con una felpa per la grotta' },
      stops: [
        { n: 'Grotta Vranjača', foto: 'vranj', c: 'grotta', h: '09:30', ll: [43.562, 16.649], p: 'Visita guidata di circa un\'ora tra stalattiti, colonne e archi. Dentro ci sono 15 °C tutto l\'anno. 10 € adulti (prezzo 2026), solo contanti. Parcheggio sulla strada e 300 metri a piedi. A giugno è aperta dalle 9 alle 19.' },
        { n: 'Fortezza di Nutjak', c: 'fortezza', ll: [43.594, 16.716], p: 'Rovine del Quattrocento a picco sul canyon della Cetina, 3 km a valle di Trilj. Si arriva per una strada sterrata e un breve sentiero nel bosco. Ingresso libero.', s: 'check', why: 'tratto sterrato da provare con le auto' },
        { n: 'Sorgente della Cetina, Veliko vrilo', foto: 'cetina', c: 'lago', ll: [43.977, 16.430], p: 'L\'Occhio della Terra: una sorgente carsica blu e verde ai piedi della Dinara, esplorata dai sub fino a 150 metri di profondità. Ingresso e parcheggio liberi.' },
        { n: 'Rientro a Skradin', c: 'auto', ll: [43.829, 15.905], p: 'Circa 1h15 passando da Knin e Drniš.' }
      ],
      b: 'Se si è in ritardo si salta Nutjak: dalla grotta si va dritti alla sorgente passando da Sinj.',
      sap: [
        'La seconda parte della grotta Vranjača la scoprì nel 1903 il proprietario del terreno, Stipe Punda. Ancora oggi le visite le organizza la famiglia Punda.',
        'La Vranjača è aperta ai visitatori dal 1929 ed è monumento naturale protetto dal 1963.',
        'Nel 1492 papa Innocenzo VIII destinò dei fondi alla manutenzione di Nutjak: la fortezza difendeva il passaggio sulla Cetina dagli Ottomani.',
        'Con la pace di Carlowitz del 1699 Nutjak passò a Venezia, mentre l\'altra riva della Cetina restò agli Ottomani.',
        'Le sorgenti principali della Cetina sono tre, Veliko vrilo, Vukovića vrilo e Batića vrilo, lungo il margine del Paško polje ai piedi della Dinara.',
        'La Dinara, che fa da sfondo alla sorgente, è la montagna più alta della Croazia: la vetta, il Sinjal, arriva a 1.831 metri.'
      ] },

    { d: '2027-06-26', art: 'rastoke', t: 'Zrmanja e Rastoke', base: 'Slunj', ll: [45.117, 15.585], drive: '~3h30', km: 235,
      rit: { h: '09:30', dove: 'Davanti agli appartamenti, bagagli già in auto' },
      stops: [
        { n: 'Berberov buk', c: 'cascata', h: 'mattina', ll: [44.197, 15.768], p: 'Cascata di travertino sulla Zrmanja, vicino a Obrovac, a pochi passi dalla strada. Ingresso libero.', s: 'check', why: 'parcheggio da verificare' },
        { n: 'Kayak sulla Zrmanja', foto: 'zrmanja', c: 'canyon', ll: [44.197, 15.768], p: 'Discesa in kayak tra le pareti del canyon, con una guida locale.',
          opt: { id: 'zrmanja', prezzo: 'da definire', entro: 'Da prenotare con un operatore locale', alt: 'Chi non va: passeggiata lungo il fiume e pranzo a Kaštel Žegarski.' }, s: 'check', why: 'operatore e prezzo da trovare' },
        { n: 'Trasferimento verso Slunj', c: 'auto', ll: [45.117, 15.585], p: 'Circa 2 ore verso nord, passando da Gračac e lungo la strada di Plitvice.' },
        { n: 'Rastoke', foto: 'rastoke', c: 'cascata', h: 'pomeriggio', ll: [45.120, 15.586], p: 'Il villaggio dei mulini: la Slunjčica si divide in tanti rami e salta nella Korana tra case di legno. Il percorso "Vodene tajne" costa 5 € (prezzo 2026).' },
        { n: 'Check-in a Slunj', c: 'auto', ll: [45.117, 15.585], p: 'Shamrock, dalle 15 alle 21: le istruzioni arrivano via SMS dalla struttura.' }
      ],
      sap: [
        'Rastoke la chiamano "le piccole Plitvice": anche qui il travertino costruisce cascate, ma in mezzo alle case.',
        'Sui salti della Slunjčica si costruirono mulini ad acqua, che fecero di Slunj il centro del Kordun.',
        'A Rastoke vivono circa cento persone, e le case sono tutte private: alcune si possono visitare a pagamento.',
        'Il gradino di Berberov buk non l\'ha scavato il fiume: l\'ha costruito, depositando travertino strato dopo strato.',
        'La Zrmanja scende dal Velebit e arriva al mare vicino a Obrovac: in estate è uno dei fiumi più amati per il kayak.'
      ] },

    { d: '2027-06-27', art: 'canyon', t: 'I canyon del Gorski kotar', base: 'Lokve', ll: [45.359, 14.752], drive: '~2h15', km: 175,
      rit: { h: '08:30', dove: 'Davanti agli appartamenti, scarpe da trekking ai piedi' },
      stops: [
        { n: 'Canyon del Kamačnik', c: 'canyon', h: 'mattina', ll: [45.358, 15.064], p: 'Sentiero lungo il torrente, tra ponticelli di legno, rapide e piccole cascate. Si torna per la stessa strada.', s: 'check', why: 'biglietto e orari 2027', trek: { km: '~6 km', su: 'leggero', ore: '~2 h', diff: 'Facile' } },
        { n: 'Zeleni vir e Vražji prolaz', foto: 'zvir', c: 'canyon', ll: [45.426, 14.893], p: 'Una cascata di 70 metri davanti alla grotta della sorgente, poi la gola del Vražji prolaz: circa 800 metri di passerelle, larga in certi punti due metri. Circa 6 € (prezzo 2026), aperto dalle 10 alle 18.', s: 'check', why: 'riaperta dopo l\'alluvione del 2022: verificare lo stato' },
        { n: 'Check-in a Lokve', c: 'auto', ll: [45.359, 14.752], p: 'Apartman Rujka, dalle 15: l\'host ci accoglie sul posto.' },
        { n: 'Lago di Lokve', c: 'lago', h: 'sera', ll: [45.365, 14.745], p: 'Passeggiata al tramonto sul lago, a due passi dal paese.' }
      ],
      b: 'Se il Vražji prolaz è chiuso: si resta solo alla cascata di Zeleni vir e si passa più tempo al Kamačnik.',
      sap: [
        'Zeleni vir e il Vražji prolaz sono protetti dal 1962.',
        'Accanto a Zeleni vir c\'è "Munjara", una piccola centrale idroelettrica del 1921, tra le prime della zona.',
        'Nel Vražji prolaz, la gola del Diavolo, le pareti arrivano a 100 metri d\'altezza.',
        'Il Kamačnik ha scavato il suo canyon nel calcare del Giurassico.',
        'Il Gorski kotar è una delle regioni più boscose della Croazia: nei suoi boschi vivono orsi, lupi e linci.'
      ] },

    { d: '2027-06-28', art: 'zagabria', t: 'Zagabria', base: 'Zagabria', ll: [45.799, 15.911], drive: '~1h45', km: 145,
      rit: { h: '09:30', dove: 'Davanti agli appartamenti, bagagli già in auto' },
      stops: [
        { n: 'Grotta Lokvarka', c: 'grotta', h: 'mattina', ll: [45.362, 14.763], p: 'A 2 km da Lokve, la grotta turistica più profonda della Croazia. Visita guidata prima di partire.',
          opt: { id: 'lokvarka', prezzo: 'da verificare', entro: 'Biglietto sul posto', alt: 'Chi non entra: colazione con calma e giro del lago.' }, s: 'check', why: 'orari e prezzi 2027' },
        { n: 'Trasferimento a Zagabria', c: 'auto', ll: [45.799, 15.911], p: 'Circa 140 km e 1h45 di autostrada. Check-in all\'appartamento dalle 15, parcheggio gratuito.' },
        { n: 'Città alta', foto: 'zagreb', c: 'citta', h: 'pomeriggio', ll: [45.815, 15.973], p: 'Funicolare, torre Lotrščak, chiesa di San Marco con il tetto a scacchi e Porta di pietra.' },
        { n: 'Piazza Ban Jelačić e Tkalčićeva', c: 'citta', h: 'sera', ll: [45.813, 15.977], p: 'Il cuore della città e la via dei locali, per l\'ultima cena tutti insieme e il voto dei premi.' }
      ],
      sap: [
        'Dal 1° gennaio 1877 il cannone di Grič spara ogni giorno a mezzogiorno dalla torre Lotrščak: serviva a dare l\'ora esatta ai campanari della città.',
        'La funicolare di Zagabria ha un binario di soli 66 metri: è in servizio dal 1890 e fino al 1934 andava a vapore.',
        'Il nome Lotrščak viene dal latino "campana latrunculorum", la campana dei ladri: dal 1646 suonava la chiusura delle porte della città.',
        'Il tetto colorato di San Marco disegna due stemmi: quello del Regno di Croazia, Dalmazia e Slavonia e quello di Zagabria.',
        'A Zagabria c\'è il Museo delle relazioni interrotte: espone oggetti donati da persone di tutto il mondo dopo una storia finita.',
        'La Lokvarka è stata scoperta nel 1911 e aperta ai visitatori già l\'anno dopo.'
      ] },

    { d: '2027-06-29', art: 'rientro', t: 'Rientro', base: '', ll: [45.743, 16.069], drive: '~25 min', km: 18,
      stops: [
        { n: 'Riconsegna delle auto e volo per Palermo', c: 'volo', ll: [45.743, 16.069], p: 'Dall\'appartamento all\'aeroporto sono circa 25 minuti.', s: 'check', why: 'orari del volo da confermare' }
      ],
      sap: [
        '"Doviđenja" vuol dire arrivederci, ma tra amici basta "bok", che vale sia per ciao sia per arrivederci.',
        'In croato "hvala" vuol dire grazie e "hvala lijepa" grazie mille: letteralmente, "bel grazie".',
        'La Croazia ha il nome di dominio .hr, da Hrvatska, il nome del Paese in croato.'
      ] }
  ],

  scopri: [{"k": "plit", "day": 1, "n": "Laghi di Plitvice", "hook": "Sedici laghi a gradini", "txt": "Passerelle di legno corrono sull'acqua tra laghi turchesi, separati da dighe naturali di travertino.", "w": 1024, "h": 680, "cr": {"a": "jvcaff", "l": "CC BY-SA 2.0", "lu": "https://creativecommons.org/licenses/by-sa/2.0/", "u": "https://www.flickr.com/photos/67457249@N02/6794175944"}},
    {"k": "plit2", "day": 1, "n": "Veliki slap", "hook": "78 metri, la cascata più alta della Croazia", "txt": "La Grande cascata chiude i laghi inferiori: dal belvedere la si vede tutta, dall'alto in basso.", "w": 1024, "h": 1024, "cr": {"a": "mlcastle", "l": "CC BY-SA 2.0", "lu": "https://creativecommons.org/licenses/by-sa/2.0/", "u": "https://www.flickr.com/photos/66458073@N00/9515426703"}},
    {"k": "skradin", "day": 1, "n": "Skradin", "hook": "La nostra base sulla Krka", "txt": "Un paese di pietra dove il fiume incontra il mare: tre notti qui, a un battello dalle cascate.", "w": 960, "h": 720, "cr": {"a": "Raftrek Adventure Travel", "l": "CC BY-SA 2.0", "lu": "https://creativecommons.org/licenses/by-sa/2.0/", "u": "https://www.flickr.com/photos/77130494@N04/27203913786"}},
    {"k": "krka", "day": 2, "n": "Skradinski buk", "hook": "17 gradini d'acqua", "txt": "La cascata più lunga della Krka, da girare tutta su passerelle tra vecchi mulini e salti d'acqua.", "w": 1023, "h": 575, "cr": {"a": "Hotice Hsu", "l": "CC BY-SA 2.0", "lu": "https://creativecommons.org/licenses/by-sa/2.0/", "u": "https://www.flickr.com/photos/36151006@N02/34441174024"}},
    {"k": "visovac", "day": 2, "n": "Visovac", "hook": "Un monastero in mezzo al fiume", "txt": "Un isolotto coperto di alberi con il convento francescano, dove la Krka si allarga come un lago.", "w": 1024, "h": 320, "cr": {"a": "Raftrek Adventure Travel", "l": "CC BY-SA 2.0", "lu": "https://creativecommons.org/licenses/by-sa/2.0/", "u": "https://www.flickr.com/photos/77130494@N04/27203931816"}},
    {"k": "vranj", "day": 3, "n": "Grotta Vranjača", "hook": "Colonne e archi a 15 °C", "txt": "Stalattiti, stalagmiti e colonne in nove piccole sale, scoperte per intero nel 1903.", "w": 1024, "h": 683, "cr": {"a": "Shadowgate", "l": "CC BY 2.0", "lu": "https://creativecommons.org/licenses/by/2.0/", "u": "https://www.flickr.com/photos/79586279@N00/16734178251"}},
    {"k": "cetina", "day": 3, "n": "Sorgente della Cetina", "hook": "L'Occhio della Terra", "txt": "Una pozza blu ai piedi della Dinara, esplorata dai sub fino a 150 metri, da cui nasce un fiume intero.", "w": 1024, "h": 576, "cr": {"a": "sabina.sirco", "l": "Pubblico dominio", "lu": "https://creativecommons.org/publicdomain/mark/1.0/", "u": "https://www.flickr.com/photos/158320320@N04/28637608388"}},
    {"k": "zrmanja", "day": 4, "n": "Zrmanja", "hook": "Il fiume dei kayak", "txt": "Acqua turchese tra pareti di roccia e salti di travertino, nell'entroterra di Zara.", "w": 960, "h": 643, "cr": {"a": "Raftrek Adventure Travel", "l": "CC BY-SA 2.0", "lu": "https://creativecommons.org/licenses/by-sa/2.0/", "u": "https://www.flickr.com/photos/77130494@N04/26962947360"}},
    {"k": "rastoke", "day": 4, "n": "Rastoke", "hook": "Il villaggio sulle cascate", "txt": "Case e mulini di legno costruiti sopra l'acqua, dove la Slunjčica salta nella Korana.", "w": 1024, "h": 768, "cr": {"a": "Miroslav Vajdić", "l": "CC BY-SA 2.0", "lu": "https://creativecommons.org/licenses/by-sa/2.0/", "u": "https://www.flickr.com/photos/64079936@N08/9509051046"}},
    {"k": "zvir", "day": 5, "n": "Zeleni vir", "hook": "La cascata nel bosco", "txt": "Nel Gorski kotar l'acqua scende davanti alla grotta da cui nasce la sorgente.", "w": 375, "h": 500, "cr": {"a": "sabina.sirco", "l": "Pubblico dominio", "lu": "https://creativecommons.org/publicdomain/mark/1.0/", "u": "https://www.flickr.com/photos/158320320@N04/42512480201"}},
    {"k": "zagreb", "day": 6, "n": "Zagabria, Città alta", "hook": "Il tetto a scacchi di San Marco", "txt": "Le tegole colorate disegnano due stemmi; poco lontano il cannone di Grič spara a mezzogiorno.", "w": 1024, "h": 768, "cr": {"a": "Miroslav Vajdić", "l": "CC BY-SA 2.0", "lu": "https://creativecommons.org/licenses/by-sa/2.0/", "u": "https://www.flickr.com/photos/64079936@N08/9014843287"}}],

  // ——— Giochi ———
  // Missione del giorno: s = di squadra (tutti insieme), p = personale. La prova è una foto.
  missioni: [
    { s: 'La prima foto di gruppo in Croazia, con una bandiera a scacchi rossi e bianchi da qualche parte nell\'inquadratura.', p: 'Alla prima cena assaggia un piatto o un formaggio della Lika che non hai mai provato, e fotografalo.' },
    { s: 'Foto di gruppo dal belvedere sopra i laghi inferiori, con il Veliki slap alle spalle.', p: 'Avvista una trota o un\'anatra in uno dei laghi e fotografala.' },
    { s: 'Foto di gruppo sul battello che risale la Krka verso le cascate.', p: 'Trova uno dei vecchi mulini ad acqua lungo il sentiero di Skradinski buk e fotografa la macina.' },
    { s: 'Foto di gruppo davanti all\'Occhio della Terra, dal punto in cui si vede la forma dell\'occhio.', p: 'Dalla fortezza di Nutjak, una foto con il canyon della Cetina sotto di te.' },
    { s: 'Foto di gruppo su un ponticello di legno di Rastoke, con una cascatella che passa sotto.', p: 'Compra qualcosa di fatto a Rastoke, come la farina dei mulini o un dolce, e fotografalo.' },
    { s: 'Foto di gruppo nel punto più stretto del canyon, al Vražji prolaz o al Kamačnik.', p: 'Fotografa la cascata di Zeleni vir dall\'ingresso della grotta da cui nasce la sorgente.' },
    { s: 'Foto di gruppo davanti al tetto a scacchi della chiesa di San Marco.', p: 'Fatti fotografare dentro la funicolare: 66 metri di binario, una delle più corte del mondo.' },
    { s: 'Ultima foto di gruppo prima del volo: ognuno mima il suo momento preferito del viaggio.', p: 'Fotografa il souvenir più strano che porti a casa.' }
  ],
  // Quiz del giorno: domande dai fatti già verificati della sezione "Lo sapevi?"
  quiz: [
    { q: 'Quanto è alto il Veliki slap di Plitvice?', o: ['38 metri', '78 metri', '138 metri'], a: 1, x: 'Salta per 78 metri: è la cascata più alta della Croazia.' },
    { q: 'Quanti laghi ci sono a Plitvice?', o: ['6', '16', '60'], a: 1, x: 'Sono 16, separati da barriere di travertino.' },
    { q: 'Da che anno Plitvice è patrimonio UNESCO?', o: ['1949', '1979', '2005'], a: 1, x: 'Dal 1979. È parco nazionale dal 1949.' },
    { q: 'Quali film si girarono a Plitvice negli anni Sessanta?', o: ['I film di Winnetou', 'I film di James Bond', 'I film di Sissi'], a: 0, x: 'I western di Winnetou, tratti dai romanzi di Karl May.' },
    { q: 'Quanti giorni dopo il Niagara entrò in funzione la centrale sulla Krka?', o: ['2 giorni', '2 mesi', '2 anni'], a: 0, x: 'Il 28 agosto 1895, due giorni dopo. Illuminava le strade di Šibenik.' },
    { q: 'Da quando è vietato fare il bagno a Skradinski buk?', o: ['Dal 2001', 'Dal 2021', 'Si può ancora'], a: 1, x: 'Dal 1° gennaio 2021, per proteggere il travertino e il fiume.' },
    { q: 'Su quanti gradini di travertino scende Skradinski buk?', o: ['7', '17', '70'], a: 1, x: '17 gradini: è la barriera più lunga della Krka.' },
    { q: 'Chi vive sull\'isolotto di Visovac?', o: ['I frati francescani', 'Una famiglia di pescatori', 'Nessuno'], a: 0, x: 'C\'è un monastero francescano, abitato da oltre cinque secoli.' },
    { q: 'Che temperatura c\'è dentro la grotta Vranjača?', o: ['5 °C', '15 °C', '25 °C'], a: 1, x: 'Circa 15 °C tutto l\'anno.' },
    { q: 'Chi gestisce le visite alla grotta Vranjača?', o: ['Lo Stato', 'La famiglia Punda', 'Un\'università'], a: 1, x: 'La famiglia Punda: un loro antenato ne scoprì la seconda parte nel 1903.' },
    { q: 'Quale papa pagò la manutenzione di Nutjak nel 1492?', o: ['Innocenzo VIII', 'Pio II', 'Giulio II'], a: 0, x: 'Innocenzo VIII: la fortezza difendeva il passaggio sulla Cetina dagli Ottomani.' },
    { q: 'Come chiamano la sorgente della Cetina?', o: ['L\'Occhio della Terra', 'Il Cuore blu', 'La Bocca del Drago'], a: 0, x: 'L\'Occhio della Terra: vista dall\'alto ha la forma di un occhio.' },
    { q: 'Fino a che profondità i sub hanno esplorato il Veliko vrilo?', o: ['15 metri', '50 metri', '150 metri'], a: 2, x: 'Fino a 150 metri.' },
    { q: 'Qual è la montagna più alta della Croazia?', o: ['Il Velebit', 'La Dinara', 'Il Biokovo'], a: 1, x: 'La Dinara: la vetta, il Sinjal, arriva a 1.831 metri.' },
    { q: 'Come chiamano Rastoke?', o: ['La piccola Venezia', 'Le piccole Plitvice', 'Il paese dei ponti'], a: 1, x: '"Le piccole Plitvice": anche qui il travertino costruisce cascate, ma in mezzo alle case.' },
    { q: 'Quale fiume si getta nella Korana a Rastoke?', o: ['La Slunjčica', 'La Krka', 'La Zrmanja'], a: 0, x: 'La Slunjčica, che si divide in tanti rami tra i mulini.' },
    { q: 'Quanto è alta la cascata di Zeleni vir?', o: ['7 metri', '70 metri', '170 metri'], a: 1, x: 'Circa 70 metri, davanti alla grotta della sorgente.' },
    { q: 'Che cosa vuol dire "Vražji prolaz"?', o: ['Passo del Diavolo', 'Strada del Lupo', 'Gola Verde'], a: 0, x: 'Passaggio del Diavolo: una gola stretta tra pareti alte fino a 100 metri.' },
    { q: 'Da che anno spara il cannone di Grič a mezzogiorno?', o: ['1777', '1877', '1977'], a: 1, x: 'Dal 1° gennaio 1877, dalla torre Lotrščak.' },
    { q: 'Quanto è lungo il binario della funicolare di Zagabria?', o: ['66 metri', '366 metri', '666 metri'], a: 0, x: '66 metri: è una delle funicolari più corte del mondo, in servizio dal 1890.' },
    { q: 'Da dove viene la parola "cravatta"?', o: ['Da "Croate", croato', 'Da un sarto di Parigi', 'Dal latino "cravis"'], a: 0, x: 'Dal fazzoletto al collo dei soldati croati nella Francia del Seicento.' },
    { q: 'Quando la Croazia è entrata nell\'euro e in Schengen?', o: ['2013', '2023', '2026'], a: 1, x: 'Il 1° gennaio 2023, nello stesso giorno.' },
    { q: 'Che cosa brevettò Slavoljub Penkala a Zagabria nel 1906?', o: ['La matita meccanica', 'La lampadina', 'Il paracadute'], a: 0, x: 'La matita meccanica, e l\'anno dopo una penna stilografica.' },
    { q: 'Che cosa vuol dire "hvala"?', o: ['Ciao', 'Grazie', 'Salute'], a: 1, x: 'Grazie. "Hvala lijepa" è grazie mille.' },
    { q: 'Che cosa disegna il tetto della chiesa di San Marco?', o: ['Due stemmi', 'Una mappa della città', 'Un orologio'], a: 0, x: 'Gli stemmi del Regno di Croazia, Dalmazia e Slavonia e di Zagabria.' }
  ],
  // Bingo da viaggio in auto: una cartella sola per tutto il gruppo (4×4)
  bingo: ['Cartello "attenzione orsi"', 'Mulino ad acqua', 'Bandiera croata a scacchi', 'Ćevapi mangiati', 'Qualcuno dice "hvala"', 'Pecore o capre in mezzo alla strada', 'Chiesetta in cima a una collina', 'Nome di paese impronunciabile', 'Trota nel piatto', 'Passerella di legno sull\'acqua', 'Libellula', 'Auto con targa italiana', 'Gelato mangiato', 'Lucertola al sole', 'Qualcuno dice "wow" tre volte di fila', 'Pausa caffè con vista'],
  // Pronostici: si rispondono prima di partire, i risultati si scoprono nel Rewind
  pronostici: [
    { id: 'cascate', q: 'Quante cascate timbreremo nel Passaporto?', tipo: 'num', auto: 'cascate' },
    { id: 'caldo', q: 'Quanti gradi a Skradin a mezzogiorno del 24 giugno?', tipo: 'num', unit: '°C' },
    { id: 'cevapi', q: 'Chi ordinerà per primo i ćevapi?', tipo: 'chi' },
    { id: 'sonno', q: 'Chi si addormenterà per primo in auto?', tipo: 'chi' },
    { id: 'foto', q: 'Quante foto caricheremo in tutto?', tipo: 'num', auto: 'foto' }
  ],
  // Premi di fine viaggio: si vota l'ultima sera
  premi: [
    { id: 'fotografo', n: 'Miglior fotografo' },
    { id: 'navigatore', n: 'Navigatore ufficiale' },
    { id: 'dormiglione', n: 'Dormiglione d\'oro' },
    { id: 'coraggio', n: 'Il più coraggioso' },
    { id: 'risate', n: 'Re delle risate' },
    { id: 'spirito', n: 'Spirito del viaggio' }
  ],
  // Promemoria dell'organizzatore prima della partenza
  todo: [
    ['auto', 'Prenotare le due auto', 'Ritiro e riconsegna all\'aeroporto di Zagabria, 22–29 giugno', 'gen'],
    ['volo', 'Confermare voli e orari', 'Palermo – Zagabria, 22 e 29 giugno', 'gen'],
    ['pedaggi', 'Chiedere al noleggiatore come addebita i pedaggi', 'Dal 1° marzo 2027 niente caselli: sistema elettronico Crolibertas', 'mar'],
    ['plitvice', 'Comprare i biglietti di Plitvice', 'Mercoledì 23 giugno, ingresso 1, prima fascia del mattino', 'apr'],
    ['krka', 'Comprare i biglietti della Krka', 'Giovedì 24 giugno, ingresso Skradin', 'apr'],
    ['zrmanja', 'Trovare l\'operatore per il kayak sulla Zrmanja', 'Sabato 26 giugno, mattina', 'apr'],
    ['vrazji', 'Controllare che il Vražji prolaz sia aperto', 'Ente Priroda, Primorje-Gorski kotar', 'giu'],
    ['orari', 'Concordare l\'orario d\'arrivo con gli host', 'Smoljanac, Skradin e Lokve', 'giu']
  ],
  valigia: [
    ['scarpe', 'Scarpe da trekking leggere', 'Passerelle bagnate e sentieri nei canyon'],
    ['felpa', 'Felpa o giacchetta', 'Nelle grotte ci sono circa 15 °C'],
    ['sole', 'Cappello, occhiali e crema solare', 'A fine giugno in Dalmazia fa caldo'],
    ['borraccia', 'Borraccia', 'Nei parchi si cammina per ore'],
    ['contanti', 'Un po\' di contanti', 'La grotta Vranjača accetta solo contanti'],
    ['zanzare', 'Antizanzare', 'Laghi e fiumi, soprattutto la sera'],
    ['patente', 'Patente e carta di credito', 'Per chi guida le auto a noleggio'],
    ['power', 'Powerbank e cavo per l\'auto', 'Mappe offline sul telefono']
  ],
  prenotazioni: [
    ['Volo Palermo – Zagabria', 'Andata 22 giu · ritorno 29 giu', 'check', 'da confermare'],
    ['Due auto a noleggio', 'Aeroporto di Zagabria, 22–29 giu', 'check', 'da prenotare'],
    ['Notte 1 · Smoljanac', 'mar 22 giu · Apartment Barica, 2 appartamenti', 'ok', 'confermata'],
    ['Notti 2–4 · Skradin', '23–25 giu · Panorama Apartments, 2 appartamenti', 'ok', 'confermata'],
    ['Notte 5 · Slunj', 'sab 26 giu · Shamrock, 2 appartamenti', 'ok', 'confermata'],
    ['Notte 6 · Lokve', 'dom 27 giu · Apartman Rujka', 'ok', 'confermata'],
    ['Notte 7 · Zagabria', 'lun 28 giu · Apartman Špansko Oranice', 'ok', 'confermata'],
    ['Biglietti Plitvice', 'mer 23 giu, ingresso 1', 'check', 'più avanti'],
    ['Biglietti Krka', 'gio 24 giu, ingresso Skradin', 'check', 'più avanti']
  ],
  // Gli alloggi (indirizzi, orari, telefoni degli host) non stanno qui: il codice è pubblico.
  // Li importa l'organizzatore dall'app e restano nel database, visibili solo a chi ha l'invito.
  privacy: { mesi: 12 },
  guida: [
    'Limiti: 50 km/h in paese, 90 fuori, 110 sulle superstrade, 130 in autostrada. Chi ha meno di 24 anni ha limiti un po\' più bassi.',
    'Tasso alcolico massimo 0,5 g/l, zero per chi ha meno di 24 anni.',
    'D\'estate gli anabbaglianti di giorno non sono obbligatori: lo sono solo da fine ottobre a fine marzo.',
    'Dal 1° marzo 2027 le autostrade non hanno più caselli: le telecamere leggono la targa (sistema Crolibertas). Con l\'auto a noleggio i pedaggi li gestisce il noleggiatore.',
    'A Skradin il parcheggio è privato e a pagamento; negli altri ingressi della Krka è gratuito. A Plitvice si paga a ore.',
    'Nel Gorski kotar le strade sono strette e nel bosco: attenzione agli animali, soprattutto la sera.'
  ],
  frasi: [['Bok', 'Ciao'], ['Dobar dan', 'Buongiorno'], ['Hvala / Hvala lijepa', 'Grazie / Grazie mille'], ['Molim', 'Prego / Per favore'], ['Oprostite', 'Mi scusi'], ['Govorite li engleski?', 'Parla inglese?'], ['Koliko košta?', 'Quanto costa?'], ['Živjeli!', 'Salute!']],
  // Fonte: HAKOM (hakom.hr) e Ambasciata d'Italia a Zagabria (ambzagabria.esteri.it), dicembre 2026
  emergenze: [['112', 'Numero unico di emergenza'], ['192', 'Polizia'], ['194', 'Ambulanza'], ['193', 'Vigili del fuoco'], ['1987', 'Soccorso stradale (HAK)']],
  ambasciata: { n: 'Ambasciata d\'Italia a Zagabria', ind: 'Radnička cesta 50, 10000 Zagabria', tel: '+385 1 4846 386' }
};
