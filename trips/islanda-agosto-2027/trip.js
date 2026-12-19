// Dati del viaggio: Islanda Selvaggia 2027 (di gruppo, 30 agosto – 8 settembre, max 8 persone, due 4x4).
// Stessa struttura di trips/norvegia-2027/trip.js. Programma dalla brochure "ISLANDA SELVAGGIA Agosto 2027".
//
// Tappa: n nome · ll [lat,lng] · c categoria · h orario · p descrizione
//        s stato: 'check' (da verificare) | 'risk' (a rischio) · why motivo
//        opt: attività facoltativa {id, prezzo, entro, alt}
// Giorno: d data · t titolo · base dove si dorme · ll coordinate base · drive guida
//         rit ritrovo del mattino {h, dove} · b piano B · sap curiosità "Lo sapevi?"
//
// Coordinate e tempi di guida indicativi. Fatti dei "Lo sapevi?" verificati a dicembre 2026.

window.TRIP = {
  id: 'is27a',
  versione: '1.0',
  titolo: 'Islanda Selvaggia 2027',
  motto: 'fiordi, vulcani, highlands',
  start: '2027-08-30',
  end: '2027-09-08',
  tz: 'Atlantic/Reykjavik',
  paese: 'Islanda',
  lingua: 'islandese',
  giro: 'i Fiordi Occidentali, il Nord dei vulcani e il cuore degli Highlands',
  benvenuto: ['vulcano', 'scogliere'],
  copertina: 'askja',
  grazie: 'Takk fyrir!',
  etichette: [['Reykjavík', 64.146, -21.942, 'c'], ['Akureyri', 65.683, -18.100, 'c'], ['Ísafjörður', 66.075, -23.124, 'c'], ['Egilsstaðir', 65.266, -14.395, 'c']],
  slogan: ['L\'Islanda oltre la Ring Road.', 'Dieci giorni dove si incontrano più pecore che persone.', 'Piste sterrate, crateri e pozze calde: l\'Islanda per chi c\'è già stato.', 'Il Nord dei vulcani e il cuore degli Highlands.'],
  formula: 'Fiordi Occidentali, Nord e Highlands in 4x4',
  rewind: 'Dalla grotta di Víðgelmir ai Fiordi Occidentali, su fino al Mývatn e ad Askja, e giù per le piste degli Highlands fino a Landmannalaugar.',
  valuta: { cod: 'ISK', simbolo: 'kr', nome: 'corone islandesi', cambio: 137 },
  viaggiatori: [
    { id: 'daniele', nome: 'Daniele', org: true }
  ],
  prossimi: [
    { t: 'Islanda Ring Road', d: '9–18 settembre 2027', p: 'Il giro completo dell\'isola, Fiordi Occidentali compresi' },
    { t: 'Norvegia Occidentale', d: '24 settembre – 4 ottobre 2027', p: 'Preikestolen, Sognefjord, Geiranger e Trollstigen' }
  ],
  categorie: {
    cascata: 'Cascata', vulcano: 'Vulcano', geotermia: 'Geotermia', grotta: 'Grotta', scogliera: 'Scogliera',
    canyon: 'Canyon', traghetto: 'Traghetto', trekking: 'Trekking', bagno: 'Bagno caldo', storia: 'Storia',
    citta: 'Città', natura: 'Natura', fauna: 'Fauna', pista: 'Pista', volo: 'Volo', auto: 'Auto'
  },
  badge: { pulpito: 'Gambe d\'acciaio' },
  numeri: [['cascate', ['cascata']], ['crateri e vulcani', ['vulcano']], ['bagni caldi', ['bagno']], ['canyon', ['canyon']]],

  days: [
    { d: '2027-08-30', art: 'grotta', t: 'Crateri e la prima grotta di lava', base: 'Stykkishólmur', ll: [65.075, -22.727], drive: '~5h45', km: 370,
      stops: [
        { n: 'Atterraggio a Keflavík', c: 'volo', h: 'mattina', ll: [63.985, -22.605], p: 'Volo Wizz Air da Milano Malpensa delle 5:55, arrivo in prima mattina. Ritiro dei due fuoristrada e si parte subito verso nord.', s: 'check', why: 'volo e auto da prenotare' },
        { n: 'Cratere di Grábrók e cascata di Glanni', foto: 'grabrok', c: 'vulcano', ll: [64.770, -21.545], p: 'Una scalinata di legno porta in pochi minuti sul bordo del cratere, con vista sui campi di lava. A due passi, la piccola cascata di Glanni.' },
        { n: 'Grotta di lava di Víðgelmir', foto: 'vidgelmir', c: 'grotta', h: 'pomeriggio', ll: [64.750, -20.802], p: 'Visita guidata con casco e torcia nel tunnel di lava più grande d\'Islanda: pareti che cambiano colore, stalattiti di lava e ghiaccio. Compresa nella quota.', s: 'check', why: 'orario della visita da prenotare' },
        { n: 'Deildartunguhver', c: 'geotermia', ll: [64.675, -21.513], p: 'La sorgente calda con la portata più alta d\'Europa: acqua a quasi 100 gradi che sbuffa dalle rocce.' },
        { n: 'Helgafell', c: 'natura', ll: [65.040, -22.724], p: 'La piccola collina sacra vicino a Stykkishólmur: secondo la tradizione, chi la sale in silenzio senza voltarsi può esprimere tre desideri.' },
        { n: 'Stykkishólmur', c: 'citta', ll: [65.075, -22.727], p: 'Il porto colorato da cui partirà il traghetto. Cena e notte in paese.' }
      ],
      sap: [
        'Víðgelmir è lunga 1.585 metri: è il tubo di lava più grande d\'Islanda, con gallerie alte fino a 15 metri.',
        'La lava che ha formato Víðgelmir è quella del campo di Hallmundarhraun, nata da un\'eruzione intorno al 900 d.C.',
        'Nella grotta sono state trovate tracce di persone che ci vivevano, probabilmente in epoca vichinga: i reperti sono al Museo nazionale d\'Islanda.',
        'Deildartunguhver butta fuori circa 180 litri al secondo di acqua a 97 °C: è la sorgente calda con la portata più alta d\'Europa.',
        'L\'acqua di Deildartunguhver scalda le case di Borgarnes e di Akranes, a 34 e 64 km di distanza.',
        'In Islanda si guida sempre con i fari accesi, anche a mezzogiorno d\'estate: è obbligatorio.'
      ] },

    { d: '2027-08-31', art: 'scogliere', t: 'Traghetto e scogliere di Látrabjarg', base: 'Patreksfjörður', ll: [65.596, -23.995], drive: '~2h15 + traghetto', km: 145,
      rit: { h: '08:00', dove: 'Al porto di Stykkishólmur, auto in fila per l\'imbarco' },
      stops: [
        { n: 'Isoletta di Súgandisey', c: 'natura', h: 'presto', ll: [65.079, -22.729], p: 'Una scalinata sopra il porto porta al faro: vista sulla baia di Breiðafjörður e sulle sue isolette.' },
        { n: 'Traghetto Baldur', c: 'traghetto', ll: [65.372, -22.917], p: 'Da Stykkishólmur a Brjánslækur attraverso la baia, con sosta all\'isola di Flatey. Auto a bordo, compreso nella quota.', s: 'check', why: 'orari estivi 2027 da confermare e posto auto da prenotare' },
        { n: 'Scogliere di Látrabjarg', foto: 'latrabjarg', c: 'scogliera', h: 'pomeriggio', ll: [65.502, -24.530], p: 'Il punto più occidentale d\'Europa: 14 km di scogliere alte fino a 440 metri. Circa tre ore a piedi lungo il bordo. A fine agosto le pulcinelle di mare sono quasi tutte partite.', trek: { km: '~8 km', su: 'moderato', ore: '~3 h', diff: 'Facile' } },
        { n: 'Relitto del Garðar BA 64', foto: 'gardar', c: 'storia', ll: [65.516, -23.837], p: 'Un vecchio peschereccio di ferro arenato sulla spiaggia, che arrugginisce lentamente.' },
        { n: 'Patreksfjörður', c: 'citta', ll: [65.596, -23.995], p: 'Il paese più grande della costa sud dei Fiordi Occidentali. Notte qui.' }
      ],
      b: 'Se il traghetto è pieno o sospeso: si gira in auto attorno alla baia (circa 4 ore) e Látrabjarg si sposta alla mattina dopo.',
      sap: [
        'Il Garðar BA 64 è la nave d\'acciaio più antica d\'Islanda: fu varata in Norvegia nel 1912, lo stesso anno del Titanic.',
        'Il Garðar nacque come baleniera con il nome di Globe IV, arrivò in Islanda nel 1950 e dal 1963 si chiama così. Nel 1981 fu ritirata e lasciata sulla spiaggia.',
        'Le scogliere di Látrabjarg finiscono a Bjargtangar, il punto più occidentale d\'Europa.',
        'Il traghetto Baldur si ferma a Flatey, un\'isola dove in inverno vivono pochissime persone.',
        'La baia di Breiðafjörður ha migliaia di isole e isolotti.'
      ] },

    { d: '2027-09-01', art: 'cascatais', t: 'Dynjandi e acqua calda', base: 'Drangsnes', ll: [65.689, -21.444], drive: '~4h30', km: 310,
      rit: { h: '08:30', dove: 'Davanti all\'alloggio, bagagli in auto' },
      stops: [
        { n: 'Dynjandi', foto: 'dynjandi', c: 'cascata', ll: [65.733, -23.200], p: 'La regina dei Fiordi Occidentali: una cascata a gradini larga 30 metri in cima e 60 alla base. Il sentiero sale lungo le cascate più piccole fino ai suoi piedi.', trek: { km: '~1,5 km', su: '~100 m', ore: '~1 h', diff: 'Facile' } },
        { n: 'Pozza calda di Hellulaug', c: 'bagno', ll: [65.578, -23.163], p: 'Una piccola vasca naturale tra le rocce, affacciata sul fiordo: il primo bagno della settimana. Costume e asciugamano a portata di mano.' },
        { n: 'Strade dei fiordi fino a Hólmavík', c: 'auto', ll: [65.706, -21.679], p: 'Un lungo tratto di strade costiere, dentro e fuori dai fiordi, con soste dove capita.' },
        { n: 'Vasche calde di Drangsnes', c: 'bagno', h: 'sera', ll: [65.689, -21.444], p: 'Tre vasche in riva al mare, a offerta libera, con gli spogliatoi dall\'altra parte della strada.' }
      ],
      b: 'Con vento forte o pioggia si salta Hellulaug e si arriva prima a Drangsnes.',
      sap: [
        'Dynjandi vuol dire "quella che rimbomba": il suo rumore si sente da lontano.',
        'Sotto Dynjandi scendono altre cinque o sei cascate più piccole, ognuna con il suo nome.',
        'Hólmavík ospita il Museo della stregoneria: nel Seicento in Islanda furono processati per magia soprattutto uomini.',
        'In Islanda le piscine e le vasche pubbliche hanno una regola ferrea: doccia completa, senza costume, prima di entrare.'
      ] },

    { d: '2027-09-02', art: 'basalto', t: 'Basalti, saghe e case di torba', base: 'Varmahlíð', ll: [65.553, -19.452], drive: '~6h30', km: 420,
      rit: { h: '08:30', dove: 'Davanti all\'alloggio, bagagli in auto' },
      stops: [
        { n: 'Borgarvirki', c: 'storia', ll: [65.493, -20.600], p: 'Una fortezza naturale di basalto in cima a una collina, rinforzata con muri di pietra. Pochi minuti di salita per una vista su tutta la valle.' },
        { n: 'Kálfshamarsvík', foto: 'kalfshamarsvik', c: 'natura', ll: [66.015, -20.428], p: 'Sulla penisola di Skagi le colonne di basalto scendono fino al mare come canne d\'organo, con un piccolo faro. Poco più avanti, le scogliere di Ketubjörg.' },
        { n: 'Grettislaug', c: 'bagno', ll: [65.888, -19.738], p: 'La pozza calda legata alla saga di Grettir il Forte, in riva al mare con vista sull\'isola di Drangey.', s: 'check', why: 'ingresso a pagamento, prezzo da verificare' },
        { n: 'Fattoria di Glaumbær', foto: 'glaumbaer', c: 'storia', h: 'pomeriggio', ll: [65.612, -19.507], p: 'Case con il tetto d\'erba collegate da corridoi: com\'era la vita in Islanda fino a poco più di un secolo fa.', s: 'check', why: 'orari e biglietto' }
      ],
      sap: [
        'A Glaumbær la gente ha abitato nelle case di torba fino al 1947: quell\'anno se ne andarono gli ultimi abitanti e la fattoria divenne un sito protetto.',
        'Il museo nella fattoria di Glaumbær ha aperto nel 1952.',
        'Glaumbær è legata a Snorri Þorfinnsson, che secondo le saghe fu il primo europeo nato in America, a Vínland.',
        'Secondo la saga, Grettir il Forte nuotò dall\'isola di Drangey fino a riva per prendere il fuoco, e si riscaldò nella pozza che oggi porta il suo nome.',
        'Le colonne di basalto si formano quando la lava si raffredda lentamente e si spacca in prismi, spesso a sei lati.'
      ] },

    { d: '2027-09-03', art: 'geotermia', t: 'Il mondo vulcanico del Mývatn', base: 'Mývatn', ll: [65.645, -16.915], drive: '~4h45', km: 215,
      rit: { h: '08:30', dove: 'Davanti all\'alloggio, bagagli in auto' },
      stops: [
        { n: 'Akureyri', c: 'citta', ll: [65.683, -18.100], p: 'La "capitale del Nord": pausa per un caffè e per la spesa.' },
        { n: 'Goðafoss', foto: 'godafoss', c: 'cascata', ll: [65.683, -17.550], p: 'La cascata degli dei, a ferro di cavallo, sul fiume Skjálfandafljót. Belvedere da tutte e due le sponde.' },
        { n: 'Pseudocrateri di Skútustaðir', c: 'vulcano', ll: [65.570, -17.036], p: 'Piccoli crateri nati dall\'esplosione di vapore quando la lava passò sopra una zona paludosa. Un anello a piedi di mezz\'ora.' },
        { n: 'Dimmuborgir', foto: 'dimmuborgir', c: 'natura', ll: [65.592, -16.910], p: 'Il labirinto di lava: torri, archi e grotte, con sentieri segnati di varia lunghezza.' },
        { n: 'Cratere di Hverfjall', foto: 'hverfjall', c: 'vulcano', ll: [65.600, -16.883], p: 'Si sale sul bordo e si fa il giro del cratere, largo circa un chilometro.', trek: { km: '~4 km', su: '~150 m', ore: '~1h30', diff: 'Media' } },
        { n: 'Grjótagjá', c: 'grotta', ll: [65.626, -16.883], p: 'Una fenditura nella lava con dentro una pozza d\'acqua calda. Il bagno non è permesso: l\'acqua è troppo calda.' },
        { n: 'Hverir', foto: 'hverir', c: 'geotermia', h: 'sera', ll: [65.641, -16.810], p: 'Fumarole e pozze di fango bollente ai piedi del Námafjall. L\'aria sa decisamente di zolfo: si cammina solo sui sentieri.' },
        { n: 'Earth Lagoon del Mývatn', c: 'bagno', h: 'sera', ll: [65.631, -16.848], p: 'Bagno caldo con vista sul lago, per chi vuole.',
          opt: { id: 'earthlagoon', prezzo: 'da verificare, a carico di ciascuno', entro: 'Biglietto online o sul posto', alt: 'Chi non va: serata libera in alloggio, a caccia di aurora se il cielo è sereno.' } }
      ],
      sap: [
        'Intorno all\'anno 1000 il capo Þorgeir gettò nel Goðafoss le statue degli dèi pagani, dopo che l\'Islanda aveva scelto il cristianesimo: da qui il nome, "cascata degli dei".',
        'Hverfjall è un cratere di cenere nato da un\'eruzione esplosiva circa 2.500 anni fa, ed è largo circa un chilometro.',
        'Mývatn vuol dire "lago dei moscerini": d\'estate ce ne sono a nuvole, ma non pungono.',
        'Nella grotta di Grjótagjá è stata girata una scena del Trono di Spade, quella di Jon Snow e Ygritte.',
        'Secondo il folklore, a Dimmuborgir vivono gli Yule Lads, i tredici folletti del Natale islandese.'
      ] },

    { d: '2027-09-04', art: 'vulcano', t: 'In super jeep fino ad Askja', base: 'Mývatn', ll: [65.645, -16.915], drive: 'in super jeep',
      rit: { h: '07:50', dove: 'Davanti all\'alloggio, con pranzo al sacco e strati caldi' },
      stops: [
        { n: 'Partenza del super jeep', c: 'auto', h: '08:00', ll: [65.645, -16.915], p: 'Si lasciano le nostre auto e si sale con autista e guida: le piste per Askja hanno guadi che nessuna assicurazione delle auto a noleggio copre.', s: 'check', why: 'escursione da prenotare' },
        { n: 'Herðubreiðarlindir', c: 'natura', ll: [65.193, -16.226], p: 'Un\'oasi verde in mezzo al deserto di lava, ai piedi del monte Herðubreið, la "regina delle montagne islandesi".' },
        { n: 'Campo di lava di Holuhraun', c: 'vulcano', ll: [64.870, -16.830], p: 'La lava nata dall\'eruzione del 2014–2015, ancora nera e tagliente.' },
        { n: 'Caldera di Askja e cratere di Víti', foto: 'askja', c: 'vulcano', ll: [65.046, -16.726], p: 'Il grande lago Öskjuvatn e, accanto, il cratere di Víti con un laghetto color latte. Il bagno nel Víti è sconsigliato: l\'acqua è acida e le sponde franano.', trek: { km: '~5 km', su: 'leggero', ore: '~2 h', diff: 'Facile' } },
        { n: 'Rientro al Mývatn', c: 'auto', h: '20:00', ll: [65.645, -16.915], p: 'Circa 12 ore in tutto, impolverati ma soddisfatti.' }
      ],
      b: 'Se il meteo chiude le piste: campi di lava di Leirhnjúkur, cratere di Víti a Krafla e di nuovo Hverir, con le nostre auto.',
      sap: [
        'Öskjuvatn è profondo 217 metri: è il secondo lago più profondo d\'Islanda, dopo Jökulsárlón.',
        'Il lago Öskjuvatn e il cratere di Víti sono nati con la grande eruzione di Askja del 1875.',
        'Il 10 luglio 1907 due scienziati tedeschi, Walter von Knebel e Max Rudloff, sparirono su Öskjuvatn con una piccola barca. Non furono mai ritrovati.',
        'La NASA portò ad Askja gli astronauti del programma Apollo per studiare un paesaggio simile alla Luna: il monumento di Húsavík ricorda 32 astronauti.',
        'L\'eruzione di Holuhraun è iniziata il 29 agosto 2014 ed è finita il 27 febbraio 2015: la lava copre più di 84 km², la colata più grande in Islanda dal 1783.',
        'L\'ultima eruzione di Askja risale all\'autunno del 1961.'
      ] },

    { d: '2027-09-05', art: 'cascatais', t: 'Dettifoss e i canyon del Nord', base: 'Akureyri', ll: [65.683, -18.100], drive: '~4h15', km: 265,
      rit: { h: '08:30', dove: 'Davanti all\'alloggio, bagagli in auto' },
      stops: [
        { n: 'Dettifoss, sponda est', foto: 'dettifoss', c: 'cascata', ll: [65.815, -16.385], p: 'La cascata più potente d\'Europa, dalla sponda meno frequentata e più vicina al salto. Attenzione agli spruzzi: le rocce sono scivolose.' },
        { n: 'Hljóðaklettar e Rauðhólar', foto: 'hljodaklettar', c: 'canyon', ll: [65.968, -16.520], p: 'Le "rocce dell\'eco": basalto a spirali e colonne storte lungo il fiume, poi i crateri rossi di Rauðhólar.', trek: { km: '~5 km', su: 'leggero', ore: '~2 h', diff: 'Facile' } },
        { n: 'Ásbyrgi', foto: 'asbyrgi', c: 'canyon', h: 'pomeriggio', ll: [66.023, -16.505], p: 'Il canyon a ferro di cavallo, visto dal sentiero che corre sopra le pareti.' },
        { n: 'Húsavík', c: 'citta', ll: [66.045, -17.338], p: 'Un saluto al porto delle balene e via verso Akureyri.' }
      ],
      sap: [
        'Dettifoss è alta 44 metri e larga circa 100, con una portata media di 193 m³ al secondo.',
        'Il primato di "più potente d\'Europa" viene dalla portata moltiplicata per l\'altezza del salto.',
        'Dettifoss compare nella scena iniziale del film Prometheus di Ridley Scott, del 2012.',
        'Secondo la leggenda, Ásbyrgi è l\'impronta dello zoccolo di Sleipnir, il cavallo a otto zampe di Odino.',
        'A Húsavík c\'è il monumento agli astronauti che si allenarono negli Highlands prima delle missioni Apollo.'
      ] },

    { d: '2027-09-06', art: 'riolite', t: 'Kjölur e Kerlingarfjöll', base: 'Kerlingarfjöll', ll: [64.684, -19.304], drive: '~7h45', km: 315,
      rit: { h: '08:30', dove: 'Davanti all\'alloggio, con il serbatoio pieno' },
      stops: [
        { n: 'Pista di Kjölur', c: 'pista', ll: [65.000, -19.500], p: 'Si attraversa l\'isola da nord a sud tra i ghiacciai Langjökull e Hofsjökull. Pista sterrata, senza guadi: niente distributori per oltre 150 km.', s: 'check', why: 'apertura della pista da controllare su umferdin.is' },
        { n: 'Hveravellir', foto: 'hveravellir', c: 'geotermia', ll: [64.865, -19.560], p: 'Un\'oasi geotermica in mezzo al nulla: pozze azzurre, sorgenti che fischiano e una vasca calda in cui fare il bagno.' },
        { n: 'Hveradalir, Kerlingarfjöll', foto: 'kerlingarfjoll', c: 'geotermia', h: 'pomeriggio', ll: [64.640, -19.290], p: 'Montagne di riolite gialle e arancioni e una valle piena di vapori e sorgenti, con passerelle e sentieri.', trek: { km: '~4 km', su: '~200 m', ore: '~2 h', diff: 'Media' } },
        { n: 'Highland Base', c: 'natura', h: 'sera', ll: [64.684, -19.304], p: 'Notte nelle baite nel cuore degli Highlands: serve il sacco a pelo. Per chi vuole, le vasche calde delle Highland Baths a pochi passi.',
          opt: { id: 'highlandbaths', prezzo: 'da verificare, a carico di ciascuno', entro: 'Da prenotare con l\'alloggio', alt: 'Chi non va: passeggiata al tramonto intorno alle baite.' }, s: 'check', why: 'baite da prenotare' }
      ],
      sap: [
        'L\'outlaw Fjalla-Eyvindur e sua moglie Halla vissero per circa vent\'anni nascosti negli Highlands. A Hveravellir cuocevano il cibo in una sorgente che oggi si chiama Eyvindarhver.',
        'A Hveravellir c\'è un vecchio rifugio di pietra e torba costruito nel 1922.',
        'Kerling vuol dire "vecchia": il nome delle montagne viene da una roccia che ricorda una troll pietrificata.',
        'La riolite è una roccia vulcanica chiara: con zolfo e minerali si colora di giallo, arancio e rosa.'
      ] },

    { d: '2027-09-07', art: 'riolite', t: 'Gullfoss e Landmannalaugar', base: 'Keflavík', ll: [64.002, -22.560], drive: '~8h', km: 465, kmVia: [[1, 64.170, -19.120]],
      rit: { h: '08:00', dove: 'Davanti alle baite, bagagli in auto' },
      stops: [
        { n: 'Gullfoss', foto: 'gullfoss', c: 'cascata', ll: [64.326, -20.121], p: 'La "cascata d\'oro", che scende in due salti dentro una gola: l\'unica concessione al Sud classico.' },
        { n: 'Landmannalaugar', foto: 'landmannalaugar', c: 'trekking', h: 'pomeriggio', ll: [63.991, -19.061], p: 'Montagne a strisce rosa, verdi e gialle e colate di ossidiana. Pomeriggio di trekking tra Laugahraun e Brennisteinsalda.', trek: { km: '~7 km', su: '~350 m', ore: '~3 h', diff: 'Media' }, s: 'check', why: 'pista F208 da controllare' },
        { n: 'Cena a Selfoss', c: 'citta', h: 'sera', ll: [63.934, -21.000], p: 'Ultima cena tutti insieme e voto dei premi.' },
        { n: 'Notte vicino all\'aeroporto', c: 'auto', ll: [64.002, -22.560], p: 'Trasferimento a Keflavík per essere comodi la mattina dopo.' }
      ],
      sap: [
        'Secondo la tradizione, se Gullfoss non è finita dentro una centrale elettrica il merito è anche di Sigríður Tómasdóttir, la figlia del proprietario, che a inizio Novecento si batté contro il progetto.',
        'Gullfoss scende in due salti, per un totale di circa 32 metri.',
        'Da Landmannalaugar parte il Laugavegur, il trekking più famoso d\'Islanda: circa 55 km fino a Þórsmörk.',
        'Laugahraun è una colata di ossidiana, il vetro vulcanico nero che si forma quando la lava si raffredda in fretta.'
      ] },

    { d: '2027-09-08', art: 'rientro', t: 'Rientro', base: '', ll: [63.985, -22.605], drive: '~15 min', km: 4,
      stops: [
        { n: 'Riconsegna delle auto e volo per Milano', c: 'volo', h: '09:00', ll: [63.985, -22.605], p: 'Sveglia presto, auto riconsegnate e volo del mattino per Malpensa.', s: 'check', why: 'volo da prenotare' }
      ],
      sap: [
        '"Takk fyrir" vuol dire grazie, ma tra amici basta "takk".',
        'In Islanda il cognome di solito è il nome del padre più "son" (figlio) o "dóttir" (figlia): per questo l\'elenco del telefono è in ordine di nome.',
        'L\'Alþingi, il parlamento islandese, si riunì per la prima volta nel 930 a Þingvellir.'
      ] }
  ],

  scopri: [{"k": "vidgelmir", "day": 0, "n": "Víðgelmir", "hook": "Il tunnel di lava più grande d'Islanda", "txt": "1.585 metri sotto terra, tra stalattiti di lava e pareti che cambiano colore.", "w": 1024, "h": 682, "cr": {"a": "Olikristinn", "l": "CC BY 3.0", "lu": "https://creativecommons.org/licenses/by/3.0/", "u": "https://commons.wikimedia.org/wiki/File:Vidgelmir-03.jpg"}},
    {"k": "latrabjarg", "day": 1, "n": "Látrabjarg", "hook": "Il bordo occidentale d'Europa", "txt": "14 km di scogliere alte fino a 440 metri, a picco sull'oceano.", "w": 1024, "h": 631, "cr": {"a": "Steinninn", "l": "CC BY 4.0", "lu": "https://creativecommons.org/licenses/by/4.0/", "u": "https://commons.wikimedia.org/wiki/File:L%C3%A1trabjarg%20929.jpg"}},
    {"k": "dynjandi", "day": 2, "n": "Dynjandi", "hook": "La regina dei Fiordi Occidentali", "txt": "Una cascata a gradini che si allarga come un velo, da 30 a 60 metri.", "w": 1024, "h": 682, "cr": {"a": "Diego Delso", "l": "CC BY-SA 4.0", "lu": "https://creativecommons.org/licenses/by-sa/4.0/", "u": "https://commons.wikimedia.org/wiki/File:Cascada%20Dynjandi%2C%20Vestfir%C3%B0ir%2C%20Islandia%2C%202014-08-14%2C%20DD%20127-129%20HDR.JPG"}},
    {"k": "godafoss", "day": 4, "n": "Goðafoss", "hook": "La cascata degli dei", "txt": "Qui, intorno all'anno 1000, finirono le statue degli dèi pagani.", "w": 1024, "h": 679, "cr": {"a": "Jakub Hałun", "l": "CC BY 4.0", "lu": "https://creativecommons.org/licenses/by/4.0/", "u": "https://commons.wikimedia.org/wiki/File:Go%C3%B0afoss%20Waterfall%2C%20Iceland%2C%2020240716%200912%201174.jpg"}},
    {"k": "askja", "day": 5, "n": "Askja e il cratere di Víti", "hook": "Un lago color latte nel cratere", "txt": "Il cuore degli Highlands, dove si allenarono gli astronauti Apollo.", "w": 1024, "h": 576, "cr": {"a": "Areuland", "l": "CC BY 4.0", "lu": "https://creativecommons.org/licenses/by/4.0/", "u": "https://commons.wikimedia.org/wiki/File:Viti%20%28Askja%29.jpg"}},
    {"k": "dettifoss", "day": 6, "n": "Dettifoss", "hook": "La più potente d'Europa", "txt": "44 metri di salto e 193 m³ d'acqua al secondo, in media.", "w": 1024, "h": 679, "cr": {"a": "Jakub Hałun", "l": "CC BY 4.0", "lu": "https://creativecommons.org/licenses/by/4.0/", "u": "https://commons.wikimedia.org/wiki/File:Dettifoss%20Waterfall%2C%20Iceland%2C%2020240716%201514%201603.jpg"}},
    {"k": "kerlingarfjoll", "day": 7, "n": "Kerlingarfjöll", "hook": "Montagne gialle e vapori", "txt": "La valle di Hveradalir, tra riolite e sorgenti calde.", "w": 1024, "h": 682, "cr": {"a": "Syrio", "l": "CC BY-SA 4.0", "lu": "https://creativecommons.org/licenses/by-sa/4.0/", "u": "https://commons.wikimedia.org/wiki/File:Hveradalir%2008.jpg"}},
    {"k": "landmannalaugar", "day": 8, "n": "Landmannalaugar", "hook": "Montagne a strisce colorate", "txt": "Riolite rosa, verde e gialla e colate di ossidiana.", "w": 1024, "h": 768, "cr": {"a": "Chris 73", "l": "CC BY-SA 3.0", "lu": "https://creativecommons.org/licenses/by-sa/3.0/", "u": "https://commons.wikimedia.org/wiki/File:Landmannalaugar%20Iceland%202005%202.JPG"}}],

  missioni: [
    { s: 'La prima foto di gruppo in Islanda, sul bordo del cratere di Grábrók.', p: 'Dentro Víðgelmir, fotografa una stalattite di lava con la luce della tua torcia.' },
    { s: 'Foto di gruppo sul ponte del traghetto Baldur, con la baia alle spalle.', p: 'A Látrabjarg, fotografa l\'oceano dal punto più occidentale d\'Europa.' },
    { s: 'Foto di gruppo ai piedi di Dynjandi, dove arrivano gli spruzzi.', p: 'Una foto dalla vasca calda di Drangsnes, con il mare dietro di te.' },
    { s: 'Foto di gruppo davanti a una casa con il tetto d\'erba a Glaumbær.', p: 'Fotografa le colonne di basalto di Kálfshamarsvík dal basso.' },
    { s: 'Foto di gruppo sul bordo del cratere di Hverfjall.', p: 'Trova a Dimmuborgir una roccia che sembra una faccia, e fotografala.' },
    { s: 'Foto di gruppo davanti al cratere di Víti, con il lago color latte.', p: 'Fotografa una gomma del super jeep accanto alla tua scarpa.' },
    { s: 'Foto di gruppo con Dettifoss alle spalle, bagnati dagli spruzzi.', p: 'Fai l\'eco a Hljóðaklettar e fotografa la roccia che ti ha risposto.' },
    { s: 'Foto di gruppo tra i vapori di Hveradalir.', p: 'Fotografa la pista di Kjölur senza nessuna auto in vista.' },
    { s: 'Foto di gruppo sulle montagne colorate di Landmannalaugar.', p: 'Fotografa un pezzo di ossidiana lungo il sentiero (e lascialo lì).' },
    { s: 'Ultima foto di gruppo prima del volo: ognuno mima il suo momento preferito.', p: 'Fotografa lo scarpone più sporco del gruppo.' }
  ],
  quiz: [
    { q: 'Quanto è lunga la grotta di Víðgelmir?', o: ['158 metri', '1.585 metri', '15 km'], a: 1, x: '1.585 metri: è il tubo di lava più grande d\'Islanda.' },
    { q: 'Quanta acqua butta fuori Deildartunguhver?', o: ['18 litri al secondo', '180 litri al secondo', '1.800 litri al secondo'], a: 1, x: 'Circa 180 litri al secondo, a 97 °C.' },
    { q: 'In che anno fu varato il Garðar BA 64?', o: ['1912', '1945', '1981'], a: 0, x: 'Nel 1912, lo stesso anno del Titanic. Fu lasciato sulla spiaggia nel 1981.' },
    { q: 'Che cosa c\'è a Bjargtangar, in fondo a Látrabjarg?', o: ['Il punto più a nord d\'Europa', 'Il punto più a ovest d\'Europa', 'Il vulcano più alto'], a: 1, x: 'Il punto più occidentale d\'Europa.' },
    { q: 'Fino a che anno si è vissuto nelle case di torba di Glaumbær?', o: ['1847', '1947', '1997'], a: 1, x: 'Fino al 1947.' },
    { q: 'Chi gettò le statue degli dèi nel Goðafoss?', o: ['Un re norvegese', 'Il capo Þorgeir', 'Grettir il Forte'], a: 1, x: 'Il capo Þorgeir, intorno all\'anno 1000, dopo la scelta del cristianesimo.' },
    { q: 'Che cosa vuol dire Mývatn?', o: ['Lago dei moscerini', 'Lago del fumo', 'Lago blu'], a: 0, x: 'Lago dei moscerini.' },
    { q: 'Quanto è largo il cratere di Hverfjall?', o: ['100 metri', '1 chilometro', '10 chilometri'], a: 1, x: 'Circa un chilometro. È nato circa 2.500 anni fa.' },
    { q: 'Quale serie è stata girata nella grotta di Grjótagjá?', o: ['Vikings', 'Il Trono di Spade', 'Stranger Things'], a: 1, x: 'Il Trono di Spade: la scena di Jon Snow e Ygritte.' },
    { q: 'Quanto è profondo il lago Öskjuvatn?', o: ['21 metri', '217 metri', '2.170 metri'], a: 1, x: '217 metri: secondo in Islanda solo a Jökulsárlón.' },
    { q: 'Che cosa successe a Öskjuvatn nel 1907?', o: ['Un\'eruzione', 'Sparirono due scienziati tedeschi', 'Fu trovato oro'], a: 1, x: 'Walter von Knebel e Max Rudloff sparirono con una piccola barca.' },
    { q: 'Chi si è allenato negli Highlands vicino ad Askja?', o: ['Gli astronauti Apollo', 'La nazionale di calcio', 'I vichinghi'], a: 0, x: 'Gli astronauti del programma Apollo, negli anni Sessanta.' },
    { q: 'Quando è iniziata l\'eruzione di Holuhraun?', o: ['Agosto 2014', 'Aprile 2010', 'Marzo 2021'], a: 0, x: 'Il 29 agosto 2014, ed è finita il 27 febbraio 2015.' },
    { q: 'Quanto è alta Dettifoss?', o: ['24 metri', '44 metri', '104 metri'], a: 1, x: '44 metri, larga circa 100.' },
    { q: 'In quale film compare Dettifoss?', o: ['Prometheus', 'Interstellar', 'Avatar'], a: 0, x: 'Nella scena iniziale di Prometheus, del 2012.' },
    { q: 'Di chi sarebbe l\'impronta di Ásbyrgi?', o: ['Di un troll', 'Di Sleipnir, il cavallo di Odino', 'Di una balena'], a: 1, x: 'Dello zoccolo di Sleipnir, il cavallo a otto zampe di Odino.' },
    { q: 'Chi viveva nascosto a Hveravellir?', o: ['Fjalla-Eyvindur e Halla', 'Erik il Rosso', 'Gli Yule Lads'], a: 0, x: 'Gli outlaw Fjalla-Eyvindur e Halla, nel Settecento.' },
    { q: 'Quanto è lungo il trekking Laugavegur?', o: ['Circa 5 km', 'Circa 55 km', 'Circa 550 km'], a: 1, x: 'Circa 55 km, da Landmannalaugar a Þórsmörk.' },
    { q: 'Quando si riunì per la prima volta l\'Alþingi?', o: ['Nel 930', 'Nel 1262', 'Nel 1944'], a: 0, x: 'Nel 930, a Þingvellir.' },
    { q: 'Qual è la velocità massima sulle strade islandesi?', o: ['90 km/h', '110 km/h', '130 km/h'], a: 0, x: '90 km/h sull\'asfalto, 80 sullo sterrato.' }
  ],
  bingo: ['Pecore in mezzo alla strada', 'Cavallo islandese', 'Ponte a una corsia', 'Cartello "Lokað" (chiuso)', 'Arcobaleno', 'Chiesetta con il tetto rosso', 'Vapore che esce dal terreno', 'Qualcuno dice "takk"', 'Hot dog islandese mangiato', 'Guado (visto dal super jeep)', 'Fuoristrada con le ruote giganti', 'Nome di posto impronunciabile', 'Uccello marino in volo', 'Qualcuno dice "wow" tre volte di fila', 'Pausa caffè con vista', 'Aurora boreale'],
  pronostici: [
    { id: 'cascate', q: 'Quante cascate timbreremo nel Passaporto?', tipo: 'num', auto: 'cascate' },
    { id: 'freddo', q: 'Quanti gradi ad Askja a mezzogiorno del 4 settembre?', tipo: 'num', unit: '°C' },
    { id: 'aurora', q: 'Vedremo l\'aurora boreale almeno una sera?', tipo: 'chi' },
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
    ['volo', 'Prenotare i voli', 'Wizz Air Milano Malpensa – Keflavík, 30 agosto e 8 settembre', 'gen'],
    ['auto', 'Prenotare i due fuoristrada 4x4', 'Ritiro e riconsegna a Keflavík, con assicurazione per lo sterrato', 'gen'],
    ['alloggi', 'Prenotare gli alloggi', '9 notti: Stykkishólmur, Patreksfjörður, Drangsnes, Varmahlíð, Mývatn (2), Akureyri, Kerlingarfjöll, Keflavík', 'gen'],
    ['baldur', 'Prenotare il traghetto Baldur con le auto', 'Martedì 31 agosto, Stykkishólmur – Brjánslækur', 'mar'],
    ['askja', 'Prenotare il super jeep per Askja', 'Sabato 4 settembre, partenza dal Mývatn', 'mar'],
    ['vidgelmir', 'Prenotare la visita a Víðgelmir', 'Lunedì 30 agosto, primo pomeriggio', 'mar'],
    ['strade', 'Controllare l\'apertura delle piste', 'Kjölur (35), F347 e F208 su umferdin.is', 'ago']
  ],
  valigia: [
    ['giacca', 'Giacca impermeabile e antivento', 'Pioggia e vento possibili ogni giorno'],
    ['pile', 'Pile o piumino leggero', 'Fine agosto: tra 5 e 13 °C, meno negli Highlands'],
    ['scarponi', 'Scarponi da trekking', 'Lava, ghiaia e sentieri bagnati'],
    ['costume', 'Costume e asciugamano veloce', 'Almeno cinque bagni caldi in programma'],
    ['sacco', 'Sacco a pelo', 'Per la notte nelle baite dell\'Highland Base'],
    ['torcia', 'Frontale o torcia', 'Per le grotte e le prime notti buie'],
    ['mascherina', 'Mascherina per dormire', 'Ancora tante ore di luce'],
    ['patente', 'Patente e carta di credito', 'Per chi guida i fuoristrada'],
    ['power', 'Powerbank e cavo per l\'auto', 'Mappe offline: negli Highlands non c\'è campo']
  ],
  prenotazioni: [
    ['Volo Milano – Keflavík', 'Wizz Air, andata 30 ago alle 5:55 · ritorno 8 set alle 9:00', 'check', 'da prenotare'],
    ['Due fuoristrada 4x4', 'Keflavík, 30 ago – 8 set', 'check', 'da prenotare'],
    ['Alloggi, 9 notti', 'Stykkishólmur → Keflavík', 'check', 'da prenotare'],
    ['Traghetto Baldur', 'mar 31 ago, con le auto', 'check', 'da prenotare'],
    ['Super jeep Askja', 'sab 4 set, dal Mývatn', 'check', 'da prenotare'],
    ['Grotta di Víðgelmir', 'lun 30 ago', 'check', 'da prenotare']
  ],
  privacy: { mesi: 12 },
  guida: [
    'Limiti: 50 km/h in paese, 80 sullo sterrato, 90 sull\'asfalto. Non esiste un limite più alto, nemmeno sulla Ring Road. Gli autovelox sono frequenti.',
    'Fari accesi sempre, giorno e notte: è obbligatorio.',
    'Vietato guidare fuori dalle strade e dalle piste segnate: le multe sono altissime.',
    'Sulle piste F si va solo con un 4x4 e solo quando sono aperte. Noi non guadiamo fiumi con le nostre auto: ad Askja si va in super jeep.',
    'Prima di ogni tratto lungo controllare umferdin.is (strade) e vedur.is (meteo). Il numero delle strade è il 1777.',
    'Ponti a una corsia: passa per primo chi arriva prima. Rallentare quando si incrocia un\'auto sullo sterrato, per i sassi sul parabrezza.',
    'Pecore e cavalli possono essere in mezzo alla strada: niente clacson, si rallenta e si aspetta.',
    'Negli Highlands i distributori sono pochissimi: si parte sempre con il pieno.'
  ],
  frasi: [['Halló / Hæ', 'Ciao'], ['Góðan daginn', 'Buongiorno'], ['Takk / Takk fyrir', 'Grazie / Grazie mille'], ['Já / Nei', 'Sì / No'], ['Afsakið', 'Mi scusi'], ['Talarðu ensku?', 'Parli inglese?'], ['Hvað kostar þetta?', 'Quanto costa?'], ['Skál!', 'Salute!']],
  // Fonte: Ambasciata d'Italia a Oslo (amboslo.esteri.it), competente anche per l'Islanda, dicembre 2026
  emergenze: [['112', 'Numero unico di emergenza: polizia, ambulanza, vigili del fuoco e soccorso in montagna'], ['1777', 'Informazioni sulle strade (Vegagerðin)']],
  ambasciata: { n: 'Consolato generale onorario d\'Italia a Reykjavík', ind: 'Suðurlandsbraut 6, 108 Reykjavík (l\'Ambasciata è a Oslo)', tel: '+354 698 1223' }
};
