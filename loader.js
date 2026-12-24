// Tema chiaro / scuro: "auto" segue il telefono; la scelta resta su questo dispositivo. Si applica subito, prima che la pagina si veda.
(function () {
  const set = t => { const r = document.documentElement; if (t === 'chiaro') r.dataset.theme = 'light'; else if (t === 'scuro') r.dataset.theme = 'dark'; else delete r.dataset.theme; };
  let t = null; try { t = localStorage.getItem('tema'); } catch (e) {}
  set(t);
  window.temaSet = v => { try { v === 'auto' ? localStorage.removeItem('tema') : localStorage.setItem('tema', v); } catch (e) {} set(v); };
  window.temaGet = () => { try { return localStorage.getItem('tema') || 'auto'; } catch (e) { return 'auto'; } };
})();
// Sceglie quale viaggio aprire e carica i suoi file prima del resto dell'app.
// Ordine: ?v=ID nel link → vecchio link d'invito (?k= senza viaggio) → ultimo viaggio aperto su questo telefono
// → l'unico viaggio in cui si è entrati. Se c'è da scegliere (o con ?viaggi) si apre l'elenco "I miei viaggi".
(function () {
  const L = window.VIAGGI || [], q = new URLSearchParams(location.search);
  const ls = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const w = s => document.write('<script src="' + s + '"><\/script>');
  // Modalità ospite (?ospite): si gira in tutti i viaggi su una copia locale. Vale finché resta aperta la scheda.
  const ss = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) { return null; } };
  if (q.has('ospite')) ss('ospite', '1');
  if (q.has('esci')) ss('ospite', null);
  const guest = window.OSPITE = ss('ospite') === '1';
  ['ospite', 'esci'].forEach(k => q.delete(k));
  if (guest) {
    const pub = L.filter(x => x.stato === 'attivo');
    let g = pub.find(x => x.id === q.get('v'));
    if (!g) { window.HUB = true; history.replaceState(null, '', location.pathname + location.hash); w('hub.js'); return; }
    window.VIAGGIO = g;
    q.set('v', g.id); history.replaceState(null, '', location.pathname + '?' + q.toString() + location.hash);
    [g.dir + '/trip.js', 'config.js', 'art.js', g.dir + '/mapdata.js', 'store.js', 'siti.js', 'app.js', 'esperimenti.js', 'animali.js'].forEach(w);
    return;
  }
  const find = id => L.find(v => v.id === id);
  const org = ls('org-device') === '1';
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
  [v.dir + '/trip.js', 'config.js', 'vendor/firebase.js', 'art.js', v.dir + '/mapdata.js', 'store.js', 'siti.js', 'app.js', 'esperimenti.js', 'animali.js'].forEach(w);
})();
