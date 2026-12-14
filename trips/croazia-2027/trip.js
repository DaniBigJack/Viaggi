// Dati del viaggio: Croazia 2027 (di gruppo, 22–29 giugno). BOZZA: la vede solo l'organizzatore.
// Programma, foto, quiz e giochi si aggiungono man mano; quello che non c'è ancora l'app lo nasconde.
// Stessa struttura di trips/norvegia-2027/trip.js.

window.TRIP = {
  id: 'hr27',
  versione: '0.1',
  titolo: 'Croazia 2027',
  motto: 'laghi, cascate, canyon',
  start: '2027-06-22',
  end: '2027-06-29',
  tz: 'Europe/Zagreb',
  paese: 'Croazia',
  lingua: 'croato',
  giro: '',
  valuta: { cod: 'EUR', simbolo: '€', nome: 'euro', cambio: 1 },
  viaggiatori: [
    { id: 'daniele', nome: 'Daniele', org: true }
  ],
  prossimi: [],
  categorie: { natura: 'Natura', cascata: 'Cascata', grotta: 'Grotta', canyon: 'Canyon', lago: 'Lago', citta: 'Città', volo: 'Volo', auto: 'Auto' },

  // Da completare insieme: per ora solo quello che è deciso (voli su Zagabria, tre notti a Skradin dal 23 al 25)
  days: [
    { d: '2027-06-22', art: 'arrivo', t: 'Arrivo a Zagabria', base: '', ll: [45.815, 15.982], drive: '—',
      stops: [{ n: 'Atterraggio a Zagabria', c: 'volo', ll: [45.743, 16.069], p: 'Volo da Palermo, poi ritiro delle due auto.', s: 'check', why: 'volo e orari da definire' }] },
    { d: '2027-06-23', t: 'Verso Skradin', base: 'Skradin', ll: [43.817, 15.922], drive: '—',
      stops: [{ n: 'Programma da definire', c: 'natura', ll: [43.817, 15.922], p: 'Prima delle tre notti a Skradin.', s: 'check', why: 'da definire' }] },
    { d: '2027-06-24', t: 'Da Skradin', base: 'Skradin', ll: [43.817, 15.922], drive: '—',
      stops: [{ n: 'Programma da definire', c: 'natura', ll: [43.817, 15.922], p: '', s: 'check', why: 'da definire' }] },
    { d: '2027-06-25', t: 'Da Skradin', base: 'Skradin', ll: [43.817, 15.922], drive: '—',
      stops: [{ n: 'Programma da definire', c: 'natura', ll: [43.817, 15.922], p: '', s: 'check', why: 'da definire' }] },
    { d: '2027-06-26', t: 'Da definire', base: '', ll: [44.88, 15.62], drive: '—',
      stops: [{ n: 'Programma da definire', c: 'natura', ll: [44.88, 15.62], p: '', s: 'check', why: 'da definire' }] },
    { d: '2027-06-27', t: 'Da definire', base: '', ll: [45.12, 15.59], drive: '—',
      stops: [{ n: 'Programma da definire', c: 'natura', ll: [45.12, 15.59], p: '', s: 'check', why: 'da definire' }] },
    { d: '2027-06-28', t: 'Da definire', base: '', ll: [45.815, 15.982], drive: '—',
      stops: [{ n: 'Programma da definire', c: 'citta', ll: [45.815, 15.982], p: 'Prevista una giornata intera a Zagabria: giorno da scegliere.', s: 'check', why: 'da definire' }] },
    { d: '2027-06-29', t: 'Rientro', base: '', ll: [45.815, 15.982], drive: '—',
      stops: [{ n: 'Volo di rientro da Zagabria', c: 'volo', ll: [45.743, 16.069], p: '', s: 'check', why: 'volo e orari da definire' }] }
  ],

  // Idee già in lista per il programma (da collocare nei giorni)
  idee: ['Parco nazionale dei laghi di Plitvice', 'Parco nazionale della Krka', 'Grotta Vranjača', 'Nutjak', 'Rastoke', 'Veliko Vrilo', 'Berberov Buk', 'Vražji Prolaz e Zeleni Vir', 'Kamačnik', 'Canyon della Zrmanja (alternativa)'],

  todo: [
    ['biglietti', 'Biglietti d\'ingresso e servizi', 'Da completare più avanti', ''],
    ['programma', 'Programma giorno per giorno', 'Collocare le tappe nei giorni', ''],
    ['partecipanti', 'Completare il gruppo', '', '']
  ],
  prenotazioni: [
    ['Appartamenti', 'Esclusivi per il gruppo, tre notti a Skradin', 'check', 'in corso'],
    ['Auto', 'Due auto', 'check', 'da confermare'],
    ['Biglietti d\'ingresso', 'Parchi e grotte', 'check', 'più avanti']
  ],
  valigia: [],
  privacy: { mesi: 12 },
  // Fonte: HAKOM (hakom.hr) e Ambasciata d'Italia a Zagabria (ambzagabria.esteri.it), dicembre 2026
  emergenze: [['112', 'Numero unico di emergenza'], ['192', 'Polizia'], ['194', 'Ambulanza'], ['193', 'Vigili del fuoco'], ['1987', 'Soccorso stradale (HAK)']],
  ambasciata: { n: 'Ambasciata d\'Italia a Zagabria', ind: 'Radnička cesta 50, 10000 Zagabria', tel: '+385 1 4846 386' }
};
