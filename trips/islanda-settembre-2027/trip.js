// Dati del viaggio: Islanda Ring Road 2027 (di gruppo, 9–18 settembre, max 8 persone, due auto).
// Stessa struttura di trips/norvegia-2027/trip.js. Programma dalla brochure "ISLANDA RING ROAD Settembre 2027"
// e dal programma orario ISLANDA_2027_Ring_Road (con i piani B delle attività facoltative).
//
// Tappa: n nome · ll [lat,lng] · c categoria · h orario · p descrizione
//        s stato: 'check' (da verificare) | 'risk' (a rischio) · why motivo
//        opt: attività facoltativa {id, prezzo, entro, alt}
// Giorno: d data · t titolo · base dove si dorme · ll coordinate base · drive guida
//         rit ritrovo del mattino {h, dove} · b piano B · sap curiosità "Lo sapevi?"
//
// Coordinate e tempi di guida indicativi. Fatti dei "Lo sapevi?" verificati a dicembre 2026.

window.TRIP = {
  id: 'is27b',
  versione: '1.0',
  titolo: 'Islanda Ring Road 2027',
  motto: 'cascate, ghiacciai, aurora',
  start: '2027-09-09',
  end: '2027-09-18',
  tz: 'Atlantic/Reykjavik',
  paese: 'Islanda',
  lingua: 'islandese',
  giro: 'Snæfellsnes, i Fiordi Occidentali, il Nord, i fiordi dell\'Est e il Sud dei ghiacciai',
  benvenuto: ['iceberg', 'cascatais'],
  copertina: 'jokulsarlon',
  grazie: 'Takk fyrir!',
  etichette: [['Reykjavík', 64.146, -21.942, 'c'], ['Akureyri', 65.683, -18.100, 'c'], ['Egilsstaðir', 65.266, -14.395, 'c'], ['Höfn', 64.254, -15.209, 'c']],
  slogan: ['Il giro completo dell\'Islanda, Fiordi Occidentali compresi.', 'Dieci giorni intorno all\'isola, e le prime notti buie per l\'aurora.', 'Cascate, canyon, ghiacciai e sorgenti calde: tutta l\'Islanda in un anello.', 'Settembre: meno turisti, i primi colori d\'autunno, il cielo che si accende.'],
  formula: 'anello da Keflavík in auto',
  rewind: 'Da Keflavík a Snæfellsnes e ai Fiordi Occidentali, giù per il Nord fino a Stuðlagil, lungo i fiordi dell\'Est, tra gli iceberg di Jökulsárlón e le cascate del Sud.',
  valuta: { cod: 'ISK', simbolo: 'kr', nome: 'corone islandesi', cambio: 137 },
  viaggiatori: [
    { id: 'daniele', nome: 'Daniele', org: true }
  ],
  prossimi: [
    { t: 'Norvegia Occidentale', d: '24 settembre – 4 ottobre 2027', p: 'Preikestolen, Sognefjord, Geiranger e Trollstigen' }
  ],
  categorie: {
    cascata: 'Cascata', ghiacciaio: 'Ghiacciaio', vulcano: 'Vulcano', geotermia: 'Geotermia', grotta: 'Grotta',
    scogliera: 'Scogliera', canyon: 'Canyon', spiaggia: 'Spiaggia', faro: 'Faro', trekking: 'Trekking',
    bagno: 'Bagno caldo', fauna: 'Fauna', natura: 'Natura', citta: 'Città', volo: 'Volo', auto: 'Auto'
  },
  badge: { pulpito: 'Gambe d\'acciaio' },
  numeri: [['cascate', ['cascata']], ['ghiacciai', ['ghiacciaio']], ['canyon', ['canyon']], ['bagni caldi', ['bagno']]],

  days: [
    { d: '2027-09-09', art: 'basalto', t: 'Colonne di basalto e foche', base: 'Snæfellsnes (Hof)', ll: [64.811, -23.096], drive: '~6h15', km: 335, kmVia: [[0, 64.539, -21.920]],
      stops: [
        { n: 'Atterraggio a Keflavík', c: 'volo', h: '09:20', ll: [63.985, -22.605], p: 'Volo easyJet da Milano delle 7:00. Ritiro delle due auto verso le 9:30 e si parte verso nord.', s: 'check', why: 'volo e auto da prenotare' },
        { n: 'Grotta di lava di Víðgelmir', foto: 'vidgelmir', c: 'grotta', h: '12:45', ll: [64.750, -20.802], p: 'Gruppo A: visita guidata con casco e torcia nel tunnel di lava più grande d\'Islanda, poi le cascate di Hraunfossar e Barnafoss.',
          opt: { id: 'vidgelmir', prezzo: 'circa 65 € a persona', entro: 'Da confermare al saldo: i posti sono limitati', alt: 'Gruppo B: trekking fino alla cascata di Glymur, una delle più alte d\'Islanda.' } },
        { n: 'Glymur', foto: 'glymur', c: 'cascata', h: '11:30', noKm: true, ll: [64.383, -21.250], p: 'Gruppo B: trekking di circa tre ore tra canyon e muschio fino alla cascata. Ogni gruppo viaggia con la sua auto.', trek: { km: '~7 km', su: '~350 m', ore: '~3 h', diff: 'Media' } },
        { n: 'Colonne di Gerðuberg', foto: 'gerduberg', c: 'natura', h: '16:30', ll: [64.861, -22.358], p: 'Ci si ritrova tutti qui: un muro di colonne di basalto lungo circa un chilometro, in mezzo ai campi.' },
        { n: 'Spiaggia di Ytri Tunga', foto: 'ytritunga', c: 'fauna', h: '17:45', ll: [64.807, -23.081], p: 'Le foche si godono il sole sugli scogli, quando c\'è. Si guardano da lontano, senza avvicinarsi.' }
      ],
      sap: [
        'Víðgelmir è lunga 1.585 metri: è il tubo di lava più grande d\'Islanda.',
        'La Ring Road, la strada 1, è lunga circa 1.320 km ed è stata completata nel 1974, con il ponte sullo Skeiðará.',
        'La Ring Road è asfaltata tutta solo dal 2019: l\'ultimo tratto sterrato era nel fiordo di Berufjörður, a est.',
        'In Islanda si guida sempre con i fari accesi, anche a mezzogiorno: è obbligatorio.',
        'Le foche di Ytri Tunga sono soprattutto foche comuni, che riposano sugli scogli con la bassa marea.'
      ] },

    { d: '2027-09-10', art: 'scogliere', t: 'Snæfellsnes, fino al Kirkjufell', base: 'Búðardalur', ll: [65.110, -21.766], drive: '~3h30', km: 215,
      rit: { h: '08:30', dove: 'Davanti all\'alloggio, bagagli in auto' },
      stops: [
        { n: 'Rauðfeldsgjá', c: 'canyon', ll: [64.811, -23.632], p: 'Una fenditura stretta nella montagna, in cui si entra camminando nel torrente.' },
        { n: 'Sentiero Arnarstapi – Hellnar', foto: 'arnarstapi', c: 'trekking', ll: [64.766, -23.627], p: 'Sentiero costiero tra archi di roccia, colonne di basalto e uccelli marini, fino a Hellnar. Si torna per la stessa strada.', trek: { km: '~5 km', su: 'leggero', ore: '~1h30', diff: 'Facile' } },
        { n: 'Faraglioni di Lóndrangar', c: 'scogliera', ll: [64.734, -23.775], p: 'Due torri di roccia vulcanica in riva al mare.' },
        { n: 'Djúpalónssandur', c: 'spiaggia', ll: [64.752, -23.902], p: 'Spiaggia di ciottoli neri con i resti di un peschereccio e le quattro pietre che i pescatori dovevano sollevare.' },
        { n: 'Kirkjufell', foto: 'kirkjufell', c: 'natura', h: 'pomeriggio', ll: [64.941, -23.307], p: 'La montagna più fotografata d\'Islanda, con le sue cascatelle davanti.' },
        { n: 'Campi di lava di Berserkjahraun', c: 'vulcano', ll: [64.980, -23.020], p: 'Ultima sosta tra lava e muschio, poi via verso Búðardalur.' }
      ],
      sap: [
        'A Djúpalónssandur ci sono quattro pietre: Fullsterkur da 154 kg, Hálfsterkur da 100, Hálfdrættingur da 54 e Amlóði da 23.',
        'Per salire su una barca a remi di Dritvík bisognava sollevare almeno Hálfdrættingur, "mezzo forte", su una sporgenza all\'altezza dei fianchi.',
        'Nel 2024 la tedesca Sandra Bradley è stata la prima donna al mondo a sollevare Fullsterkur, la pietra da 154 kg.',
        'Nel romanzo di Jules Verne "Viaggio al centro della Terra" la discesa comincia dal vulcano Snæfellsjökull, che domina la penisola.',
        'Kirkjufell è la "montagna a forma di punta di freccia" che compare nel Trono di Spade.'
      ] },

    { d: '2027-09-11', art: 'cascatais', t: 'Fiordi Occidentali: Dynjandi e Látrabjarg', base: 'Patreksfjörður', ll: [65.596, -23.995], drive: '~5h45', km: 395,
      rit: { h: '08:00', dove: 'Davanti all\'alloggio, costume nello zaino' },
      stops: [
        { n: 'Guðrúnarlaug', c: 'bagno', h: 'presto', ll: [65.257, -21.830], p: 'Una piccola pozza termale rotonda, accanto alla piscina di Laugar.', s: 'check', why: 'orari da verificare' },
        { n: 'Dynjandi', foto: 'dynjandi', c: 'cascata', ll: [65.733, -23.200], p: 'La cascata a gradini che si allarga come un velo da sposa: la più spettacolare dei fiordi. Il sentiero sale fino ai suoi piedi.', trek: { km: '~1,5 km', su: '~100 m', ore: '~1 h', diff: 'Facile' } },
        { n: 'Scogliere di Látrabjarg', foto: 'latrabjarg', c: 'scogliera', h: 'pomeriggio', ll: [65.502, -24.530], p: 'Il punto più occidentale d\'Europa, con scogliere alte fino a 440 metri. A settembre le pulcinelle di mare sono partite: restano le scogliere, e bastano.' }
      ],
      sap: [
        'Le scogliere di Látrabjarg sono lunghe 14 km e finiscono a Bjargtangar, il punto più occidentale d\'Europa.',
        'Dynjandi è larga circa 30 metri in cima e 60 alla base.',
        'Dynjandi vuol dire "quella che rimbomba".',
        'Il Garðar BA 64, il relitto arenato vicino a Patreksfjörður, è la nave d\'acciaio più antica d\'Islanda: varata in Norvegia nel 1912.'
      ] },

    { d: '2027-09-12', art: 'canyon', t: 'Canyon nascosti e Hvítserkur', base: 'Varmahlíð', ll: [65.553, -19.452], drive: '~7h', km: 470,
      rit: { h: '08:00', dove: 'Davanti all\'alloggio, scarponi ai piedi' },
      stops: [
        { n: 'Trekking lungo il Þingmannaá', c: 'trekking', h: 'mattina', ll: [65.585, -23.025], p: 'Tra cascate e boschi di betulle, lontano da qualsiasi parcheggio affollato.', trek: { km: '~5 km', su: '~250 m', ore: '~2h30', diff: 'Media' } },
        { n: 'Canyon di Kolugljúfur', foto: 'kolugljufur', c: 'canyon', h: 'pomeriggio', ll: [65.333, -20.556], p: 'Una gola stretta con cascate, dove secondo la leggenda viveva la troll Kola.' },
        { n: 'Hvítserkur', foto: 'hvitserkur', c: 'natura', ll: [65.606, -20.636], p: 'Il faraglione che sembra un troll pietrificato o un elefante che beve. Si scende alla spiaggia a piedi.' }
      ],
      sap: [
        'Secondo la leggenda, Hvítserkur era un troll sorpreso dal sole mentre cercava di distruggere un monastero: la luce lo trasformò in pietra.',
        'Il nome Hvítserkur vuol dire "camicia bianca", per il guano degli uccelli che lo ricopre.',
        'Nelle leggende islandesi i troll diventano di pietra se li coglie la luce del sole.',
        'Kolugljúfur prende il nome dalla troll Kola, che secondo la leggenda viveva nel canyon.'
      ] },

    { d: '2027-09-13', art: 'geotermia', t: 'Le cascate del Nord', base: 'Húsavík', ll: [66.045, -17.338], drive: '~5h45', km: 345,
      rit: { h: '08:30', dove: 'Davanti all\'alloggio, bagagli in auto' },
      stops: [
        { n: 'Akureyri', c: 'citta', ll: [65.683, -18.100], p: 'La "capitale del Nord": caffè e spesa.' },
        { n: 'Goðafoss', foto: 'godafoss', c: 'cascata', ll: [65.683, -17.550], p: 'La cascata degli dei, a ferro di cavallo.' },
        { n: 'Aldeyjarfoss', foto: 'aldeyjarfoss', c: 'cascata', ll: [65.365, -17.340], p: 'Una strada sterrata verso l\'interno per una cascata incorniciata da colonne di basalto, e poco lontano Hrafnabjargafoss.', s: 'check', why: 'strada sterrata da controllare il giorno prima' },
        { n: 'Leirhnjúkur', foto: 'leirhnjukur', c: 'vulcano', h: 'pomeriggio', ll: [65.716, -16.780], p: 'Un campo di lava ancora fumante nell\'area vulcanica di Krafla, su passerelle e sentieri segnati.', trek: { km: '~3 km', su: 'leggero', ore: '~1h30', diff: 'Facile' } }
      ],
      sap: [
        'Intorno all\'anno 1000 il capo Þorgeir gettò nel Goðafoss le statue degli dèi pagani: da qui il nome, "cascata degli dei".',
        'Goðafoss e Aldeyjarfoss sono sullo stesso fiume, lo Skjálfandafljót.',
        'La lava di Leirhnjúkur è uscita durante i "fuochi di Krafla", una serie di eruzioni tra il 1975 e il 1984.',
        'Vicino a Krafla c\'è una centrale geotermica: in Islanda quasi tutte le case sono scaldate con l\'acqua calda della terra.'
      ] },

    { d: '2027-09-14', art: 'balena', t: 'Balene e Dettifoss', base: 'Jökuldalur', ll: [65.200, -15.200], drive: '~3h', km: 210,
      rit: { h: '08:45', dove: 'Al porto di Húsavík, vestiti a strati' },
      stops: [
        { n: 'Whale watching a Húsavík', foto: 'husavik', c: 'fauna', h: '09:00', ll: [66.045, -17.345], p: 'Gruppo A: uscita in barca di tre ore alla ricerca delle balene nella baia di Skjálfandi.',
          opt: { id: 'balene', prezzo: 'circa 90–120 € a persona', entro: 'Da confermare al saldo: i posti sono limitati', alt: 'Gruppo B: trekking sulla collina Húsavíkurfjall, con vista sulla baia, e passeggiata fino al faro di Húsavíkurhöfði.' }, s: 'check', why: 'a settembre la prima uscita può essere alle 9:45' },
        { n: 'Húsavíkurfjall e faro', c: 'trekking', h: '09:00', noKm: true, ll: [66.050, -17.300], p: 'Gruppo B: salita sulla collina sopra il paese e passeggiata fino al faro.', trek: { km: '~6 km', su: '~400 m', ore: '~3 h', diff: 'Media' } },
        { n: 'Dettifoss', foto: 'dettifoss', c: 'cascata', h: 'pomeriggio', ll: [65.815, -16.385], p: 'La cascata più potente d\'Europa. Spruzzi ovunque: giacca impermeabile.' },
        { n: 'Cascata di Rjúkandi', c: 'cascata', ll: [65.390, -15.410], p: 'Una breve sosta lungo la strada verso est.' },
        { n: 'Serata libera in Jökuldalur', c: 'natura', h: 'sera', ll: [65.200, -15.200], p: 'Notte vicino al canyon di Stuðlagil. Con cielo sereno, uscita a caccia di aurora boreale.', s: 'check', why: 'pochi alloggi in zona: prenotare presto' }
      ],
      sap: [
        'Dettifoss è alta 44 metri e larga circa 100, con una portata media di 193 m³ al secondo.',
        'Dettifoss compare nella scena iniziale del film Prometheus di Ridley Scott, del 2012.',
        'Húsavík è la capitale islandese del whale watching, e dà il titolo a una canzone del film "Eurovision Song Contest" del 2020.',
        'A Húsavík c\'è un monumento agli astronauti Apollo, che negli anni Sessanta si allenarono negli Highlands qui vicino.'
      ] },

    { d: '2027-09-15', art: 'basalto', t: 'Stuðlagil e la costa orientale', base: 'Hoffell', ll: [64.395, -15.338], drive: '~5h30', km: 360,
      rit: { h: '07:50', dove: 'Davanti all\'alloggio, partenza presto per il canyon' },
      stops: [
        { n: 'Canyon di Stuðlagil', foto: 'studlagil', c: 'canyon', h: '08:30', ll: [65.164, -15.302], p: 'Dal parcheggio di Stuðlafoss, lato est, si scende fino al fiume turchese tra colonne di basalto perfette, passando per la cascata di Stuðlafoss.', trek: { km: '~5 km', su: '~150 m', ore: '~2 h', diff: 'Facile' } },
        { n: 'Egilsstaðir', c: 'citta', ll: [65.266, -14.395], p: 'Pausa spesa.' },
        { n: 'Faro di Hafnarnes', c: 'faro', ll: [64.870, -13.723], p: 'Un piccolo faro sulla punta tra due fiordi.' },
        { n: 'Faro di Hvalnes ed Eystrahorn', foto: 'hvalnes', c: 'faro', ll: [64.404, -14.540], p: 'Il faro arancione sotto le montagne di Eystrahorn: qui capita di incontrare la volpe artica.' },
        { n: 'Stokksnes e il Vestrahorn', foto: 'stokksnes', c: 'spiaggia', h: 'tramonto', ll: [64.248, -14.960], p: 'Dune nere sotto le punte del Vestrahorn. Ingresso a pagamento, al Viking Café.', s: 'check', why: 'prezzo dell\'ingresso' },
        { n: 'Vasche calde di Hoffell', c: 'bagno', h: 'sera', ll: [64.395, -15.338], p: 'Vasche calde all\'aperto vicino al ghiacciaio, comprese nella quota.' }
      ],
      sap: [
        'Il canyon di Stuðlagil è diventato visibile solo dopo il 2009: con la diga di Kárahnjúkar l\'acqua del fiume Jökla si è abbassata di 7–8 metri.',
        'La diga principale di Kárahnjúkar è alta 193 metri.',
        'La volpe artica è l\'unico mammifero terrestre nativo dell\'Islanda: c\'era già prima dell\'arrivo dei vichinghi.',
        'A settembre le notti tornano buie: è il mese in cui riprende la stagione dell\'aurora boreale.'
      ] },

    { d: '2027-09-16', art: 'iceberg', t: 'Jökulsárlón e Skaftafell', base: 'Vík', ll: [63.419, -19.006], drive: '~4h30', km: 285,
      rit: { h: '08:30', dove: 'Davanti all\'alloggio, bagagli in auto' },
      stops: [
        { n: 'Laguna del Hoffellsjökull', c: 'ghiacciaio', h: '08:40', ll: [64.418, -15.370], p: 'Una piccola laguna glaciale, a pochi minuti dall\'alloggio.' },
        { n: 'Jökulsárlón', foto: 'jokulsarlon', c: 'ghiacciaio', h: '10:10', ll: [64.048, -16.180], p: 'La laguna glaciale, presto la mattina: gli iceberg galleggiano nel silenzio, prima dei pullman.' },
        { n: 'Trekking sul Vatnajökull', c: 'ghiacciaio', h: '12:00', ll: [64.016, -16.966], p: 'Gruppo A: trekking guidato sul ghiacciaio Falljökull, con ramponi e piccozza.',
          opt: { id: 'ghiacciaio', prezzo: 'circa 85–155 € a persona', entro: 'Da confermare al saldo: i posti sono limitati', alt: 'Gruppo B: camminata fino alla lingua del ghiacciaio Skaftafellsjökull e al belvedere sullo Svínafellsjökull.' } },
        { n: 'Svartifoss e Sjónarnípa', foto: 'svartifoss', c: 'cascata', h: 'pomeriggio', ll: [64.028, -16.975], p: 'Tutti insieme: la cascata nera incorniciata da colonne di basalto e il belvedere sul ghiacciaio.', trek: { km: '~7 km', su: '~300 m', ore: '~2h30', diff: 'Media' } },
        { n: 'Canyon di Fjaðrárgljúfur', c: 'canyon', h: '16:30', ll: [63.771, -18.172], p: 'Una gola stretta e verde, vista dal sentiero che corre sul bordo.' }
      ],
      b: 'Se il trekking sul ghiacciaio viene annullato per il meteo: tutti insieme a Svartifoss e sul sentiero di Skaftafell.',
      sap: [
        'Jökulsárlón è il lago più profondo d\'Islanda: nel 2009 si sono misurati oltre 284 metri.',
        'Jökulsárlón è quattro volte più grande che negli anni Settanta: il ghiacciaio si ritira e la laguna cresce.',
        'A Jökulsárlón sono state girate scene di due film di James Bond: "Bersaglio mobile" (1985) e "La morte può attendere" (2002).',
        'Il Vatnajökull è il ghiacciaio più grande d\'Europa per volume.',
        'Il ponte sullo Skeiðará, vicino a Skaftafell, aprì il 14 luglio 1974: chiuse l\'anello della Ring Road.'
      ] },

    { d: '2027-09-17', art: 'cascatais', t: 'Il Sud, nel modo giusto', base: 'Selfoss', ll: [63.934, -21.000], drive: '~4h30', km: 280,
      rit: { h: '08:00', dove: 'Davanti all\'alloggio, presto per battere i pullman' },
      stops: [
        { n: 'Dyrhólaey', foto: 'dyrholaey', c: 'scogliera', ll: [63.402, -19.129], p: 'L\'arco di roccia sul mare, dal belvedere sopra il faro.' },
        { n: 'Reynisfjara', c: 'spiaggia', ll: [63.404, -19.044], p: 'La spiaggia nera con le colonne di basalto e i faraglioni. Attenzione alle onde anomale: mai dare le spalle al mare.' },
        { n: 'Skógafoss e il sentiero sopra', foto: 'skogafoss', c: 'cascata', ll: [63.532, -19.511], p: 'La scalinata sale in cima alla cascata e il sentiero continua lungo il fiume, tra una cascata e l\'altra.', trek: { km: '~4 km', su: '~200 m', ore: '~1h30', diff: 'Media' } },
        { n: 'Kvernufoss', c: 'cascata', ll: [63.528, -19.485], p: 'La cascata nascosta in una gola, a pochi minuti da Skógafoss: ci si passa dietro.' },
        { n: 'Seljalandsfoss e Gljúfrabúi', c: 'cascata', ll: [63.616, -19.989], p: 'Il giro dietro la cascata e poi Gljúfrabúi, nascosta in una grotta.' },
        { n: 'Gullfoss e Strokkur', foto: 'strokkur', c: 'geotermia', h: 'sera', ll: [64.313, -20.300], p: 'Gran finale con la cascata d\'oro e il geyser Strokkur, che erutta ogni pochi minuti.' }
      ],
      sap: [
        'Skógafoss è alta circa 60 metri. Secondo la leggenda, dietro la cascata il vichingo Þrasi nascose un forziere d\'oro.',
        'Il Grande Geysir ha dato il nome a tutti i geyser del mondo; oggi erutta di rado, mentre lo Strokkur, lì accanto, salta ogni pochi minuti.',
        'Gullfoss scende in due salti, per un totale di circa 32 metri.',
        'A Reynisfjara le onde anomale arrivano senza preavviso molto più in alto delle altre: ci sono stati incidenti anche mortali.'
      ] },

    { d: '2027-09-18', art: 'rientro', t: 'Bagno caldo e rientro', base: '', ll: [63.985, -22.605], drive: '~2h30', km: 120,
      rit: { h: '08:30', dove: 'Davanti all\'alloggio, costume nello zaino e bagagli in auto' },
      stops: [
        { n: 'Reykjadalur', foto: 'reykjadalur', c: 'bagno', h: 'mattina', ll: [64.042, -21.215], p: 'La "valle del vapore": si cammina fino a un fiume di acqua calda in mezzo alle montagne e ci si immerge.', trek: { km: '~7 km', su: '~300 m', ore: '~2h30', diff: 'Media' } },
        { n: 'Reykjavík', c: 'citta', h: 'pomeriggio', ll: [64.146, -21.942], p: 'Un giro in città: Hallgrímskirkja, il porto e un hot dog islandese.' },
        { n: 'Riconsegna delle auto e volo per Milano', c: 'volo', h: '18:35', ll: [63.985, -22.605], p: 'Volo di rientro in serata.', s: 'check', why: 'volo da prenotare' }
      ],
      sap: [
        '"Takk fyrir" vuol dire grazie, ma tra amici basta "takk".',
        'In Islanda il cognome di solito è il nome del padre più "son" (figlio) o "dóttir" (figlia): l\'elenco del telefono è in ordine di nome.',
        'L\'Alþingi, il parlamento islandese, si riunì per la prima volta nel 930 a Þingvellir.',
        'In Islanda la birra è stata vietata fino al 1° marzo 1989: oggi quel giorno si festeggia come "giorno della birra".'
      ] }
  ],

  scopri: [{"k": "vidgelmir", "day": 0, "n": "Víðgelmir", "hook": "Il tunnel di lava più grande d'Islanda", "txt": "1.585 metri sotto terra: la visita del Gruppo A.", "w": 1024, "h": 682, "cr": {"a": "Olikristinn", "l": "CC BY 3.0", "lu": "https://creativecommons.org/licenses/by/3.0/", "u": "https://commons.wikimedia.org/wiki/File:Vidgelmir-03.jpg"}},
    {"k": "dynjandi", "day": 2, "n": "Dynjandi", "hook": "La regina dei Fiordi Occidentali", "txt": "Una cascata a gradini che si allarga come un velo da sposa.", "w": 1024, "h": 682, "cr": {"a": "Diego Delso", "l": "CC BY-SA 4.0", "lu": "https://creativecommons.org/licenses/by-sa/4.0/", "u": "https://commons.wikimedia.org/wiki/File:Cascada%20Dynjandi%2C%20Vestfir%C3%B0ir%2C%20Islandia%2C%202014-08-14%2C%20DD%20127-129%20HDR.JPG"}},
    {"k": "latrabjarg", "day": 2, "n": "Látrabjarg", "hook": "Il bordo occidentale d'Europa", "txt": "Scogliere alte fino a 440 metri, a picco sull'oceano.", "w": 1024, "h": 631, "cr": {"a": "Steinninn", "l": "CC BY 4.0", "lu": "https://creativecommons.org/licenses/by/4.0/", "u": "https://commons.wikimedia.org/wiki/File:L%C3%A1trabjarg%20929.jpg"}},
    {"k": "godafoss", "day": 4, "n": "Goðafoss", "hook": "La cascata degli dei", "txt": "Qui, intorno all'anno 1000, finirono le statue degli dèi pagani.", "w": 1024, "h": 679, "cr": {"a": "Jakub Hałun", "l": "CC BY 4.0", "lu": "https://creativecommons.org/licenses/by/4.0/", "u": "https://commons.wikimedia.org/wiki/File:Go%C3%B0afoss%20Waterfall%2C%20Iceland%2C%2020240716%200912%201174.jpg"}},
    {"k": "dettifoss", "day": 5, "n": "Dettifoss", "hook": "La più potente d'Europa", "txt": "44 metri di salto e 193 m³ d'acqua al secondo, in media.", "w": 1024, "h": 679, "cr": {"a": "Jakub Hałun", "l": "CC BY 4.0", "lu": "https://creativecommons.org/licenses/by/4.0/", "u": "https://commons.wikimedia.org/wiki/File:Dettifoss%20Waterfall%2C%20Iceland%2C%2020240716%201514%201603.jpg"}},
    {"k": "jokulsarlon", "day": 7, "n": "Jökulsárlón", "hook": "Iceberg nel silenzio", "txt": "Il lago più profondo d'Islanda, oltre 284 metri.", "w": 1024, "h": 683, "cr": {"a": "Giles Laurent", "l": "CC BY-SA 4.0", "lu": "https://creativecommons.org/licenses/by-sa/4.0/", "u": "https://commons.wikimedia.org/wiki/File:033%20Freshly%20rotated%20iceberg%20at%20J%C3%B6kuls%C3%A1rl%C3%B3n%20%28Iceland%29%20Photo%20by%20Giles%20Laurent.jpg"}}],

  missioni: [
    { s: 'La prima foto di gruppo in Islanda, davanti alle colonne di Gerðuberg.', p: 'Fotografa una foca a Ytri Tunga (da lontano, con lo zoom).' },
    { s: 'Foto di gruppo davanti al Kirkjufell, con le cascatelle.', p: 'Prova a sollevare Amlóði, la pietra più leggera di Djúpalónssandur, e fatti fotografare.' },
    { s: 'Foto di gruppo ai piedi di Dynjandi, dove arrivano gli spruzzi.', p: 'A Látrabjarg, fotografa l\'oceano dal punto più occidentale d\'Europa.' },
    { s: 'Foto di gruppo sulla spiaggia davanti a Hvítserkur.', p: 'Trova una forma di troll in una roccia del canyon di Kolugljúfur e fotografala.' },
    { s: 'Foto di gruppo con Goðafoss alle spalle.', p: 'Fotografa il vapore che esce dalla lava di Leirhnjúkur.' },
    { s: 'Foto di gruppo a Dettifoss, bagnati dagli spruzzi.', p: 'Fotografa una balena, o il miglior pezzo di mare in cui ne hai cercata una.' },
    { s: 'Foto di gruppo in fondo al canyon di Stuðlagil.', p: 'Fotografa il faro arancione di Hvalnes (bonus se c\'è una volpe).' },
    { s: 'Foto di gruppo con un iceberg di Jökulsárlón alle spalle.', p: 'Fotografa le colonne di basalto di Svartifoss dal basso.' },
    { s: 'Foto di gruppo dietro la cascata di Seljalandsfoss.', p: 'Fotografa lo Strokkur nel momento esatto dell\'eruzione.' },
    { s: 'Ultima foto di gruppo nel fiume caldo di Reykjadalur.', p: 'Fotografa lo scarpone più sporco del gruppo.' }
  ],
  quiz: [
    { q: 'Quanto è lunga la Ring Road?', o: ['Circa 320 km', 'Circa 1.320 km', 'Circa 3.200 km'], a: 1, x: 'Circa 1.320 km, completata nel 1974.' },
    { q: 'Da quando la Ring Road è tutta asfaltata?', o: ['Dal 1974', 'Dal 1999', 'Dal 2019'], a: 2, x: 'Dal 2019: l\'ultimo tratto sterrato era a Berufjörður.' },
    { q: 'Quanto pesa Fullsterkur, la pietra più pesante di Djúpalónssandur?', o: ['54 kg', '100 kg', '154 kg'], a: 2, x: '154 kg. La più leggera, Amlóði, pesa 23 kg.' },
    { q: 'Da quale vulcano comincia il "Viaggio al centro della Terra" di Verne?', o: ['Hekla', 'Snæfellsjökull', 'Askja'], a: 1, x: 'Dallo Snæfellsjökull, sulla penisola di Snæfellsnes.' },
    { q: 'In quale serie compare il Kirkjufell?', o: ['Il Trono di Spade', 'Vikings', 'The Witcher'], a: 0, x: 'Nel Trono di Spade, come la montagna "a punta di freccia".' },
    { q: 'Che cosa c\'è a Bjargtangar, in fondo a Látrabjarg?', o: ['Il punto più a nord d\'Europa', 'Il punto più a ovest d\'Europa', 'Il ghiacciaio più grande'], a: 1, x: 'Il punto più occidentale d\'Europa.' },
    { q: 'Che cosa vuol dire Hvítserkur?', o: ['Camicia bianca', 'Troll di pietra', 'Elefante del mare'], a: 0, x: 'Camicia bianca, per il guano degli uccelli.' },
    { q: 'Che cosa succede ai troll colpiti dalla luce del sole?', o: ['Diventano invisibili', 'Diventano di pietra', 'Si addormentano'], a: 1, x: 'Diventano di pietra, come Hvítserkur.' },
    { q: 'Chi gettò le statue degli dèi nel Goðafoss?', o: ['Un re norvegese', 'Il capo Þorgeir', 'Erik il Rosso'], a: 1, x: 'Il capo Þorgeir, intorno all\'anno 1000.' },
    { q: 'Quando ci furono i "fuochi di Krafla"?', o: ['1875', '1975–1984', '2014'], a: 1, x: 'Tra il 1975 e il 1984.' },
    { q: 'Quanto è alta Dettifoss?', o: ['24 metri', '44 metri', '104 metri'], a: 1, x: '44 metri, larga circa 100.' },
    { q: 'In quale film compare Dettifoss?', o: ['Prometheus', 'Interstellar', 'Avatar'], a: 0, x: 'Nella scena iniziale di Prometheus, del 2012.' },
    { q: 'Perché Stuðlagil si vede solo dal 2009?', o: ['Per un terremoto', 'Per una diga che ha abbassato il fiume', 'Perché era privato'], a: 1, x: 'La diga di Kárahnjúkar ha abbassato il fiume Jökla di 7–8 metri.' },
    { q: 'Qual è l\'unico mammifero terrestre nativo dell\'Islanda?', o: ['La renna', 'La volpe artica', 'Il visone'], a: 1, x: 'La volpe artica.' },
    { q: 'Quanto è profondo Jökulsárlón?', o: ['Circa 28 metri', 'Oltre 280 metri', 'Oltre 2.800 metri'], a: 1, x: 'Oltre 284 metri: è il lago più profondo d\'Islanda.' },
    { q: 'Quale saga di film è stata girata a Jökulsárlón?', o: ['James Bond', 'Indiana Jones', 'Harry Potter'], a: 0, x: 'James Bond, in "Bersaglio mobile" e "La morte può attendere".' },
    { q: 'Che cosa ha dato il nome a tutti i geyser del mondo?', o: ['Lo Strokkur', 'Il Grande Geysir', 'Old Faithful'], a: 1, x: 'Il Grande Geysir, vicino allo Strokkur.' },
    { q: 'Quanto è alta Skógafoss?', o: ['Circa 20 metri', 'Circa 60 metri', 'Circa 160 metri'], a: 1, x: 'Circa 60 metri.' },
    { q: 'Fino a quando la birra è stata vietata in Islanda?', o: ['1919', '1959', '1989'], a: 2, x: 'Fino al 1° marzo 1989.' },
    { q: 'Qual è la velocità massima sulle strade islandesi?', o: ['90 km/h', '110 km/h', '130 km/h'], a: 0, x: '90 km/h sull\'asfalto, 80 sullo sterrato.' }
  ],
  bingo: ['Pecore in mezzo alla strada', 'Cavallo islandese', 'Ponte a una corsia', 'Arcobaleno', 'Volpe artica', 'Foca', 'Chiesetta con il tetto rosso', 'Vapore che esce dal terreno', 'Qualcuno dice "takk"', 'Hot dog islandese mangiato', 'Iceberg', 'Nome di posto impronunciabile', 'Faro arancione', 'Qualcuno dice "wow" tre volte di fila', 'Pausa caffè con vista', 'Aurora boreale'],
  pronostici: [
    { id: 'cascate', q: 'Quante cascate timbreremo nel Passaporto?', tipo: 'num', auto: 'cascate' },
    { id: 'balene', q: 'Quante balene vedrà il Gruppo A a Húsavík?', tipo: 'num' },
    { id: 'aurora', q: 'Chi vedrà per primo l\'aurora boreale?', tipo: 'chi' },
    { id: 'sonno', q: 'Chi si addormenterà per primo in auto?', tipo: 'chi' },
    { id: 'foto', q: 'Quante foto caricheremo in tutto?', tipo: 'num', auto: 'foto' }
  ],
  premi: [
    { id: 'fotografo', n: 'Miglior fotografo' },
    { id: 'navigatore', n: 'Navigatore ufficiale' },
    { id: 'dormiglione', n: 'Dormiglione d\'oro' },
    { id: 'coraggio', n: 'Il più coraggioso' },
    { id: 'risate', n: 'Re delle risate' },
    { id: 'spirito', n: 'Spirito del viaggio' }
  ],
  todo: [
    ['volo', 'Prenotare i voli', 'easyJet Milano – Keflavík, 9 settembre alle 7:00, ritorno 18 settembre alle 18:35', 'gen'],
    ['auto', 'Prenotare le due auto', 'Ritiro e riconsegna a Keflavík, 9–18 settembre', 'gen'],
    ['jokuldalur', 'Prenotare per primo l\'alloggio in Jökuldalur', 'Notte del 14 settembre, vicino a Stuðlagil: pochi posti', 'gen'],
    ['alloggi', 'Prenotare gli altri alloggi', 'Hof, Búðardalur, Patreksfjörður, Varmahlíð, Húsavík, Hoffell, Vík, Selfoss', 'gen'],
    ['opzionali', 'Raccogliere le adesioni alle attività facoltative', 'Víðgelmir, whale watching, ghiacciaio: confermate al saldo', 'lug'],
    ['prenota-opt', 'Prenotare Víðgelmir, balene e ghiacciaio', 'Con i numeri delle adesioni', 'lug'],
    ['aurora', 'Attivare le previsioni aurora', 'vedur.is, sezione aurora', 'set']
  ],
  valigia: [
    ['giacca', 'Giacca impermeabile e antivento', 'Pioggia e vento possibili ogni giorno'],
    ['pile', 'Pile o piumino leggero', 'A metà settembre tra 4 e 11 °C'],
    ['scarponi', 'Scarponi da trekking', 'Sentieri bagnati, lava e ghiaia'],
    ['costume', 'Costume e asciugamano veloce', 'Pozze calde, Hoffell e Reykjadalur'],
    ['frontale', 'Frontale o torcia', 'Per la grotta e la caccia all\'aurora'],
    ['guanti', 'Guanti e berretto', 'Sul ghiacciaio e la sera'],
    ['patente', 'Patente e carta di credito', 'Per chi guida le auto'],
    ['power', 'Powerbank e cavo per l\'auto', 'Mappe offline sul telefono']
  ],
  prenotazioni: [
    ['Volo Milano – Keflavík', 'easyJet, andata 9 set 7:00 → 9:20 · ritorno 18 set alle 18:35', 'check', 'da prenotare'],
    ['Due auto a noleggio', 'Keflavík, 9–18 set', 'check', 'da prenotare'],
    ['Notte 6 · Jökuldalur', 'mar 14 set, vicino a Stuðlagil', 'check', 'da prenotare per prima'],
    ['Altri alloggi, 8 notti', 'Hof → Selfoss', 'check', 'da prenotare'],
    ['Grotta di Víðgelmir', 'gio 9 set, Gruppo A', 'check', 'dopo le adesioni'],
    ['Whale watching', 'mar 14 set, Húsavík, Gruppo A', 'check', 'dopo le adesioni'],
    ['Trekking sul Vatnajökull', 'gio 16 set, Skaftafell, Gruppo A', 'check', 'dopo le adesioni']
  ],
  privacy: { mesi: 12 },
  guida: [
    'Limiti: 50 km/h in paese, 80 sullo sterrato, 90 sull\'asfalto. Non esiste un limite più alto, nemmeno sulla Ring Road. Gli autovelox sono frequenti.',
    'Fari accesi sempre, giorno e notte: è obbligatorio.',
    'Vietato guidare fuori dalle strade segnate e, con un\'auto normale, sulle piste F.',
    'Prima di ogni tratto lungo controllare umferdin.is (strade) e vedur.is (meteo). Il numero delle strade è il 1777.',
    'Ponti a una corsia: passa per primo chi arriva prima. Rallentare quando si incrocia un\'auto sullo sterrato, per i sassi sul parabrezza.',
    'Pecore e cavalli possono essere in mezzo alla strada: si rallenta e si aspetta.',
    'Mai fermarsi a bordo strada per una foto, nemmeno per l\'aurora: si cerca una piazzola.'
  ],
  frasi: [['Halló / Hæ', 'Ciao'], ['Góðan daginn', 'Buongiorno'], ['Takk / Takk fyrir', 'Grazie / Grazie mille'], ['Já / Nei', 'Sì / No'], ['Afsakið', 'Mi scusi'], ['Talarðu ensku?', 'Parli inglese?'], ['Hvað kostar þetta?', 'Quanto costa?'], ['Skál!', 'Salute!']],
  // Fonte: Ambasciata d'Italia a Oslo (amboslo.esteri.it), competente anche per l'Islanda, dicembre 2026
  emergenze: [['112', 'Numero unico di emergenza: polizia, ambulanza, vigili del fuoco e soccorso in montagna'], ['1777', 'Informazioni sulle strade (Vegagerðin)']],
  ambasciata: { n: 'Consolato generale onorario d\'Italia a Reykjavík', ind: 'Suðurlandsbraut 6, 108 Reykjavík (l\'Ambasciata è a Oslo)', tel: '+354 698 1223' }
};
