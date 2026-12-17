// Elenco dei viaggi dell'app. Ogni viaggio ha la sua cartella in trips/ con trip.js (dati), mapdata.js (mappa) e img/ (foto).
// stato: 'attivo' (visibile a chi ha l'invito) | 'bozza' (lo vede solo l'organizzatore, mentre lo prepara)
// Il primo 'attivo' è quello che si apre con i vecchi link d'invito senza viaggio indicato.
window.VIAGGI = [
  { id: 'no27', dir: 'trips/norvegia-2027', titolo: 'Norvegia 2027', date: '26 maggio – 5 giugno 2027', motto: 'fiordi, cascate, ghiacciai', foto: 'geir', stato: 'attivo' },
  { id: 'hr27', dir: 'trips/croazia-2027', titolo: 'Croazia 2027', date: '22–29 giugno 2027', motto: 'laghi, cascate, canyon', foto: 'plit', stato: 'attivo' },
  { id: 'is27a', dir: 'trips/islanda-agosto-2027', titolo: 'Islanda Selvaggia 2027', date: '30 agosto – 8 settembre 2027', motto: 'fiordi, vulcani, highlands', foto: 'askja', stato: 'bozza' },
  { id: 'is27b', dir: 'trips/islanda-settembre-2027', titolo: 'Islanda Ring Road 2027', date: '9–18 settembre 2027', motto: 'cascate, ghiacciai, aurora', foto: 'jokulsarlon', stato: 'bozza' }
];
