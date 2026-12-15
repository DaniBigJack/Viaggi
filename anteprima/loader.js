// Sceglie quale viaggio aprire e carica i suoi file prima del resto dell'app.
// Ordine: ?v=ID nel link → vecchio link d'invito (?k= senza viaggio) → ultimo viaggio aperto su questo telefono
// → l'unico viaggio in cui si è entrati. Se c'è da scegliere (o con ?viaggi) si apre l'elenco "I miei viaggi".
(function () {
  const L = window.VIAGGI || [], q = new URLSearchParams(location.search);
  const ls = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const find = id => L.find(v => v.id === id);
  const org = ls('org-device') === '1';
  const w = s => document.write('<script src="' + s + '"><\/script>');
  const visible = v => v && (v.stato !== 'bozza' || org);
  const joined = L.filter(v => visible(v) && (ls('invito:' + v.id) || org));
  let v = find(q.get('v'));
  if (!v && q.get('k')) v = L.find(x => x.stato === 'attivo');
  // Telefono dell'organizzatore: aprendo l'app (senza un viaggio nel link) si parte sempre dall'elenco dei viaggi
  if (!v && org && !q.get('k')) { window.HUB = true; w('hub.js'); return; }
  if (!v && !q.has('viaggi')) { const last = find(ls('viaggio-attivo')); v = visible(last) ? last : joined.length === 1 ? joined[0] : null; }
  if (!v && !q.has('viaggi') && !joined.length) v = L.find(x => x.stato === 'attivo');   // nessun viaggio noto: come prima, si apre quello in corso
  if (!v) { window.HUB = true; w('hub.js'); return; }
  window.VIAGGIO = v;
  try { localStorage.setItem('viaggio-attivo', v.id); } catch (e) {}
  if (q.get('v') !== v.id) { q.set('v', v.id); history.replaceState(null, '', location.pathname + '?' + q.toString() + location.hash); }
  [v.dir + '/trip.js', 'config.js', 'vendor/firebase.js', 'art.js', v.dir + '/mapdata.js', 'store.js', 'app.js'].forEach(w);
})();
