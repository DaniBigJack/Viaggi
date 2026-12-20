// "I miei viaggi": l'elenco dei viaggi di questo telefono. Si vede solo quando c'è da scegliere.
(function () {
  const L = window.VIAGGI || [];
  const ls = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const org = ls('org-device') === '1';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const guest = !!window.OSPITE;
  const mine = guest ? L.filter(v => v.stato === 'attivo') : L.filter(v => (v.stato !== 'bozza' || org) && (org || ls('invito:' + v.id)));
  const last = ls('viaggio-attivo');
  document.title = guest ? 'Prova l\'app dei viaggi' : 'I miei viaggi';
  ['header', 'main', 'nav.tabs'].forEach(s => { const e = document.querySelector(s); if (e) { e.hidden = true; e.style.display = 'none'; } });
  const card = v => `<a class="hubc" href="?v=${encodeURIComponent(v.id)}">${v.foto ? `<img src="${esc(v.dir)}/img/${esc(v.foto)}.jpg" alt="" loading="lazy">` : '<span class="ph" aria-hidden="true"></span>'}
    <span class="tx"><b>${esc(v.titolo)}</b><small>${esc(v.date)}</small><span class="hand">${esc(v.motto)}</span>${v.stato === 'bozza' ? '<span class="tag check">bozza: la vedi solo tu</span>' : ''}${!guest && v.id === last ? '<span class="tag ok">ultimo aperto</span>' : ''}</span></a>`;
  const first = L.find(v => v.stato === 'attivo');
  const box = document.createElement('div'); box.className = 'hub';
  // Sfondo: trailer di foto (il globo con le rotte è nel pannello di benvenuto di ogni viaggio)
  document.body.classList.add('hubdark');
  box.innerHTML = `<div class="hubtop"><header class="hubh"><img class="logo" src="logo.png" alt="" width="34" height="34"><h1>${guest ? 'Prova l\'app' : 'I miei viaggi'}</h1></header><p class="hubtag">Il mondo è grande. Cominciamo da qui.</p><p class="hubcap" aria-hidden="true"></p></div>
  <div class="hubin">${guest ? '<p class="guestintro">Sei <b>ospite</b>: puoi girare in tutti i viaggi, giocare, aggiungere spese e foto di prova. Quello che fai resta su questo telefono e non arriva mai al viaggio vero. Scegli un viaggio:</p>' : ''}${mine.length ? mine.map(card).join('') : `<p class="mute">Qui compaiono i viaggi in cui sei entrato. Per entrare in un viaggio apri il link d'invito che ti ha mandato l'organizzatore.</p>`}
  ${guest ? '<p class="small mute" style="margin-top:28px"><a href="?esci">Esci dalla modalità ospite</a></p>' : ''}${!org && !guest && first ? `<p class="small mute" style="margin-top:28px">Sei l'organizzatore? <a href="?v=${first.id}#info">Apri un viaggio</a> e accedi con Google: da quel momento qui vedi tutti i viaggi.</p>` : ''}</div>`;
  box.querySelector('.hubin').insertAdjacentHTML('beforeend', '<p class="hubver">App <span data-appver>—</span> · <button type="button" class="lnk" data-agg>Controlla aggiornamenti</button></p>');
  document.body.prepend(box);
  const top = box.querySelector('.hubtop');   // quando le schede scorrono sotto il titolo fisso, dietro al titolo compare una fascia scura
  addEventListener('scroll', () => top.classList.toggle('su', scrollY > 6), { passive: true });
  const bg = document.createElement('div'); bg.className = 'hubbg'; bg.setAttribute('aria-hidden', 'true'); document.body.prepend(bg);
  const avvia = () => window.hubSfondo && window.hubSfondo(bg, mine, 'trailer');
  if (window.hubSfondo) avvia(); else { const sc = document.createElement('script'); sc.src = 'hub-sfondo.js'; sc.onload = avvia; document.head.appendChild(sc); }
  // Aprendo un viaggio dall'elenco, l'app mostra il pannello di benvenuto
  box.addEventListener('click', e => { const a = e.target.closest('.hubc'); if (a) try { sessionStorage.setItem('apri-viaggio', new URLSearchParams(a.getAttribute('href').slice(1)).get('v')); } catch (x) {} });
})();
