// Dati del viaggio: Norvegia Occidentale 2027 (di gruppo, 24 settembre – 4 ottobre, due auto).
// Stesso giro dell'esplorativo di maggio (trips/norvegia-2027), adattato all'autunno:
// Heddal la prima sera, Gaustabanen alle 10 e Soria Moria alle 14, così la Suleskarvegen si fa con la luce.
//
// Tappa: n nome · ll [lat,lng] · c categoria · h orario · p descrizione
//        s stato: 'check' (da verificare) | 'risk' (a rischio) · why motivo
//        opt: attività facoltativa {id, prezzo, entro, alt}
// Giorno: d data · t titolo · base dove si dorme · ll coordinate base · drive guida
//         rit ritrovo del mattino {h, dove} · b piano B · sap curiosità "Lo sapevi?"

window.TRIP = {
  id: 'no27b',
  versione: '1.0',
  titolo: 'Norvegia Occidentale 2027',
  motto: 'fiordi, cascate, ghiacciai',
  start: '2027-09-24',
  end: '2027-10-04',
  tz: 'Europe/Oslo',
  paese: 'Norvegia',
  lingua: 'norvegese',
  giro: 'Telemark, Preikestolen, Hardanger, Sognefjord, Geiranger e Trollstigen',
  benvenuto: ['preikestolen', 'geiranger'],
  // Pannello d'ingresso: foto di copertina e frasi (una diversa ogni giorno)
  copertina: 'geir',
  grazie: 'Tusen takk!',
  // Nomi delle città sulla mappa grande di Oggi
  etichette: [['Oslo', 59.913, 10.752, 'c'], ['Bergen', 60.392, 5.324, 'c'], ['Stavanger', 58.970, 5.733, 'c'], ['Ålesund', 62.472, 6.155, 'c']],
  slogan: ['Undici giorni tra fiordi, ghiacciai e strade dei troll.', 'Il Nord in autunno: cascate piene, boschi gialli e strade quasi vuote.', 'Il Nord, come non l\'hai mai visto.', 'Prepara il fiato: ogni curva è una cartolina.'],
  formula: 'anello da Oslo in auto',
  rewind: 'Un anello da Oslo al Preikestolen, su per i fiordi fino a Trollstigen e ritorno.',   // illustrazioni delle schermate di benvenuto
  valuta: { cod: 'NOK', simbolo: 'kr', nome: 'corone', cambio: 10.70 },
  viaggiatori: [
    { id: 'daniele', nome: 'Daniele', org: true }
  ],
  prossimi: [],
  categorie: {
    cascata: 'Cascata', ghiacciaio: 'Ghiacciaio', traghetto: 'Traghetto', panorama: 'Panorama',
    funivia: 'Funivia', trekking: 'Trekking', strada: 'Strada panoramica', sauna: 'Sauna',
    chiesa: 'Chiesa', natura: 'Natura', fauna: 'Fauna', ponte: 'Ponte', volo: 'Volo', auto: 'Auto'
  },

  days: [
    { d: '2027-09-24', art: 'arrivo', t: 'Arrivo a Oslo', base: 'Notodden', ll: [59.559, 9.259], drive: '2h15', km: 160,
      stops: [
        { n: 'Atterraggio a Oslo Gardermoen', c: 'volo', h: '14:05', ll: [60.198, 11.100], p: 'Volo da Palermo delle 7:55, con scalo a Roma. Poi ritiro delle due auto a noleggio.', s: 'check', why: 'voli e auto da prenotare' },
        { n: 'Chiesa di legno di Heddal', foto: 'heddal', c: 'chiesa', h: '17:15', ll: [59.580, 9.175], p: 'Circa 2 ore da Gardermoen. La più grande chiesa in legno della Norvegia, con la luce del tardo pomeriggio. A fine settembre l\'interno si visita solo su richiesta.', s: 'check', why: 'visita fuori stagione da chiedere' },
        { n: 'Notodden', c: 'auto', ll: [59.559, 9.259], p: 'Dieci minuti da Heddal. Cena e serata libera.' }
      ],
      sap: [
        'In Norvegia vale l\'allemannsretten, il diritto di accesso alla natura: si può camminare e piantare la tenda sui terreni non coltivati, restando ad almeno 150 metri da case e baite.',
        'A fine settembre a Oslo il sole tramonta intorno alle 19, e ogni giorno la luce dura circa 5 minuti in meno.',
        "Notodden è la città dove nel 1905 nacque Norsk Hydro: le sue fabbriche e quelle di Rjukan sono patrimonio UNESCO dal 2015, come culla dell'industria norvegese.",
        "Ogni estate Notodden ospita uno dei principali festival blues del Nord Europa, nato nel 1988: per qualche giorno la cittadina industriale diventa il Mississippi del Nord.",
        "L'affettaformaggio, l'ostehøvel, l'ha inventato un falegname di Lillehammer, che ne chiese il brevetto nel 1925: oggi è in ogni cucina, accanto al brunost, il formaggio marrone che sa di caramello.",
        "In linea d'aria la Norvegia è lunga circa 1.750 km, ma contando fiordi e isole la sua costa supera i 100.000 km."
      ] },

    { d: '2027-09-25', art: 'telemark', t: 'Telemark e Suleskarvegen', base: 'Tjørhom', ll: [58.930, 6.860], drive: '5h15', km: 290,
      rit: { h: '08:45', dove: 'Davanti all\'alloggio, bagagli già in auto: Gaustabanen apre alle 10' },
      stops: [
        { n: 'Gaustabanen e Gaustatoppen', foto: 'gausta', c: 'funivia', h: '10:00', ll: [59.854, 8.649], p: 'Circa un\'ora da Notodden. Il trenino dentro la montagna porta a 1.800 metri, a due passi dalla vetta. Si riparte verso le 11:45.', s: 'check', why: 'orari 2027 (nel 2026 dalle 10 alle 17)' },
        { n: 'Soria Moria Sauna, Dalen', c: 'sauna', h: '14:00–16:00', ll: [59.444, 8.010], p: 'Circa 1h50 da Gaustabanen, pranzo veloce a Dalen. Sauna-scultura sul lago Bandak, con tuffo nel lago.',
          opt: { id: 'soria', prezzo: '400 NOK per 1–5 persone, 2 ore (prezzo 2026): per tutto il gruppo, da chiedere', entro: 'Prenotazione online fino a 12 ore prima', alt: 'Chi non entra: passeggiata sul lungolago e caffè allo storico Dalen Hotel, a pochi metri.' } },
        { n: 'Brokke – Suleskarvegen', c: 'strada', h: '17:30', ll: [59.03, 7.15], p: 'Circa 1h15 da Dalen a Brokke, poi un\'ora di strada di montagna tra Setesdal e Sirdal, tra laghi e altopiani. Arrivo verso le 18:30, prima del tramonto.', s: 'check', why: 'chiude per l\'inverno a novembre' }
      ],
      b: 'Se si è in ritardo: accorciare la sosta in cima al Gaustatoppen, non la sauna. La Suleskarvegen va fatta con la luce: il sole tramonta verso le 19:10.',
      sap: [
        'Il Gaustabanen nasce negli anni \'50 come impianto militare segreto della NATO dentro la montagna: un trenino corre per 850 metri in orizzontale, poi una funicolare sale a circa 40 gradi. È aperto ai turisti dal 2010.',
        'La Suleskarvegen resta chiusa da novembre a maggio. Nel tratto che attraversa una via di passaggio delle renne selvatiche lo spazzaneve non può partire prima del 12 maggio: per questo di solito apre il 21.',
        'In Norvegia restano 28 chiese di legno medievali: Heddal è la più grande.',
        "Dalen è il capolinea del Canale del Telemark: 105 km e 18 chiuse che dal 1892 portano i battelli da Skien fin qui, sollevandoli di 72 metri. All'epoca lo chiamavano l'ottava meraviglia del mondo.",
        "Il telemark, lo sci a tallone libero, prende il nome da questa regione: a metà Ottocento Sondre Norheim, di Morgedal, inventò gli attacchi che resero possibile la curva moderna.",
        "Lo storico Dalen Hotel, tutto in legno con torrette e draghi, nacque a fine Ottocento per i turisti che arrivavano con i battelli del canale."
      ] },

    { d: '2027-09-26', art: 'preikestolen', t: 'Preikestolen', base: 'Strand', ll: [59.060, 5.940], drive: '3h–3h30', km: 180,
      rit: { h: '08:30', dove: 'Davanti all\'alloggio, scarpe da trekking ai piedi' },
      stops: [
        { n: 'Gloppedalsura', c: 'natura', ll: [58.787, 6.145], p: 'Una delle frane di massi più grandi del Nord Europa, sosta lungo la strada.' },
        { n: 'Månafossen', c: 'cascata', ll: [58.813, 6.212], p: 'Cascata di 92 metri, breve salita ripida fino al punto panoramico.', s: 'check', why: 'stato del sentiero' },
        { n: 'Preikestolen', foto: 'preik', c: 'trekking', ll: [58.986, 6.190], p: 'Il Pulpito: sentiero segnato tra boschi, gradini di pietra e placche di roccia. Partenza dal parcheggio P1 entro le 13.', trek: { km: '8 km', su: '+500 m', ore: '~4 h', diff: 'Media' } },
        { n: 'Strand', c: 'auto', ll: [59.060, 5.940], p: 'Circa 20 minuti dal parcheggio del Preikestolen.' }
      ],
      b: 'Partenza sul sentiero entro le 13: il sole tramonta verso le 19:15 e si scende con la luce.',
      sap: [
        'Il Preikestolen è un terrazzo di roccia quasi piatto a 604 metri sopra il Lysefjord.',
        'Il Lysefjord è lungo circa 40 km e in molti punti le pareti scendono a picco direttamente in acqua.',
        "Nel 2018 Tom Cruise ha girato in cima al Preikestolen la scena finale di Mission: Impossible – Fallout.",
        "Sul Preikestolen c'è una crepa che impressiona molti: i geologi la tengono sotto controllo e considerano il terrazzo stabile.",
        "Strand, dove dormiamo, è collegata a Stavanger dal Ryfylketunnelen: 14,4 km sotto il mare e fino a 292 metri di profondità, il tunnel stradale sottomarino più lungo e profondo del mondo. Ha aperto a fine 2019.",
        "In fondo al Lysefjord, vicino a Lysebotn, c'è il Kjeragbolten: un masso incastrato in una fessura sopra un salto di 984 metri. Chi ha coraggio ci sale sopra per la foto."
      ] },

    { d: '2027-09-27', art: 'ryfylke', t: 'Ryfylke e Saudafjellet', base: 'Norheimsund', ll: [60.383, 6.115], drive: '5h–5h45', km: 265,
      rit: { h: '08:00', dove: 'Davanti all\'alloggio, per prendere il traghetto a Hjelmeland' },
      stops: [
        { n: 'Traghetto Hjelmeland – Nesvik', c: 'traghetto', ll: [59.237, 6.178], p: 'Attraversamento breve, si paga dalla targa.' },
        { n: 'Svandalsfossen', c: 'cascata', ll: [59.636, 6.322], p: 'Cascata con scalinata a fianco: ci si arriva quasi sotto.' },
        { n: 'Strada Fv 520 Saudafjellet', c: 'strada', ll: [59.72, 6.60], p: 'Valico di montagna verso Røldal.', s: 'check', why: 'di solito aperta fino al tardo autunno' },
        { n: 'Låtefossen', foto: 'late', c: 'cascata', ll: [59.949, 6.585], p: 'Doppia cascata che arriva fino alla strada, sosta di 15 minuti.' },
        { n: 'Bondhusvatnet', c: 'natura', ll: [60.031, 6.336], p: 'Lago glaciale verde sotto il Bondhusbreen, passeggiata facile.', s: 'check', why: 'non ancora verificato' },
        { n: 'Traghetto Jondal – Tørvikbygd', c: 'traghetto', ll: [60.29, 6.12], p: 'Traversata dell\'Hardangerfjord, poi 20 minuti fino a Norheimsund.', s: 'check', why: 'orari del traghetto' }
      ],
      b: 'Se la Fv 520 è chiusa: giro via Rv 13 Sand – Røldal. Se si è in ritardo, saltare Bondhusvatnet: è la giornata con più guida e il buio arriva verso le 19:15.',
      sap: [
        'Låtefossen è formata da due getti che scendono da un lago in quota e si uniscono proprio sotto il ponte di pietra della strada: d\'estate la nebbiolina arriva fino alle auto.',
        'In Norvegia molti traghetti costieri fanno parte della rete stradale: la corsa è addebitata in automatico alla targa, come un pedaggio.',
        "I due getti di Låtefossen scendono per 165 metri prima di passare sotto il ponte di pietra.",
        "Il Bondhusbreen scende dal Folgefonna, il terzo ghiacciaio più grande della Norvegia. Nell'Ottocento il ghiaccio di questa zona veniva portato a valle, spesso a spalla, e spedito in Inghilterra, per conservare il cibo prima dei frigoriferi.",
        "A Norheimsund e in tutto l'Hardanger si suona l'hardingfele, il violino nazionale norvegese: ha quattro o cinque corde in più sotto la tastiera, che vibrano da sole e danno al suono un'eco magica.",
        "La Fv 520 di Saudafjellet è una delle 18 Strade Turistiche Nazionali norvegesi, scelte per il paesaggio e arricchite da punti panoramici firmati da architetti."
      ] },

    { d: '2027-09-28', art: 'hardanger', t: 'Hardanger, giornata di cascate', base: 'Skulestadmo (Voss)', ll: [60.724, 6.484], drive: '3h30–4h', km: 285,
      rit: { h: '08:30', dove: 'Davanti alla reception: Steinsdalsfossen è a pochi minuti' },
      stops: [
        { n: 'Steinsdalsfossen', foto: 'steins', c: 'cascata', ll: [60.371, 6.119], p: 'Si cammina dietro la cascata.' },
        { n: 'Ponte di Hardanger', foto: 'hbridge', c: 'ponte', ll: [60.482, 6.830], p: 'Ponte sospeso sul fiordo, tra due gallerie.' },
        { n: 'Vøringsfossen', foto: 'voring', c: 'cascata', ll: [60.427, 7.253], p: 'La cascata più famosa della Norvegia, con terrazze e passerella sul vuoto.' },
        { n: 'Skjervsfossen', c: 'cascata', ll: [60.605, 6.600], p: 'Cascata a gradini sulla vecchia strada.', s: 'check', why: 'accesso da verificare' },
        { n: 'Bordalsgjelet', c: 'natura', ll: [60.632, 6.405], p: 'Gola stretta e profonda, passerella breve.' },
        { n: 'Tvindefossen', c: 'cascata', ll: [60.727, 6.483], p: 'Ampia cascata a ventaglio lungo la E16, a due passi da dove dormiamo.' },
        { n: 'Wild Sauna Bakka', c: 'sauna', h: 'dalle 17:00', ll: [60.888, 6.826], p: 'Piccola sauna a botte con vetrata sul Nærøyfjord, tuffo nel fiordo davanti alla porta. Non ha doccia. È a circa 40 minuti da Tvinde: prima si passa dall\'alloggio, poi si va.',
          opt: { id: 'bakka', prezzo: 'Sessioni da un\'ora: drop-in a persona o sauna privata fino a 10 persone, prezzo da verificare', entro: 'Online; se è la prima prenotazione del giorno, almeno 2 ore prima', alt: 'Chi non va: serata libera davanti alla cascata di Tvinde.' } }
      ],
      sap: [
        'Il ponte di Hardanger ha una campata centrale di 1.310 metri ed è stato aperto nel 2013: è il ponte sospeso più lungo della Norvegia e passa direttamente da una galleria all\'altra.',
        'L\'Hardanger è il frutteto della Norvegia: tra settembre e ottobre è tempo di raccolta delle mele.',
        "Sopra Vøringsfossen dal 2020 c'è un ponte a gradini: 99 scalini e 47 metri sospesi sulla gola, con 16 metri di dislivello tra un capo e l'altro.",
        "Già nel Settecento i viaggiatori salivano a vedere Vøringsfossen: negli anni '80 di quel secolo furono costruiti circa 1.300 gradini di pietra per arrivarci.",
        "Sopra Vøringsfossen inizia l'Hardangervidda, l'altopiano più vasto d'Europa: ci vive la mandria di renne selvatiche più grande del continente.",
        "Voss, dove dormiamo, è la capitale norvegese degli sport estremi: ogni anno, a fine giugno, ospita l'Ekstremsportveko, una settimana di parapendio, rafting e base jumping.",
        "Il Sider frå Hardanger è stato il primo alcolico norvegese a ottenere un'indicazione geografica protetta, nel 2009: come lo Champagne, deve nascere qui, da mele dell'Hardanger."
      ] },

    { d: '2027-09-29', art: 'naeroy', t: 'Nærøyfjord e Stegastein', base: 'Sogndal', ll: [61.230, 7.101], drive: '2h', km: 135,
      rit: { h: '07:15', dove: 'Davanti all\'alloggio: circa un\'ora fino a Flåm, dove si lasciano le auto' },
      stops: [
        { n: 'Auto a Flåm, navetta per Gudvangen', c: 'auto', ll: [60.863, 7.114], p: 'Circa un\'ora da Tvinde. Si lasciano le auto a Flåm e si va a Gudvangen in navetta.', s: 'check', why: 'orari 2027' },
        { n: 'Crociera sul Nærøyfjord', foto: 'naeroy', c: 'traghetto', h: 'circa 2 ore', ll: [60.87, 6.95], p: 'Da Gudvangen a Flåm nel fiordo più stretto della Norvegia, patrimonio UNESCO.', s: 'check', why: 'orari 2027' },
        { n: 'Stegastein', foto: 'stega', c: 'panorama', ll: [60.907, 7.205], p: 'Trampolino panoramico 650 metri sopra l\'Aurlandsfjord.' },
        { n: 'Traghetto Fodnes – Mannheller', c: 'traghetto', ll: [61.16, 7.35], p: 'Attraversamento del Sognefjord verso Sogndal.' }
      ],
      b: 'Senza crociera: Flåmsbana oppure sentiero di Brekkefossen.',
      sap: [
        'Il Nærøyfjord è patrimonio UNESCO dal 2005 insieme al Geirangerfjord. Nel punto più stretto le pareti distano circa 250 metri.',
        'Il Sognefjord, di cui il Nærøyfjord è un braccio, è il fiordo più lungo e profondo della Norvegia.',
        "Da Flåm parte la Flåmsbana, uno dei treni a scartamento normale più ripidi del mondo: in 20 km sale di circa 860 metri, per l'80% del percorso con una pendenza del 5,5%.",
        "Il Sognefjord è lungo circa 205 km e in alcuni punti profondo più di 1.300 metri.",
        "Poco lontano da Sogndal c'è la chiesa di Urnes, una delle più antiche chiese di legno della Norvegia: costruita nella seconda metà del XII secolo, è patrimonio UNESCO dal 1979.",
        "Tra Aurland e Lærdal passa il tunnel stradale più lungo del mondo, il Lærdalstunnelen: 24,5 km, con tre grandi grotte illuminate di blu per tenere sveglio chi guida."
      ] },

    { d: '2027-09-30', art: 'ghiacciai', t: 'Ghiacciai del Nordfjord', base: 'Olden', ll: [61.835, 6.807], drive: '3h', km: 185,
      rit: { h: '08:30', dove: 'Davanti all\'alloggio, scarpe impermeabili' },
      stops: [
        { n: 'Bøyabreen', foto: 'boya', c: 'ghiacciaio', ll: [61.484, 6.739], p: 'Lingua di ghiacciaio che scende fino a un laghetto, a due passi dal parcheggio.' },
        { n: 'Briksdalsbreen o Brenndalsbreen', foto: 'briks', c: 'ghiacciaio', ll: [61.663, 6.868], p: 'Un solo trekking tra i due, su sentieri spesso bagnati: scarpe impermeabili.' },
        { n: 'Loen Skylift', foto: 'loen', c: 'funivia', ll: [61.871, 6.849], p: 'Funivia ripidissima fino a 1.011 metri sopra il fiordo. Poi 10 minuti fino a Olden.', s: 'check', why: 'orari d\'autunno 2027' }
      ],
      sap: [
        'Bøyabreen e Briksdalsbreen sono due bracci del Jostedalsbreen, il ghiacciaio più grande dell\'Europa continentale.',
        'Il colore azzurro del ghiaccio dipende dalla sua densità: il ghiaccio compatto assorbe il rosso della luce e riflette il blu.',
        "Il monte Hoven, dove arriva la Loen Skylift, prende il nome da Sleipnir, il cavallo a otto zampe di Odino: si racconta che con uno zoccolo abbia lasciato il segno nella montagna.",
        "La Loen Skylift è stata inaugurata dalla regina Sonja il 20 maggio 2017: nei tratti più ripidi sale con una pendenza di 60 gradi.",
        "Il Jostedalsbreen copre circa 460 km²: quasi tre volte il comune di Palermo, tutto di ghiaccio.",
        "Al Briksdalsbreen, per chi non vuole camminare, salgono le troll car: piccole auto aperte che percorrono il sentiero fin quasi al ghiacciaio."
      ] },

    { d: '2027-10-01', art: 'geiranger', t: 'Geiranger e Storfjord', base: 'Stranda', ll: [62.309, 6.947], drive: '3h30–4h', km: 160,
      rit: { h: '09:00', dove: 'Davanti all\'alloggio' },
      stops: [
        { n: 'Strada Olden – Geiranger', c: 'strada', ll: [61.98, 7.05], p: 'Si va su strada, attraverso l\'altopiano dello Strynefjell.' },
        { n: 'Flydalsjuvet', c: 'panorama', ll: [62.089, 7.213], p: 'Il classico affaccio sul fiordo di Geiranger.' },
        { n: 'Storsæterfossen', c: 'cascata', ll: [62.094, 7.240], p: 'Sentiero che passa dietro la cascata.', s: 'check', why: 'non ancora verificato' },
        { n: 'Ørnesvingen', foto: 'ornes', c: 'panorama', ll: [62.121, 7.164], p: 'La curva dell\'aquila: Geiranger dall\'alto, uscendo dal paese verso nord.' },
        { n: 'Traghetto Eidsdal – Linge', c: 'traghetto', ll: [62.19, 7.10], p: 'Breve traversata del Norddalsfjord.' },
        { n: 'Traghetto Liabygda – Stranda', c: 'traghetto', ll: [62.29, 7.00], p: 'Ultima traversata, sullo Storfjord, fino a Stranda.', s: 'check', why: 'orari del traghetto' }
      ],
      sap: [
        'Davanti alle Sette Sorelle, sette cascate affiancate sul Geirangerfjord, scende una cascata solitaria chiamata il Pretendente: la leggenda dice che corteggi le sorelle senza fortuna.',
        "Dal 1° gennaio 2026 nel Geirangerfjord e negli altri fiordi UNESCO le navi passeggeri sotto le 10.000 tonnellate devono navigare a emissioni zero; per le grandi navi da crociera l'obbligo arriva nel 2032.",
        "Sulle pareti del Geirangerfjord ci sono fattorie abbandonate raggiungibili solo a piedi o in barca. Si racconta che a Skageflå si tirasse su la scala quando arrivava l'esattore delle tasse.",
        "Sopra Geiranger il belvedere di Dalsnibba arriva a circa 1.500 metri: a inizio ottobre può essere già imbiancato.",
        "Lo Storfjord, che attraversiamo in traghetto per arrivare a Stranda, è lungo circa 110 km: il Geirangerfjord è uno dei suoi rami più interni.",
        "Stranda, dove dormiamo, è conosciuta in tutta la Norvegia per due cose da mangiare: la Strandaskinke, un prosciutto stagionato, e la Grandiosa, la pizza surgelata più famosa del paese."
      ] },

    { d: '2027-10-02', art: 'trollstigen', t: 'Trollstigen e Romsdalen', base: 'Dombås', ll: [62.075, 9.125], drive: '4h–4h30', km: 190,
      rit: { h: '08:30', dove: 'Davanti all\'alloggio, per il traghetto Stranda – Liabygda' },
      stops: [
        { n: 'Traghetto Stranda – Liabygda', c: 'traghetto', ll: [62.29, 7.00], p: 'Si riattraversa lo Storfjord e si sale verso Valldal.', s: 'check', why: 'orari del traghetto' },
        { n: 'Gudbrandsjuvet', c: 'natura', ll: [62.352, 7.426], p: 'Gola scavata dal fiume, con passerelle.' },
        { n: 'Trollstigen', foto: 'troll', c: 'strada', ll: [62.454, 7.668], p: 'La strada dei troll: 11 tornanti e la piattaforma panoramica in cima.', s: 'risk', why: 'di solito aperta fino a ottobre o novembre, ma la prima neve può chiuderla' },
        { n: 'Romsdalsgondolen e Rampestreken', c: 'funivia', h: 'primo pomeriggio', ll: [62.571, 7.698], p: 'Funivia fino ai 708 metri del Nesaksla in pochi minuti, poi 15-20 minuti a piedi fino al balcone di Rampestreken sopra Åndalsnes.',
          opt: { id: 'gondola', prezzo: 'Andata e ritorno 560–625 NOK a persona (circa 52–58 €), prezzi 2026', entro: 'Biglietto anche sul posto', alt: 'Chi non sale: giro sul porto di Åndalsnes.' } },
        { n: 'Trollveggen', foto: 'tveggen', c: 'panorama', ll: [62.495, 7.755], p: 'La parete di roccia verticale più alta d\'Europa, sosta lungo la E136.' },
        { n: 'Romsdalen fino a Dombås', c: 'auto', ll: [62.075, 9.125], p: 'Circa 1h30 su per la valle, l\'ultimo tratto con il buio.' }
      ],
      b: 'Se Trollstigen è chiusa: da Valldal ad Åndalsnes passando per Linge e la E136 (circa 1h45).',
      sap: [
        'La Trollstigen è stata inaugurata il 31 luglio 1936 dal re Haakon VII, dopo otto anni di lavori. Molti degli 11 tornanti portano il nome del caposquadra che lo costruì.',
        'A metà salita la strada passa sopra la cascata Stigfossen, che scende per 320 metri.',
        "Il Trollveggen è alto circa 1.100 metri e in cima strapiomba di quasi 50: chi sta alla base ha la parete sopra la testa.",
        "Dal 1986 è vietato lanciarsi con il paracadute dal Trollveggen, dopo diversi incidenti tra i pionieri del base jumping.",
        "Accanto a Gudbrandsjuvet c'è il Juvet Landscape Hotel, set del film Ex Machina: le camere sono casette di vetro affacciate sul bosco.",
        "Valldal, ai piedi della Trollstigen, è famosa in Norvegia per le sue fragole: d'estate lungo la strada spuntano i banchetti che le vendono appena raccolte."
      ] },

    { d: '2027-10-03', art: 'dovre', t: 'Dovrefjell e Oslo', base: 'Oslo', ll: [59.936, 10.676], drive: '4h30', km: 390,
      rit: { h: '09:15', dove: 'Davanti all\'alloggio, bagagli in auto: Hjerkinn è a 30 minuti, il safari parte alle 10' },
      stops: [
        { n: 'Safari dei buoi muschiati, Hjerkinn', foto: 'musk', c: 'fauna', h: '10:00', ll: [62.222, 9.544], p: 'Escursione guidata di 5-6 ore nel Dovrefjell.', s: 'check', why: 'da confermare la partenza del 3 ottobre' },
        { n: 'E6 verso Oslo', c: 'auto', ll: [61.1, 10.47], p: 'Circa 4 ore di guida, arrivo a Oslo in serata.' }
      ],
      b: 'Senza safari: Snøhetta Viewpoint, oppure Ringebu e Lillehammer lungo la strada.',
      sap: [
        'I buoi muschiati del Dovrefjell discendono da animali portati dalla Groenlandia nel secolo scorso. Pesano diversi quintali e possono caricare: si osservano da almeno 200 metri.',
        'Nel 2024 quasi 9 auto nuove su 10 vendute in Norvegia erano completamente elettriche.',
        "\"Enige og tro til Dovre faller\", uniti e leali finché il Dovre non cadrà: è il giuramento dei padri della Costituzione norvegese, a Eidsvoll nel 1814.",
        "La vetta più alta del Dovrefjell è lo Snøhetta, 2.286 metri: ha dato il nome allo studio di architettura che ha progettato l'Opera di Oslo.",
        "Il tetto dell'Opera di Oslo è fatto per camminarci sopra: dal porto si sale a piedi fino in cima, sul marmo bianco che scende fino all'acqua.",
        "A Oslo si consegna il Nobel per la pace: gli altri Nobel si assegnano a Stoccolma, come voleva Alfred Nobel."
      ] },

    { d: '2027-10-04', art: 'rientro', t: 'Rientro', base: '', ll: [60.198, 11.100], drive: '45 min', km: 55,
      rit: { h: '10:45', dove: 'Check-out entro le 11, poi 45 minuti fino a Gardermoen' },
      stops: [
        { n: 'Riconsegna auto', c: 'auto', ll: [60.198, 11.100], p: 'Pieno e foto del cruscotto alla riconsegna.' },
        { n: 'Volo Oslo – Palermo', c: 'volo', h: '16:45', ll: [60.198, 11.100], p: 'Scalo a Roma, arrivo a Palermo alle 22:30.' }
      ],
      sap: [
        'Tusen takk vuol dire "mille grazie": è il modo giusto per salutare la Norvegia.',
        "Il 17 maggio, festa della Costituzione, in Norvegia a sfilare per le strade non sono i militari ma i bambini delle scuole.",
        "La bandiera norvegese è del 1821: al rosso e bianco danesi fu aggiunta una croce blu, simbolo di libertà come nelle bandiere francese e americana.",
        "Kos è una parola norvegese difficile da tradurre: è il piacere di stare al caldo, in buona compagnia, con una candela accesa e un caffè.",
        "Il matpakke, il pranzo al sacco con fette di pane e companatico, è un'istituzione: molti norvegesi lo portano al lavoro ogni giorno."
      ] }
  ],

  // Foto vere dei luoghi, con licenza Creative Commons che permette l'uso commerciale (autore e licenza citati nell'app)
  scopri: [{"k": "heddal", "day": 0, "n": "Chiesa di legno di Heddal", "hook": "Otto secoli di legno e draghi", "txt": "La più grande delle 28 chiese di legno medievali rimaste in Norvegia, con i tetti a scaglie che salgono uno sull'altro.", "w": 768, "h": 1024, "cr": {"a": "chad_k", "l": "CC BY 2.0", "lu": "https://creativecommons.org/licenses/by/2.0/", "u": "https://www.flickr.com/photos/99535234@N00/23945795913"}},
    {"k": "gausta", "day": 1, "n": "Gaustatoppen", "hook": "In vetta con un trenino dentro la montagna", "txt": "Dalla cima, nelle giornate limpide, lo sguardo arriva su circa un sesto della Norvegia.", "w": 1024, "h": 680, "cr": {"a": "Norges vassdrags- og energidirektorat", "l": "CC BY-SA 2.0", "lu": "https://creativecommons.org/licenses/by-sa/2.0/", "u": "https://www.flickr.com/photos/44301712@N02/21810404605"}},
    {"k": "preik", "day": 2, "n": "Preikestolen", "hook": "604 metri di vuoto sotto i piedi", "txt": "Il Pulpito: un terrazzo di roccia quasi piatto sospeso sul Lysefjord. Ci si arriva a piedi, in circa due ore di salita.", "w": 1024, "h": 768, "cr": {"a": "Jorge CG", "l": "CC BY 2.0", "lu": "https://creativecommons.org/licenses/by/2.0/", "u": "https://www.flickr.com/photos/44625313@N00/3724203047"}},
    {"k": "late", "day": 3, "n": "Låtefossen", "hook": "Due cascate gemelle e un ponte di pietra", "txt": "Si scende dall'auto a bordo strada e la nebbiolina della cascata arriva fin lì.", "w": 1024, "h": 694, "cr": {"a": "dconvertini", "l": "CC BY-SA 2.0", "lu": "https://creativecommons.org/licenses/by-sa/2.0/", "u": "https://www.flickr.com/photos/42477684@N08/35939848440"}},
    {"k": "steins", "day": 4, "n": "Steinsdalsfossen", "hook": "Una cascata da guardare da dietro", "txt": "Il sentiero passa dietro il getto d'acqua: si resta asciutti, o quasi.", "w": 683, "h": 1024, "cr": {"a": "doegox", "l": "CC BY-SA 2.0", "lu": "https://creativecommons.org/licenses/by-sa/2.0/", "u": "https://www.flickr.com/photos/8034873@N07/2753834937"}},
    {"k": "hbridge", "day": 4, "n": "Ponte di Hardanger", "hook": "1.310 metri sospesi sul fiordo", "txt": "Il ponte sospeso più lungo della Norvegia passa da una galleria all'altra, alto sopra l'acqua.", "w": 1023, "h": 683, "cr": {"a": "Justin LaBerge", "l": "CC BY 2.0", "lu": "https://creativecommons.org/licenses/by/2.0/", "u": "https://www.flickr.com/photos/63520626@N02/19474767226"}},
    {"k": "voring", "day": 4, "n": "Vøringsfossen", "hook": "Il salto più famoso della Norvegia", "txt": "Terrazze e passerelle si affacciano sulla gola dove il fiume precipita tra pareti verticali.", "w": 1024, "h": 768, "cr": {"a": "marsupilami92", "l": "CC BY 2.0", "lu": "https://creativecommons.org/licenses/by/2.0/", "u": "https://www.flickr.com/photos/41538865@N06/52405739591"}},
    {"k": "naeroy", "day": 5, "n": "Nærøyfjord", "hook": "Patrimonio UNESCO, da vedere in battello", "txt": "Uno dei fiordi più stretti d'Europa: nel punto più stretto le pareti distano circa 250 metri.", "w": 1024, "h": 683, "cr": {"a": "jafsegal (Thanks for the 4,5 million views)", "l": "CC BY 2.0", "lu": "https://creativecommons.org/licenses/by/2.0/", "u": "https://www.flickr.com/photos/67525885@N00/29499714380"}},
    {"k": "stega", "day": 5, "n": "Stegastein", "hook": "Un trampolino a 650 metri sull'Aurlandsfjord", "txt": "Una passerella di legno che finisce nel vuoto, con il fiordo intero sotto di te.", "w": 1024, "h": 683, "cr": {"a": "dconvertini", "l": "CC BY-SA 2.0", "lu": "https://creativecommons.org/licenses/by-sa/2.0/", "u": "https://www.flickr.com/photos/42477684@N08/36372771775"}},
    {"k": "boya", "day": 6, "n": "Bøyabreen", "hook": "Un ghiacciaio a due passi dal parcheggio", "txt": "Il Bøyabreen scende dal Jostedalsbreen, il ghiacciaio più grande dell'Europa continentale.", "w": 1024, "h": 765, "cr": {"a": "arnybo", "l": "CC BY-SA 2.0", "lu": "https://creativecommons.org/licenses/by-sa/2.0/", "u": "https://www.flickr.com/photos/7503937@N04/4970929671"}},
    {"k": "briks", "day": 6, "n": "Briksdalsbreen", "hook": "Il blu che non sembra vero", "txt": "Un sentiero tra cascate e rocce porta fino alla lingua del ghiacciaio e al suo lago.", "w": 683, "h": 1024, "cr": {"a": "forteller.ipernity.com", "l": "CC BY-SA 2.0", "lu": "https://creativecommons.org/licenses/by-sa/2.0/", "u": "https://www.flickr.com/photos/99205700@N00/54279984"}},
    {"k": "loen", "day": 6, "n": "Loen Skylift", "hook": "Dal fiordo a 1.011 metri in pochi minuti", "txt": "La funivia sale ripidissima sul monte Hoven: sotto, il Nordfjord e il lago Lovatnet.", "w": 1024, "h": 768, "cr": {"a": "arnybo", "l": "CC BY-SA 2.0", "lu": "https://creativecommons.org/licenses/by-sa/2.0/", "u": "https://www.flickr.com/photos/7503937@N04/47628749732"}},
    {"k": "geir", "day": 7, "n": "Le Sette Sorelle", "hook": "Sette cascate e un pretendente", "txt": "Sul Geirangerfjord, patrimonio UNESCO, sette cascate scendono affiancate dalla stessa parete.", "w": 750, "h": 1000, "cr": {"a": "chillihead", "l": "CC BY 2.0", "lu": "https://creativecommons.org/licenses/by/2.0/", "u": "https://www.flickr.com/photos/45553145@N00/729110539"}},
    {"k": "ornes", "day": 7, "n": "Ørnesvingen", "hook": "La curva dell'aquila", "txt": "L'ultimo tornante sopra Geiranger: da qui il fiordo sembra un nastro tra le montagne.", "w": 1024, "h": 768, "cr": {"a": "marsupilami92", "l": "CC BY 2.0", "lu": "https://creativecommons.org/licenses/by/2.0/", "u": "https://www.flickr.com/photos/41538865@N06/52430452847"}},
    {"k": "troll", "day": 8, "n": "Trollstigen", "hook": "11 tornanti, aperta nel 1936", "txt": "La strada dei troll sale lungo la parete accanto alla cascata Stigfossen. Dall'alto la si vede tutta.", "w": 1024, "h": 741, "cr": {"a": "Giuseppe Milo (www.pixael.com)", "l": "CC BY 2.0", "lu": "https://creativecommons.org/licenses/by/2.0/", "u": "https://www.flickr.com/photos/87690240@N03/24552507922"}},
    {"k": "tveggen", "day": 8, "n": "Trollveggen", "hook": "La parete verticale più alta d'Europa", "txt": "Il Muro dei Troll: lo guardiamo dal basso, lungo la strada, salendo verso Dombås.", "w": 1024, "h": 683, "cr": {"a": "color line", "l": "CC BY 2.0", "lu": "https://creativecommons.org/licenses/by/2.0/", "u": "https://www.flickr.com/photos/36131061@N00/536174470"}},
    {"k": "musk", "day": 9, "n": "Buoi muschiati del Dovrefjell", "hook": "Animali dell'era glaciale", "txt": "Li cerchiamo con una guida e li osserviamo da lontano, ad almeno 200 metri. Il safari è ancora da confermare.", "w": 1280, "h": 853, "cr": {"a": "Charles J. Sharp", "l": "CC BY-SA 4.0", "lu": "https://creativecommons.org/licenses/by-sa/4.0/", "u": "https://commons.wikimedia.org/w/index.php?curid=134289609"}}],


  // ——— Giochi ———
  // Missione del giorno: s = di squadra (tutti insieme), p = personale. La prova è una foto.
  missioni: [
    { s: 'Foto di gruppo davanti alla chiesa di legno di Heddal, tutti con le braccia unite sopra la testa a punta, come i suoi tetti.', p: 'Fotografa il primo cartello con una lettera che in italiano non esiste: æ, ø o å.' },
    { s: 'Foto di gruppo sul pontile di Soria Moria, prima o dopo il tuffo nel lago.', p: 'Una foto in cima al Gaustatoppen con mezza Norvegia alle spalle.' },
    { s: 'Foto di gruppo sul Preikestolen, seduti ad almeno due metri dal bordo.', p: 'Trova lungo il sentiero una "T" rossa dipinta su una roccia: è il segnavia dei sentieri norvegesi.' },
    { s: 'Foto di gruppo sul ponte di un traghetto, con il fiordo alle spalle.', p: 'Fatti fotografare con la nebbiolina di Låtefossen in faccia.' },
    { s: 'Foto di gruppo dietro la cascata Steinsdalsfossen, con l\'acqua che scende davanti a voi.', p: 'Assaggia un succo o un sidro di mele dell\'Hardanger e fotografa la bottiglia.' },
    { s: 'Foto di gruppo sul battello del Nærøyfjord: ognuno indica una cascata diversa.', p: 'Sullo Stegastein, una foto in punta alla passerella, sospeso sopra l\'Aurlandsfjord.' },
    { s: 'Foto di gruppo con il ghiaccio blu alle spalle, senza superare corde e cartelli.', p: 'Trova lungo il sentiero del ghiacciaio un sasso a forma di cuore. Fotografalo e lascialo dov\'è.' },
    { s: 'Foto di gruppo all\'Ørnesvingen, con il Geirangerfjord sotto di voi.', p: 'Passa dietro la cascata Storsæterfossen e fatti fotografare con il getto alle spalle.' },
    { s: 'Foto di gruppo con un troll: statua, cartello o souvenir, purché sia un troll.', p: 'Dal belvedere della Trollstigen, una foto con tutti i tornanti nell\'inquadratura.' },
    { s: 'Foto di gruppo nel Dovrefjell con un bue muschiato sullo sfondo, a più di 200 metri.', p: 'Fotografa un waffle o un kanelbolle prima del primo morso.' },
    { s: 'Ultima foto di gruppo prima del volo: ognuno mima il suo momento preferito del viaggio.', p: 'Fotografa il souvenir più strano che porti a casa.' }
  ],
  // Quiz del giorno: domande dai fatti già verificati della sezione "Lo sapevi?"
  quiz: [
    { q: 'Quanto è alto il Preikestolen sopra il Lysefjord?', o: ['302 metri', '604 metri', '1.004 metri'], a: 1, x: 'Il Pulpito è un terrazzo di roccia a 604 metri sopra il Lysefjord.' },
    { q: 'Quanti tornanti ha la Trollstigen?', o: ['7', '11', '21'], a: 1, x: 'Sono 11, e molti portano il nome del caposquadra che li costruì.' },
    { q: 'In che anno è stata inaugurata la Trollstigen?', o: ['1912', '1936', '1968'], a: 1, x: 'Il 31 luglio 1936, dal re Haakon VII, dopo otto anni di lavori.' },
    { q: 'Quanto è lunga la campata centrale del ponte di Hardanger?', o: ['610 metri', '1.310 metri', '2.100 metri'], a: 1, x: '1.310 metri: è il ponte sospeso più lungo della Norvegia, aperto nel 2013.' },
    { q: 'Com\'è nato il trenino dentro il Gaustatoppen?', o: ['Per una miniera', 'Come impianto militare NATO', 'Come ferrovia turistica'], a: 1, x: 'Era un impianto segreto della NATO degli anni \'50. Ai turisti è aperto dal 2010.' },
    { q: 'Da che anno il Nærøyfjord è patrimonio UNESCO?', o: ['1985', '2005', '2015'], a: 1, x: 'Dal 2005, insieme al Geirangerfjord.' },
    { q: 'Quanto è largo il Nærøyfjord nel punto più stretto?', o: ['Circa 50 metri', 'Circa 250 metri', 'Circa 1 km'], a: 1, x: 'Circa 250 metri tra una parete e l\'altra.' },
    { q: 'Qual è il ghiacciaio più grande dell\'Europa continentale?', o: ['Folgefonna', 'Svartisen', 'Jostedalsbreen'], a: 2, x: 'Il Jostedalsbreen: Bøyabreen e Briksdalsbreen sono due suoi bracci.' },
    { q: 'A che quota arriva la Loen Skylift?', o: ['511 metri', '1.011 metri', '1.511 metri'], a: 1, x: 'Sale fino a 1.011 metri sul monte Hoven, sopra il Nordfjord.' },
    { q: 'Quante chiese di legno medievali restano in Norvegia?', o: ['8', '28', '128'], a: 1, x: 'Ne restano 28, e Heddal è la più grande.' },
    { q: 'Da quanto lontano si osservano i buoi muschiati?', o: ['Almeno 20 metri', 'Almeno 200 metri', 'Almeno 2 km'], a: 1, x: 'Almeno 200 metri: pesano diversi quintali e possono caricare.' },
    { q: 'Come si chiama la cascata di fronte alle Sette Sorelle?', o: ['Il Pretendente', 'Il Troll', 'La Sposa'], a: 0, x: 'Il Pretendente: la leggenda dice che corteggi le sorelle senza fortuna.' },
    { q: 'In che giorno apre di solito la Suleskarvegen?', o: ['1 aprile', '21 maggio', '1 luglio'], a: 1, x: 'Di solito il 21 maggio a mezzogiorno: nel tratto delle renne selvatiche lo spazzaneve non può partire prima del 12 maggio.' },
    { q: 'Che cosa vuol dire "tusen takk"?', o: ['Buon viaggio', 'Mille grazie', 'Salute!'], a: 1, x: 'Vuol dire "mille grazie".' },
    { q: 'Nel 2024, quante auto nuove su 10 vendute in Norvegia erano elettriche?', o: ['Circa 3', 'Circa 6', 'Quasi 9'], a: 2, x: 'Quasi 9 su 10 erano completamente elettriche.' },
    { q: 'Quanto è alta la cascata Stigfossen, a metà della Trollstigen?', o: ['32 metri', '320 metri', '1.320 metri'], a: 1, x: 'Scende per 320 metri, e la strada le passa sopra con un ponte di pietra.' },
    { q: 'Con l\'allemannsretten, a quanti metri dalle case va piantata la tenda?', o: ['15 metri', '150 metri', '1.500 metri'], a: 1, x: 'Ad almeno 150 metri da case e baite.' },
    { q: 'Quanto è lungo il Lysefjord?', o: ['Circa 4 km', 'Circa 40 km', 'Circa 400 km'], a: 1, x: 'Circa 40 km, con pareti che scendono a picco in acqua.' },
    { q: 'Quanto è lungo il Ryfylketunnelen, sotto il mare vicino a Strand?', o: ['4,4 km', '14,4 km', '24,4 km'], a: 1, x: '14,4 km, fino a 292 metri sotto il livello del mare: il tunnel stradale sottomarino più lungo e profondo del mondo.' },
    { q: 'Quante chiuse ha il Canale del Telemark, che finisce a Dalen?', o: ['8', '18', '28'], a: 1, x: '18 chiuse in 105 km, che sollevano i battelli di 72 metri.' },
    { q: 'Quanti gradini ha il ponte sopra Vøringsfossen?', o: ['49', '99', '199'], a: 1, x: '99 gradini e 47 metri di campata, aperto nel 2020.' },
    { q: 'Da chi prende il nome il monte Hoven, dove arriva la Loen Skylift?', o: ['Dal martello di Thor', 'Dal cavallo di Odino', 'Da un re vichingo'], a: 1, x: 'Da Sleipnir, il cavallo a otto zampe di Odino: la leggenda dice che uno zoccolo abbia lasciato il segno nella montagna.' },
    { q: 'Quale film d\'azione ha girato la scena finale sul Preikestolen?', o: ['Mission: Impossible – Fallout', 'Skyfall', 'Fast & Furious 8'], a: 0, x: 'Mission: Impossible – Fallout, uscito nel 2018.' },
    { q: 'Che cos\'è l\'hardingfele?', o: ['Un dolce alle mele', 'Un violino con corde in più', 'Una barca da fiordo'], a: 1, x: 'È il violino nazionale norvegese: le corde sotto la tastiera vibrano da sole.' },
    { q: 'Quanto è lungo il Lærdalstunnelen, il tunnel stradale più lungo del mondo?', o: ['11,5 km', '17,5 km', '24,5 km'], a: 2, x: '24,5 km, con tre grotte illuminate di blu lungo il percorso.' },
    { q: 'Da quando le piccole navi devono essere a emissioni zero nel Geirangerfjord?', o: ['2020', '2026', '2035'], a: 1, x: 'Dal 1° gennaio 2026 per le navi passeggeri sotto le 10.000 tonnellate; per le grandi navi dal 2032.' },
    { q: 'Che cosa è vietato dal 1986 sul Trollveggen?', o: ['Vietata l\'arrampicata', 'Vietato il base jumping', 'Vietati i droni'], a: 1, x: 'Dopo diversi incidenti, il base jumping dal Trollveggen è vietato dal 1986. L\'arrampicata è ancora permessa.' },
    { q: 'Che cosa ha preso il nome dal monte Snøhetta, nel Dovrefjell?', o: ['Una birra', 'Uno studio di architettura', 'Una nave da crociera'], a: 1, x: 'Lo studio Snøhetta, che ha progettato l\'Opera di Oslo.' },
    { q: 'Dove si consegna il premio Nobel per la pace?', o: ['Stoccolma', 'Oslo', 'Ginevra'], a: 1, x: 'A Oslo. Gli altri Nobel si consegnano a Stoccolma.' },
    { q: 'Che cosa è nato a Notodden nel 1905?', o: ['Norsk Hydro', 'Il brunost', 'La prima stazione sciistica'], a: 0, x: 'Norsk Hydro: le fabbriche di Notodden e Rjukan sono patrimonio UNESCO dal 2015.' }
  ],
  // Bingo da viaggio in auto: una cartella sola per tutto il gruppo (4×4)
  bingo: ['Tetto d\'erba', 'Statua di un troll', 'Pecore in mezzo alla strada', 'Cascata dal finestrino', 'Neve a bordo strada', 'Galleria più lunga di 5 km', 'Casa rossa sul fiordo', 'Auto elettrica in carica', 'Bandiera norvegese su una casa', 'Nave da crociera', 'Cartello "attenzione alci"', 'Arcobaleno', 'Kanelbolle mangiato', 'Qualcuno dice "wow" tre volte di fila', 'Ponte sospeso', 'Bosco di betulle gialle'],
  // Pronostici: si rispondono prima di partire, i risultati si scoprono nel Rewind
  pronostici: [
    { id: 'cascate', q: 'Quante cascate timbreremo nel Passaporto?', tipo: 'num', auto: 'cascate' },
    { id: 'gausta', q: 'Che temperatura troveremo in cima al Gaustatoppen?', tipo: 'num', unit: '°C' },
    { id: 'neve', q: 'Chi toccherà per primo la neve?', tipo: 'chi' },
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
    ['volo', 'Acquistare i voli', 'Andata 7:55 → 14:05, ritorno 16:45 → 22:30, scalo a Roma', 'ora'],
    ['auto', 'Prenotare le due auto', 'Ritiro e riconsegna a Gardermoen, con gomme invernali se possibile', 'gen'],
    ['alloggi', 'Prenotare gli alloggi del gruppo', 'Stesse zone dell\'esplorativo di maggio', 'gen'],
    ['safari', 'Chiedere a Dovre & Lesja Aktiv se il 3 ottobre c\'è il safari', 'Partenza alle 10 da Hjerkinn', 'mag'],
    ['heddal', 'Chiedere una visita a Heddal fuori stagione', 'Venerdì 24 settembre verso le 17:15', 'giu'],
    ['soria', 'Prenotare la sessione a Soria Moria', 'Sabato 25 settembre, 14:00–16:00, per tutto il gruppo', 'giu'],
    ['gausta', 'Orari d\'autunno di Gaustabanen', 'Nel 2026 da settembre a metà ottobre dalle 10 alle 17', 'ago'],
    ['troll', 'Stato della Trollstigen', 'Di solito chiude tra ottobre e novembre', 'set']
  ],
  valigia: [
    ['strati', 'Strati caldi e pile', 'Di sera e in quota si scende vicino a zero'],
    ['giacca', 'Giacca e pantaloni impermeabili', 'Cascate e pioggia'],
    ['scarpe', 'Scarpe da trekking impermeabili', 'Sentieri bagnati e fango'],
    ['berretto', 'Berretto e guanti', 'In cima al Gaustatoppen e alla Loen Skylift'],
    ['costume', 'Costume e telo', 'Saune'],
    ['frontale', 'Torcia frontale', 'Il buio arriva verso le 19'],
    ['patente', 'Patente e carta di credito', 'Servono per il noleggio'],
    ['tessera', 'Tessera sanitaria europea', ''],
    ['power', 'Powerbank e cavo per l\'auto', 'Mappe offline sul telefono']
  ],
  prenotazioni: [
    ['Voli Palermo – Oslo', '24 set 7:55 → 14:05 · rientro 4 ott 16:45 → 22:30, scalo a Roma', 'check', 'da acquistare'],
    ['Due auto a noleggio', 'Oslo Gardermoen, 24 set – 4 ott', 'check', 'da prenotare'],
    ['Notte 1 · Notodden', 'ven 24 set', 'check', 'da prenotare'],
    ['Notte 2 · Tjørhom', 'sab 25 set', 'check', 'da prenotare'],
    ['Notte 3 · Strand', 'dom 26 set', 'check', 'da prenotare'],
    ['Notte 4 · Norheimsund', 'lun 27 set', 'check', 'da prenotare'],
    ['Notte 5 · Skulestadmo', 'mar 28 set', 'check', 'da prenotare'],
    ['Notte 6 · Sogndal', 'mer 29 set', 'check', 'da prenotare'],
    ['Notte 7 · Olden', 'gio 30 set', 'check', 'da prenotare'],
    ['Notte 8 · Stranda', 'ven 1 ott', 'check', 'da prenotare'],
    ['Notte 9 · Dombås', 'sab 2 ott', 'check', 'da prenotare'],
    ['Notte 10 · Oslo', 'dom 3 ott', 'check', 'da prenotare']
  ],
  // Gli alloggi (indirizzi, orari, telefoni degli host) non stanno qui: il codice è pubblico.
  // Li importa l'organizzatore dall'app e restano nel database, visibili solo a chi ha l'invito.
  // Per quanti mesi dopo il rientro si tengono i dati (mostrato ai partecipanti in Info → I tuoi dati)
  privacy: { mesi: 12 },
  guida: [
    'Anabbaglianti accesi sempre, anche di giorno.',
    'Fuori dai centri abitati il limite è di solito 80 km/h: le strade dei fiordi sono strette e lente, i tempi in app ne tengono conto.',
    'Pedaggi e molti traghetti si pagano in automatico dalla targa: con l\'auto a noleggio li addebita poi il noleggiatore.',
    'Carta di pagamento accettata quasi ovunque, contanti raramente necessari.',
    'Strade di montagna (Suleskarvegen, Saudafjellet, Trollstigen) chiudono per l\'inverno tra ottobre e novembre: lo stato aggiornato è su vegvesen.no.',
    'A fine settembre in quota può già gelare: meglio chiedere al noleggio le gomme invernali.'
  ],
  frasi: [['Hei', 'Ciao'], ['Takk / Tusen takk', 'Grazie / Grazie mille'], ['Unnskyld', 'Mi scusi'], ['Snakker du engelsk?', 'Parla inglese?'], ['Hvor mye koster det?', 'Quanto costa?'], ['Skål!', 'Salute!']],
  emergenze: [['112', 'Polizia'], ['113', 'Ambulanza'], ['110', 'Vigili del fuoco'], ['116 117', 'Guardia medica (legevakt)']],
  // Fonte: amboslo.esteri.it (dicembre 2026)
  ambasciata: { n: 'Ambasciata d\'Italia a Oslo', ind: 'Inkognitogata 7, 0258 Oslo', tel: '+47 23 08 49 00', urg: '+47 92 42 42 70' }
};
