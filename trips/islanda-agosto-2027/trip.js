// Dati del viaggio: Islanda Selvaggia 2027 (di gruppo, 30 agosto – 9 settembre, max 8 persone, due 4x4).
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
  versione: '1.1',
  titolo: 'Islanda Selvaggia 2027',
  motto: 'fiordi, vulcani, highlands',
  start: '2027-08-30',
  end: '2027-09-09',
  tz: 'Atlantic/Reykjavik',
  paese: 'Islanda',
  lingua: 'islandese',
  giro: 'i Fiordi Occidentali, il Nord dei vulcani e il cuore degli Highlands',
  benvenuto: ['vulcano', 'scogliere'],
  copertina: 'askja',
  grazie: 'Takk fyrir!',
  etichette: [['Reykjavík', 64.146, -21.942, 'c'], ['Akureyri', 65.683, -18.100, 'c'], ['Ísafjörður', 66.075, -23.124, 'c'], ['Egilsstaðir', 65.266, -14.395, 'c']],
  slogan: ['L\'Islanda oltre la Ring Road.', 'Undici giorni dove si incontrano più pecore che persone.', 'Piste sterrate, crateri e pozze calde: l\'Islanda per chi c\'è già stato.', 'Il Nord dei vulcani e il cuore degli Highlands.'],
  formula: 'Fiordi Occidentali, Nord e Highlands in 4x4',
  rewind: 'Dalla grotta di Víðgelmir ai Fiordi Occidentali, su fino al Mývatn e ad Askja, e giù per le piste degli Highlands fino a Landmannalaugar.',
  valuta: { cod: 'ISK', simbolo: 'kr', nome: 'corone islandesi', cambio: 137 },
  viaggiatori: [
    { id: 'daniele', nome: 'Daniele', org: true }
  ],
  prossimi: [
    { t: 'Islanda Ring Road', d: '10–20 settembre 2027', p: 'Il giro completo dell\'isola, Fiordi Occidentali compresi' },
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
    { d: '2027-08-30', art: 'grotta', t: 'Crateri e la prima grotta di lava', base: 'Stykkishólmur', ll: [65.075, -22.727], drive: '~5h20', km: 370,
      stops: [
        { n: 'Atterraggio a Keflavík', c: 'volo', h: '08:30', ll: [63.985, -22.605], p: 'Volo Wizz Air da Milano Malpensa delle 5:55. Ritiro dei due fuoristrada verso le 9:30 e si parte subito verso nord, con una pausa spesa a Borgarnes.', s: 'check', why: 'volo e auto da prenotare' },
        { n: 'Cratere di Grábrók e cascata di Glanni', foto: 'grabrok', c: 'vulcano', h: '12:10', ll: [64.770, -21.545], p: 'Una scalinata di legno porta in pochi minuti sul bordo del cratere, con vista sui campi di lava. A due passi, la piccola cascata di Glanni.' },
        { n: 'Grotta di lava di Víðgelmir', foto: 'vidgelmir', c: 'grotta', h: '14:10', ll: [64.750, -20.802], p: 'Visita guidata con casco e torcia nel tunnel di lava più grande d\'Islanda: pareti che cambiano colore, stalattiti di lava e ghiaccio. Compresa nella quota.', s: 'check', why: 'orario della visita da prenotare' },
        { n: 'Deildartunguhver', c: 'geotermia', h: '16:15', ll: [64.663, -21.411], p: 'La sorgente calda con la portata più alta d\'Europa: acqua a quasi 100 gradi che sbuffa dalle rocce.' },
        { n: 'Helgafell', c: 'natura', h: '18:30', ll: [65.040, -22.724], p: 'La piccola collina sacra vicino a Stykkishólmur, con vista sul Breiðafjörður: secondo la tradizione, chi la sale in silenzio senza voltarsi può esprimere tre desideri.' },
        { n: 'Stykkishólmur', c: 'citta', h: 'sera', ll: [65.075, -22.727], p: 'Il porto colorato da cui partirà il traghetto. Cena e notte in paese.' }
      ],
      sap: [
        'Víðgelmir è lunga 1.585 metri: è il tubo di lava più grande d\'Islanda, con gallerie alte fino a 15 metri.',
        'La lava che ha formato Víðgelmir è quella del campo di Hallmundarhraun, nata da un\'eruzione intorno al 900 d.C.',
        'Nella grotta sono state trovate tracce di persone che ci vivevano, probabilmente in epoca vichinga: i reperti sono al Museo nazionale d\'Islanda.',
        'Deildartunguhver butta fuori circa 180 litri al secondo di acqua a 97 °C: è la sorgente calda con la portata più alta d\'Europa.',
        'L\'acqua di Deildartunguhver scalda le case di Borgarnes e di Akranes, a 34 e 64 km di distanza.',
        'In Islanda si guida sempre con i fari accesi, anche a mezzogiorno d\'estate: è obbligatorio.'
      ] },

    { d: '2027-08-31', art: 'scogliere', t: 'Traghetto, Látrabjarg e Hellulaug', base: 'Barðaströnd', ll: [65.508, -23.405], drive: '~3h30 + traghetto', km: 240,
      rit: { h: '08:45', dove: 'Davanti all\'alloggio, bagagli in auto e costume nello zaino' },
      stops: [
        { n: 'Isoletta di Súgandisey', c: 'natura', h: '09:00', ll: [65.079, -22.729], p: 'Una scalinata sopra il porto porta al faro: vista sulla baia di Breiðafjörður e sulle sue isolette.' },
        { n: 'Traghetto Baldur', c: 'traghetto', h: '11:00', ll: [65.372, -22.917], p: 'Da Stykkishólmur a Brjánslækur attraverso la baia, con sosta all\'isola di Flatey. Arrivo verso le 13:30. Auto a bordo, compreso nella quota.', s: 'check', why: 'dal 16 agosto una sola corsa al giorno, alle 11:00: posto auto da prenotare presto' },
        { n: 'Relitto del Garðar BA 64', foto: 'gardar', c: 'storia', h: '14:20', ll: [65.565, -23.850], p: 'Un vecchio peschereccio di ferro arenato sulla spiaggia, che arrugginisce lentamente. Breve sosta lungo la strada.' },
        { n: 'Scogliere di Látrabjarg', foto: 'latrabjarg', c: 'scogliera', h: '15:30', ll: [65.502, -24.530], p: 'Il punto più occidentale d\'Europa: 14 km di scogliere alte fino a 440 metri. Due ore e mezza a piedi lungo il bordo. A fine agosto le pulcinelle di mare sono quasi tutte partite.', trek: { km: '~6 km', su: 'moderato', ore: '~2h30', diff: 'Facile' } },
        { n: 'Pozza calda di Hellulaug', c: 'bagno', h: '19:30', ll: [65.578, -23.160], p: 'Il primo bagno caldo del viaggio: una piccola vasca naturale tra le rocce, affacciata sul fiordo, vicino a Flókalundur. Costume e asciugamano a portata di mano.' },
        { n: 'Ægisholt, Barðaströnd', c: 'natura', h: 'sera', ll: [65.508, -23.405], p: 'Una casa tutta per noi sulla costa sud dei Fiordi Occidentali, con vasca calda.' }
      ],
      b: 'Se il traghetto è pieno o sospeso: si gira in auto attorno alla baia (circa 4 ore) e Látrabjarg si sposta alla mattina dopo.',
      sap: [
        'Il Garðar BA 64 è la nave d\'acciaio più antica d\'Islanda: fu varata in Norvegia nel 1912, lo stesso anno del Titanic.',
        'Il Garðar nacque come baleniera con il nome di Globe IV, arrivò in Islanda nel 1950 e dal 1963 si chiama così. Nel 1981 fu ritirata e lasciata sulla spiaggia.',
        'Le scogliere di Látrabjarg finiscono a Bjargtangar, il punto più occidentale d\'Europa.',
        'Il traghetto Baldur si ferma a Flatey, un\'isola dove in inverno vivono pochissime persone.',
        'La baia di Breiðafjörður ha migliaia di isole e isolotti.',
        'In Islanda le piscine e le vasche pubbliche hanno una regola ferrea: doccia completa, senza costume, prima di entrare.'
      ] },

    { d: '2027-09-01', art: 'cascatais', t: 'Dynjandi e le vasche di Drangsnes', base: 'Borðeyri', ll: [65.211, -21.096], drive: '~5h50', km: 405,
      rit: { h: '08:00', dove: 'Davanti all\'alloggio, bagagli in auto' },
      stops: [
        { n: 'Dynjandi', foto: 'dynjandi', c: 'cascata', h: '08:50', ll: [65.734, -23.200], p: 'La regina dei Fiordi Occidentali: una cascata a gradini larga 30 metri in cima e 60 alla base. Il sentiero sale lungo le cascate più piccole fino ai suoi piedi.', trek: { km: '~1,5 km', su: '~100 m', ore: '~1 h', diff: 'Facile' } },
        { n: 'Strade dei fiordi fino a Hólmavík', c: 'auto', h: '12:40', ll: [65.705, -21.680], p: 'Un lungo tratto di strade costiere, dentro e fuori dai fiordi. A Hólmavík pausa spesa e pranzo.' },
        { n: 'Vasche calde di Drangsnes', c: 'bagno', h: '13:45', ll: [65.689, -21.448], p: 'Tre vasche in riva al mare, a offerta libera, con gli spogliatoi dall\'altra parte della strada.' },
        { n: 'Borðeyri', c: 'citta', h: '17:30', ll: [65.211, -21.096], p: 'Un minuscolo villaggio affacciato sull\'Hrútafjörður. Notte qui.' }
      ],
      b: 'Con vento forte o pioggia si accorcia il bagno a Drangsnes e si arriva prima a Borðeyri.',
      sap: [
        'Dynjandi vuol dire "quella che rimbomba": il suo rumore si sente da lontano.',
        'Sotto Dynjandi scendono altre cinque o sei cascate più piccole, ognuna con il suo nome.',
        'Hólmavík ospita il Museo della stregoneria: nel Seicento in Islanda furono processati per magia soprattutto uomini.',
        'In Islanda le piscine e le vasche pubbliche hanno una regola ferrea: doccia completa, senza costume, prima di entrare.'
      ] },

    { d: '2027-09-02', art: 'basalto', t: 'Basalti, saghe e case di torba', base: 'Sauðárkrókur', ll: [65.746, -19.639], drive: '~4h30', km: 320,
      rit: { h: '08:30', dove: 'Davanti all\'alloggio, bagagli in auto' },
      stops: [
        { n: 'Borgarvirki', c: 'storia', h: '09:25', ll: [65.488, -20.600], p: 'Una fortezza naturale di basalto in cima a una collina, rinforzata con muri di pietra. Pochi minuti di salita per una vista su tutta la valle.' },
        { n: 'Kálfshamarsvík', foto: 'kalfshamarsvik', c: 'natura', h: '11:40', ll: [66.015, -20.428], p: 'Sulla penisola di Skagi le colonne di basalto scendono fino al mare come canne d\'organo, con un piccolo faro. Prima, pausa spesa a Blönduós.' },
        { n: 'Scogliere di Ketubjörg', c: 'scogliera', h: '13:00', ll: [65.935, -19.900], p: 'Scogliere a picco sulla costa dello Skagi, con pranzo al sacco.' },
        { n: 'Grettislaug', c: 'bagno', h: '14:00', ll: [65.887, -19.733], p: 'La pozza calda legata alla saga di Grettir il Forte, in riva al mare con vista sull\'isola di Drangey.', s: 'check', why: 'ingresso a pagamento, prezzo da verificare' },
        { n: 'Fattoria di Glaumbær', foto: 'glaumbaer', c: 'storia', h: '16:00', ll: [65.611, -19.505], p: 'Case con il tetto d\'erba collegate da corridoi: com\'era la vita in Islanda fino a poco più di un secolo fa.', s: 'check', why: 'orari e biglietto' }
      ],
      sap: [
        'A Glaumbær la gente ha abitato nelle case di torba fino al 1947: quell\'anno se ne andarono gli ultimi abitanti e la fattoria divenne un sito protetto.',
        'Il museo nella fattoria di Glaumbær ha aperto nel 1952.',
        'Glaumbær è legata a Snorri Þorfinnsson, che secondo le saghe fu il primo europeo nato in America, a Vínland.',
        'Secondo la saga, Grettir il Forte nuotò dall\'isola di Drangey fino a riva per prendere il fuoco, e si riscaldò nella pozza che oggi porta il suo nome.',
        'Le colonne di basalto si formano quando la lava si raffredda lentamente e si spacca in prismi, spesso a sei lati.'
      ] },

    { d: '2027-09-03', art: 'geotermia', t: 'Goðafoss, cascate nascoste e Dimmuborgir', base: 'Mývatn', ll: [65.644, -16.904], drive: '~5h15', km: 290,
      rit: { h: '08:00', dove: 'Davanti all\'alloggio, bagagli in auto' },
      stops: [
        { n: 'Akureyri', c: 'citta', h: '09:45', ll: [65.683, -18.100], p: 'La "capitale del Nord": pausa spesa.' },
        { n: 'Goðafoss', foto: 'godafoss', c: 'cascata', h: '10:50', ll: [65.683, -17.550], p: 'La cascata degli dei, a ferro di cavallo, sul fiume Skjálfandafljót. Belvedere da tutte e due le sponde.' },
        { n: 'Aldeyjarfoss', foto: 'aldeyjarfoss', c: 'cascata', h: '12:25', ll: [65.367, -17.338], p: 'Una strada sterrata verso l\'interno per una cascata incorniciata da colonne di basalto. Pranzo al sacco.', s: 'check', why: 'strada sterrata da controllare il giorno prima' },
        { n: 'Hrafnabjargafoss', c: 'cascata', h: '13:35', ll: [65.352, -17.338], p: 'Pochi minuti più a monte, una cascata larga e bassa che pochi visitano.' },
        { n: 'Pseudocrateri di Skútustaðir', c: 'vulcano', h: '15:40', ll: [65.570, -17.036], p: 'Piccoli crateri nati dall\'esplosione di vapore quando la lava passò sopra una zona paludosa. Un anello a piedi di mezz\'ora.' },
        { n: 'Dimmuborgir', foto: 'dimmuborgir', c: 'natura', h: '16:35', ll: [65.592, -16.910], p: 'Il labirinto di lava: torri, archi e grotte, con sentieri segnati di varia lunghezza.', trek: { km: '~4 km', su: 'leggero', ore: '~1 h', diff: 'Facile' } },
        { n: 'Earth Lagoon del Mývatn', c: 'bagno', h: 'sera', ll: [65.631, -16.848], p: 'Bagno caldo con vista sul lago, per chi vuole.',
          opt: { id: 'earthlagoon', prezzo: 'da verificare, a carico di ciascuno', entro: 'Biglietto online o sul posto', alt: 'Chi non va: serata libera in alloggio, a caccia di aurora se il cielo è sereno.' } }
      ],
      sap: [
        'Intorno all\'anno 1000 il capo Þorgeir gettò nel Goðafoss le statue degli dèi pagani, dopo che l\'Islanda aveva scelto il cristianesimo: da qui il nome, "cascata degli dei".',
        'Goðafoss, Aldeyjarfoss e Hrafnabjargafoss sono tutte sullo stesso fiume, lo Skjálfandafljót.',
        'Mývatn vuol dire "lago dei moscerini": d\'estate ce ne sono a nuvole, ma non pungono.',
        'Secondo il folklore, a Dimmuborgir vivono gli Yule Lads, i tredici folletti del Natale islandese.'
      ] },

    { d: '2027-09-04', art: 'vulcano', t: 'In fuoristrada fino ad Askja', base: 'Mývatn', ll: [65.644, -16.904], drive: '~9h45', km: 400,
      rit: { h: '06:50', dove: 'Davanti all\'alloggio, con pranzo al sacco e strati caldi' },
      stops: [
        { n: 'Möðrudalur', c: 'auto', h: '08:00', ll: [65.373, -15.884], p: 'Ultimo distributore prima delle piste: pieno per tutte e due le auto.' },
        { n: 'Piste F905 e F910', c: 'pista', h: '08:00', ll: [65.150, -16.150], p: 'Tre ore di deserti di sabbia nera e campi di pomice, con l\'Herðubreið all\'orizzonte. Due guadi: si passa una macchina alla volta, solo dopo aver controllato a piedi la profondità.', s: 'check', why: 'piste e fiumi da controllare la sera prima su umferdin.is e safetravel.is' },
        { n: 'Drekagil', c: 'canyon', h: '11:00', ll: [65.042, -16.590], p: 'La "gola del drago", accanto alla stazione dei ranger: qui si chiedono le informazioni aggiornate sulle piste.' },
        { n: 'Caldera di Askja e cratere di Víti', foto: 'askja', c: 'vulcano', h: '11:50', ll: [65.046, -16.726], p: 'Dal parcheggio di Vikraborgir si cammina fino al grande lago Öskjuvatn e al cratere di Víti, con un laghetto color latte. Il bagno nel Víti è sconsigliato: l\'acqua è acida e le sponde franano.', trek: { km: '~5 km', su: 'leggero', ore: '~2 h', diff: 'Facile' } },
        { n: 'Campo di lava di Holuhraun', c: 'vulcano', h: '14:40', ll: [64.870, -16.830], p: 'La lava nata dall\'eruzione del 2014–2015, ancora nera e tagliente. Solo se tempo e condizioni della pista lo permettono.', s: 'check', why: 'facoltativo, decide il meteo' },
        { n: 'Rientro al Mývatn', c: 'auto', h: '20:00', ll: [65.644, -16.904], p: 'Di nuovo a Möðrudalur e poi al lago, impolverati ma soddisfatti.' }
      ],
      b: 'Se le piste sono chiuse o i fiumi troppo alti: campi di lava di Leirhnjúkur, cratere di Víti a Krafla e Hverir. Niente F88: i guadi della Lindá sono troppo profondi per le auto a noleggio.',
      sap: [
        'Öskjuvatn è profondo 217 metri: è il secondo lago più profondo d\'Islanda, dopo Jökulsárlón.',
        'Il lago Öskjuvatn e il cratere di Víti sono nati con la grande eruzione di Askja del 1875.',
        'Il 10 luglio 1907 due scienziati tedeschi, Walter von Knebel e Max Rudloff, sparirono su Öskjuvatn con una piccola barca. Non furono mai ritrovati.',
        'La NASA portò ad Askja gli astronauti del programma Apollo per studiare un paesaggio simile alla Luna: il monumento di Húsavík ricorda 32 astronauti.',
        'L\'eruzione di Holuhraun è iniziata il 29 agosto 2014 ed è finita il 27 febbraio 2015: la lava copre più di 84 km², la colata più grande in Islanda dal 1783.',
        'L\'ultima eruzione di Askja risale all\'autunno del 1961.'
      ] },

    { d: '2027-09-05', art: 'canyon', t: 'Hverfjall, Dettifoss e Jökulsárgljúfur', base: 'Húnavellir', ll: [65.515, -20.040], drive: '~6h30', km: 400,
      rit: { h: '07:30', dove: 'Davanti all\'alloggio, bagagli in auto: giornata lunga' },
      stops: [
        { n: 'Cratere di Hverfjall', foto: 'hverfjall', c: 'vulcano', h: '07:40', ll: [65.605, -16.873], p: 'Si sale sul bordo del cratere, largo circa un chilometro, con la luce del mattino sul lago.', trek: { km: '~2 km', su: '~150 m', ore: '~1 h', diff: 'Media' } },
        { n: 'Grjótagjá', c: 'grotta', h: '08:50', ll: [65.626, -16.883], p: 'Una fenditura nella lava con dentro una pozza d\'acqua calda. Il bagno non è permesso: l\'acqua è troppo calda.' },
        { n: 'Hverir', foto: 'hverir', c: 'geotermia', h: '09:20', ll: [65.641, -16.809], p: 'Fumarole e pozze di fango bollente ai piedi del Námafjall. L\'aria sa decisamente di zolfo: si cammina solo sui sentieri.' },
        { n: 'Dettifoss, sponda est, e Hafragilsfoss', foto: 'dettifoss', c: 'cascata', h: '10:50', ll: [65.818, -16.375], p: 'La cascata più potente d\'Europa, dalla sponda meno frequentata e più vicina al salto, poi la vicina Hafragilsfoss. Attenzione agli spruzzi: le rocce sono scivolose.' },
        { n: 'Hljóðaklettar', foto: 'hljodaklettar', c: 'canyon', h: '12:35', ll: [65.952, -16.528], p: 'Le "rocce dell\'eco": basalto a spirali e colonne storte lungo il fiume. Pranzo al sacco.', trek: { km: '~3 km', su: 'leggero', ore: '~1h15', diff: 'Facile' } },
        { n: 'Crateri di Rauðhólar', c: 'vulcano', h: '13:50', ll: [65.968, -16.520], p: 'I crateri rossi in fondo al sentiero di Vesturdalur. Facoltativi: solo se siamo in orario.', s: 'check', why: 'facoltativo, dipende dall\'orario' },
        { n: 'Ásbyrgi', foto: 'asbyrgi', c: 'canyon', h: '14:40', ll: [66.008, -16.506], p: 'Il canyon a ferro di cavallo, visto dal sentiero che corre sopra le pareti. Da qui si riparte entro le 16.' },
        { n: 'Trasferimento a Húnavellir', c: 'auto', h: '16:00', ll: [65.515, -20.040], p: 'Quasi quattro ore di strada verso ovest, passando per Húsavík e Akureyri, per essere domani alle porte della pista di Kjölur. Arrivo verso le 20.', s: 'check', why: 'check-in entro le 21' }
      ],
      sap: [
        'Hverfjall è un cratere di cenere nato da un\'eruzione esplosiva circa 2.500 anni fa, ed è largo circa un chilometro.',
        'Nella grotta di Grjótagjá è stata girata una scena del Trono di Spade, quella di Jon Snow e Ygritte.',
        'Dettifoss è alta 44 metri e larga circa 100, con una portata media di 193 m³ al secondo.',
        'Dettifoss compare nella scena iniziale del film Prometheus di Ridley Scott, del 2012.',
        'Secondo la leggenda, Ásbyrgi è l\'impronta dello zoccolo di Sleipnir, il cavallo a otto zampe di Odino.'
      ] },

    { d: '2027-09-06', art: 'riolite', t: 'Kjölur, Hveravellir e Kerlingarfjöll', base: 'Kerlingarfjöll', ll: [64.682, -19.290], drive: '~2h40', km: 150,
      rit: { h: '08:30', dove: 'Davanti all\'alloggio, costume nello zaino' },
      stops: [
        { n: 'Blönduós', c: 'citta', h: '08:50', ll: [65.660, -20.283], p: 'Spesa per due giorni e pieno di carburante: negli Highlands non ci sono distributori né negozi fino a Hrauneyjar.' },
        { n: 'Pista di Kjölur', c: 'pista', h: '09:20', ll: [65.000, -19.500], p: 'Si attraversa l\'isola da nord a sud tra i ghiacciai Langjökull e Hofsjökull. Pista sterrata, senza guadi.', s: 'check', why: 'apertura della pista da controllare su umferdin.is' },
        { n: 'Hveravellir', foto: 'hveravellir', c: 'geotermia', h: '11:05', ll: [64.867, -19.556], p: 'Un\'oasi geotermica in mezzo al nulla: pozze azzurre, sorgenti che fischiano e la pozza naturale in cui faremo il bagno. Pranzo qui.' },
        { n: 'Hveradalir, Kerlingarfjöll', foto: 'kerlingarfjoll', c: 'geotermia', h: '14:00', ll: [64.636, -19.287], p: 'Montagne di riolite gialle e arancioni e una valle piena di vapori e sorgenti, con passerelle e sentieri.', trek: { km: '~4 km', su: '~200 m', ore: '~2h30', diff: 'Media' } },
        { n: 'Highland Baths', c: 'bagno', h: 'sera', ll: [64.682, -19.290], p: 'Per chi vuole, le vasche calde di Kerlingarfjöll a fine giornata.',
          opt: { id: 'highlandbaths', prezzo: 'da verificare, a carico di ciascuno', entro: 'Da prenotare online', alt: 'Chi non va: passeggiata al tramonto intorno al rifugio.' } }
      ],
      b: 'Notte in rifugio negli Highlands, a Kerlingarfjöll o a Hveravellir: ancora da definire.',
      sap: [
        'L\'outlaw Fjalla-Eyvindur e sua moglie Halla vissero per circa vent\'anni nascosti negli Highlands. A Hveravellir cuocevano il cibo in una sorgente che oggi si chiama Eyvindarhver.',
        'A Hveravellir c\'è un vecchio rifugio di pietra e torba costruito nel 1922.',
        'Kerling vuol dire "vecchia": il nome delle montagne viene da una roccia che ricorda una troll pietrificata.',
        'La riolite è una roccia vulcanica chiara: con zolfo e minerali si colora di giallo, arancio e rosa.'
      ] },

    { d: '2027-09-07', art: 'cascatais', t: 'Kerlingarfjöll, Gullfoss e Þjórsárdalur', base: 'Hella', ll: [63.836, -20.389], drive: '~4h30', km: 255,
      rit: { h: '07:45', dove: 'Davanti al rifugio, scarponi ai piedi' },
      stops: [
        { n: 'Trekking a Kerlingarfjöll', c: 'trekking', h: '08:00', ll: [64.636, -19.287], p: 'Una vera escursione tra i vapori e le cime colorate, con priorità alla valle di Hveradalir.', trek: { km: '~8 km', su: '~400 m', ore: '~3 h', diff: 'Media' } },
        { n: 'Gullfoss', foto: 'gullfoss', c: 'cascata', h: '12:15', ll: [64.326, -20.121], p: 'La "cascata d\'oro", che scende in due salti dentro una gola: l\'unica concessione al Sud classico. Pausa pranzo.' },
        { n: 'Hjálparfoss', c: 'cascata', h: '14:15', ll: [64.112, -19.851], p: 'Una doppia cascata tra colonne di basalto e campi di lava.' },
        { n: 'Gola di Gjáin', foto: 'gjain', c: 'natura', h: '15:05', ll: [64.153, -19.728], p: 'Una piccola gola verde con laghetti, cascatelle e lava, nella valle di Þjórsárdalur.' },
        { n: 'Háifoss e Granni', foto: 'haifoss', c: 'cascata', h: '16:15', ll: [64.207, -19.687], p: 'Háifoss salta per 122 metri in un canyon enorme, accanto alla sorella Granni. La strada ha un tratto sterrato ripido: si va piano.' }
      ],
      b: 'Se la notte negli Highlands sarà a Hveravellir, la mattina si parte prima: ci sono 40 minuti di pista in più fino a Kerlingarfjöll.',
      sap: [
        'Secondo la tradizione, se Gullfoss non è finita dentro una centrale elettrica il merito è anche di Sigríður Tómasdóttir, la figlia del proprietario, che a inizio Novecento si batté contro il progetto.',
        'Gullfoss scende in due salti, per un totale di circa 32 metri.',
        'Háifoss vuol dire "cascata alta": con i suoi 122 metri è tra le più alte d\'Islanda.'
      ] },

    { d: '2027-09-08', art: 'riolite', t: 'Una giornata intera a Landmannalaugar', base: 'Hella', ll: [63.836, -20.389], drive: '~3h30', km: 200,
      rit: { h: '07:30', dove: 'Davanti all\'alloggio, con pranzo al sacco e costume' },
      stops: [
        { n: 'Pista F208 da nord', c: 'pista', h: '07:30', ll: [64.090, -19.300], p: 'Strada 26 e pista F208 fino al parcheggio: nessun guado. Il fiume si attraversa solo a piedi, sulla passerella.', s: 'check', why: 'parcheggio di Landmannalaugar da prenotare: obbligatorio fra le 9 e le 16' },
        { n: 'Landmannalaugar', foto: 'landmannalaugar', c: 'trekking', h: '09:30', ll: [63.991, -19.061], p: 'Montagne a strisce rosa, verdi e gialle e colate di ossidiana: tutto il giorno per camminare con calma tra Laugahraun, Brennisteinsalda e Bláhnúkur.', trek: { km: '~12 km', su: '~600 m', ore: '~5 h', diff: 'Media' } },
        { n: 'Bagno nel fiume caldo', c: 'bagno', h: '15:30', ll: [63.990, -19.060], p: 'Si chiude con un bagno nel fiume caldo vicino al rifugio.' },
        { n: 'Cratere di Ljótipollur', c: 'vulcano', h: '17:00', ll: [64.025, -19.105], p: 'Un lago rosso e blu dentro un cratere, sulla via del ritorno. Solo se tempi e condizioni lo permettono.', s: 'check', why: 'facoltativo' },
        { n: 'Ultima cena a Hella', c: 'citta', h: 'sera', ll: [63.836, -20.389], p: 'Ultima cena tutti insieme e voto dei premi.' }
      ],
      sap: [
        'Da Landmannalaugar parte il Laugavegur, il trekking più famoso d\'Islanda: circa 55 km fino a Þórsmörk.',
        'Laugahraun è una colata di ossidiana, il vetro vulcanico nero che si forma quando la lava si raffredda in fretta.',
        'Brennisteinsalda vuol dire "onda di zolfo": i suoi fianchi fumano e sono macchiati di giallo.'
      ] },

    { d: '2027-09-09', art: 'rientro', t: 'Rientro', base: '', ll: [63.985, -22.605], drive: '~1h30', km: 130,
      stops: [
        { n: 'Partenza da Hella', c: 'auto', h: '06:30', ll: [63.836, -20.389], p: 'Sveglia alle 5:45 e colazione veloce.' },
        { n: 'Riconsegna delle auto e volo per Milano', c: 'volo', h: '08:00', ll: [63.985, -22.605], p: 'Auto riconsegnate a Keflavík e volo del mattino per Malpensa.', s: 'check', why: 'volo da prenotare' }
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
    {"k": "aldeyjarfoss", "day": 4, "n": "Aldeyjarfoss", "hook": "Una cascata tra le canne d'organo", "txt": "Il fiume Skjálfandafljót salta in una gola di colonne di basalto.", "w": 1024, "h": 683, "cr": {"a": "Markus Kammermann", "l": "Licenza Unsplash", "lu": "https://unsplash.com/license", "u": "https://unsplash.com/photos/cEUqD-NDtxc"}},
    {"k": "dimmuborgir", "day": 4, "n": "Dimmuborgir", "hook": "Le \"città oscure\" di lava", "txt": "Torri, archi e grotte nati da un lago di lava che si è svuotato.", "w": 1024, "h": 683, "cr": {"a": "Yves Alarie", "l": "Licenza Unsplash", "lu": "https://unsplash.com/license", "u": "https://unsplash.com/photos/-wM_Y4Og38o"}},
    {"k": "askja", "day": 5, "n": "Askja e il cratere di Víti", "hook": "Un lago color latte nel cratere", "txt": "Il cuore degli Highlands, dove si allenarono gli astronauti Apollo.", "w": 1024, "h": 576, "cr": {"a": "Areuland", "l": "CC BY 4.0", "lu": "https://creativecommons.org/licenses/by/4.0/", "u": "https://commons.wikimedia.org/wiki/File:Viti%20%28Askja%29.jpg"}},
    {"k": "dettifoss", "day": 6, "n": "Dettifoss", "hook": "La più potente d'Europa", "txt": "44 metri di salto e 193 m³ d'acqua al secondo, in media.", "w": 1024, "h": 679, "cr": {"a": "Jakub Hałun", "l": "CC BY 4.0", "lu": "https://creativecommons.org/licenses/by/4.0/", "u": "https://commons.wikimedia.org/wiki/File:Dettifoss%20Waterfall%2C%20Iceland%2C%2020240716%201514%201603.jpg"}},
    {"k": "hverfjall", "day": 6, "n": "Hverfjall", "hook": "Un cratere largo un chilometro", "txt": "Si cammina sul bordo di un vulcano nato 2.500 anni fa.", "w": 1024, "h": 576, "cr": {"a": "Jane Sakharova", "l": "Licenza Unsplash", "lu": "https://unsplash.com/license", "u": "https://unsplash.com/photos/IvFwQ8Iec9A"}},
    {"k": "hverir", "day": 6, "n": "Hverir", "hook": "Dove la terra bolle", "txt": "Fumarole e fango bollente ai piedi del Námafjall.", "w": 1024, "h": 768, "cr": {"a": "Mark Kuiper", "l": "Licenza Unsplash", "lu": "https://unsplash.com/license", "u": "https://unsplash.com/photos/ND9QcfK0Xis"}},
    {"k": "kerlingarfjoll", "day": 7, "n": "Kerlingarfjöll", "hook": "Montagne gialle e vapori", "txt": "La valle di Hveradalir, tra riolite e sorgenti calde.", "w": 1024, "h": 682, "cr": {"a": "Syrio", "l": "CC BY-SA 4.0", "lu": "https://creativecommons.org/licenses/by-sa/4.0/", "u": "https://commons.wikimedia.org/wiki/File:Hveradalir%2008.jpg"}},
    {"k": "haifoss", "day": 8, "n": "Háifoss", "hook": "La \"cascata alta\"", "txt": "122 metri di salto in un canyon enorme, accanto alla sorella Granni.", "w": 1024, "h": 768, "cr": {"a": "william wallace", "l": "Licenza Unsplash", "lu": "https://unsplash.com/license", "u": "https://unsplash.com/photos/aVy6-jq01hU"}},
    {"k": "gullfoss", "day": 8, "n": "Gullfoss", "hook": "La cascata d'oro", "txt": "Due salti dentro una gola, e spesso un arcobaleno.", "w": 1024, "h": 567, "cr": {"a": "Martti Salmi", "l": "Licenza Unsplash", "lu": "https://unsplash.com/license", "u": "https://unsplash.com/photos/ttooZZ1ttFg"}},
    {"k": "landmannalaugar", "day": 9, "n": "Landmannalaugar", "hook": "Montagne a strisce colorate", "txt": "Riolite rosa, verde e gialla e colate di ossidiana.", "w": 1024, "h": 768, "cr": {"a": "Chris 73", "l": "CC BY-SA 3.0", "lu": "https://creativecommons.org/licenses/by-sa/3.0/", "u": "https://commons.wikimedia.org/wiki/File:Landmannalaugar%20Iceland%202005%202.JPG"}}],

  missioni: [
    { s: 'La prima foto di gruppo in Islanda, sul bordo del cratere di Grábrók.', p: 'Dentro Víðgelmir, fotografa una stalattite di lava con la luce della tua torcia.' },
    { s: 'Foto di gruppo sul ponte del traghetto Baldur, con la baia alle spalle.', p: 'A Látrabjarg, fotografa l\'oceano dal punto più occidentale d\'Europa.' },
    { s: 'Foto di gruppo ai piedi di Dynjandi, dove arrivano gli spruzzi.', p: 'Una foto dalla vasca calda di Drangsnes, con il mare dietro di te.' },
    { s: 'Foto di gruppo davanti a una casa con il tetto d\'erba a Glaumbær.', p: 'Fotografa le colonne di basalto di Kálfshamarsvík dal basso.' },
    { s: 'Foto di gruppo davanti ad Aldeyjarfoss, tra le colonne di basalto.', p: 'Trova a Dimmuborgir una roccia che sembra una faccia, e fotografala.' },
    { s: 'Foto di gruppo davanti al cratere di Víti, con il lago color latte.', p: 'Fotografa le nostre due 4x4 dopo il primo guado.' },
    { s: 'Foto di gruppo sul bordo del cratere di Hverfjall, all\'alba.', p: 'Fai l\'eco a Hljóðaklettar e fotografa la roccia che ti ha risposto.' },
    { s: 'Foto di gruppo tra i vapori di Hveradalir.', p: 'Fotografa la pista di Kjölur senza nessuna auto in vista.' },
    { s: 'Foto di gruppo con Háifoss alle spalle.', p: 'Fotografa Háifoss e Granni nella stessa inquadratura.' },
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
  bingo: ['Pecore in mezzo alla strada', 'Cavallo islandese', 'Ponte a una corsia', 'Cartello "Lokað" (chiuso)', 'Arcobaleno', 'Chiesetta con il tetto rosso', 'Vapore che esce dal terreno', 'Qualcuno dice "takk"', 'Hot dog islandese mangiato', 'Guado attraversato in 4x4', 'Fuoristrada con le ruote giganti', 'Nome di posto impronunciabile', 'Uccello marino in volo', 'Qualcuno dice "wow" tre volte di fila', 'Pausa caffè con vista', 'Aurora boreale'],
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
    ['volo', 'Prenotare i voli', 'Wizz Air Milano Malpensa – Keflavík, 30 agosto e 9 settembre', 'gen'],
    ['auto', 'Prenotare i due fuoristrada 4x4', 'Ritiro e riconsegna a Keflavík, con assicurazione che copre i guadi', 'gen'],
    ['alloggi', 'Prenotare la notte negli Highlands', '6 settembre: Hveravellir o Kerlingarfjöll. Le altre 9 notti sono prenotate', 'gen'],
    ['baldur', 'Prenotare il traghetto Baldur con le auto', 'Martedì 31 agosto, corsa delle 11:00 Stykkishólmur – Brjánslækur', 'mar'],
    ['askja', 'Preparare la giornata ad Askja', 'Lezione sulla guida negli Highlands e sui guadi per i due autisti', 'lug'],
    ['vidgelmir', 'Prenotare la visita a Víðgelmir', 'Lunedì 30 agosto, primo pomeriggio', 'mar'],
    ['landmanna', 'Prenotare il parcheggio di Landmannalaugar', 'Mercoledì 8 settembre, appena aprono le prenotazioni', 'giu'],
    ['strade', 'Controllare l\'apertura delle piste', 'F905, F910, Kjölur (35), F208 su umferdin.is', 'ago']
  ],
  valigia: [
    ['giacca', 'Giacca impermeabile e antivento', 'Pioggia e vento possibili ogni giorno'],
    ['pile', 'Pile o piumino leggero', 'Fine agosto: tra 5 e 13 °C, meno negli Highlands'],
    ['scarponi', 'Scarponi da trekking', 'Lava, ghiaia e sentieri bagnati'],
    ['costume', 'Costume e asciugamano veloce', 'Hellulaug, Drangsnes, Grettislaug, Hveravellir, Landmannalaugar e altri'],
    ['sacco', 'Sacco a pelo', 'Forse per la notte in rifugio negli Highlands: lo confermiamo prima della partenza'],
    ['torcia', 'Frontale o torcia', 'Per le grotte e le prime notti buie'],
    ['mascherina', 'Mascherina per dormire', 'Ancora tante ore di luce'],
    ['patente', 'Patente e carta di credito', 'Per chi guida i fuoristrada'],
    ['power', 'Powerbank e cavo per l\'auto', 'Mappe offline: negli Highlands non c\'è campo']
  ],
  prenotazioni: [
    ['Volo Milano – Keflavík', 'Wizz Air, andata 30 ago alle 5:55 · ritorno 9 set in mattinata', 'check', 'da prenotare'],
    ['Due fuoristrada 4x4', 'Keflavík, 30 ago – 9 set', 'check', 'da prenotare'],
    ['Notte 1 · Stykkishólmur', 'lun 30 ago · Holiday Guesthouse', 'ok', 'confermata'],
    ['Notte 2 · Barðaströnd', 'mar 31 ago · casa Ægisholt, con vasca calda', 'ok', 'confermata'],
    ['Notte 3 · Borðeyri', 'mer 1 set · Tangahús Guesthouse', 'ok', 'confermata'],
    ['Notte 4 · Sauðárkrókur', 'gio 2 set · Grand-Inn Bar and Bed', 'ok', 'confermata'],
    ['Notti 5–6 · Mývatn', '3–4 set · Hlid Hostel', 'ok', 'confermata'],
    ['Notte 7 · Húnavellir', 'dom 5 set · Hunavellir Guesthouse', 'ok', 'confermata'],
    ['Notte 8 · Highlands', 'lun 6 set · Hveravellir o Kerlingarfjöll', 'check', 'da definire'],
    ['Notti 9–10 · Hella', '7–8 set · Arhus Cottages', 'ok', 'confermata'],
    ['Traghetto Baldur', 'mar 31 ago, corsa delle 11:00, con le auto', 'check', 'da prenotare'],
    ['Grotta di Víðgelmir', 'lun 30 ago', 'check', 'da prenotare'],
    ['Parcheggio di Landmannalaugar', 'mer 8 set', 'check', 'da prenotare']
  ],
  privacy: { mesi: 12 },
  guida: [
    'Limiti: 50 km/h in paese, 80 sullo sterrato, 90 sull\'asfalto. Non esiste un limite più alto, nemmeno sulla Ring Road. Gli autovelox sono frequenti.',
    'Fari accesi sempre, giorno e notte: è obbligatorio.',
    'Vietato guidare fuori dalle strade e dalle piste segnate: le multe sono altissime.',
    'Sulle piste F si va solo con un 4x4 e solo quando sono aperte. Ai guadi le due auto restano insieme: si controlla a piedi la profondità e si passa una macchina alla volta. Niente F88.',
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
