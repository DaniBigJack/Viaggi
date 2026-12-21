// I viaggi di Daniele — vetrina pubblica. Nessun framework: dati in data/*.js, interfaccia qui.
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ls = { get(k, d) { try { const v = localStorage.getItem('vetrina:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('vetrina:' + k, JSON.stringify(v)); } catch (e) {} } };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const art = k => { try { return window.ART ? window.ART.card(k) : ''; } catch (e) { return ''; } };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const nf = n => n.toLocaleString('it-IT');

  // ——— dati ———
  const TRIPS = [...(window.VIAGGI_EXTRA || []), ...(window.VIAGGI_DATA || [])].sort((a, b) => a.start.localeCompare(b.start));
  const DIARIO = window.DIARIO || [];
  const ALL = [...DIARIO.map(d => ({ ...d, done: 1 })), ...TRIPS];
  const byId = id => ALL.find(t => t.id === id);
  const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
  const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const today = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
  const ndays = t => Math.round((pd(t.end) - pd(t.start)) / 864e5) + 1;
  function quando(t) {
    const a = pd(t.start), b = pd(t.end);
    return a.getMonth() === b.getMonth() ? `${a.getDate()}–${b.getDate()} ${MESI[b.getMonth()]} ${b.getFullYear()}` : `${a.getDate()} ${MESI[a.getMonth()]} – ${b.getDate()} ${MESI[b.getMonth()]} ${b.getFullYear()}`;
  }
  const imgOf = (t, k) => `img/foto/${t.id}/${k}.jpg`;
  const coverOf = t => t.done ? imgOf({ id: t.foto[0][0] }, t.foto[0][1]) : imgOf(t, t.cover);
  const short = t => t.titolo.replace(/ 20\d\d$/, '');
  const CAT = { cascata: ['cascate', 'cascata'], ghiacciaio: ['ghiacciai', 'ghiacciaio'], canyon: ['canyon', 'canyon'], bagno: ['bagni caldi', 'bagno caldo'], grotta: ['grotte', 'grotta'], vulcano: ['vulcani', 'vulcano'], fiordo: ['fiordi', 'fiordo'], fauna: ['incontri con animali', 'animali'], lago: ['laghi', 'lago'] };
  const CATN = { cascata: 'cascata', ghiacciaio: 'ghiacciaio', canyon: 'canyon', bagno: 'bagno caldo', grotta: 'grotta', vulcano: 'vulcano', trekking: 'trekking', fauna: 'animali', spiaggia: 'spiaggia', scogliera: 'scogliera', storia: 'storia', citta: 'città', natura: 'natura', faro: 'faro', geotermia: 'geotermia', traghetto: 'traghetto', strada: 'strada panoramica', fiordo: 'fiordo', lago: 'lago', sauna: 'sauna', volo: 'volo', auto: 'auto' };
  function tags(t) {
    const c = t.cats || {}, m = pd(t.start).getMonth(), out = [];
    if ((c.cascata || 0) >= 3) out.push('cascate');
    if (c.ghiacciaio) out.push('ghiacciai');
    if ((t.treks || []).length >= 3) out.push('trekking');
    if (/aurora/.test(t.motto) || t.id === 'lap27') out.push('aurora');
    if (m >= 5 && m <= 7) out.push('estate');
    if (t.auto === 0) out.push('senza guidare');
    if (t.id === 'is27a') out.push('per chi c\'è già stato');
    return out;
  }

  // ——— intestazione ———
  const top = $('#top');
  addEventListener('scroll', () => top.classList.toggle('solid', scrollY > 40), { passive: true });
  document.addEventListener('click', e => {
    const s = e.target.closest('[data-scroll]'); if (s) { e.preventDefault(); closeAll(); const el = document.getElementById(s.dataset.scroll); el && el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); return; }
    const g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); const to = g.dataset.go; if (to !== 'home') location.hash = to; else if (location.hash.length > 1) location.hash = ''; else scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); return; }
    const v = e.target.closest('[data-trip]'); if (v) { e.preventDefault(); location.hash = 'viaggio-' + v.dataset.trip; return; }
    const i = e.target.closest('[data-interesse]'); if (i) { e.preventDefault(); openSheet(i.dataset.interesse); }
  });

  // ——— hero: trailer di foto ———
  const SLIDES = [['kirk', 'Kirkjufell, Islanda', 'Joshua Earle'], ['geir', 'Geirangerfjord, Norvegia', 'Sven'], ['plit', 'Laghi di Plitvice, Croazia', 'Mike Swigunski'], ['aur', 'Aurora boreale', 'Jonatan Pie'], ['preik', 'Preikestolen, Norvegia', 'Karoline Vargdal'], ['jok', 'Jökulsárlón, Islanda', 'Vincent Croos'], ['krka', 'Cascate del Krka, Croazia', 'Christian Thöni'], ['dynj', 'Dynjandi, Islanda', 'Kristina Delp'], ['troll', 'Trollstigen, Norvegia', 'Freysteinn G. Jonsson'], ['landm', 'Landmannalaugar, Islanda', 'Joshua Sortino'], ['selja', 'Seljalandsfoss, Islanda', 'Robert Lukeman'], ['zag', 'Zagabria, Croazia', 'martin bennie'], ['skoga', 'Skógafoss, Islanda', 'Lukas Tennie'], ['lofo', 'Lofoten, Norvegia', 'Benoît Deschasaux'], ['puff', 'Pulcinelle di mare, Islanda', 'Jonatan Pie'], ['cave', 'Grotta di ghiaccio, Islanda', 'Davide Cantelli'], ['sand', 'Spiaggia nera, Islanda', 'David Becker']];
  {
    const L = $$('.trailer .tl'), cap = $('#cap'); let cur = 0, i = 0;
    const src = k => `img/sfondi/${k}-${innerWidth / innerHeight < 0.8 ? 'p' : 'l'}.webp`;
    const show = n => {
      const [k, name, cr] = SLIDES[n % SLIDES.length], im = new Image();
      im.onload = () => {
        const el = L[cur ^ 1]; el.style.backgroundImage = `url("${src(k)}")`; el.classList.remove('on', 'z2'); void el.offsetWidth;
        el.classList.add('on'); if (n % 2) el.classList.add('z2'); L[cur].classList.remove('on'); cur ^= 1;
        cap.innerHTML = `<b>${esc(name)}</b>Foto: ${esc(cr)} / Unsplash`;
        new Image().src = src(SLIDES[(n + 1) % SLIDES.length][0]);
      };
      im.src = src(k);
    };
    show(0);
    setInterval(() => { if (!document.hidden && scrollY < innerHeight && $('#trip').hidden) show(++i); }, calm ? 9000 : 6000);
    $('#crediti').textContent = 'Foto: Unsplash (autori indicati sotto ogni immagine) e Wikimedia Commons. Illustrazioni e simbolo: I viaggi di Daniele.';
  }
  // prossima partenza
  {
    const nx = TRIPS.find(t => pd(t.start) >= today());
    if (nx) {
      const g = Math.round((pd(nx.start) - today()) / 864e5), el = $('#next');
      el.innerHTML = `<span class="pulse"></span>Prossima partenza: <b>${esc(short(nx))}</b> tra <i>${g}</i> giorni`;
      el.setAttribute('role', 'button'); el.tabIndex = 0; el.dataset.trip = nx.id;
    }
  }

  // ——— mappamondo ———
  const CITTA = [['Torino', 45.07, 7.69], ['Milano', 45.46, 9.19], ['Bergamo', 45.70, 9.67], ['Venezia', 45.44, 12.33], ['Verona', 45.44, 10.99], ['Bologna', 44.49, 11.34], ['Pisa', 43.72, 10.40], ['Firenze', 43.77, 11.25], ['Roma', 41.90, 12.50], ['Napoli', 40.85, 14.27], ['Bari', 41.12, 16.87], ['Brindisi', 40.63, 17.94], ['Lamezia Terme', 38.96, 16.31], ['Palermo', 38.12, 13.36], ['Catania', 37.50, 15.09], ['Cagliari', 39.22, 9.12], ['Olbia', 40.92, 9.50]];
  const PAESI = {}; TRIPS.forEach(t => { (PAESI[t.paese] = PAESI[t.paese] || { key: t.paese, name: t.paese === 'Finlandia' ? 'Lapponia' : t.paese, ll: t.ll, dove: t.dove, trips: [] }).trips.push(t); });
  const DEST = Object.values(PAESI);
  let globe = null;
  {
    const sel = $('#citta'), mine = ls.get('citta', 'Palermo');
    sel.innerHTML = CITTA.map(c => `<option${c[0] === mine ? ' selected' : ''}>${esc(c[0])}</option>`).join('');
    const box = $('#dest');
    const list = () => {
      box.innerHTML = DEST.map(d => `<button type="button" data-dest="${esc(d.key)}"><span class="dot"></span><span><b>${esc(d.name)}</b><small>${d.trips.map(t => esc(short(t) === t.paese ? quando(t) : short(t).replace(t.paese, '').trim())).join(' · ')} · arrivo a ${esc(d.dove)}</small></span><span class="km">${globe ? nf(globe.km(d.ll)) : '—'} km</span></button>`).join('');
    };
    const cv = $('#globe');
    if (cv.getContext) {
      globe = window.Globe(cv, { dests: DEST.map(d => ({ key: d.key, name: d.name, ll: d.ll, left: d.key === 'Norvegia' })), onPick: k => pickDest(k), onDrag: () => { $('#ghint').style.opacity = 0; } });
      const c = CITTA.find(x => x[0] === mine) || CITTA[13]; globe.setFrom([c[1], c[2]]);
    }
    list();
    sel.addEventListener('change', () => { const c = CITTA.find(x => x[0] === sel.value); ls.set('citta', sel.value); globe && globe.setFrom([c[1], c[2]]); list(); });
    function pickDest(k) {
      $$('#dest button').forEach(b => b.classList.toggle('on', b.dataset.dest === k));
      globe && globe.spinTo(k);
      const d = PAESI[k]; if (d && d.trips.length === 1) setTimeout(() => location.hash = 'viaggio-' + d.trips[0].id, calm ? 0 : 900);
      else { const b = $(`#dest button[data-dest="${CSS.escape(k)}"]`); b && b.focus(); offerTrips(d); }
    }
    function offerTrips(d) {   // più viaggi nello stesso paese: si sceglie qui
      const b = $(`#dest button[data-dest="${CSS.escape(d.key)}"]`); if (!b || b.nextElementSibling?.classList.contains('pickr')) return;
      $$('.pickr').forEach(x => x.remove());
      b.insertAdjacentHTML('afterend', `<div class="pickr row">${d.trips.map(t => `<button class="btn sec sm" type="button" data-trip="${esc(t.id)}">${esc(short(t))}</button>`).join('')}</div>`);
    }
    box.addEventListener('click', e => { const b = e.target.closest('[data-dest]'); if (b) pickDest(b.dataset.dest); });
    $('#portami').addEventListener('click', () => {
      const open = TRIPS.filter(t => t.stato === 'aperto'), t = open[Math.floor(Math.random() * open.length)];
      $('#portami').disabled = true;
      if (!globe) { location.hash = 'viaggio-' + t.id; return; }
      globe.spinWild(t.paese, () => { $('#portami').disabled = false; $$('#dest button').forEach(b => b.classList.toggle('on', b.dataset.dest === t.paese)); setTimeout(() => location.hash = 'viaggio-' + t.id, calm ? 0 : 500); });
    });
  }

  // ——— schede dei viaggi ———
  function cardHTML(t) {
    const st = t.done ? '<span class="tag done">già fatto</span>' : t.stato === 'esplorazione' ? '<span class="tag ex">esplorazione</span>' : '<span class="tag">raccolgo adesioni</span>';
    const nuovo = t.nuovo ? '<span class="tag ex">nuovo</span>' : '';
    const facts = [[ndays(t), 'giorni'], t.km ? [nf(t.km), 'km'] : null, t.stato === 'esplorazione' ? ['in 2', 'a provarlo'] : t.persone ? ['max ' + t.persone, 'persone'] : null].filter(Boolean);
    return `<button type="button" class="card" data-trip="${esc(t.id)}" data-tags="${esc(tags(t).join('|'))}">
      <div class="ph"><img src="${esc(coverOf(t))}" alt="" loading="lazy"><div class="tags">${st}${nuovo}</div><div class="over"><h3>${esc(short(t))}</h3><p class="hand">${esc(t.motto)}</p></div></div>
      <div class="body"><span class="when">${esc(quando(t))}</span><span class="cf">${facts.map(f => `<span><b>${esc(f[0])}</b> ${esc(f[1])}</span>`).join('')}</span><span class="small mute">${esc(t.giro || '')}</span><span class="go">Apri il viaggio →</span></div></button>`;
  }
  {
    $('#cards').innerHTML = TRIPS.map(cardHTML).join('');
    const F = ['tutti', 'cascate', 'ghiacciai', 'trekking', 'aurora', 'estate', 'senza guidare', 'per chi c\'è già stato'];
    const fb = $('#filtri');
    fb.innerHTML = F.map((f, i) => `<button type="button" aria-pressed="${i === 0}" data-f="${esc(f)}">${esc(f[0].toUpperCase() + f.slice(1))}</button>`).join('');
    fb.addEventListener('click', e => {
      const b = e.target.closest('[data-f]'); if (!b) return;
      $$('button', fb).forEach(x => x.setAttribute('aria-pressed', x === b));
      $$('#cards .card').forEach(c => c.classList.toggle('hide', b.dataset.f !== 'tutti' && !c.dataset.tags.split('|').includes(b.dataset.f)));
    });
    // inclinazione leggera delle schede sotto il mouse
    if (!calm && matchMedia('(hover:hover)').matches) $('#cards').addEventListener('pointermove', e => {
      const c = e.target.closest('.card'); if (!c) return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `translateY(-4px) perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
    });
    $('#cards').addEventListener('pointerout', e => { const c = e.target.closest('.card'); if (c && !c.contains(e.relatedTarget)) c.style.transform = ''; });
  }

  // ——— linea del tempo ———
  {
    const A = new Date(2026, 9, 1), B = new Date(2028, 0, 1), PX = innerWidth < 700 ? 150 : 200;
    const mesi = []; for (let d = new Date(A); d < B; d.setMonth(d.getMonth() + 1)) mesi.push(new Date(d));
    const x = d => { const m = (d.getFullYear() - A.getFullYear()) * 12 + d.getMonth() - A.getMonth(); const dim = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); return (m + (d.getDate() - 1) / dim) * PX; };
    const tl = $('#tline'); tl.style.width = mesi.length * PX + 'px';
    let lane = 0, lastX = -1e9;
    const items = ALL.map(t => {
      const a = x(pd(t.start)), b = x(pd(t.end)) + PX / 30; if (a - lastX < 210) lane ^= 1; else lane = 0; lastX = a;
      const cls = t.done ? 'done' : t.stato === 'esplorazione' ? 'ex' : '';
      return `<button type="button" class="bar ${cls}" data-trip="${esc(t.id)}" style="left:${a}px;width:${Math.max(10, b - a)}px" aria-label="${esc(t.titolo)}"></button>
        <button type="button" class="lab ${lane ? 'dn' : 'up'}" data-trip="${esc(t.id)}" style="left:${Math.max(0, a - 10)}px"><b>${esc(short(t))}</b><small>${esc(quando(t))}</small></button>`;
    }).join('');
    const td = x(today());
    tl.innerHTML = mesi.map((m, i) => `<div class="m" style="left:${i * PX}px"><span>${MESI[m.getMonth()]}${m.getMonth() === 0 || i === 0 ? `<i>${m.getFullYear()}</i>` : ''}</span></div>`).join('') + '<div class="axis"></div>' + (td > 0 && td < mesi.length * PX ? `<div class="today" style="left:${td}px"><span>oggi</span></div>` : '') + items;
    const wrap = $('#tlwrap');
    requestAnimationFrame(() => { wrap.scrollLeft = Math.max(0, td - 60); });
    document.addEventListener('click', e => { const b = e.target.closest('[data-tl]'); if (b) wrap.scrollBy({ left: +b.dataset.tl * PX * 2, behavior: calm ? 'auto' : 'smooth' }); });
  }

  // ——— fascia del quiz, regole, saghe, chi sono ———
  $('#qart').innerHTML = art('benvenuto');
  { const r = ls.get('quiz'); if (r && byId(r)) $('#qlast').innerHTML = `L'ultima volta ti è uscito: <a href="#viaggio-${esc(r)}">${esc(short(byId(r)))}</a>`; }
  $('#rules').innerHTML = [
    ['benvenuto', 'Piccoli gruppi', 'Al massimo otto persone e due auto: ci si aspetta, si cambia piano se piove, ci si conosce davvero.'],
    ['ghiacciai', 'Prima ci vado io', 'I posti li studio regione per regione e, quando posso, li provo di persona prima del gruppo: la Norvegia di settembre nasce dall\'esplorazione di maggio.'],
    ['canyon', 'Natura, non vetrine', 'Poche città e tanta natura: cascate, canyon, ghiacciai, pozze calde e strade panoramiche. Ogni sosta deve valere la strada che costa.'],
    ['geotermia', 'Un\'app per ogni viaggio', `Programma del giorno, mappa, spese condivise, foto, giochi e il Libro delle saghe: tutto nel telefono, anche senza rete. <a href="https://danibigjack.github.io/Viaggi/?ospite" target="_blank" rel="noopener">Provala da ospite</a>.`]
  ].map(([a, h, p]) => `<div class="rule"><div class="art">${art(a)}</div><div class="tx"><h3>${esc(h)}</h3><p>${p}</p></div></div>`).join('');
  const SAGHE = TRIPS.flatMap(t => (t.saga || []).map(s => ({ ...s, trip: t })));
  const pagina = (s, linkTrip = true) => `<p class="luogo">${esc(s.n)} · ${esc(s.trip.paese)}</p><h3>${esc(s.t)}</h3><p>${esc(s.s)}</p>${s.f ? `<p class="f"><b>Lo sapevi?</b>${esc(s.f)}</p>` : ''}${linkTrip ? `<button type="button" class="via" data-trip="${esc(s.trip.id)}">Ci passa il viaggio ${esc(short(s.trip))} →</button>` : ''}`;
  {
    let pool = shuffle(SAGHE), k = 0; const el = $('#pagina');
    const next = () => { const s = pool[k++ % pool.length]; if (!s) return; el.classList.add('out'); setTimeout(() => { el.innerHTML = pagina(s); el.classList.remove('out'); }, calm ? 0 : 300); };
    if (SAGHE.length) { el.innerHTML = pagina(pool[k++]); $('#altra').addEventListener('click', next); } else $('#saghe').hidden = true;
  }
  {
    const P = window.PROFILO || {};
    $('#bio').innerHTML = (P.testo || []).map(p => `<p>${esc(p)}</p>`).join('');
    $('#nums').innerHTML = (P.numeri || []).map(n => `<div><b>${esc(n[0])}</b><span>${esc(n[1])}</span></div>`).join('');
  }


  // ——— comparsa delle sezioni e numeri che contano ———
  function countUp(el) {
    const raw = el.textContent.trim(), n = +raw.replace(/\./g, ''); if (!n || calm || el.dataset.cu) return; el.dataset.cu = 1;
    const t0 = performance.now(), d = 1100, dots = raw.includes('.');
    const step = now => { const k = Math.min(1, (now - t0) / d), v = Math.round(n * (1 - Math.pow(1 - k, 3))); el.textContent = dots ? nf(v) : String(v); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  const rvIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); $$('.nums b, .fact b', e.target).forEach(countUp); if (e.target.matches('.fact')) countUp($('b', e.target)); rvIO.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  const reveal = root => $$('.band .wrap > *, .rule, .fact, .exp, .sec2, .legs, .gal', root).forEach(el => { if (!el.classList.contains('rv')) { el.classList.add('rv'); rvIO.observe(el); } });
  reveal(document);

  // ——— pagina del viaggio ———
  const V = $('#trip');
  let mapCtl = null, sloganT = 0, lastScroll = 0;
  function closeAll() { [V, $('#quiz')].forEach(v => { if (!v.hidden) { v.hidden = true; v.innerHTML = ''; } }); document.body.classList.remove('lock'); clearInterval(sloganT); mapCtl = null; }
  const backBar = t => `<div class="vbar"><button type="button" class="back" data-go="home" aria-label="Torna ai viaggi"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M15 5l-7 7 7 7"/></svg></button><b>${esc(t)}</b><button class="btn sm" type="button" data-interesse="${esc(V.dataset.id || '')}">Mi interessa</button></div>`;
  function openTrip(id) {
    const t = byId(id); if (!t) { location.hash = ''; return; }
    if (V.hidden) lastScroll = scrollY;
    closeAll(); V.dataset.id = t.done ? '' : t.id; V.hidden = false; document.body.classList.add('lock'); V.scrollTop = 0;
    document.title = `${t.titolo} · I viaggi di Daniele`;
    if (t.done) return diaryPage(t);
    const cr = t.scopri && t.scopri.find(s => s.k === t.cover), crc = t.crCover;
    const cats = Object.entries(t.cats || {}).filter(([k]) => CAT[k]).sort((a, b) => b[1] - a[1]).slice(0, 3);
    const facts = [[ndays(t), 'giorni, ' + (ndays(t) - 1) + ' notti'], t.km ? [nf(t.km), 'km in auto'] : ['0', 'km da guidare'], [t.persone, t.stato === 'esplorazione' ? 'esploratori' : 'persone al massimo'], t.auto ? [t.auto, t.mezzi || (t.auto > 1 ? 'auto a noleggio' : 'auto a noleggio')] : null, (t.treks || []).length ? [t.treks.length, 'trekking'] : null, ...cats.map(([k, n]) => [n, n > 1 ? CAT[k][0] : CAT[k][1]])].filter(Boolean);
    const st = t.stato === 'esplorazione' ? '<span class="tag ex">esplorazione: ci vado prima io</span>' : '<span class="tag">raccolgo adesioni</span>';
    V.innerHTML = backBar(short(t)) + `
      <section class="thero"><img src="${esc(coverOf(t))}" alt=""><div class="wrap" style="width:100%">${st}<h1>${esc(t.titolo)}</h1><p class="hand">${esc(t.motto)}</p><p class="when">${esc(quando(t))} · arrivo a ${esc(t.dove)}</p></div>
        ${cr ? `<p class="crt">Foto: <a href="${esc(cr.cr.u)}" target="_blank" rel="noopener">${esc(cr.cr.a)}</a></p>` : crc ? `<p class="crt">Foto: <a href="${esc(crc[1])}" target="_blank" rel="noopener">${esc(crc[0])}</a> / Unsplash</p>` : ''}</section>
      <div class="wrap">
        <div class="tintro"><p class="slogan" id="slogan">${esc((t.slogan || [])[0] || '')}</p>
          <div class="facts">${facts.map(f => `<div class="fact"><b>${esc(f[0])}</b><span>${esc(f[1])}</span></div>`).join('')}</div>
          <p>${esc(t.rewind || '')}</p>
          ${t.stato === 'esplorazione' ? '<p class="mute">Questo è un viaggio di esplorazione: lo faccio io, con mio padre, per provare il giro, cambiare quello che non funziona e raccontarlo. Il gruppo parte a settembre, sullo stesso itinerario.</p><div class="row"><button class="btn" type="button" data-trip="no27b">Guarda la partenza di gruppo</button></div>' : `<p class="mute">Formula: ${esc(t.formula || '')}.</p>`}
        </div>
        ${t.days ? storyHTML(t) : expHTML(t)}
        ${galHTML(t)}
        ${sapHTML(t)}
        ${legHTML(t)}
        <div class="tcta"><div><h2>${t.stato === 'esplorazione' ? 'Vuoi venire a settembre?' : 'Ti piace questo viaggio?'}</h2><p>Scrivimi: ti mando il programma completo e ti spiego quote e condizioni.</p></div><button class="btn" type="button" data-interesse="${esc(t.stato === 'esplorazione' ? 'no27b' : t.id)}">Mi interessa</button></div>
        <div class="sec2 tend"><h2>Altri viaggi</h2><p class="hand">già che ci sei</p><div class="altri">${TRIPS.filter(x => x.id !== t.id).map(cardHTML).join('')}</div></div>
      </div>`;
    if (t.slogan && t.slogan.length > 1 && !calm) { let i = 0; const el = $('#slogan', V); sloganT = setInterval(() => { el.style.opacity = 0; setTimeout(() => { el.textContent = t.slogan[++i % t.slogan.length]; el.style.opacity = 1; }, 500); }, 4500); }
    if (t.days) mapCtl = initStory(t);
    initGal(); initSap(t); reveal(V);
  }
  function storyHTML(t) {
    return `<div class="sec2"><h2>Giorno per giorno</h2><p class="hand">scorri: la mappa si disegna con te</p></div>
      <div class="story"><div class="mapcol"><div class="mapbox"><svg id="tmap" preserveAspectRatio="xMidYMid meet"></svg><span class="maplbl" id="maplbl">Giorno 1</span></div>
        <div class="kmbar" id="kmbar">${t.days.map((d, i) => `<button type="button" data-day="${i}" style="height:${Math.max(6, d.km / Math.max(...t.days.map(x => x.km || 1)) * 100)}%" aria-label="Giorno ${i + 1}: ${d.km} km"></button>`).join('')}</div>
        <div class="kmcap"><span>il ritmo del viaggio: km al giorno</span><span>${nf(t.km)} km in tutto</span></div></div>
        <div class="days">${t.days.map((d, i) => dayHTML(t, d, i)).join('')}</div></div>`;
  }
  function dayHTML(t, d, i) {
    const f = d.stops.find(s => s.foto), dt = pd(d.d);
    const pic = f ? `<img class="dph" src="${esc(imgOf(t, f.foto))}" alt="${esc(f.n)}" loading="lazy">` : d.art ? `<div class="art">${art(d.art)}</div>` : '';
    return `<article class="day" data-i="${i}">${pic}<div class="in"><span class="dn">Giorno ${i + 1} · ${dt.getDate()} ${MESI[dt.getMonth()]}</span><h3>${esc(d.t)}</h3>
      <p class="meta">${d.km ? `${nf(d.km)} km${d.drive ? ' · ' + esc(d.drive) + ' di guida' : ''} · ` : ''}notte a ${esc(d.base)}</p>
      <ul>${d.stops.filter(s => s.c !== 'volo' || i === 0 || i === t.days.length - 1).map(s => `<li class="${s.alt ? 'alt' : ''}"><span><b>${esc(s.n)}</b><span class="c">${esc(CATN[s.c] || s.c)}${s.opt ? ' · facoltativa' : ''}${s.alt ? ' · alternativa' : ''}</span><p>${esc(s.p)}</p>${s.trek ? `<span class="tk">Trekking: ${esc([s.trek.km, s.trek.su && s.trek.su + ' di salita', s.trek.ore, s.trek.diff].filter(Boolean).join(' · '))}</span>` : ''}</span></li>`).join('')}</ul></div></article>`;
  }
  function expHTML(t) {
    return `<div class="sec2"><h2>Cosa faremo</h2><p class="hand">${esc(t.note || '')}</p></div>
      <div class="exps">${(t.esperienze || []).map(e => `<div class="exp"><img src="${esc(imgOf(t, e.k))}" alt="" loading="lazy"><div><h3>${esc(e.n)}</h3><p>${esc(e.p)}</p><small>Foto: <a href="${esc(e.cr[1])}" target="_blank" rel="noopener">${esc(e.cr[0])}</a> / Unsplash</small></div></div>`).join('')}</div>`;
  }
  function galHTML(t) {
    if (!t.scopri || !t.scopri.length) return '';
    return `<div class="sec2"><h2>I posti da non perdere</h2><p class="hand">${t.scopri.length} luoghi, uno più bello dell'altro</p></div>
      <div class="gal" id="gal">${t.scopri.map(s => `<figure><img src="${esc(imgOf(t, s.k))}" alt="${esc(s.n)}" loading="lazy"><figcaption><b>${esc(s.n)}</b><span>${esc(s.hook)}</span><small>Foto: <a href="${esc(s.cr.u)}" target="_blank" rel="noopener">${esc(s.cr.a)}</a> · ${esc(s.cr.l)}</small></figcaption></figure>`).join('')}</div>
      <div class="galnav"><button class="btn sec sm" type="button" data-gal="-1" aria-label="Foto precedente">‹</button><button class="btn sec sm" type="button" data-gal="1" aria-label="Foto successiva">›</button></div>`;
  }
  function initGal() {
    const g = $('#gal', V); if (!g) return;
    V.addEventListener('click', e => { const b = e.target.closest('[data-gal]'); if (b) g.scrollBy({ left: +b.dataset.gal * (g.firstElementChild.offsetWidth + 16), behavior: calm ? 'auto' : 'smooth' }); });
  }
  function sapHTML(t) {
    const pool = (t.days || []).flatMap(d => d.sap || []); if (!pool.length) return '';
    return `<div class="sap"><div><p class="hand">Lo sapevi?</p><p id="sapt"></p></div><button class="btn sec" type="button" id="sapb">Un'altra curiosità</button></div>`;
  }
  function initSap(t) {
    const el = $('#sapt', V); if (!el) return; const pool = shuffle((t.days || []).flatMap(d => d.sap || [])); let i = 0;
    el.textContent = pool[0];
    $('#sapb', V).addEventListener('click', () => { el.style.opacity = 0; setTimeout(() => { el.textContent = pool[++i % pool.length]; el.style.opacity = 1; }, 250); });
  }
  function legHTML(t) {
    const s = shuffle(t.saga || []).slice(0, 3); if (!s.length) return '';
    return `<div class="sec2"><h2>Leggende lungo la strada</h2><p class="hand">dal Libro delle saghe del viaggio</p></div><div class="legs">${s.map(x => `<article class="pagina">${pagina({ ...x, trip: t }, false)}</article>`).join('')}</div>`;
  }

  // la mappa del viaggio: il percorso si disegna fino al giorno che si sta leggendo, e la vista segue il giorno
  function initStory(t) {
    const M = t.map, svg = $('#tmap', V), NS = 'http://www.w3.org/2000/svg';
    const xy = ll => [(ll[1] - M.B[0]) * M.K * M.sx, (M.B[3] - ll[0]) * M.sx];
    // punti del percorso, giorno per giorno (le alternative di una parte del gruppo restano fuori)
    const seg = t.days.map(d => [...d.stops.filter(s => !s.alt).map(s => xy(s.ll)), xy(d.ll)]);
    const pts = seg.flat(), ends = []; let acc = 0, prev = null;
    seg.forEach(s => { s.forEach(p => { if (prev) acc += Math.hypot(p[0] - prev[0], p[1] - prev[1]); prev = p; }); ends.push(acc); });
    const total = acc, dstr = 'M' + pts.map(p => p.map(n => n.toFixed(1)).join(',')).join('L');
    const bases = []; t.days.forEach((d, i) => { const p = xy(d.ll); const b = bases.find(x => Math.hypot(x.p[0] - p[0], x.p[1] - p[1]) < 3); if (b) b.days.push(i); else bases.push({ p, n: d.base, days: [i] }); });
    svg.innerHTML = `<path class="land" d="${M.d}"/><path class="rall" d="${dstr}"/><path class="rdone" id="rdone" d="${dstr}" style="stroke-dasharray:${total} ${total};stroke-dashoffset:${total}"/>
      ${t.days.map((d, i) => d.stops.filter(s => !s.alt && s.c !== 'volo').map(s => { const p = xy(s.ll); return `<circle class="stop" data-d="${i}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4"/>`; }).join('')).join('')}
      <g id="bases">${bases.map((b, k) => `<g class="base" data-days="${b.days.join(',')}"><circle cx="${b.p[0].toFixed(1)}" cy="${b.p[1].toFixed(1)}" r="5"/><text x="${(b.p[0] + 9).toFixed(1)}" y="${(b.p[1] + 4).toFixed(1)}">${esc(b.n)}</text></g>`).join('')}</g>
      <circle class="car" id="car" r="6" cx="${pts[0][0]}" cy="${pts[0][1]}"/>`;
    const rd = $('#rdone', svg), car = $('#car', svg), lbl = $('#maplbl', V);
    // inquadratura: tutto il viaggio, oppure il giorno corrente
    const box = P => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; P.forEach(p => { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); }); return [x0, y0, x1, y1]; };
    const full = box(pts);
    function fit(b, padK, minFrac) {
      const r = svg.getBoundingClientRect(), asp = (r.width || 400) / (r.height || 400);
      let [x0, y0, x1, y1] = b, w = x1 - x0, h = y1 - y0;
      const fw = full[2] - full[0], fh = full[3] - full[1];
      w = Math.max(w, fw * minFrac); h = Math.max(h, fh * minFrac);
      const cxm = (b[0] + b[2]) / 2, cym = (b[1] + b[3]) / 2;
      w *= 1 + padK; h *= 1 + padK; if (w / h > asp) h = w / asp; else w = h * asp;
      return [cxm - w / 2, cym - h / 2, w, h];
    }
    let vb = fit(full, .25, 1), target = vb, cur = -1, raf = 0, shown = 0;
    const rall = $('.rall', svg);
    const setVB = v => { svg.setAttribute('viewBox', v.map(n => n.toFixed(1)).join(' ')); const s = v[2] / (svg.getBoundingClientRect().width || 400); svg.style.fontSize = (12.5 * s).toFixed(2) + 'px'; rd.style.strokeWidth = (3.5 * s).toFixed(2); rall.style.strokeWidth = (2 * s).toFixed(2); rall.style.strokeDasharray = `${(5 * s).toFixed(2)} ${(5 * s).toFixed(2)}`; $$('circle', svg).forEach(c => { if (c.classList.contains('stop')) c.setAttribute('r', (3.6 * s).toFixed(2)); else if (c.id === 'car') c.setAttribute('r', (6 * s).toFixed(2)); else c.setAttribute('r', (5 * s).toFixed(2)); }); $$('.base text', svg).forEach(tx => { const c = tx.previousElementSibling; tx.setAttribute('x', (+c.getAttribute('cx') + 9 * s).toFixed(1)); tx.setAttribute('y', (+c.getAttribute('cy') + 4 * s).toFixed(1)); }); };
    setVB(vb);
    function animate() {
      const k = calm ? 1 : 0.09; vb = vb.map((v, i) => v + (target[i] - v) * k);
      const goal = cur < 0 ? 0 : ends[cur]; shown += (goal - shown) * (calm ? 1 : 0.07);
      rd.style.strokeDashoffset = (total - shown).toFixed(1);
      try { const p = rd.getPointAtLength(Math.max(0, shown)); car.setAttribute('cx', p.x); car.setAttribute('cy', p.y); } catch (e) {}
      setVB(vb);
      if (Math.abs(goal - shown) > .5 || vb.some((v, i) => Math.abs(v - target[i]) > .3)) raf = requestAnimationFrame(animate); else raf = 0;
    }
    const go = () => { if (!raf) raf = requestAnimationFrame(animate); };
    function setDay(i) {
      if (i === cur) return; cur = i;
      const prevBase = i > 0 ? [xy(t.days[i - 1].ll)] : [];
      target = fit(box([...prevBase, ...seg[i]]), .45, .28);
      $$('.day', V).forEach(d => d.classList.toggle('on', +d.dataset.i === i));
      $$('.stop', svg).forEach(c => c.classList.toggle('on', +c.dataset.d === i));
      $$('.base', svg).forEach(g => { const ds = g.dataset.days.split(',').map(Number); g.classList.toggle('on', ds.includes(i)); g.classList.toggle('off', Math.min(...ds) > i); });
      $$('#kmbar button', V).forEach((b, k) => { b.classList.toggle('on', k === i); b.classList.toggle('past', k < i); });
      const d = t.days[i]; lbl.textContent = `Giorno ${i + 1} · ${d.km ? nf(d.km) + ' km · ' : ''}${d.base}`;
      go();
    }
    // il giorno "attivo" è la scheda che attraversa la linea a un terzo dello schermo (sotto la mappa, sul telefono)
    const line = () => innerWidth <= 860 ? innerHeight * 0.62 : innerHeight * 0.4;
    function onScroll() {
      const cards = $$('.day', V); let best = -1;
      cards.forEach((c, k) => { const r = c.getBoundingClientRect(); if (r.top < line()) best = k; });
      if (best < 0) { if (cur !== -1) { cur = -1; target = fit(full, .25, 1); $$('.day', V).forEach(d => d.classList.remove('on')); $$('.base', svg).forEach(g => g.classList.remove('on', 'off')); lbl.textContent = `${t.days.length} giorni · ${nf(t.km)} km`; go(); } }
      else setDay(best);
    }
    lbl.textContent = `${t.days.length} giorni · ${nf(t.km)} km`;
    V.addEventListener('scroll', onScroll, { passive: true });
    $('#kmbar', V).addEventListener('click', e => { const b = e.target.closest('[data-day]'); if (!b) return; const c = $$('.day', V)[+b.dataset.day]; V.scrollTo({ top: V.scrollTop + c.getBoundingClientRect().top - line() + 10, behavior: calm ? 'auto' : 'smooth' }); });
    new ResizeObserver(() => { target = cur < 0 ? fit(full, .25, 1) : target; setVB(vb); go(); }).observe(svg);
    return { onScroll };
  }

  function diaryPage(t) {
    const M = (byId('is27b') || {}).map, img = t.foto.map(([tr, k]) => `img/foto/${tr}/${k}.jpg`);
    let mapSvg = '';
    if (M) {
      const xy = ll => [(ll[1] - M.B[0]) * M.K * M.sx, (M.B[3] - ll[0]) * M.sx];
      mapSvg = `<div class="diarymap mapbox" style="height:auto"><svg viewBox="-30 -20 ${M.w + 60} ${M.h + 40}" style="font-size:24px"><path class="land" d="${M.d}"/>${t.luoghi.map(([n, la, lo, lab]) => { const p = xy([la, lo]); return lab ? `<g class="base"><text x="${p[0]}" y="${p[1]}" text-anchor="middle" style="font-size:30px;opacity:.6">${esc(n)}</text></g>` : `<g class="base on"><circle cx="${p[0]}" cy="${p[1]}" r="9"/><text x="${p[0] + 14}" y="${p[1] + 7}">${esc(n)}</text></g>`; }).join('')}</svg></div>`;
    }
    V.innerHTML = backBar(t.titolo) + `<section class="thero"><img src="${esc(img[0])}" alt=""><div class="wrap" style="width:100%"><span class="tag done">già fatto</span><h1>${esc(t.titolo)}</h1><p class="hand">${esc(t.motto)}</p><p class="when">${esc(quando(t))}</p></div></section>
      <div class="wrap"><div class="tintro"><p class="slogan">${esc(t.testo)}</p></div>
      <div class="sec2"><h2>Dove siamo stati</h2><p class="hand">alcune delle tappe</p></div>${mapSvg}
      <div class="sec2"><p class="mute">Le foto del viaggio arriveranno presto. Nel frattempo: chi è venuto nel 2026 può raccontartelo meglio di me.</p></div>
      <div class="tcta"><div><h2>Il prossimo giro in Islanda</h2><p>Nel 2027 ci torno due volte: una per chi non c'è mai stato, una per chi vuole andare più lontano.</p></div><div class="row"><button class="btn" type="button" data-trip="is27b">Ring Road</button><button class="btn ghost" type="button" data-trip="is27a">Selvaggia</button></div></div>
      <div class="tend"></div></div>`;
  }

  // ——— quiz ———
  const Q = $('#quiz');
  function openQuiz() {
    closeAll(); Q.hidden = false; document.body.classList.add('lock'); document.title = 'Che viaggio fa per te? · I viaggi di Daniele';
    const QZ = window.QUIZ || [], score = {}; let n = 0;
    const draw = () => {
      if (n >= QZ.length) return result();
      const q = QZ[n];
      Q.innerHTML = `<div class="vbar"><button type="button" class="back" data-go="home" aria-label="Chiudi il quiz"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M15 5l-7 7 7 7"/></svg></button><b>Che viaggio fa per te?</b></div>
        <div class="qin"><div class="qdots">${QZ.map((_, i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</div>
        <div class="qcard"><div class="art">${art(q.art)}</div><h2>${esc(q.q)}</h2><div class="qans">${q.a.map((a, i) => `<button type="button" data-a="${i}">${esc(a[0])}</button>`).join('')}</div></div></div>`;
      $('.qans', Q).addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; Object.entries(q.a[+b.dataset.a][1]).forEach(([k, v]) => score[k] = (score[k] || 0) + v); n++; draw(); });
    };
    const result = () => {
      const open = TRIPS.filter(t => t.stato === 'aperto'), max = Math.max(1, ...open.map(t => score[t.id] || 0));
      const rank = open.map(t => ({ t, s: score[t.id] || 0 })).sort((a, b) => b.s - a.s);
      const w = rank[0].t, best = QZ.reduce((a, q) => a + Math.max(0, ...q.a.map(x => x[1][w.id] || 0)), 0), pct = Math.round(55 + 44 * rank[0].s / Math.max(1, best));
      ls.set('quiz', w.id);
      Q.innerHTML = `<div class="vbar"><button type="button" class="back" data-go="home" aria-label="Chiudi il quiz"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M15 5l-7 7 7 7"/></svg></button><b>Il tuo viaggio</b></div>
        <div class="qin qres"><div class="win"><img src="${esc(coverOf(w))}" alt=""><div><p class="pct">${pct}%</p><h2>${esc(w.titolo)}</h2><p class="hand">${esc(w.motto)}</p><p style="color:#fff;margin:0">${esc(quando(w))}</p></div></div>
        <p>${esc((w.slogan || [])[0] || '')}</p>
        <div class="rank">${rank.map(r => `<div><span>${esc(short(r.t))}</span><span><i style="width:${Math.max(4, r.s / max * 100)}%"></i></span><b>${r.s}</b></div>`).join('')}</div>
        <div class="row"><button class="btn" type="button" data-trip="${esc(w.id)}">Apri il viaggio</button><button class="btn sec" type="button" data-interesse="${esc(w.id)}">Mi interessa</button><button class="btn sec" type="button" id="rifai">Rifai il quiz</button></div></div>`;
      $('#rifai', Q).addEventListener('click', () => { for (const k in score) delete score[k]; n = 0; draw(); });
      const r = ls.get('quiz'); if (r && byId(r)) $('#qlast').innerHTML = `L'ultima volta ti è uscito: <a href="#viaggio-${esc(r)}">${esc(short(byId(r)))}</a>`;
    };
    draw();
  }

  // ——— modulo "Mi interessa" ———
  const S = $('#sheet');
  function openSheet(id) {
    const C = window.CONTATTI || {}, draft = ls.get('bozza', {});
    const open = TRIPS.filter(t => t.stato === 'aperto');
    const sel = id || draft.viaggio || '';
    S.hidden = false;
    S.innerHTML = `<div class="sbox" role="dialog" aria-modal="true" aria-labelledby="sh-t"><button class="x" type="button" id="shx" aria-label="Chiudi">×</button>
      <h2 id="sh-t">Mi interessa</h2><p class="mute">Compila e mandami il messaggio dove preferisci: ti rispondo io, di persona.</p>
      <form id="shf"><label for="sh-v">Viaggio</label><select id="sh-v"><option value="">Non ho ancora deciso</option>${open.map(t => `<option value="${esc(t.id)}"${t.id === sel ? ' selected' : ''}>${esc(short(t))} · ${esc(quando(t))}</option>`).join('')}</select>
      <div class="two"><div><label for="sh-n">Come ti chiami</label><input id="sh-n" autocomplete="given-name" value="${esc(draft.nome || '')}"></div>
      <div><label for="sh-c">Parti da</label><select id="sh-c">${CITTA.map(c => `<option${c[0] === (draft.citta || ls.get('citta', 'Palermo')) ? ' selected' : ''}>${esc(c[0])}</option>`).join('')}<option>Altro</option></select></div></div>
      <label for="sh-p">Quanti siete</label><select id="sh-p">${['Solo io', 'In due', 'In tre', 'In quattro o più'].map(x => `<option${x === draft.persone ? ' selected' : ''}>${x}</option>`).join('')}</select>
      <label for="sh-m">Vuoi aggiungere qualcosa?</label><textarea id="sh-m" placeholder="Domande, dubbi, date…">${esc(draft.msg || '')}</textarea></form>
      <p class="msg" id="shmsg"></p>
      <div class="row">${C.whatsapp ? `<a class="btn" id="shwa" target="_blank" rel="noopener">Manda su WhatsApp</a>` : ''}${C.email ? `<a class="btn sec" id="shem">Email</a>` : ''}<button class="btn ${C.whatsapp ? 'sec' : ''}" type="button" id="shcp">Copia il messaggio</button></div>
      ${C.instagram ? `<p class="small">Oppure scrivimi su Instagram: <a href="https://instagram.com/${esc(C.instagram)}" target="_blank" rel="noopener">@${esc(C.instagram)}</a></p>` : ''}
      ${C.email ? `<p class="small mute">Email: ${esc(C.email)}</p>` : ''}${!C.whatsapp && !C.email && !C.instagram ? '<p class="small mute">I contatti diretti arrivano a breve. Per ora copia il messaggio e mandamelo dove mi conosci.</p>' : ''}
      <p class="ok" id="shok" aria-live="polite"></p></div>`;
    const v = i => $('#' + i, S).value;
    const text = () => { const t = byId(v('sh-v')); return `Ciao Daniele! Sono ${v('sh-n') || '…'}${v('sh-c') !== 'Altro' ? ', parto da ' + v('sh-c') : ''}. ${t ? `Mi interessa il viaggio ${t.titolo} (${quando(t)})` : 'Mi interessano i tuoi viaggi'}${v('sh-p') !== 'Solo io' ? ` e saremmo ${v('sh-p').toLowerCase().replace('in ', '')}` : ''}.${v('sh-m').trim() ? '\n' + v('sh-m').trim() : ''}\nMi mandi qualche informazione?`; };
    const upd = () => {
      const m = text(); $('#shmsg', S).textContent = m;
      ls.set('bozza', { viaggio: v('sh-v'), nome: v('sh-n'), citta: v('sh-c'), persone: v('sh-p'), msg: v('sh-m') });
      const wa = $('#shwa', S); if (wa) wa.href = `https://wa.me/${encodeURIComponent(C.whatsapp)}?text=${encodeURIComponent(m)}`;
      const em = $('#shem', S); if (em) em.href = `mailto:${C.email}?subject=${encodeURIComponent('Viaggi 2027')}&body=${encodeURIComponent(m)}`;
    };
    $('#shf', S).addEventListener('input', upd); $('#shf', S).addEventListener('change', upd); $('#shf', S).addEventListener('submit', e => e.preventDefault()); upd();
    $('#shcp', S).addEventListener('click', async () => { try { await navigator.clipboard.writeText(text()); $('#shok', S).textContent = 'Messaggio copiato. Ora incollalo dove vuoi.'; } catch (e) { const r = document.createRange(); r.selectNodeContents($('#shmsg', S)); const s = getSelection(); s.removeAllRanges(); s.addRange(r); $('#shok', S).textContent = 'Seleziona e copia il testo qui sopra.'; } });
    const close = () => { S.hidden = true; S.innerHTML = ''; };
    $('#shx', S).addEventListener('click', close);
    S.addEventListener('click', e => { if (e.target === S) close(); });
    setTimeout(() => $('#sh-n', S).focus(), 50);
  }
  addEventListener('keydown', e => { if (e.key === 'Escape') { if (!S.hidden) { S.hidden = true; S.innerHTML = ''; } else if (!V.hidden || !Q.hidden) location.hash = ''; } });

  // ——— navigazione con #: #viaggio-<id>, #quiz ———
  function route() {
    const h = location.hash.slice(1);
    if (h.startsWith('viaggio-')) openTrip(h.slice(8));
    else if (h === 'quiz') openQuiz();
    else if (!V.hidden || !Q.hidden) { closeAll(); document.title = 'I viaggi di Daniele'; scrollTo(0, lastScroll); }
  }
  addEventListener('hashchange', route); route();
  $('#next').addEventListener('keydown', e => { if (e.key === 'Enter') location.hash = 'viaggio-' + e.currentTarget.dataset.trip; });
  addEventListener('claude:export', e => e.detail && e.detail.setRows && e.detail.setRows('#cards', TRIPS.map(t => ({ Viaggio: t.titolo, Date: quando(t), Paese: t.paese, Km: t.km || '', Giro: t.giro || '' }))));
}
