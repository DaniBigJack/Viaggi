// Elenco dei viaggi dell'app. Ogni viaggio ha la sua cartella in trips/ con trip.js (dati), mapdata.js (mappa) e img/ (foto).
// stato: 'attivo' (visibile a chi ha l'invito) | 'bozza' (lo vede solo l'organizzatore, mentre lo prepara)
// Il primo 'attivo' è quello che si apre con i vecchi link d'invito senza viaggio indicato.
window.VIAGGI = [
  { id: 'no27', dir: 'trips/norvegia-2027', titolo: 'Norway Expedition', date: '26 maggio – 5 giugno 2027', motto: 'fiordi, cascate, ghiacciai', foto: 'geir', stato: 'attivo', ll: [59.91, 10.75], dove: 'Oslo' },
  { id: 'hr27', dir: 'trips/croazia-2027', titolo: 'Croazia 2027', date: '22–29 giugno 2027', motto: 'laghi, cascate, canyon', foto: 'plit', stato: 'attivo', ll: [45.81, 15.98], dove: 'Zagabria' },
  { id: 'is27a', dir: 'trips/islanda-agosto-2027', titolo: 'Islanda Selvaggia 2027', date: '30 agosto – 9 settembre 2027', motto: 'fiordi, vulcani, highlands', foto: 'askja', stato: 'attivo', ll: [64.15, -21.94], dove: 'Reykjavík' },
  { id: 'is27b', dir: 'trips/islanda-settembre-2027', titolo: 'Islanda Ring Road 2027', date: '10–20 settembre 2027', motto: 'cascate, ghiacciai, aurora', foto: 'jokulsarlon', stato: 'attivo', ll: [64.15, -21.94], dove: 'Reykjavík' },
  { id: 'no27b', dir: 'trips/norvegia-settembre-2027', titolo: 'Norvegia Occidentale 2027', date: '24 settembre – 4 ottobre 2027', motto: 'fiordi, cascate, ghiacciai', foto: 'preik', stato: 'attivo', ll: [59.91, 10.75], dove: 'Oslo' },
  { id: 'al27', dir: 'trips/albania-2027', titolo: 'Albania del Sud 2027', date: '10–17 luglio 2027', motto: 'canyon, città di pietra, mare', foto: 'berat', stato: 'bozza', ll: [41.33, 19.82], dove: 'Tirana' }
];
