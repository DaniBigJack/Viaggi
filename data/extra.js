// Contenuti della vetrina scritti a mano (quelli che non arrivano dall'app dei viaggi).
// Si modificano qui: testi, contatti, viaggi senza programma giorno per giorno.

// ——— CONTATTI: da compilare prima di rendere pubblica la vetrina ———
// whatsapp: numero con prefisso, solo cifre (es. '393331234567'); instagram: nome del profilo senza @; email: indirizzo.
// Se un campo è vuoto, il pulsante non compare. Se sono tutti vuoti resta solo "Copia il messaggio".
window.CONTATTI = { whatsapp: '', instagram: '', email: '' };

// ——— Chi sono (prima persona, tono informale) ———
window.PROFILO = {
  nome: 'Daniele',
  citta: 'Palermo',
  // Paragrafi del "Chi sono": scritti da Claude partendo da quello che Daniele ha raccontato. Da rileggere.
  testo: [
    'Sono Daniele, vivo a Palermo e torno in Islanda ogni anno: è il posto del cuore.',
    'Progetto i viaggi che vorrei fare io: piccoli gruppi, auto a noleggio, poche città e tanta natura. Cascate, canyon, ghiacciai, piste sterrate e pozze calde, scelti uno per uno, regione per regione, tenendo solo quello che vale davvero la strada.',
    'Ho studiato turismo e ho lavorato in agenzia, ma i viaggi qui sotto nascono così: li disegno, li provo, li sistemo. E poi cerco compagni di strada.'
  ],
  numeri: [
    ['4', 'anni di fila in Islanda'],
    ['7', 'compagni di viaggio in Islanda a ottobre 2026'],
    ['3.200', 'km in dieci giorni, con due SUV 4x4'],
    ['8', 'persone al massimo per gruppo']
  ]
};

// ——— Viaggi senza programma nell'app ———
window.VIAGGI_EXTRA = [
  {
    id: 'lap27', titolo: 'Lapponia finlandese 2027', motto: 'husky, renne, aurora', start: '2027-03-06', end: '2027-03-12', paese: 'Finlandia',
    stato: 'aperto', tipo: 'Piccolo gruppo', persone: 8, auto: 0, ll: [66.50, 25.73], dove: 'Rovaniemi', cover: 'aurora', km: 0,
    giro: 'Rovaniemi e i boschi intorno, sul Circolo Polare Artico',
    formula: 'base unica in una villa nel bosco, senza guidare',
    slogan: ['Una settimana nel bosco innevato, sopra il Circolo Polare.', 'Niente auto da guidare: ci si sposta in taxi e si pensa solo a guardare il cielo.', 'Slitte, renne e notti buie a caccia di aurora.'],
    rewind: 'Sette giorni con base a Rovaniemi, in una villa nel bosco tutta per il gruppo: husky, renne, notti a caccia di aurora e il mare ghiacciato del Golfo di Botnia.',
    nuovo: 1,
    esperienze: [
      { k: 'slitta', n: 'Slitta con gli husky', p: 'Si parte sulla neve battuta del bosco, tirati da una muta di husky.', cr: ['Simon Smith', 'https://unsplash.com/photos/B4qBdlNIuS0'] },
      { k: 'renne', n: 'Le renne', p: 'Una fattoria di renne e un giro in slitta, al passo lento della Lapponia.', cr: ['shepherd', 'https://unsplash.com/photos/WpcjfHXOYoU'] },
      { k: 'bosco', n: 'Caccia all\'aurora', p: 'Una serata con chi conosce il cielo di qui, lontano dalle luci della città. L\'aurora non si può promettere: si va a cercarla.', cr: ['Dylan Shaw', 'https://unsplash.com/photos/Eidt4pzNYFU'] },
      { k: 'baita', n: 'La casa nel bosco', p: 'Una villa fuori città, solo per il gruppo: sauna, neve fuori dalla finestra e cene tutti insieme.', cr: ['Sam Williams', 'https://unsplash.com/photos/5q2Ei2uhKrw'] },
      { k: 'husky', n: 'Il rompighiaccio', p: 'Il Sampo nel Golfo di Botnia: si cammina sul mare ghiacciato. In definizione.', cr: ['Ugur Arpaci', 'https://unsplash.com/photos/_UjPlnYdSqU'] }
    ],
    crCover: ['Dylan Shaw', 'https://unsplash.com/photos/_qqeJzQN0N8'],
    note: 'Programma giorno per giorno in arrivo.'
  }
];

