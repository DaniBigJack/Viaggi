// Registra il service worker e mostra "Nuova versione disponibile" quando c'è un aggiornamento.
(function () {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!refreshing) { refreshing = true; location.reload(); } });
  function banner(w) {
    if (document.getElementById('upd')) return;
    const d = document.createElement('div');
    d.id = 'upd'; d.className = 'upd'; d.setAttribute('role', 'status');
    d.innerHTML = '<span>Nuova versione dell\'app disponibile</span><button type="button">Aggiorna</button>';
    d.querySelector('button').onclick = () => { d.querySelector('button').disabled = true; w.postMessage('aggiorna'); };
    document.body.appendChild(d);
  }
  // Tocco su una notifica con l'app già aperta: si va alla pagina indicata
  navigator.serviceWorker.addEventListener('message', e => {
    const u = e.data && e.data.apri; if (!u) return;
    try { const x = new URL(u); if (x.origin !== location.origin) return; if (x.search && x.search !== location.search) location.href = x.href; else location.hash = x.hash || '#oggi'; } catch (_) {}
  });
  addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').then(reg => {
      const watch = w => w && w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) banner(w); });
      if (reg.waiting && navigator.serviceWorker.controller) banner(reg.waiting);
      reg.addEventListener('updatefound', () => watch(reg.installing));
      // Controlla gli aggiornamenti quando l'app torna in primo piano
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
    }).catch(e => console.warn('sw', e));
  });
})();