// ——— Viaggi già fatti ———
window.DIARIO = [
  {
    id: 'is26', titolo: 'Islanda, ottobre 2026', motto: 'il primo gruppo', start: '2026-10-01', end: '2026-10-10', paese: 'Islanda', ll: [64.15, -21.94], dove: 'Reykjavík',
    testo: 'Dieci giorni, sette compagni di viaggio, due SUV 4x4 e circa 3.200 km: la Ring Road e i Fiordi Occidentali, il quarto anno di fila in Islanda.',
    luoghi: [['Látrabjarg', 65.503, -24.530], ['Dynjandi', 65.733, -23.200], ['Snæfellsnes', 64.766, -23.627], ['Hraunfossar', 64.703, -20.977], ['Glymur', 64.383, -21.250], ['Reykjavík', 64.146, -21.942], ['Ring Road', 65.0, -16.5, 1]],
    foto: [['is27b', 'latrabjarg'], ['is27b', 'dynjandi'], ['is27b', 'kirkjufell']]
  }
];

// ——— Il quiz "Che viaggio fa per te?" ———
// Ogni risposta dà punti ai viaggi (id). Vince chi ne ha di più.
window.QUIZ = [
  { q: 'Fuori dal finestrino vorresti vedere…', art: 'benvenuto', a: [
    ['Neve, alberi e un cielo verde', { lap27: 3 }], ['Fiordi profondi e montagne a picco', { no27b: 3 }], ['Lava, ghiacciai e niente case per chilometri', { is27a: 2, is27b: 2 }], ['Acqua turchese che salta tra le cascate', { hr27: 3 }]] },
  { q: 'Che rapporto hai con il freddo?', art: 'iceberg', a: [
    ['Lo adoro, più ce n\'è meglio è', { lap27: 3, is27b: 1 }], ['Va bene, con il giusto piumino', { is27a: 2, is27b: 2, no27b: 2 }], ['Preferisco l\'estate, grazie', { hr27: 3 }]] },
  { q: 'Il trekking per te è…', art: 'preikestolen', a: [
    ['La parte migliore: datemi un sentiero lungo', { no27b: 3, is27a: 2 }], ['Bello, se in cima c\'è qualcosa che vale', { is27b: 2, no27b: 1, hr27: 1 }], ['Una passeggiata va bene, il resto lo guardo', { lap27: 2, hr27: 2 }]] },
  { q: 'In Islanda ci sei già stato?', art: 'cascatais', a: [
    ['Sì, e voglio andare dove non sono arrivato', { is27a: 4 }], ['No, ma è da anni che ci penso', { is27b: 4 }], ['No, e non è la mia priorità', { hr27: 1, no27b: 1, lap27: 1 }]] },
  { q: 'Quanto ti va di stare in macchina?', art: 'trollstigen', a: [
    ['Le strade panoramiche sono metà del viaggio', { no27b: 2, is27b: 2, is27a: 2 }], ['Il giusto, se le soste valgono', { hr27: 2, is27b: 1 }], ['Il meno possibile', { lap27: 3 }]] },
  { q: 'La sera, a fine giornata, sogni…', art: 'geotermia', a: [
    ['Una pozza calda all\'aperto', { is27a: 2, is27b: 2 }], ['Una sauna con vista sul lago', { no27b: 2, lap27: 2 }], ['Una cena all\'aperto con il gruppo', { hr27: 3 }], ['Uscire a guardare il cielo', { lap27: 2, is27b: 1 }]] }
];
