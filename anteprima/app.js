{
// ————————————————————————————————————————————————————————————
// App dei partecipanti ai viaggi · un solo codice per tutti i viaggi (i dati sono in trips/<viaggio>/trip.js)
// ————————————————————————————————————————————————————————————
// Valori di base: un viaggio in preparazione può non avere ancora tutte le sezioni
for (const [k, v] of Object.entries({ quiz: [], bingo: [], pronostici: [], premi: [], todo: [], valigia: [], prenotazioni: [], guida: [], frasi: [], scopri: [], prossimi: [], categorie: {}, viaggiatori: [], emergenze: [['112', 'Numero unico di emergenza']], valuta: { cod: 'EUR', simbolo: '€', cambio: 1 }, privacy: { mesi: 12 }, paese: '', lingua: '' })) if (window.TRIP[k] == null) window.TRIP[k] = v;
const T = window.TRIP, M = window.MAPDATA, Store = window.Store, DAYS = T.days, VIAGGIO = window.VIAGGIO || { id: T.id, dir: '.' };
const VAL = T.valuta.cod, EURO = VAL === 'EUR';
document.title = T.titolo;
const $ = s => document.querySelector(s);
const PAL = ['#1c4a66', '#e4682b', '#2f8f83', '#8a5a9e', '#b38a1f', '#c2185b', '#5b6870', '#3d6fb6'];
const CATS = [
  ['carburante', 'Carburante', '#bf4f17'], ['cibo', 'Cibo e spesa', '#23756b'], ['trasporti', 'Traghetti e pedaggi', '#1c4a66'],
  ['attivita', 'Attività', '#7a4c8e'], ['alloggi', 'Alloggi', '#8a6a10'], ['parcheggi', 'Parcheggi', '#4a565e'], ['altro', 'Altro', '#5b6870']
];
const CAT = Object.fromEntries(CATS.map(c => [c[0], c]));
const AV_T = { info: 'Info', cambio: 'Cambio di programma', urgente: 'Urgente' };

// ——— utilità ———
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const iso = dt => dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const fmtD = s => pd(s).toLocaleDateString('it-IT', { weekday: 'short', day: 'numeric', month: 'long' });
const fmtS = s => pd(s).toLocaleDateString('it-IT', { day: 'numeric', month: 'short' });
const addDays = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return iso(d); };
const r2 = n => Math.round(n * 100) / 100;
const fmtE = n => (Math.abs(n) < 0.005 ? 0 : n).toLocaleString('it-IT', { style: 'currency', currency: 'EUR' });
const fmtK = n => Math.round(n).toLocaleString('it-IT') + ' ' + T.valuta.simbolo;
const ls = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem('trip:' + T.id + ':ui:' + k)); localStorage.setItem('trip:' + T.id + ':ui:' + k, JSON.stringify(v)); } catch (e) { return null; } };
// "Portami lì": apre il punto su Google Maps (da lì, se serve, si chiedono le indicazioni)
const gmaps = ll => `https://www.google.com/maps/search/?api=1&query=${ll[0]},${ll[1]}`;
const gnav = ll => `https://www.google.com/maps/dir/?api=1&destination=${ll[0]},${ll[1]}`;   // "Naviga": indicazioni stradali
const gmapsAddr = a => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a)}`;
function rel(t) {
  const s = (Date.now() - t) / 1000;
  if (s < 60) return 'adesso';
  if (s < 3600) return Math.floor(s / 60) + ' min fa';
  if (s < 86400) return Math.floor(s / 3600) + (s < 7200 ? ' ora fa' : ' ore fa');
  if (s < 172800) return 'ieri';
  return new Date(t).toLocaleDateString('it-IT', { day: 'numeric', month: 'short' });
}

// ——— date e fasi del viaggio ———
const realToday = () => iso(new Date());
const today = () => ls('sim') || realToday();
const dayIdx = s => DAYS.findIndex(d => d.d === s);
const phase = () => today() < T.start ? 'pre' : today() > T.end ? 'post' : 'during';
const dayLabel = i => i < 0 ? 'Prima della partenza' : i >= DAYS.length ? 'Dopo il rientro' : `G${i + 1} · ${fmtS(DAYS[i].d)}`;

// Alba e tramonto (equazione solare), nel fuso orario del viaggio
function sun(ds, lat, lng) {
  const r = Math.PI / 180, [y, m, d] = ds.split('-').map(Number);
  const n = Date.UTC(y, m - 1, d, 12) / 864e5 + 2440587.5 - 2451545 + .0008, J = n - lng / 360;
  const Mm = (357.5291 + .98560028 * J) % 360, C = 1.9148 * Math.sin(Mm * r) + .02 * Math.sin(2 * Mm * r) + .0003 * Math.sin(3 * Mm * r);
  const L = (Mm + C + 282.9372) % 360, Jt = 2451545 + J + .0053 * Math.sin(Mm * r) - .0069 * Math.sin(2 * L * r);
  const sd = Math.sin(L * r) * Math.sin(23.4397 * r), cd = Math.cos(Math.asin(sd));
  const cw = (Math.sin(-.833 * r) - Math.sin(lat * r) * sd) / (Math.cos(lat * r) * cd);
  if (cw < -1) return { rise: '—', set: '—', len: '24h', h: 24 };
  const w = Math.acos(cw) / r / 360, t = j => new Date((j - 2440587.5) * 864e5).toLocaleTimeString('it-IT', { timeZone: T.tz, hour: '2-digit', minute: '2-digit' });
  const h = w * 48;
  return { rise: t(Jt - w), set: t(Jt + w), len: Math.floor(h) + 'h' + String(Math.round(h % 1 * 60)).padStart(2, '0'), h };
}

// ——— viaggiatori e identità ———
// Viaggiatori: quelli del file del viaggio, più quelli aggiunti dall'organizzatore (che possono anche essere tolti)
function travellers() {
  const m = new Map(T.viaggiatori.map((t, i) => [t.id, { ...t, ord: i }]));
  for (const d of Store.all('viaggiatori')) m.set(d.id, { ...(m.get(d.id) || {}), ...d });
  return [...m.values()].filter(t => !t.rimosso).sort((a, b) => (a.ord ?? 0) - (b.ord ?? 0));
}
const tr = id => travellers().find(t => t.id === id);
const nameOf = id => (tr(id) || {}).nome || 'Qualcuno';
const colorOf = id => { const l = travellers(); const i = l.findIndex(t => t.id === id); return PAL[(i < 0 ? 6 : i) % PAL.length]; };
const ini = n => (n || '?').trim().split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
const av = id => `<span class="av" style="background:${colorOf(id)}" title="${esc(nameOf(id))}">${esc(ini(nameOf(id)))}</span>`;
let me = ls('me');
const meT = () => tr(me);
const isOrg = () => Store.firebase ? Store.orgAuth : !!(meT() && meT().org);

// ——— livelli: foglio, conferma, avviso breve ———
const layer = $('#layer');
function sheet(title, html, { mount, lock } = {}) {
  const w = document.createElement('div');
  w.className = 'sheet';
  w.innerHTML = `<div class="bd"></div><div class="pn" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="hd"><h3>${esc(title)}</h3>${lock ? '' : '<button type="button" data-x aria-label="Chiudi">×</button>'}</div><div class="bdy">${html}</div></div>`;
  layer.appendChild(w);
  const close = () => w.remove();
  if (!lock) { w.querySelector('.bd').onclick = close; w.querySelector('[data-x]').onclick = close; w._close = close; }
  mount && mount(w.querySelector('.bdy'), close);
  setTimeout(() => { const f = w.querySelector('.bdy input:not([type=checkbox]),.bdy textarea'); f && f.focus({ preventScroll: true }); }, 60);
  return close;
}
function ask(msg, ok = 'Conferma') {
  return new Promise(res => {
    let done = false;
    sheet('Sei sicuro?', `<p>${esc(msg)}</p><div class="ft"><button class="btn sec" data-no type="button">Annulla</button><button class="btn" data-ok type="button">${esc(ok)}</button></div>`, {
      mount: (b, c) => { b.querySelector('[data-ok]').onclick = () => { done = true; c(); res(true); }; b.querySelector('[data-no]').onclick = () => { done = true; c(); res(false); }; }
    });
    const el = layer.lastElementChild;
    const obs = new MutationObserver(() => { if (!layer.contains(el)) { obs.disconnect(); if (!done) res(false); } });
    obs.observe(layer, { childList: true });
  });
}
let toastT;
function toast(m) {
  let t = $('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = m; clearTimeout(toastT); toastT = setTimeout(() => t.remove(), 3200);
}
addEventListener('store-error', e => toast(e.detail));
addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (rw.open) return rwClose();
  if ($('.lb')) return $('.lb').remove();
  const s = [...layer.querySelectorAll('.sheet')].pop(); if (s && s._close) s._close();
});

// ——— mappa ———
const xy = ll => [(ll[1] - M.B[0]) * M.K * M.sx, (M.B[3] - ll[0]) * M.sx];
function routePts() { return DAYS.flatMap(d => [...d.stops.map(s => s.ll), d.ll]).map(xy); }
function mapSVG(sel, mode, width) {
  const all = DAYS.flatMap((d, i) => d.stops.map((s, j) => ({ ...s, i, j }))), bases = DAYS.filter(d => d.base);
  let vb = [0, 0, M.w, M.h];
  if (sel != null) {
    const pts = [...DAYS[sel].stops.map(s => s.ll), DAYS[sel].ll, sel ? DAYS[sel - 1].ll : DAYS[0].ll].map(xy);
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    let w = Math.max(Math.max(...xs) - Math.min(...xs), 160) * 1.35, h = Math.max(Math.max(...ys) - Math.min(...ys), 160) * 1.35;
    const cx = (Math.max(...xs) + Math.min(...xs)) / 2, cy = (Math.max(...ys) + Math.min(...ys)) / 2;
    if (w / h < M.w / M.h) w = h * M.w / M.h; else h = w * M.h / M.w;
    vb = [cx - w / 2, cy - h / 2, w, h];
  }
  const [vx, , vw] = vb, fs = vw / (width || 380) * 13, r = fs * .42, hero = mode === 'hero' || mode === 'rw';
  const on = s => sel == null || s.i === sel;
  const L = [];
  const P0 = routePts()[0];
  if (mode === 'hero') L.push({ p: P0, t: 'Partenza', f: fs * .9, o: r * 2.6, k: 'p' });
  // Mappa di Oggi: solo il percorso e i posti dove si dorme, ognuno col suo nome (niente tappe né città di riferimento)
  const notti = mode === 'hero' ? bases.filter((d, k) => bases.findIndex(e => e.base === d.base) === k) : [];
  notti.forEach(d => L.push({ p: xy(d.ll), t: d.base.split(' /')[0], f: fs * .92, o: r * 2, k: 'b' }));
  if (mode === 'rw') (T.etichette || []).forEach(([t, la, lo, k]) => L.push({ p: xy([la, lo]), t, f: fs * (k === 'c' ? .86 : .95), o: r * (k === 'c' ? 2 : 1.6), k }));
  if (!hero) {
    bases.forEach(d => { const i = DAYS.indexOf(d); if (sel == null || i === sel) L.push({ p: xy(d.ll), t: d.base.split(' /')[0], f: fs, o: r * 2.2 }); });
    if (sel != null) DAYS[sel].stops.forEach(s => L.push({ p: xy(s.ll), t: s.n.split(',')[0].replace(/^(Traghetto|Strada) /, '').split(' – ')[0], f: fs * .85, o: r * 1.6 }));
  }
  const box = [], dots = mode === 'hero' ? notti.map(d => xy(d.ll)) : [...all.filter(on).map(s => xy(s.ll)), ...bases.map(d => xy(d.ll))];
  const hit = b => b[0] < vx || b[2] > vx + vw || box.some(c => b[0] < c[2] && b[2] > c[0] && b[1] < c[3] && b[3] > c[1]) || dots.some(([x, y]) => x > b[0] && x < b[2] && y > b[1] && y < b[3]);
  const hitL = b => b[0] < vx || b[2] > vx + vw || box.some(c => b[0] < c[2] && b[2] > c[0] && b[1] < c[3] && b[3] > c[1]);   // nomi della mappa grande: possono passare sopra i puntini
  const labels = L.map(l => {
    const w = l.t.length * l.f * .6, [x, y] = l.p;
    const tries = [[x + l.o, y, 'start'], [x - l.o, y, 'end']];
    if (l.k) tries.push([x, y - l.o - l.f * .35, 'middle'], [x, y + l.o + l.f * .75, 'middle']);
    for (const [bx, by, a] of tries) {
      const x0 = a === 'start' ? bx : a === 'end' ? bx - w : bx - w / 2, b = [x0, by - l.f * .7, x0 + w, by + l.f * .5];
      if (!(l.k && l.k !== 'p' ? hitL(b) : hit(b)) && b[1] > vb[1] && b[3] < vb[1] + vb[3]) {
        box.push(b);
        const dot = l.k === 'p' ? '' : l.k === 'c' ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * .8).toFixed(1)}" fill="#fff" stroke="#163c54" stroke-width="1" vector-effect="non-scaling-stroke"/>` : '';
        return dot + `<text x="${bx.toFixed(1)}" y="${(by + l.f * .35).toFixed(1)}" font-size="${l.f.toFixed(1)}" text-anchor="${a}"${l.k ? ` class="ml ml-${l.k}" style="stroke-width:${(l.f * .32).toFixed(1)}px"` : ''}>${esc(l.t)}</text>`;
      }
    }
    return '';
  }).join('');
  const sea = hero ? (mode === 'rw' ? '#0b1e2b' : '#163c54') : 'var(--sea)';
  const landStyle = hero ? `style="fill:${mode === 'rw' ? '#173549' : '#24597a'};stroke:${mode === 'rw' ? '#24506b' : '#2f6a8d'}"` : '';
  const RP = routePts(), route = RP.map(p => p.map(n => n.toFixed(1)).join(',')).join(' ');
  // Frecce sul percorso (solo mappa grande): a metà dei tratti lunghi, distanziate, nel verso del viaggio
  let arrows = '';
  if (mode === 'hero') {
    const min = vw * .1, gap = vw * .17, sz = r * 1.75, put = [];
    for (let k = 1; k < RP.length; k++) {
      const [x1, y1] = RP[k - 1], [x2, y2] = RP[k], dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
      if (len < min) continue;
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      if (put.some(([px, py]) => Math.hypot(px - mx, py - my) < gap)) continue;
      put.push([mx, my]);
      const ux = dx / len, uy = dy / len, f = (a, b) => `${(mx + ux * a - uy * b).toFixed(1)},${(my + uy * a + ux * b).toFixed(1)}`;
      arrows += `<polygon class="rarr" points="${f(sz, 0)} ${f(-sz * .7, sz * .75)} ${f(-sz * .35, 0)} ${f(-sz * .7, -sz * .75)}"/>`;
    }
  }
  return `<svg viewBox="${vb.join(' ')}" class="mp" ${hero ? 'aria-hidden="true"' : ''}><rect x="-2000" y="-2000" width="6000" height="6000" fill="${sea}"/><path class="land" d="${M.d}" ${landStyle}/>
  <polyline class="route${mode === 'rw' ? ' route-anim' : mode === 'hero' ? ' route-flow' : ''}" fill="none" ${hero ? `stroke="#e4682b" stroke-width="${mode === 'rw' ? 3 : 2}" stroke-dasharray="${mode === 'rw' ? '' : '6 5'}" vector-effect="non-scaling-stroke"` : ''} points="${route}"/>${arrows}
  ${(mode === 'hero' ? [] : all).map(s => { const [x, y] = xy(s.ll), v = !!stamp(s.i, s.j); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${v ? r * 1.15 : r}" fill="${v ? '#f6c344' : hero ? '#cfe0ea' : 'var(--fjord2)'}" ${v ? `stroke="${hero ? '#163c54' : 'var(--ink)'}" stroke-width="1.5" vector-effect="non-scaling-stroke"` : ''} class="${on(s) ? '' : 'dim'}"/>`; }).join('')}
  ${notti.map(d => { const [x, y] = xy(d.ll); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * 1.15).toFixed(1)}" fill="#fff" stroke="#163c54" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`; }).join('')}
  ${(mode === 'hero' ? [] : bases).map(d => { const [x, y] = xy(d.ll), i = DAYS.indexOf(d), show = sel == null || i === sel || i === sel - 1; return `<rect x="${x - r * 1.5}" y="${y - r * 1.5}" width="${r * 3}" height="${r * 3}" rx="${r * .5}" fill="#e4682b" class="${show ? '' : 'dim'}"/>`; }).join('')}${mode === 'hero' ? `<circle class="spulse" cx="${P0[0].toFixed(1)}" cy="${P0[1].toFixed(1)}" r="${(r * 2.2).toFixed(1)}"/><circle cx="${P0[0].toFixed(1)}" cy="${P0[1].toFixed(1)}" r="${(r * 1.5).toFixed(1)}" fill="#fff" stroke="#e4682b" stroke-width="3" vector-effect="non-scaling-stroke"/>` : ''}${labels}</svg>`;
}

// ——— dati derivati ———
const rate = () => (Store.get('quote', 'cambio') || {}).r || T.valuta.cambio;
const toEur = (amt, cur, r) => cur === 'EUR' ? amt : amt / (r || rate());
const optStops = () => DAYS.flatMap((d, i) => d.stops.filter(s => s.opt).map(s => ({ ...s, i })));
const openOpts = () => optStops().filter(s => DAYS[s.i].d >= today() && !rsvpOf(s.opt.id, me));
const rsvpOf = (opt, tid) => (Store.get('adesioni', opt + '_' + tid) || {}).v;
const hearts = fid => Store.all('reazioni').filter(r => r.f === fid);
// Foto del giorno: la foto del gruppo con più cuori di un giorno (a parità, la prima caricata). d = null: di tutto il viaggio
function photoOfDay(d) {
  let best = null, bn = 0;
  for (const f of Store.all('foto')) { if (d !== null && f.day !== d) continue; const n = hearts(f.id).length; if (n > bn || (n === bn && n && f.t < best.t)) { best = f; bn = n; } }
  return best ? { f: best, n: bn } : null;
}
function ritOf(i) { const o = Store.get('ritrovi', String(i)); return o ? { ...DAYS[i].rit, ...o, edited: true } : DAYS[i].rit; }

function balances() {
  const ids = travellers().map(t => t.id), net = {}, paid = {}, share = {};
  ids.forEach(i => { net[i] = 0; paid[i] = 0; share[i] = 0; });
  for (const e of Store.all('spese')) {
    const r = e.cur === 'EUR' ? 1 : (e.r || rate());
    const tot = e.amt / r;
    net[e.by] = (net[e.by] || 0) + tot;
    if (e.tipo !== 'saldo') paid[e.by] = (paid[e.by] || 0) + tot;
    for (const [k, v] of Object.entries(e.split || {})) {
      net[k] = (net[k] || 0) - v / r;
      if (e.tipo !== 'saldo') share[k] = (share[k] || 0) + v / r;
    }
  }
  return { net, paid, share };
}
function settleUp(net) {
  // in centesimi interi: i pagamenti suggeriti pareggiano tutto, senza resti
  const ks = Object.keys(net), c = Object.fromEntries(ks.map(k => [k, Math.round(net[k] * 100)]));
  let diff = ks.reduce((x, k) => x + c[k], 0);
  for (const k of ks.slice().sort((x, y) => Math.abs(c[y]) - Math.abs(c[x]))) { if (!diff) break; const step = diff > 0 ? -1 : 1; c[k] += step; diff += step; }
  const cr = ks.filter(k => c[k] > 0).map(k => [k, c[k]]).sort((x, y) => y[1] - x[1]);
  const dr = ks.filter(k => c[k] < 0).map(k => [k, -c[k]]).sort((x, y) => y[1] - x[1]);
  const out = []; let i = 0, j = 0;
  while (i < dr.length && j < cr.length) {
    const x = Math.min(dr[i][1], cr[j][1]);
    if (x > 0) out.push({ from: dr[i][0], to: cr[j][0], amt: x / 100 });
    dr[i][1] -= x; cr[j][1] -= x;
    if (!dr[i][1]) i++; if (!cr[j][1]) j++;
  }
  return out;
}
function quotaState(tid) {
  const q = Store.get('quote', 'config');
  if (!q || !(q.chi || []).includes(tid)) return null;
  const paid = r2(Store.all('pagamenti').filter(p => p.tid === tid).reduce((a, p) => a + (+p.imp || 0), 0));
  let cum = 0;
  const rate_ = (q.rate || []).map(x => { cum += +x.imp || 0; return { ...x, ok: paid >= cum - 0.009, late: paid < cum - 0.009 && x.entro && x.entro < today() }; });
  const next = rate_.find(x => !x.ok);
  return { q, tot: +q.tot || 0, paid, left: r2(Math.max(0, (+q.tot || 0) - paid)), rate: rate_, next };
}

// ——— testata e punti ———
// Tema chiaro/scuro a portata di dito, nella testata: mostra la luna di giorno e il sole di notte (cioè dove si va toccando)
const temaDark = () => { const t = window.temaGet ? temaGet() : 'auto'; return t === 'scuro' || (t === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches); };
function temaIcon() {
  const b = $('#temabtn'); if (!b) return;
  const d = temaDark();
  b.innerHTML = d ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg>';
  b.setAttribute('aria-label', d ? 'Passa al tema chiaro' : 'Passa al tema scuro'); b.title = b.getAttribute('aria-label');
}
try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', temaIcon); } catch (e) {}
const SYNC = { local: 'Demo', connecting: 'Connessione…', slow: 'In attesa…', db: 'Condiviso', error: 'Non collegato', offline: 'Offline', join: 'Invito' };
function renderHeader() {
  if (myTrips().length > 1) $('#ttl').innerHTML = `<button type="button" class="ttlbtn" data-act="trips" aria-haspopup="dialog" aria-label="${esc(T.titolo)}: cambia viaggio"><span>${esc(T.titolo)}</span><svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
  else $('#ttl').textContent = T.titolo;
  $('#motto').textContent = T.motto;
  $('#hubbtn').hidden = !isOrg() || !!window.OSPITE;   // solo l'organizzatore: torna all'elenco dei viaggi
  temaIcon();
  const s = $('#sync'); s.textContent = Store.readonly ? 'Sola lettura' : window.OSPITE && Store.status === 'local' ? 'Ospite' : SYNC[Store.status] || 'Demo'; s.classList.toggle('on', Store.status === 'db');
  const b = $('#mebtn'); const t = meT();
  b.textContent = t ? ini(t.nome) : '?'; b.style.background = t ? colorOf(me) : 'transparent';
  const seenA = ls('seenAvvisi') || 0, seenF = ls('seenFoto') || 0;
  $('#dot-oggi').hidden = !Store.all('avvisi').some(a => a.t > seenA && a.by !== me);
  $('#dot-foto').hidden = !Store.all('foto').some(f => f.t > seenF && f.by !== me);
  $('#dot-programma').hidden = !me || !openOpts().length;
  $('#dot-giochi').hidden = !dailyTodo();
  document.title = T.titolo;
}
$('#sync').onclick = () => toast(Store.mode === 'firebase'
  ? ({ db: 'Tutto sincronizzato con il gruppo.', offline: 'Senza rete: puoi usare l\'app e aggiungere spese, si sincronizza appena torna il segnale.', error: navigator.onLine ? 'Non riesco a collegarmi al server del viaggio: quello che aggiungi resta sul telefono e si sincronizza appena il collegamento torna.' : 'Senza rete: quello che aggiungi si sincronizza appena torna il segnale.', join: 'Serve il link d\'invito dell\'organizzatore.' }[Store.status] || 'Collegamento in corso…')
  : Store.mode === 'db'
  ? 'I dati sono condivisi con chi ha accesso a questa pagina su claude.ai.'
  : window.OSPITE ? 'Modalità ospite: quello che fai resta su questo telefono e non arriva al viaggio vero.'
  : 'Modalità demo: i dati restano su questo dispositivo e non arrivano al viaggio vero.');

// ——— il giorno ———
const factIdx = {};
function optBox(s) {
  const o = s.opt, l = travellers(), mine = rsvpOf(o.id, me);
  return `<div class="optbox"><p class="meta">${esc(o.prezzo)}<br>${esc(o.entro)}</p>
  ${me ? `<div class="rsvp" role="group" aria-label="Partecipi?">${[['si', 'Partecipo'], ['forse', 'Forse'], ['no', 'No']].map(([v, t]) => `<button type="button" class="${v}" data-act="rsvp" data-opt="${o.id}" data-v="${v}" aria-pressed="${mine === v}">${t}</button>`).join('')}</div>` : ''}
  ${rsvpListHTML(s, l)}
  <p class="alt">${esc(o.alt)}</p></div>`;
}
// Chi ha risposto cosa: lo vedono tutti. Solo le righe con qualcuno dentro, "tu" al posto del proprio nome.
function rsvpListHTML(s, l) {
  const g = { si: [], forse: [], no: [], nr: [] };
  l.forEach(t => g[rsvpOf(s.opt.id, t.id) || 'nr'].push(t));
  const nm = t => t.id === me ? '<b>tu</b>' : esc(t.nome);
  const row = (k, lab) => g[k].length ? `<li class="${k}"><span class="k">${lab} · ${g[k].length}</span><span class="v">${g[k].map(nm).join(', ')}</span></li>` : '';
  const answered = g.si.length + g.forse.length + g.no.length;
  const toRemind = g.nr.filter(t => t.id !== me), past = DAYS[s.i].d < today();
  return `<ul class="rsvpl" aria-label="Risposte">${answered ? row('si', 'Partecipano') + row('forse', 'Forse') + row('no', 'Non partecipano') : '<li class="none">Nessuno ha ancora risposto</li>'}${row('nr', 'Senza risposta')}</ul>
  ${isOrg() && Store.firebase && toRemind.length && !past ? `<button class="btn sec rmd" type="button" data-act="opt-remind" data-i="${s.i}">Ricorda a chi deve rispondere (${toRemind.length})</button>` : ''}`;
}
async function optRemind(i, btn) {
  const s = optStops().find(x => x.i === i); if (!s) return;
  const l = travellers().filter(t => t.id !== me && !rsvpOf(s.opt.id, t.id));
  if (!l.length) return toast('Hanno già risposto tutti');
  btn.disabled = true;
  const r = await Store.notify({ title: T.titolo + ' · Attività facoltativa', body: `${s.n}, ${dayLabel(i)}: partecipi? Rispondi nel programma, serve per prenotare.`, url: tripLink('#programma'), tag: 'opt-' + s.opt.id, to: l.map(t => t.id) });
  btn.disabled = false;
  if (!r || r.error) return toast('Il promemoria non è partito, riprova');
  if (r.queued) return toast('Serve la connessione per mandare il promemoria');
  const got = new Set(r.reached || []), miss = l.filter(t => !got.has(t.id)).map(t => t.nome);
  toast(miss.length ? `${got.size ? `Promemoria mandato a ${got.size}. ` : ''}Senza notifiche: ${miss.join(', ')}. Scrivigli tu.` : `Promemoria mandato a ${got.size} ${got.size === 1 ? 'persona' : 'persone'}`);
}
// ——— passaporto, badge, alloggi, diario ———
const BADGES = [
  { k: 'cascate', n: 'Cacciatore di cascate', cats: ['cascata'], c: '#3d7fa6', g: 'M12 3c0 6-4 7-4 12a4 4 0 0 0 8 0c0-5-4-6-4-12z' },
  { k: 'ghiacci', n: 'Ghiaccio blu', cats: ['ghiacciaio'], c: '#4fa3c4', g: 'M4 18l5-12 3 6 2-3 6 9z' },
  { k: 'mare', n: 'Lupo di mare', cats: ['traghetto'], c: '#1c4a66', g: 'M3 15h18l-3 5H6zM8 15V9h8v6M12 9V5' },
  { k: 'strade', n: 'Re delle strade', cats: ['strada', 'pista'], c: '#b84a14', g: 'M6 21l3-6-3-4 4-4-2-4M14 21l2-6 4-4-3-4 2-4' },
  { k: 'vette', n: 'Sopra le nuvole', cats: ['funivia', 'panorama'], c: '#6b5fa8', g: 'M2 19l7-11 4 6 3-4 6 9z' },
  { k: 'pulpito', n: 'Pulpito conquistato', cats: ['trekking'], c: '#2f8f83', g: 'M4 20V10h9l3 3v7M13 10V4' },
  { k: 'natura', n: 'Spirito selvaggio', cats: ['natura', 'fauna'], c: '#5f7a3a', g: 'M12 3l4 7h-2l4 6h-5v5h-2v-5H6l4-6H8z' },
  { k: 'sauna', n: 'Vichingo della sauna', cats: ['sauna'], c: '#8a5a3a', g: 'M5 20h14M7 20v-7h10v7M9 10c0-2 2-2 2-4M13 10c0-2 2-2 2-4' },
  { k: 'laghi', n: 'Occhi di smeraldo', cats: ['lago'], c: '#1f8a7a', g: 'M3 15c3-2 6 2 9 0s6 2 9 0M3 19c3-2 6 2 9 0s6 2 9 0M12 4l3 6H9z' },
  { k: 'grotte', n: 'Esploratore di grotte', cats: ['grotta'], c: '#5a4a6e', g: 'M4 20c0-8 4-14 8-14s8 6 8 14M9 20v-4M15 20v-3M12 6v4' },
  { k: 'canyon', n: 'Re dei canyon', cats: ['canyon'], c: '#7a5230', g: 'M4 4l4 16M20 4l-4 16M10 20c1-3 3-3 4 0' },
  { k: 'vulcani', n: 'Cuore di fuoco', cats: ['vulcano', 'geotermia'], c: '#b8452a', g: 'M3 20l6-11 2 3 2-5 2 5 2-3 4 11zM11 6c0-2 2-2 2-4' },
  { k: 'bagni', n: 'Re delle pozze calde', cats: ['bagno'], c: '#3d8fa6', g: 'M4 16c2-1 4 1 6 0s4 1 6 0 4 1 4 0M4 20h16M9 12c0-2 1-2 1-4M13 12c0-2 1-2 1-4' },
  { k: 'coste', n: 'Lupo di costa', cats: ['scogliera', 'spiaggia', 'faro'], c: '#2b5d7a', g: 'M3 20h18M5 20V9l4-3v14M14 20v-6h5v6M16 14V9' },
  { k: 'storia', n: 'Custode della storia', cats: ['fortezza', 'citta', 'storia'], c: '#9a6b2f', g: 'M4 20h16M6 20v-8M10 20v-8M14 20v-8M18 20v-8M3 11l9-6 9 6z' }
];
const stopKey = (i, j) => i + '-' + j;
const stamp = (i, j) => Store.get('timbri', stopKey(i, j));
function passport() {
  const all = DAYS.flatMap((d, i) => d.stops.map((s, j) => ({ ...s, i, j }))).filter(s => !['volo', 'auto'].includes(s.c));
  const seen = all.filter(s => stamp(s.i, s.j));
  const badges = BADGES.map(b0 => { const b = (T.badge || {})[b0.k] ? { ...b0, n: T.badge[b0.k] } : b0; const t = all.filter(s => b.cats.includes(s.c)), v = t.filter(s => stamp(s.i, s.j)); return { ...b, tot: t.length, got: v.length, done: t.length > 0 && v.length === t.length }; }).filter(b => b.tot);
  return { all, seen, badges };
}
const badgeSVG = (b, size = 56) => `<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="${b.done ? b.c : 'var(--card)'}" stroke="${b.done ? '#fff' : 'var(--line)'}" stroke-width="2" ${b.done ? '' : 'stroke-dasharray="4 3"'}/><circle cx="24" cy="24" r="17" fill="none" stroke="${b.done ? 'rgba(255,255,255,.35)' : 'var(--line)'}" stroke-width="1"/><g transform="translate(12 12)" fill="none" stroke="${b.done ? '#fff' : 'var(--mute)'}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${b.g}"/></g></svg>`;
// articolo davanti a un numero: "gli 8", "gli 11", "i 17"
const artN = n => (/^(8\d*|11|11\d{3})$/.test(String(n)) ? 'gli ' : 'i ') + n;
const greet = () => { const h = new Date().getHours(); return h < 5 ? 'Buonanotte' : h < 13 ? 'Buongiorno' : h < 18 ? 'Buon pomeriggio' : 'Buonasera'; };
function routeURL(i) {
  const d = DAYS[i], from = i ? DAYS[i - 1].ll : d.stops[0].ll, to = d.base ? d.ll : d.stops[d.stops.length - 1].ll;
  const wp = d.stops.filter(s => s.c !== 'volo').map(s => s.ll).filter(ll => ll.join() !== from.join() && ll.join() !== to.join()).slice(0, 8);
  return `https://www.google.com/maps/dir/?api=1&origin=${from.join(',')}&destination=${to.join(',')}${wp.length ? '&waypoints=' + wp.map(l => l.join(',')).join('%7C') : ''}&travelmode=driving`;
}
const cover = (d, cls = 'cover') => d.art && window.ART ? `<div class="${cls}" aria-hidden="true">${ART.card(d.art)}</div>` : '';
// Alloggio: dati della prenotazione in trip.js, più quello che l'organizzatore aggiunge dall'app (wifi, note…)
const stayOf = i => { const b = (T.alloggi || {})[i], o0 = Store.get('alloggi', String(i)), o = o0 && !(o0.demo && b) ? o0 : null; return b || o ? { ...(b || {}), ...(o || {}) } : null; };
function alloggioHTML(i, big) {
  const a = stayOf(i), d = DAYS[i];
  if (!a) return isOrg() ? `<button class="btn ghost" type="button" data-act="allog-edit" data-i="${i}">+ Dettagli dell'alloggio (indirizzo, check-in, wifi)</button>` : '';
  return `<div class="stay${big ? ' big' : ''}">${big ? `<div class="k">Stanotte · ${esc(d.base)}</div>` : ''}<b class="nm">${esc(a.nome || d.base)}</b>${a.ind ? `<p>${esc(a.ind)}</p>` : ''}
  <dl>${a.checkin ? `<div><dt>Check-in</dt><dd>${esc(a.checkin)}</dd></div>` : ''}${a.checkout ? `<div><dt>Check-out</dt><dd>${esc(a.checkout)}</dd></div>` : ''}${a.accesso ? `<div><dt>Come si entra</dt><dd>${esc(a.accesso)}</dd></div>` : ''}${a.wifi ? `<div><dt>Wifi</dt><dd>${esc(a.wifi)}${a.pw ? ` · <button class="copy" type="button" data-act="copy" data-v="${esc(a.pw)}">Copia password</button>` : ''}</dd></div>` : ''}${a.host || a.tel ? `<div><dt>${a.host ? 'Host' : 'Telefono'}</dt><dd>${a.host ? esc(a.host) : ''}${a.host && a.tel ? ' · ' : ''}${a.tel ? `<a href="tel:${esc(a.tel.replace(/\s/g, ''))}">${esc(a.tel)}</a>` : ''}</dd></div>` : ''}${a.note ? `<div><dt>Note</dt><dd>${esc(a.note)}</dd></div>` : ''}</dl>
  <div class="row">${a.ind ? `<a class="btn sec" href="${gmapsAddr(a.ind)}" target="_blank" rel="noopener">Portami lì</a>` : `<a class="btn sec" href="${gmaps(d.ll)}" target="_blank" rel="noopener">Portami lì</a>`}${isOrg() ? `<button class="btn ghost" type="button" data-act="allog-edit" data-i="${i}">Modifica</button>` : ''}${a.demo ? '<span class="small mute">esempio</span>' : ''}</div></div>`;
}
function diaryHTML(i) {
  const list = travellers().map(t => ({ t, e: Store.get('diario', i + '_' + t.id) })).filter(x => x.e);
  const open = DAYS[i].d <= today();
  if (!open && !list.length) return '';
  const mine = Store.get('diario', i + '_' + me);
  return `<div class="diary"><span class="hand">Diario di bordo</span>${list.map(x => `<div class="entry">${av(x.t.id)}<p><q>${esc(x.e.txt)}</q></p></div>`).join('')}
  ${me && open ? `<button class="btn ghost" type="button" data-act="diario" data-i="${i}">${mine ? 'Modifica il tuo momento' : 'Scrivi il tuo momento della giornata'}</button>` : ''}</div>`;
}
function dayHTML(d, i) {
  const s = sun(d.d, d.ll[0], d.ll[1]), rit = d.rit ? ritOf(i) : null;
  const facts = d.sap || [], fi = (factIdx[i] || 0) % Math.max(1, facts.length);
  const li = (x, j) => {
    const st = stamp(i, j), stampable = !['volo', 'auto'].includes(x.c);
    return `<li class="${x.opt ? 'opt' : ''}${st ? ' seen' : ''}">${x.foto && SC.some(s => s.k === x.foto) ? `<a class="sthumb" href="#scopri" data-act="scopri-go" data-k="${x.foto}" aria-label="Foto di ${esc(x.n)}"><img src="${imgURL(x.foto)}" alt="" loading="lazy"></a>` : ''}${x.h ? `<div class="t">${esc(x.h)}</div>` : ''}<span class="n">${esc(x.n)}</span>${x.s && (x.s === 'risk' || isOrg()) ? ` <span class="tag ${x.s}">${esc(x.why)}</span>` : ''}${x.opt ? ' <span class="tag opt">facoltativa</span>' : ''}<p>${esc(x.p)}</p>
    ${x.trek ? `<div class="trek"><div><b>${esc(x.trek.km)}</b><small>andata e ritorno</small></div><div><b>${esc(x.trek.su)}</b><small>dislivello</small></div><div><b>${esc(x.trek.ore)}</b><small>a piedi</small></div><div><b>${esc(x.trek.diff)}</b><small>difficoltà</small></div></div>` : ''}
    ${x.opt ? optBox({ ...x, i }) : ''}<div class="row acts"><a class="nav" href="${gnav(x.ll)}" target="_blank" rel="noopener">Naviga →</a>${stampable && me ? `<button class="stampbtn" type="button" data-act="stamp" data-i="${i}" data-j="${j}" aria-pressed="${!!st}">${st ? `<span class="ink">✓</span> Visto${st.by ? ' · ' + esc(nameOf(st.by)) : ''}` : 'Ci siamo stati'}</button>` : ''}</div></li>`;
  };
  return `<div class="day" id="day-${i}">${cover(d)}<div class="dayin"><h3>Giorno ${i + 1} · ${esc(d.t)}</h3><p class="sub">${fmtD(d.d)}${d.base ? ' · si dorme a <b>' + esc(d.base) + '</b>' : ''}</p>
  <div class="facts${d.km ? ' f4' : ''}"><div><small>${rit ? 'Partenza' : 'Guida'}</small><b>${esc(rit ? rit.h : d.drive)}</b></div>${d.km ? `<div><small>In auto</small><b>${kmFmt(d.km)} km</b></div>` : ''}<div><small>Tramonto</small><b>${s.set}</b></div><div><small>Luce</small><b>${s.len}</b></div></div>
  ${meteoSlot(i)}
  ${roadHTML(i)}
  <a class="btn sec wide route" href="${routeURL(i)}" target="_blank" rel="noopener">Percorso del giorno in Google Maps</a>
  <ol class="stops">${d.stops.map(li).join('')}
  ${d.base ? `<li class="base"><span class="n">Notte a ${esc(d.base)}</span><p>Alba ${s.rise} · guida del giorno ${esc(d.drive)}${kmTxt(d)}</p>${alloggioHTML(i)}</li>` : ''}</ol>
  ${d.b ? `<div class="planb"><b>Piano B.</b> ${esc(d.b)}</div>` : ''}
  ${diaryHTML(i)}
  ${facts.length ? `<div class="fact"><span class="hand">Lo sapevi?</span><p>${esc(facts[fi])}</p>${facts.length > 1 ? `<button type="button" data-act="fact" data-i="${i}">Un'altra curiosità →</button>` : ''}</div>` : ''}</div></div>`;
}

// ——— OGGI ———
let showAllNews = false, preview = 0;
// Sondaggio dentro un avviso: si vota toccando un'opzione, si cambia idea toccandone un'altra
const pollVotes = aid => Store.all('reazioni').filter(r => r.poll === aid);
function pollHTML(a) {
  const V = pollVotes(a.id), mine = V.find(v => v.tid === me), n = V.length, tot = travellers().length;
  return `<div class="poll" role="group" aria-label="Sondaggio">${a.opts.map((o, k) => {
    const who = V.filter(v => v.o === k), pct = n ? Math.round(who.length / n * 100) : 0, on = mine && mine.o === k;
    return `<button type="button" class="popt${on ? ' on' : ''}" data-act="vote" data-a="${esc(a.id)}" data-o="${k}" aria-pressed="${!!on}"${me ? '' : ' disabled'}><span class="pbar" style="width:${pct}%"></span><span class="ptx">${on ? '✓ ' : ''}${esc(o)}</span><span class="pn">${who.length || ''}</span>${who.length ? `<span class="pwho">${who.map(v => esc(nameOf(v.tid))).join(', ')}</span>` : ''}</button>`;
  }).join('')}<small class="mute">${n} su ${tot} ${n === 1 ? 'ha votato' : 'hanno votato'}${mine ? ' · tocca di nuovo per togliere il voto' : ''}</small></div>`;
}
function newsHTML() {
  const pin = a => a.tipo === 'urgente' && Date.now() - a.t < 864e5 ? 1 : 0;
  const list = Store.all('avvisi').sort((a, b) => (pin(b) - pin(a)) || (b.t - a.t)), shown = showAllNews ? list : list.slice(0, 3);
  if (!list.length && !isOrg()) return '';
  return `<div class="h2row"><h2>Comunicazioni</h2>${isOrg() ? `<button class="btn sec" type="button" data-act="news-new">+ Avviso</button>` : ''}</div>
  ${list.length ? `<ul class="news">${shown.map(a => `<li class="${esc(a.tipo)}${isOrg() ? ' can' : ''}"><div class="k">${esc(AV_T[a.tipo] || 'Info')} · ${esc(nameOf(a.by))} · ${rel(a.t)}${a.day != null && a.day !== '' ? ' · ' + esc(dayLabel(+a.day)) : ''}</div><p>${esc(a.txt)}</p>${a.opts && a.opts.length ? pollHTML(a) : ''}${isOrg() ? `<button class="x" type="button" data-act="news-del" data-id="${esc(a.id)}" aria-label="Elimina avviso">×</button>` : ''}</li>`).join('')}</ul>
  ${list.length > 3 ? `<button class="btn ghost" type="button" data-act="news-all">${showAllNews ? 'Mostra meno' : `Vedi tutti (${list.length})`}</button>` : ''}` : `<p class="mute small">Nessun avviso pubblicato. Quello che scrivi qui compare in cima alla schermata di tutti.</p>`}`;
}
// ——— meteo: previsioni MET Norway (yr.no), gratuite anche per uso commerciale con citazione della fonte ———
// Si chiede una volta ogni 2 ore per posto e si tiene in memoria: senza rete resta l'ultima previsione.
const MET_SYM = [[/thunder/, '⛈️', 'Temporale'], [/snow/, '❄️', 'Neve'], [/sleet/, '🌨️', 'Nevischio'], [/showers/, '🌦️', 'Rovesci'], [/heavyrain/, '🌧️', 'Pioggia forte'], [/lightrain/, '🌧️', 'Pioggia debole'], [/rain/, '🌧️', 'Pioggia'], [/fog/, '🌫️', 'Nebbia'], [/cloudy/, '☁️', 'Nuvoloso'], [/partlycloudy/, '⛅', 'Parzialmente nuvoloso'], [/fair/, '🌤️', 'Poco nuvoloso'], [/clearsky/, '☀️', 'Sereno']];
const metSym = c => { c = String(c || '').replace(/_(day|night|polartwilight)$/, ''); if (c === 'partlycloudy') return ['⛅', 'Parzialmente nuvoloso']; const m = MET_SYM.find(([r]) => r.test(c)); return m ? [m[1], m[2]] : ['', '']; };
const tzDate = t => new Intl.DateTimeFormat('sv-SE', { timeZone: T.tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(t));
const tzHour = t => +new Intl.DateTimeFormat('en-GB', { timeZone: T.tz, hour: '2-digit', hourCycle: 'h23' }).format(new Date(t));
const meteoMem = {}, meteoBusy = {};
function meteoSummaries(series) {
  const out = {};
  for (const e of series) {
    const t = Date.parse(e.time), k = tzDate(t), h = tzHour(t), d = e.data || {}, x = (d.instant || {}).details || {};
    const o = out[k] || (out[k] = { min: 99, max: -99, mm: 0, sym: '', symH: 99 });
    if (x.air_temperature != null) { o.min = Math.min(o.min, x.air_temperature); o.max = Math.max(o.max, x.air_temperature); }
    if (d.next_1_hours) o.mm += (d.next_1_hours.details || {}).precipitation_amount || 0;
    else if (d.next_6_hours && h % 6 === 0) o.mm += (d.next_6_hours.details || {}).precipitation_amount || 0;
    const sc = (d.next_6_hours || d.next_1_hours || {}).summary;
    if (sc && Math.abs(h - 12) < o.symH) { o.sym = sc.symbol_code; o.symH = Math.abs(h - 12); }
  }
  for (const k in out) { const o = out[k]; if (o.min > o.max) delete out[k]; else { o.mm = Math.round(o.mm * 10) / 10; delete o.symH; } }
  return out;
}
async function meteoFor(ll) {
  const k = 'meteo:' + ll[0].toFixed(3) + ',' + ll[1].toFixed(3);
  let c = meteoMem[k]; if (!c) { try { c = JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) {} }
  if (c && Date.now() - c.t < 2 * 36e5) return (meteoMem[k] = c);
  if (!navigator.onLine) return c || null;
  if (meteoBusy[k]) return meteoBusy[k];
  return (meteoBusy[k] = fetch(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${ll[0].toFixed(4)}&lon=${ll[1].toFixed(4)}`)
    .then(r => r.ok ? r.json() : Promise.reject(r.status))
    .then(j => { const n = { t: Date.now(), days: meteoSummaries((j.properties || {}).timeseries || []) }; meteoMem[k] = n; try { localStorage.setItem(k, JSON.stringify(n)); } catch (e) {} return n; })
    .catch(() => c || null).finally(() => { delete meteoBusy[k]; }));
}
// Segnaposto nelle schede: si riempiono dopo, quando arriva la previsione (solo nei ~9 giorni coperti)
const meteoSlot = i => { const d = DAYS[i]; if (!d || !d.ll) return ''; const ahead = (pd(d.d) - pd(realToday())) / 864e5; return ahead >= 0 && ahead <= 9 ? `<div class="meteo" data-meteo="${i}" aria-live="polite"></div>` : ''; };
const meteoIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { meteoIO.unobserve(e.target); loadMeteo(e.target); } })) : null;
function fillMeteo() {
  document.querySelectorAll('[data-meteo]:not([data-done])').forEach(el => { el.dataset.done = '1'; meteoIO ? meteoIO.observe(el) : loadMeteo(el); });
}
new MutationObserver(() => fillMeteo()).observe(document.querySelector('main'), { childList: true, subtree: true });
async function loadMeteo(el) {
    const i = +el.dataset.meteo, d = DAYS[i], c = await meteoFor(d.ll), x = c && c.days[d.d];
    if (!x) { el.remove(); return; }
    const [ic, lab] = metSym(x.sym), old = Date.now() - c.t > 3 * 36e5;
    el.innerHTML = `<span class="ic" aria-hidden="true">${ic}</span><span><b>${Math.round(x.max)}° / ${Math.round(x.min)}°</b> · ${esc(lab || 'Previsione')}${x.mm >= 0.5 ? ` · ${String(x.mm).replace('.', ',')} mm` : ''}<small>${d.base ? 'a ' + esc(d.base) : ''}${old ? ` · previsione delle ${new Date(c.t).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })}` : ''}</small></span>`;
}
// ——— strade: condizioni in tempo reale e link ufficiali per paese ———
// Islanda: tratti di Vegagerðin sul percorso del giorno, aggiornati ogni mezz'ora da GitHub Actions (ramo "dati").
// Norvegia: allerte meteo MET Norway (neve, vento, ghiaccio, valanghe...) nei punti del giorno.
// Croazia e altri: solo i link ufficiali. In tempo reale si vede dai 3 giorni prima (l'organizzatore sempre).
const STRADE = {
  Islanda: { tel: ['1777', 'Informazioni sulle strade (Vegagerðin)'], link: [
    ['https://umferdin.is/en', 'Mappa delle strade', 'aperte, chiuse, neve e ghiaccio'], ['https://en.vedur.is/weather/forecasts/areas/', 'Meteo e allerte', 'Istituto meteorologico islandese'],
    ['https://safetravel.is/', 'SafeTravel', 'allerte di sicurezza in corso'], ['https://www.vegagerdin.is/en/travel-info/mountain-roads', 'Strade degli Highlands', 'apertura delle piste F']] },
  Norvegia: { tel: ['175', 'Informazioni sul traffico (dall\'estero +47 22 175 175)'], link: [
    ['https://www.vegvesen.no/trafikk/', 'Mappa del traffico', 'chiusure, lavori, code'], ['https://www.vegvesen.no/fjelloverganger', 'Passi di montagna', 'aperti, chiusi o in colonna'],
    ['https://www.yr.no/en', 'Meteo yr.no', 'previsioni e allerte'], ['https://www.varsom.no/en/', 'Varsom', 'valanghe, frane e piene']] },
  Croazia: { tel: ['1987', 'Soccorso stradale HAK'], link: [
    ['https://www.hak.hr/info/stanje-na-cestama/', 'Stato delle strade', 'HAK, aggiornato ogni giorno, in croato'], ['https://meteo.hr/index_en.php', 'Meteo', 'servizio meteorologico croato']] }
};
const RD_URL = 'https://raw.githubusercontent.com/DaniBigJack/Viaggi/dati/strade-is.json';
const RD_IT = { GREIDFAERT: ['ok', 'Percorribile'], HALKUBLETTIR: ['warn', 'Tratti ghiacciati'], HALKA: ['warn', 'Ghiaccio sulla strada'], SNJOTHEKJA: ['warn', 'Neve sulla strada'],
  KRAPI: ['warn', 'Neve bagnata'], KRAP: ['warn', 'Neve bagnata'], THAEFINGUR: ['warn', 'Neve bagnata'], SKAFRENNINGUR: ['warn', 'Neve portata dal vento'], THUNGFAERT: ['bad', 'Difficile, solo 4x4'],
  OFAERT: ['bad', 'Impraticabile'], OFAERT_VEDUR: ['bad', 'Impraticabile per il meteo'], OFAERT_ANNAD: ['bad', 'Impraticabile'], LOKAD: ['bad', 'Chiusa'],
  OTHEKKT: ['nd', 'Nessuna informazione'], EKKI_I_THJONUSTU: ['nd', 'Senza servizio invernale'] };
const RD_EXTRA = { ELJAGANGUR: 'rovesci di neve', SANDBYLUR: 'tempesta di sabbia', ALLUR_AKSTUR_BANN: 'divieto di transito', SKAFRENNINGUR: 'neve portata dal vento' };
const MET_EV = { wind: 'Vento forte', gale: 'Burrasca', snow: 'Neve', rain: 'Pioggia forte', rainFlood: 'Pioggia e piene', flood: 'Piene dei fiumi', ice: 'Ghiaccio', icing: 'Ghiaccio', blowingSnow: 'Neve e vento', avalanches: 'Valanghe', landslide: 'Frane', forestFire: 'Rischio incendi', polarLow: 'Bassa polare', lightning: 'Fulmini', stormSurge: 'Mareggiate', drivingConditions: 'Guida difficile' };
const MET_LV = { yellow: 'gialla', orange: 'arancione', red: 'rossa' };
const tripBase = () => String(T.id).replace(/-(prova|ospite)$/, '');
const roadLive = i => { const ahead = (pd(DAYS[i].d) - pd(realToday())) / 864e5; return isOrg() || (ahead >= 0 && ahead <= 3); };
function roadHTML(i) {
  const R = STRADE[T.paese], d = DAYS[i]; if (!R || !d.km) return '';
  const live = roadLive(i) && (T.paese === 'Islanda' || T.paese === 'Norvegia');
  return `<details class="road" data-road="${i}"${live ? ' data-live="1"' : ''}><summary><span class="ic" aria-hidden="true">🛣️</span><span><b>Strade del giorno</b><small class="rsum">${live ? 'Controllo le condizioni…' : (T.paese === 'Islanda' || T.paese === 'Norvegia') ? 'Condizioni in tempo reale dai 3 giorni prima' : 'Link ufficiali su strade e meteo'}</small></span></summary>
  <div class="rbody"><div class="rlive" aria-live="polite"></div>
  <ul class="rlinks">${R.link.map(([u, n, s]) => `<li><a href="${u}" target="_blank" rel="noopener"><b>${esc(n)}</b><small>${esc(s)}</small></a></li>`).join('')}<li><a href="tel:${R.tel[0]}"><b>📞 ${R.tel[0]}</b><small>${esc(R.tel[1])}</small></a></li></ul></div></details>`;
}
const rdMem = {}, cacheGet = (k, ms) => { let c = rdMem[k]; if (!c) { try { c = JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) {} } return c && Date.now() - c.t < ms ? c : (c ? { ...c, old: true } : null); };
const cachePut = (k, v) => { rdMem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
async function roadIS() {
  const c = cacheGet('strade:is', 10 * 6e4); if (c && !c.old) return c;
  try { const j = await fetch(RD_URL + '?t=' + Math.floor(Date.now() / 3e5), { cache: 'no-store' }).then(r => r.ok ? r.json() : Promise.reject(r.status)); const v = { t: Date.now(), j }; cachePut('strade:is', v); return v; }
  catch (e) { return c; }
}
async function alertsNO(pts) {
  const out = {};
  for (const ll of pts) {
    const k = 'allerte:' + ll[0].toFixed(2) + ',' + ll[1].toFixed(2), c = cacheGet(k, 30 * 6e4);
    let v = c;
    if (!c || c.old) { try { const j = await fetch(`https://api.met.no/weatherapi/metalerts/2.0/current.json?lang=en&lat=${ll[0].toFixed(3)}&lon=${ll[1].toFixed(3)}`).then(r => r.ok ? r.json() : Promise.reject(r.status)); v = { t: Date.now(), f: (j.features || []).filter(f => (f.properties || {}).geographicDomain !== 'marine').map(f => f.properties) }; cachePut(k, v); } catch (e) {} }
    (v && v.f || []).forEach(p => { out[p.id] = p; });
  }
  return Object.values(out);
}
const hhmm = t => new Date(t).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
async function loadRoad(el) {
  const i = +el.dataset.road, box = el.querySelector('.rlive'), sum = el.querySelector('.rsum'), d = DAYS[i];
  if (!el.dataset.live) return;
  if (T.paese === 'Islanda') {
    const v = await roadIS(), j = v && v.j, ids = j && j.map && j.map[tripBase()] && j.map[tripBase()][i];
    if (!ids) { sum.textContent = 'Condizioni non disponibili ora: usa i link qui sotto'; return; }
    const rows = ids.map(id => j.s[id]).filter(Boolean).map(r => { const m = RD_IT[r[1]] || ['warn', r[2] || r[1]]; return { n: r[0], k: m[0], l: m[1], x: RD_EXTRA[r[3]] || '' }; });
    const sev = { bad: 0, warn: 1, nd: 2, ok: 3 }, prob = rows.filter(r => r.k === 'bad' || r.k === 'warn').sort((a, b) => sev[a.k] - sev[b.k]), nd = rows.filter(r => r.k === 'nd').length, bad = prob.filter(r => r.k === 'bad').length;
    sum.innerHTML = bad ? `<span class="rd bad">${bad} ${bad === 1 ? 'tratto chiuso o impraticabile' : 'tratti chiusi o impraticabili'}</span>` : prob.length ? `<span class="rd warn">${prob.length} ${prob.length === 1 ? 'tratto' : 'tratti'} con neve o ghiaccio</span>` : `<span class="rd ok">Strade del percorso percorribili</span>`;
    if (bad || prob.length) el.classList.add(bad ? 'isbad' : 'iswarn');
    const fino = (j.t ? hhmm(Date.parse(j.t)) : '');
    box.innerHTML = `${prob.length ? `<ul class="rlist">${prob.slice(0, 8).map(r => `<li class="${r.k}"><b>${esc(r.l)}</b>${r.x ? ' · ' + esc(r.x) : ''}<small>${esc(r.n)}</small></li>`).join('')}</ul>${prob.length > 8 ? `<p class="small mute">e altri ${prob.length - 8} tratti: guarda la mappa ufficiale.</p>` : ''}` : `<p class="small">Su tutti i ${rows.length - nd} tratti controllati del percorso la strada è percorribile.</p>`}
    ${nd ? `<p class="small mute">${nd} ${nd === 1 ? 'tratto' : 'tratti'} senza informazioni: di solito strade secondarie o piste senza servizio invernale.</p>` : ''}
    <p class="small mute">Dati di Vegagerðin${fino ? ', aggiornati alle ' + fino : ''}${v.old ? ' (senza rete: ultimo dato salvato)' : ''}. Prima di partire controlla sempre la mappa ufficiale.</p>`;
  } else if (T.paese === 'Norvegia') {
    const pts = [d.ll, ...d.stops.filter((x, j) => j % 3 === 1).map(x => x.ll)].slice(0, 4), al = await alertsNO(pts);
    if (!al.length) { sum.innerHTML = '<span class="rd ok">Nessuna allerta meteo sul percorso</span>'; box.innerHTML = `<p class="small mute">Allerte di MET Norway (neve, vento, ghiaccio, valanghe, frane) controllate adesso. Chiusure e passi di montagna: link qui sotto.</p>`; return; }
    const lv = p => (String(p.awareness_level || '').split(';')[1] || '').trim(), rank = { red: 0, orange: 1, yellow: 2 };
    al.sort((a, b) => (rank[lv(a)] ?? 3) - (rank[lv(b)] ?? 3));
    el.classList.add(lv(al[0]) === 'yellow' ? 'iswarn' : 'isbad');
    sum.innerHTML = `<span class="rd ${lv(al[0]) === 'yellow' ? 'warn' : 'bad'}">${al.length} ${al.length === 1 ? 'allerta meteo' : 'allerte meteo'} sul percorso</span>`;
    box.innerHTML = `<ul class="rlist">${al.map(p => `<li class="${lv(p) === 'yellow' ? 'warn' : 'bad'}"><b>${esc(MET_EV[p.event] || p.eventAwarenessName || p.event)}</b> · allerta ${esc(MET_LV[lv(p)] || lv(p))}${p.eventEndingTime ? ' · fino alle ' + hhmm(Date.parse(p.eventEndingTime)) + ' del ' + new Date(p.eventEndingTime).toLocaleDateString('it-IT', { day: 'numeric', month: 'short' }) : ''}<small>${esc(p.area || '')}${p.description ? ' — ' + esc(p.description) : ''}</small></li>`).join('')}</ul>
    <p class="small mute">Allerte di MET Norway (in inglese nel dettaglio). Chiusure e passi di montagna: link qui sotto.</p>`;
  }
}
const roadIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { roadIO.unobserve(e.target); loadRoad(e.target); } })) : null;
new MutationObserver(() => document.querySelectorAll('[data-road]:not([data-done])').forEach(el => { el.dataset.done = '1'; roadIO ? roadIO.observe(el) : loadRoad(el); })).observe(document.querySelector('main'), { childList: true, subtree: true });
function tomorrowHTML() {
  const t1 = addDays(today(), 1), i = dayIdx(t1);
  if (i < 0 || !DAYS[i].rit) return '';
  const d = DAYS[i], rit = ritOf(i), first = d.stops[0];
  return `<div class="tomorrow"><div class="k">Domani · ${fmtD(d.d)}${rit.edited ? ' · aggiornato' : ''}</div><div class="h">${esc(rit.h)}</div>
  <p><b>${esc(rit.dove)}</b></p><p>Prima tappa: ${esc(first.n)} · guida ${esc(d.drive)}${kmTxt(d)}${d.base ? ' · notte a ' + esc(d.base) : ''}</p>
  ${meteoSlot(i)}
  ${isOrg() ? `<button class="btn" type="button" data-act="rit-edit" data-i="${i}">Modifica il ritrovo</button>` : ''}</div>`;
}
function nudgesHTML() {
  if (!me) return '';
  const out = [];
  const dt = dailyTodo(); if (dt && phase() !== 'post') out.push(`<a class="nudge" href="#giochi"><span><b>Giochi di oggi</b><br><span class="small mute">La missione e il quiz del giorno</span></span><span class="n">${dt}</span></a>`);
  const open = openOpts();
  if (open.length) out.push(`<a class="nudge" href="#programma"><span><b>Attività facoltative</b><br><span class="small mute">Dicci se partecipi</span></span><span class="n">${open.length}</span></a>`);
  const q = quotaState(me);
  if (q && q.next) out.push(`<a class="nudge" href="#spese" data-act="go-quota"><span><b>${esc(q.next.n)}: ${fmtE(+q.next.imp)}</b><br><span class="small mute">${q.next.late ? 'Scaduto il' : 'Entro il'} ${q.next.entro ? fmtS(q.next.entro) : '—'}</span></span><span class="n">${fmtE(q.left)}</span></a>`);
  const tu = settleUp(balances().net).filter(x => x.from === me);
  if (tu.length && phase() !== 'pre') out.push(`<a class="nudge" href="#spese"><span><b>Spese da pareggiare</b><br><span class="small mute">${tu.map(x => 'a ' + esc(nameOf(x.to))).join(', ')}</span></span><span class="n">${fmtE(tu.reduce((a, x) => a + x.amt, 0))}</span></a>`);
  return out.join('');
}
function passHTML(compact) {
  const p = passport(), done = p.badges.filter(b => b.done).length;
  if (compact) return `<a class="nudge pass" href="#mappa"><span><b>Passaporto del gruppo</b><br><span class="small mute">${p.seen.length} tappe su ${p.all.length} · ${done} badge su ${p.badges.length}</span></span><span class="n">${Math.round(p.seen.length / Math.max(1, p.all.length) * 100)}%</span></a>`;
  return `<div class="passport"><div class="row" style="align-items:baseline"><h2 style="margin:0;flex:1">Passaporto</h2><b class="pct">${p.seen.length}/${p.all.length}</b></div>
  <p class="mute small" style="margin:4px 0 10px">Ogni volta che il gruppo arriva a una tappa, toccate "Ci siamo stati": il timbro vale per tutti e sblocca i badge.</p>
  <div class="prog"><i style="width:${p.seen.length / Math.max(1, p.all.length) * 100}%"></i></div>
  <div class="badges">${p.badges.map(b => `<div class="badge${b.done ? ' on' : ''}">${badgeSVG(b)}<b>${esc(b.n)}</b><small>${b.got}/${b.tot}</small></div>`).join('')}</div></div>`;
}
// Cartolina in ordine: dal 13 dicembre 2026 una tappa al giorno, dal giorno 1 all'ultimo, poi si ricomincia
const PC_START = '2026-12-13';
function postcardHTML() {
  const n = Math.max(0, Math.round((pd(today()) - pd(PC_START)) / 864e5)), i = n % DAYS.length, d = DAYS[i];
  const f = (d.sap || [])[Math.floor(n / DAYS.length) % Math.max(1, (d.sap || []).length)];
  return `<div class="postcard">${cover(d, 'pcart')}<div class="pctext"><span class="hand">Un assaggio del viaggio</span><b>Giorno ${i + 1} · ${esc(d.t)}</b><p class="small mute" style="margin:2px 0 0">Cartolina ${i + 1} di ${DAYS.length} · ogni giorno la tappa successiva</p>${f ? `<p>${esc(f)}</p>` : ''}<a class="btn ghost" href="#programma" data-act="open-day" data-i="${i}">Vedi il giorno →</a></div></div>`;
}
function renderOggi() {
  const el = $('#v-oggi'), ph = phase(), td = today(), nm = meT() ? meT().nome : '';
  let h = '';
  if (ph === 'pre') {
    const left = Math.round((pd(T.start) - pd(td)) / 864e5), done = ls('todo') || {};
    h += `<div class="hero"><p class="hi">${greet()}${nm ? ', ' + esc(nm) : ''}</p><div class="big">${left === 1 ? 'Domani!' : left + ' giorni'}</div><p>alla partenza, ${fmtD(T.start)} ${T.start.slice(0, 4)}. ${DAYS.length} giorni${T.giro ? ' tra ' + esc(T.giro) : ''}.</p>${mapSVG(null, 'hero')}</div>`;
    h += newsHTML() + tomorrowHTML() + pushNudgeHTML() + nudgesHTML() + reelHTML();
    if (isOrg()) { const left = T.todo.filter(([k]) => !done[k]).length; h += `<details class="orgtodo"><summary><b>Da organizzare</b><span class="n">${left ? left + ' da fare' : 'tutto fatto'}</span></summary><ul class="todo">${T.todo.map(([k, a, b, w]) => `<li class="${done[k] ? 'done' : ''}"><input type="checkbox" data-act="todo" data-k="${k}" id="td-${k}" ${done[k] ? 'checked' : ''}><label for="td-${k}"><b>${esc(a)}</b><small>${esc(b)}</small></label><span class="when">${esc(w)}</span></li>`).join('')}</ul></details>`; }
    h += `<a class="tolist" href="#programma">Il programma completo, giorno per giorno <span aria-hidden="true">→</span></a>`;
  } else if (ph === 'during') {
    const i = dayIdx(td), d = DAYS[i];
    const eve = new Date().getHours() >= 15;
    h += `<div class="hero art">${cover(d, 'heroart')}<div class="hin"><p class="hi">${greet()}${nm ? ', ' + esc(nm) : ''}</p><div class="big">Giorno ${i + 1}</div><p>${esc(d.t)}${d.base ? ' · stanotte a ' + esc(d.base) : ''}</p></div></div>`;
    h += newsHTML() + (eve ? tomorrowHTML() : '');
    if (d.base && eve) h += `<h2>Dove dormiamo</h2>` + (alloggioHTML(i, true) || `<p class="mute">Notte a ${esc(d.base)}.</p>`);
    h += `<div class="quick"><button class="btn" type="button" data-act="exp-new">+ Spesa</button><button class="btn sec" type="button" data-act="photo-pick">Carica foto</button></div>`;
    if (me && eve && !Store.get('diario', i + '_' + me)) h += `<button class="nudge" type="button" data-act="diario" data-i="${i}"><span><b>Il tuo momento di oggi</b><br><span class="small mute">Una riga per il diario di bordo: finirà nel Rewind</span></span><span class="n">✎</span></button>`;
    h += pushNudgeHTML() + nudgesHTML() + sitiCard() + passHTML(true);
    h += `<h2>Oggi</h2>${dayHTML(d, i)}` + (eve ? '' : tomorrowHTML());
    if (d.base && !eve) h += `<h2>Dove dormiamo</h2>` + (alloggioHTML(i, true) || `<p class="mute">Notte a ${esc(d.base)}.</p>`);
  } else {
    const fb = Store.get('feedback', me), nf = Store.all('foto').length, p = passport();
    h += `<div class="hero art">${cover(DAYS[DAYS.length - 1], 'heroart')}<div class="hin"><p class="hi">${fmtD(T.start)} – ${fmtD(T.end)}</p><div class="big">Bentornati${nm ? ', ' + esc(nm) : ''}</div><p>${nf ? nf + ' foto, ' : ''}${p.seen.length} tappe timbrate, ${p.badges.filter(b => b.done).length} badge. Rivivi il viaggio in un minuto.</p><button class="btn" type="button" data-act="rewind">Guarda il Rewind</button></div></div>`;
    if (me && !fb) h += `<button class="nudge" type="button" data-act="feedback"><span><b>Com'è andata?</b><br><span class="small mute">Due minuti per dirci cosa ti è piaciuto e cosa cambiare</span></span><span class="n">→</span></button>`;
    else if (fb) h += `<p class="mute small" style="margin-top:14px">Grazie per il tuo feedback.</p>`;
    h += nudgesHTML() + newsHTML();
    if ((T.prossimi || []).length) h += `<h2>Le prossime partenze</h2>${T.prossimi.map(p => `<div class="card"><b>${esc(p.t)}</b> · <span class="mute">${esc(p.d)}</span><br>${esc(p.p)}</div>`).join('')}`;
  }
  el.innerHTML = h;
  reelMount(el);
  if (curView === 'oggi') { const mx = Math.max(0, ...Store.all('avvisi').map(a => a.t)); if (mx > (ls('seenAvvisi') || 0)) ls('seenAvvisi', mx); }
}

// ——— SCOPRI: foto vere dei luoghi ———
const SC = T.scopri || [];
const imgURL = k => VIAGGIO.dir + '/img/' + k + '.jpg';
// Km stimati in auto (calcolati su strada, traghetti esclusi): per giorno e in tutto
const kmFmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const kmTot = () => DAYS.reduce((s, d) => s + (d.km || 0), 0);
const kmTxt = d => d && d.km ? ` · circa ${kmFmt(d.km)} km` : '';
const credit = s => `Foto: ${/^https:\/\//.test(s.cr.u) ? `<a href="${esc(s.cr.u)}" target="_blank" rel="noopener">${esc(s.cr.a)}</a>` : esc(s.cr.a)} · ${/^https:\/\//.test(s.cr.lu) ? `<a href="${esc(s.cr.lu)}" target="_blank" rel="noopener">${esc(s.cr.l)}</a>` : esc(s.cr.l)}`;
const attese = k => Store.all('attese').filter(a => a.k === k);
// ——— Trailer del viaggio: le foto dei luoghi in sequenza, come un video ———
const REEL_MS = 3500;
let reelI = 0, reelTimer = null, reelObs = null;
function reelHTML() {
  if (SC.length < 2) return '';
  const L = [...SC].sort((a, b) => a.day - b.day);
  return `<h2>Il trailer del viaggio</h2><div class="reel" id="reel" role="region" aria-roledescription="presentazione" aria-label="Il trailer del viaggio: ${L.length} luoghi in sequenza">
    <div class="rbars" aria-hidden="true">${L.map(() => '<i><b></b></i>').join('')}</div>
    ${L.map((x, k) => `<figure class="rsl" data-k="${esc(x.k)}" aria-hidden="true"><img src="${imgURL(x.k)}" alt="" ${k > 1 ? 'loading="lazy"' : ''}><figcaption><small>Giorno ${x.day + 1} · ${esc(x.n)}</small><b>${esc(x.hook)}</b></figcaption></figure>`).join('')}
    <button class="rtap rprev" type="button" aria-label="Foto precedente"></button><button class="rtap rnext" type="button" aria-label="Foto successiva"></button>
    <button class="rplay" type="button" aria-label="Metti in pausa">❚❚</button>
    <button class="rmus" type="button" data-act="musica" aria-pressed="${musOn() ? 'true' : 'false'}" aria-label="${musOn() ? 'Togli la musica' : 'Metti la musica'}">${musSVG(musOn())}</button>
    <a class="rgo" href="#scopri" data-act="scopri-go" data-k="">Scopri →</a></div>
  <div class="reelacts"><a class="tolist" href="#scopri">Tutti ${artN(L.length)} luoghi, uno per uno <span aria-hidden="true">→</span></a><button class="shr" type="button" data-act="story-count">${shareSVG} Conto alla rovescia in una storia</button></div>`;
}
// ——— musica del trailer ———
// Brano originale (audio/trailer.*), in loop. Parte quando il trailer è in vista, si ferma quando esce o si cambia pagina.
// I browser la fanno partire solo dopo un primo tocco sulla pagina: se è bloccata, riparte al primo tocco.
const MUS = window.MUS = { a: null, want: false, fade: 0, blocked: false };
const musOn = () => { try { return localStorage.getItem('musica') !== '0'; } catch (e) { return true; } };
const musSVG = on => `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/>${on ? '<path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>' : '<path d="M17 9l5 6M22 9l-5 6"/>'}</svg>`;
function musEl() {
  if (MUS.a) return MUS.a;
  const a = new Audio(), mp4 = a.canPlayType('audio/mp4; codecs="mp4a.40.2"');
  a.src = 'audio/trailer.' + (mp4 ? 'm4a' : 'webm'); a.loop = true; a.preload = 'none'; a.volume = 0;
  return MUS.a = a;
}
// Dissolvenza solo in entrata, e al massimo 12 passi: su iPhone il volume non si può cambiare da una pagina web.
function musFade(to) {
  const a = MUS.a; if (!a) return; clearInterval(MUS.fade); let n = 0;
  MUS.fade = setInterval(() => { if (++n > 12 || Math.abs(to - a.volume) <= .05) { a.volume = to; clearInterval(MUS.fade); } else a.volume = Math.min(1, Math.max(0, a.volume + (to > a.volume ? .05 : -.05))); }, 60);
}
// Stop immediato: niente dissolvenza in uscita, così si ferma subito ovunque
function musStop() {
  const a = MUS.a; if (!a) return; clearInterval(MUS.fade);
  a.pause(); try { a.volume = 0; } catch (e) {}
}
function musSet(visible) {
  MUS.want = !!visible && musOn() && curView === 'oggi' && !document.hidden && !!document.getElementById('reel');
  const btn = document.querySelector('.rmus'); if (btn) btn.classList.toggle('wait', MUS.want && MUS.blocked);
  if (!MUS.want) return musStop();
  const a = musEl();
  if (!a.paused) return musFade(.5);
  a.play().then(() => { MUS.blocked = false; document.querySelector('.rmus')?.classList.remove('wait'); MUS.want ? musFade(.5) : musStop(); }).catch(() => { MUS.blocked = true; document.querySelector('.rmus')?.classList.add('wait'); });
}
function musToggle() {
  const on = !musOn(); try { localStorage.setItem('musica', on ? '1' : '0'); } catch (e) {}
  if (!on) { MUS.want = false; musStop(); }
  document.querySelectorAll('.rmus').forEach(b => { b.innerHTML = musSVG(on); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? 'Togli la musica' : 'Metti la musica'); });
  const r = document.getElementById('reel'), rc = r && r.getBoundingClientRect();
  musSet(on && rc && rc.bottom > 0 && rc.top < innerHeight);
}
addEventListener('pagehide', musStop);
// se il browser l'ha bloccata, riparte al primo tocco mentre il trailer è in vista
document.addEventListener('pointerup', e => { if (MUS.blocked && MUS.want && !e.target.closest('.rmus')) musSet(true); }, true);
function reelMount(root) {
  clearTimeout(reelTimer); if (reelObs) reelObs.disconnect();
  const r = root.querySelector('#reel'); if (!r) return;
  const S = [...r.querySelectorAll('.rsl')], B = [...r.querySelectorAll('.rbars i')], go = r.querySelector('.rgo'), pb = r.querySelector('.rplay');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let paused = false, visible = true, started = 0, left = REEL_MS;
  reelI = reelI % S.length;
  const show = (i, keep) => {
    reelI = (i + S.length) % S.length;
    S.forEach((x, k) => { x.classList.toggle('on', k === reelI); x.classList.toggle('kb2', k % 2 === 1); x.setAttribute('aria-hidden', k !== reelI); });
    B.forEach((b, k) => { b.className = k < reelI ? 'done' : k === reelI ? 'now' : ''; });
    go.dataset.k = S[reelI].dataset.k; go.setAttribute('aria-label', 'Scopri ' + S[reelI].querySelector('small').textContent);
    const nx = S[(reelI + 1) % S.length].querySelector('img'); nx.loading = 'eager';
    if (!keep) left = REEL_MS;
    run();
  };
  const run = () => {
    clearTimeout(reelTimer);
    const on = !paused && visible && !document.hidden && curView === 'oggi';
    r.classList.toggle('paused', !on);
    if (!on) return;
    started = Date.now();
    B[reelI].firstChild.style.animationDuration = REEL_MS + 'ms';
    reelTimer = setTimeout(() => show(reelI + 1), left);
  };
  const halt = () => { if (started) left = Math.max(400, left - (Date.now() - started)); started = 0; clearTimeout(reelTimer); r.classList.add('paused'); };
  r.querySelector('.rprev').onclick = () => show(reelI - 1);
  r.querySelector('.rnext').onclick = () => show(reelI + 1);
  pb.onclick = () => { paused = !paused; pb.textContent = paused ? '▶' : '❚❚'; pb.setAttribute('aria-label', paused ? 'Riprendi' : 'Metti in pausa'); if (paused) halt(); else run(); };
  // tenendo premuto si ferma, come nelle storie
  let hold = null;
  r.addEventListener('pointerdown', e => { if (e.target.closest('.rplay,.rgo,.rmus')) return; hold = setTimeout(() => { hold = 'on'; halt(); }, 220); });
  const up = e => { if (hold === 'on') { hold = null; r.dataset.held = '1'; if (!paused) run(); } else { clearTimeout(hold); hold = null; } };
  r.addEventListener('pointerup', up); r.addEventListener('pointercancel', up);
  r.addEventListener('click', e => { if (r.dataset.held) { e.stopPropagation(); e.preventDefault(); delete r.dataset.held; } }, true);
  if ('IntersectionObserver' in window) { reelObs = new IntersectionObserver(es => { visible = es[0].intersectionRatio >= .35; visible ? run() : halt(); musSet(es[0].intersectionRatio >= .5); }, { threshold: [0, .35, .5] }); reelObs.observe(r); }
  if (still) r.classList.add('still');
  show(reelI, false);
}
document.addEventListener('visibilitychange', () => { if (document.hidden) musSet(false); const r = document.getElementById('reel'); if (r && !document.hidden && curView === 'oggi') reelMount(document.getElementById('v-oggi')); else clearTimeout(reelTimer); });
function carouselHTML() {
  if (!SC.length) return '';
  return `<div class="h2row"><h2>Dove andiamo</h2><button class="cbtn" type="button" data-act="car" data-d="-1" aria-label="Foto precedente">‹</button><button class="cbtn" type="button" data-act="car" data-d="1" aria-label="Foto successiva">›</button></div>
  <div class="car" id="car" tabindex="0" aria-label="Foto dei luoghi del viaggio">${SC.map(s => `<a class="cc" href="#scopri" data-act="scopri-go" data-k="${s.k}"><img src="${imgURL(s.k)}" alt="${esc(s.n)}" loading="lazy"><span class="ccx"><small>Giorno ${s.day + 1}</small><b>${esc(s.n)}</b><span class="hand">${esc(s.hook)}</span></span></a>`).join('')}
  <a class="cc more" href="#scopri"><span class="ccx"><b>Tutti ${artN(SC.length)} luoghi</b><span class="hand">scopri il viaggio in foto →</span></span></a></div>`;
}
let scTarget = null;
// ——— Immagine da storia (1080×1920) da condividere su Instagram o WhatsApp ———
async function storyShare({ img, kicker, title, line, file, cr }) {
  toast('Preparo l\'immagine…');
  try {
    await Promise.all(['800 92px Montserrat', '700 40px Montserrat', '600 52px Caveat'].map(f => document.fonts.load(f).catch(() => {})));
    const W = 1080, H = 1920, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    const load = src => new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = src; });
    x.fillStyle = '#0d2233'; x.fillRect(0, 0, W, H);
    if (img) { const p = await load(img), sc = Math.max(W / p.width, H / p.height), w = p.width * sc, h = p.height * sc; x.drawImage(p, (W - w) / 2, (H - h) / 2, w, h); }
    let g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(8,20,30,.55)'); g.addColorStop(.22, 'rgba(8,20,30,0)'); g.addColorStop(.5, 'rgba(8,20,30,.1)'); g.addColorStop(1, 'rgba(8,20,30,.92)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    try { const lg = await load('logo.png'); x.save(); x.beginPath(); x.arc(130, 150, 62, 0, 7); x.clip(); x.drawImage(lg, 68, 88, 124, 124); x.restore(); } catch (e) {}
    x.fillStyle = '#fff'; x.font = '800 44px Montserrat, sans-serif'; x.textBaseline = 'middle'; x.fillText(T.titolo, 222, 132);
    x.font = '600 34px Montserrat, sans-serif'; x.fillStyle = 'rgba(255,255,255,.85)'; x.fillText(VIAGGIO.date || '', 222, 182);
    const wrap = (t, max) => { const out = []; let ln = ''; for (const w of String(t).split(' ')) { const tr = ln ? ln + ' ' + w : w; if (x.measureText(tr).width > max && ln) { out.push(ln); ln = w; } else ln = tr; } if (ln) out.push(ln); return out; };
    x.textBaseline = 'alphabetic'; let y = H - 230;
    x.font = '600 40px Montserrat, sans-serif'; const L3 = line ? wrap(line, W - 160) : [];
    x.font = '800 96px Montserrat, sans-serif'; const L2 = wrap(title, W - 160);
    y -= L3.length * 56 + L2.length * 108;
    x.fillStyle = '#ffd7b8'; x.font = '600 58px Caveat, cursive'; x.fillText(kicker, 80, y - 40);
    x.fillStyle = '#fff'; x.font = '800 96px Montserrat, sans-serif'; x.shadowColor = 'rgba(0,0,0,.35)'; x.shadowBlur = 24;
    L2.forEach(l => { y += 108; x.fillText(l, 80, y); }); x.shadowBlur = 0;
    x.font = '600 40px Montserrat, sans-serif'; x.fillStyle = 'rgba(255,255,255,.92)'; y += 20; L3.forEach(l => { y += 56; x.fillText(l, 80, y); });
    x.fillStyle = '#e4682b'; x.fillRect(80, H - 150, 120, 10);
    if (cr) { x.font = '400 24px "Open Sans", sans-serif'; x.fillStyle = 'rgba(255,255,255,.7)'; x.textAlign = 'right'; x.fillText(`Foto: ${cr.a} · ${cr.l}`.slice(0, 80), W - 60, H - 60); x.textAlign = 'left'; }
    const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .9)), f = new File([blob], (file || 'storia') + '.jpg', { type: 'image/jpeg' });
    if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], title: T.titolo }); } catch (e) { if (e.name !== 'AbortError') throw e; } }
    else { const u = URL.createObjectURL(blob), l = document.createElement('a'); l.href = u; l.download = f.name; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); toast('Immagine salvata: la trovi nei download'); }
  } catch (e) { console.warn(e); toast('Non sono riuscito a preparare l\'immagine'); }
}
const storyPlace = k => { const s = SC.find(x => x.k === k); if (s) storyShare({ img: imgURL(s.k), kicker: `Giorno ${s.day + 1} · ${s.n}`, title: s.hook, line: '', file: s.k, cr: s.cr }); };
const storyCountdown = () => { const left = Math.round((pd(T.start) - pd(today())) / 864e5), pic = SC.find(x => x.k === T.copertina) || SC[0];
  storyShare({ img: pic && imgURL(pic.k), kicker: left > 1 ? 'il conto alla rovescia' : 'ci siamo', title: left > 1 ? `Mancano ${left} giorni` : left === 1 ? 'Si parte domani!' : 'Si parte!', line: (T.slogan || [])[0] || T.motto, file: 'conto-alla-rovescia', cr: pic && pic.cr }); };
// ——— Il viaggio nel calendario del telefono: un evento per giorno, più l'orario di ritrovo ———
function calendarExport() {
  const pad = n => String(n).padStart(2, '0'), d8 = ds => ds.replace(/-/g, '');
  const utc = ms => { const d = new Date(ms); return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`; };
  const txt = v => String(v || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/[,;]/g, m => '\\' + m);
  const fold = l => l.length <= 74 ? l : l.match(/.{1,74}/g).join('\r\n ');
  const next = ds => { const [y, m, d] = ds.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d + 1)).toISOString().slice(0, 10); };
  const now = utc(Date.now()), L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Viaggi//' + T.id + '//IT', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:' + txt(T.titolo)];
  DAYS.forEach((d, i) => {
    const stops = d.stops.map(x => (x.h ? x.h + ' ' : '') + x.n).join('\n');
    L.push('BEGIN:VEVENT', `UID:${T.id}-g${i}@viaggi`, 'DTSTAMP:' + now, 'DTSTART;VALUE=DATE:' + d8(d.d), 'DTEND;VALUE=DATE:' + d8(next(d.d)),
      'SUMMARY:' + txt(`${T.titolo} · G${i + 1} ${d.t}`), 'DESCRIPTION:' + txt(stops + (d.base ? '\nSi dorme a ' + d.base : '')), ...(d.base ? ['LOCATION:' + txt(d.base)] : []), 'TRANSP:TRANSPARENT', 'END:VEVENT');
    const r = typeof ritOf === 'function' ? ritOf(i) : d.rit;
    if (r && r.h) { const st = zoned(d.d, r.h); L.push('BEGIN:VEVENT', `UID:${T.id}-r${i}@viaggi`, 'DTSTAMP:' + now, 'DTSTART:' + utc(st), 'DTEND:' + utc(st + 15 * 6e4), 'SUMMARY:' + txt('Ritrovo · ' + d.t), 'DESCRIPTION:' + txt(r.dove || ''), 'BEGIN:VALARM', 'TRIGGER:-PT30M', 'ACTION:DISPLAY', 'DESCRIPTION:' + txt('Ritrovo tra 30 minuti'), 'END:VALARM', 'END:VEVENT'); }
  });
  L.push('END:VCALENDAR');
  const blob = new Blob([L.map(fold).join('\r\n')], { type: 'text/calendar;charset=utf-8' }), u = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = u; a.download = T.titolo.toLowerCase().replace(/\s+/g, '-') + '.ics'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 8000);
  toast('Apri il file per aggiungere i giorni al calendario');
}
// ——— Prima di partire: ognuno spunta i suoi documenti, l'organizzatore vede chi è pronto ———
const PREP_DEF = [['doc', 'Carta d\'identità o passaporto valido', 'Controlla la scadenza: deve coprire tutto il viaggio'], ['team', 'Tessera sanitaria europea', 'Quella con il retro blu: vale come assistenza sanitaria in Europa'], ['ass', 'Assicurazione di viaggio', 'Consigliata: copre spese mediche, bagagli e annullamento'], ['checkin', 'Check-in del volo fatto', 'Di solito si apre 24–48 ore prima']];
const PREP = () => T.preparativi || PREP_DEF;
let prepOpen = false;
document.addEventListener('toggle', e => { if (e.target.matches && e.target.matches('.prepall')) prepOpen = e.target.open; }, true);
const prepDone = (k, tid) => !!Store.get('attese', `prep_${k}_${tid}`);
function prepHTML() {
  if (!me || phase() === 'post') return '';
  const L = PREP(), mine = L.filter(([k]) => prepDone(k, me)).length, tl = travellers();
  let h = `<h2>Prima di partire <span class="pcount">${mine}/${L.length}</span></h2><ul class="todo prep">${L.map(([k, a, b]) => { const on = prepDone(k, me); return `<li class="${on ? 'done' : ''}"><input type="checkbox" data-act="prep" data-k="${k}" id="pp-${k}" ${on ? 'checked' : ''}><label for="pp-${k}"><b>${esc(a)}</b>${b ? `<small>${esc(b)}</small>` : ''}</label></li>`; }).join('')}</ul>`;
  if (isOrg() && tl.length > 1) {
    h += `<details class="prepall"${prepOpen ? ' open' : ''}><summary>Chi è pronto <span class="mute small">· ${tl.filter(t => L.every(([k]) => prepDone(k, t.id))).length} su ${tl.length} con tutto spuntato</span></summary><div class="preptab">${L.map(([k, a]) => { const miss = tl.filter(t => !prepDone(k, t.id)); return `<p><b>${esc(a)}</b><small>${miss.length ? 'Manca: ' + miss.map(t => esc(t.nome)).join(', ') : '✓ Tutti'}</small></p>`; }).join('')}</div></details>`;
  }
  return h;
}
function renderScopri() {
  const el = $('#v-scopri');
  el.innerHTML = `<div class="schead"><span class="hand">scopri</span><h2>Dove andiamo</h2><p class="mute">${SC.length ? `${SC.length} luoghi in ${DAYS.length} giorni.` : 'Le foto dei luoghi arrivano insieme al programma completo.'} Tocca "Non vedo l'ora" su quelli che ti fanno battere il cuore.</p></div>
  ${SC.map(s => { const a = attese(s.k), mine = a.some(x => x.tid === me), d = DAYS[s.day]; return `<article class="sc" id="sc-${s.k}"><div class="scimg"><img src="${imgURL(s.k)}" alt="${esc(s.n)}" loading="lazy" width="${s.w}" height="${s.h}"><div class="sctx"><small>Giorno ${s.day + 1} · ${fmtD(d.d)}</small><h3>${esc(s.n)}</h3><span class="hand">${esc(s.hook)}</span></div></div>
  <div class="scb"><p>${esc(s.txt)}</p><div class="row"><button class="shr" type="button" data-act="story" data-k="${s.k}" aria-label="Condividi ${esc(s.n)} come storia">${shareSVG} Storia</button>${me ? `<button class="wish" type="button" data-act="wish" data-k="${s.k}" aria-pressed="${mine}">${heartSVG(mine)} Non vedo l'ora${a.length ? ' · ' + a.length : ''}</button>` : ''}${a.length ? `<span class="avs">${a.map(x => av(x.tid)).join('')}</span>` : ''}<a class="btn ghost" href="#programma" data-act="open-day" data-i="${s.day}">Il giorno ${s.day + 1} →</a></div><p class="credit">${credit(s)}</p></div></article>`; }).join('')}
  <p class="small mute">Foto con licenza Creative Commons che ne consente l'uso, con autore e licenza indicati sotto ciascuna. Le foto del gruppo arriveranno dal viaggio vero, nella sezione Foto.</p>`;
  if (scTarget) { const t = $('#sc-' + scTarget); scTarget = null; t && setTimeout(() => t.scrollIntoView({ block: 'start' }), 40); }
}

// ——— SITI UTILI: i siti e le app consigliati per questo viaggio (elenco in siti.js) ———
const sitiGruppi = () => {
  const R = STRADE[T.paese], g = (window.SITI || {})[T.paese] || [];
  return [...(R ? [{ t: 'Strade e meteo', l: R.link.map(([u, n, p]) => ({ u, n, p: p[0].toUpperCase() + p.slice(1) + '.' })), tel: R.tel }] : []),
    ...g.map(x => ({ ...x, l: x.l.filter(s => !s.v || s.v.includes(tripBase())) }))].filter(x => x.l.length);
};
const sitiCard = () => { const g = sitiGruppi(), n = g.reduce((s, x) => s + x.l.length, 0); return n ? `<a class="nudge" href="#siti"><span><b>Siti utili</b><br><span class="small mute">${esc(g.map(x => x.t).join(', ').toLowerCase().replace(/^./, c => c.toUpperCase()))}</span></span><span class="n" aria-hidden="true">→</span></a>` : ''; };
const dominio = u => new URL(u).hostname.replace(/^www\./, '');
function renderSiti() {
  const g = sitiGruppi();
  $('#v-siti').innerHTML = `<div class="schead"><span class="hand">a portata di mano</span><h2>Siti utili</h2><p class="mute">I siti che servono davvero${T.paese ? ' in ' + esc(T.paese) : ''}. Si aprono fuori dall'app e hanno bisogno della rete; quasi tutti sono in inglese.</p></div>
  ${g.map(x => `<h3 class="sith">${esc(x.t)}</h3><ul class="siti">${x.l.map(s => `<li><a href="${esc(s.u)}" target="_blank" rel="noopener"><span><b>${esc(s.n)}</b><small>${esc(dominio(s.u))}${s.app ? ' · anche app' : ''}</small><span class="p">${esc(s.p)}</span></span><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 16 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></a></li>`).join('')}${x.tel ? `<li><a href="tel:${esc(x.tel[0])}"><span><b>${esc(x.tel[0])}</b><small>numero di telefono</small><span class="p">${esc(x.tel[1])}</span></span><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 3h3l2 5-2.5 1.8a12 12 0 0 0 5.7 5.7L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></a></li>` : ''}</ul>`).join('') || '<p class="empty">Per questo viaggio non ci sono ancora siti consigliati.</p>'}
  ${g.length ? '<p class="small mute" style="margin-top:20px">Siti di altri: prezzi, orari e contenuti possono cambiare. In caso di emergenza si usa il pulsante SOS in alto.</p>' : ''}`;
}

// ——— GIOCHI: punti, classifica, premi ———
const G = id => Store.get('giochi', id);
const GA = () => Store.all('giochi');
const gcfg = () => G('cfg') || {};
const dayN = () => Math.max(0, Math.round((pd(today()) - pd(PC_START)) / 864e5));
// Missioni: una di squadra e una personale per giorno, la prova è una foto confermata da un altro del gruppo
const MIS = () => T.missioni || [];
const misNow = () => { const i = dayIdx(today()); return phase() === 'post' ? DAYS.length - 1 : i; };
const misOk = g => !!g && (g.ok || []).some(x => x !== g.tid);
const misDoc = (d, kind, tid) => G(kind === 's' ? `mis_${d}_s` : `mis_${d}_p_${tid}`);
const misPending = () => GA().filter(g => g.g === 'mis' && g.tid !== me && !misOk(g) && !(g.ok || []).includes(me));
const quizIdx = () => dayN() % T.quiz.length;
const cupSVG = (s = 40, c = '#f6c344') => `<svg viewBox="0 0 48 48" width="${s}" height="${s}" aria-hidden="true"><path d="M14 8h20v8a10 10 0 0 1-20 0z" fill="${c}"/><path d="M14 11H8a6 6 0 0 0 6 8M34 11h6a6 6 0 0 1-6 8" stroke="${c}" stroke-width="3" fill="none"/><rect x="21" y="25" width="6" height="8" fill="${c}"/><rect x="15" y="33" width="18" height="6" rx="2" fill="${c}"/></svg>`;
const BL = (() => { const L = []; for (let r = 0; r < 4; r++) L.push([0, 1, 2, 3].map(c => r * 4 + c)); for (let c = 0; c < 4; c++) L.push([0, 1, 2, 3].map(r => r * 4 + c)); L.push([0, 5, 10, 15], [3, 6, 9, 12]); return L; })();
const bingoCell = i => G('bingo_' + i);
function bingoLines() { return BL.filter(l => l.every(i => bingoCell(i))).map(l => { const cs = l.map(bingoCell).sort((a, b) => b.t - a.t); return { l, by: cs[0].tid }; }); }
function proResult(q) {
  const r = G('pror_' + q.id);
  if (r && r.v !== '' && r.v != null) return q.tipo === 'num' ? +r.v : r.v;
  if (q.auto && phase() === 'post') {
    if (q.auto === 'cascate') return passport().seen.filter(s => s.c === 'cascata').length;
    if (q.auto === 'foto') return Store.all('foto').length;
  }
  return null;
}
function awardWinners() {
  return T.premi.map(p => {
    const v = GA().filter(g => g.g === 'voto' && g.cat === p.id), c = {};
    v.forEach(x => c[x.v] = (c[x.v] || 0) + 1);
    const mx = Math.max(0, ...Object.values(c));
    return { p, ids: mx ? Object.keys(c).filter(k => c[k] === mx) : [], votes: v.length };
  });
}
const votingOpen = () => (gcfg().voti === 'aperti') || (gcfg().voti !== 'proclamati' && today() >= T.end);
function points() {
  const P = {}, add = (t, k, v) => { if (!t) return; P[t] = P[t] || { tot: 0, mis: 0, quiz: 0, bingo: 0, pro: 0, premi: 0 }; P[t][k] += v; P[t].tot += v; };
  const tl = travellers(); tl.forEach(t => add(t.id, 'mis', 0));
  for (const g of GA()) {
    if (g.g === 'quiz') add(g.tid, 'quiz', g.pts || 0);
    else if (g.g === 'mis' && misOk(g)) { if (g.kind === 's') tl.forEach(t => add(t.id, 'mis', 3)); else add(g.tid, 'mis', 5); }
  }
  for (let i = 0; i < 16; i++) { const c = bingoCell(i); if (c) add(c.tid, 'bingo', 2); }
  bingoLines().forEach(l => add(l.by, 'bingo', 5));
  for (const q of T.pronostici) {
    const r = proResult(q); if (r == null) continue;
    const ans = GA().filter(g => g.g === 'pro' && g.q === q.id && g.v !== '' && g.v != null);
    if (!ans.length) continue;
    if (q.tipo === 'chi') ans.filter(a => a.v === r).forEach(a => add(a.tid, 'pro', 5));
    else { const d = ans.map(a => ({ a, d: Math.abs(+a.v - r) })), m = Math.min(...d.map(x => x.d)); d.filter(x => x.d === m).forEach(x => add(x.a.tid, 'pro', 5)); }
  }
  if (gcfg().voti === 'proclamati') awardWinners().forEach(w => w.ids.forEach(id => add(id, 'premi', 5)));
  return P;
}
function trophies(tid) {
  const mine = GA().filter(g => g.tid === tid), out = [];
  if (mine.filter(g => g.g === 'mis' && g.kind === 'p' && misOk(g)).length >= 3) out.push('Agente speciale');
  if (mine.filter(g => g.g === 'quiz' && g.ok).length >= 5) out.push('Enciclopedia');
  if ([...Array(16).keys()].filter(i => (bingoCell(i) || {}).tid === tid).length >= 4) out.push('Avvistatore');
  const P = points()[tid]; if (P && P.pro >= 10) out.push('Profeta');
  return out;
}
const gamesReady = () => T.quiz.length > 0 && T.bingo.length >= 16;
const dailyTodo = () => {
  if (!me || !gamesReady()) return 0;
  const i = dayIdx(today()), m = MIS()[i];
  return [!G(`quiz_${today()}_${me}`), m && !misDoc(i, 'p', me), misPending().length > 0].filter(Boolean).length;
};

function leaderboardHTML(compact) {
  const P = points(), rows = travellers().map(t => ({ t, p: P[t.id] || { tot: 0 } })).sort((a, b) => b.p.tot - a.p.tot);
  const medal = i => ['#f6c344', '#c9d3d9', '#d08a52'][i] || 'var(--line)';
  let rank = 0, prev = null;
  return `<div class="board">${rows.map((r, i) => { if (r.p.tot !== prev) rank = i; prev = r.p.tot; const tr = compact ? [] : trophies(r.t.id); return `<div class="brow${r.t.id === me ? ' mine' : ''}"><span class="rk" style="background:${medal(rank)}">${rank + 1}</span>${av(r.t.id)}<span class="bn"><b>${esc(r.t.nome)}</b>${tr.length ? `<span class="trs">${tr.map(x => `<span class="tro">${esc(x)}</span>`).join('')}</span>` : ''}</span><b class="pt">${r.p.tot}<small> pt</small></b></div>`; }).join('')}</div>
  ${gcfg().premio ? `<div class="prize">${cupSVG(30)}<span><small>In palio</small><b>${esc(gcfg().premio)}</b></span></div>` : ''}`;
}
function renderGiochi() {
  if (!gamesReady()) { $('#v-giochi').innerHTML = `<div class="ghead"><span class="hand">si gioca!</span><h2>Giochi</h2><p class="mute">I giochi di questo viaggio arrivano insieme al programma completo: foto dei luoghi, quiz e bingo della strada.</p></div>`; return; }
  const el = $('#v-giochi'), q = T.quiz[quizIdx()], qz = G(`quiz_${today()}_${me}`);
  const nb = [...Array(16).keys()].filter(bingoCell).length, lines = bingoLines().length;
  const nPro = T.pronostici.filter(x => { const a = G(`pro_${x.id}_${me}`); return a && a.v !== '' && a.v != null; }).length;
  const cf = gcfg(), P = passport();
  el.innerHTML = `<div class="ghead"><span class="hand">si gioca!</span><h2>Giochi</h2><p class="mute">Punti per tutti, una classifica del gruppo e i premi di fine viaggio.</p></div>
  <div class="h2row"><h2>Classifica</h2>${isOrg() ? `<button class="btn sec" type="button" data-act="g-premio">${cf.premio ? 'Cambia premio' : '+ Premio'}</button>` : ''}</div>${leaderboardHTML()}
  <h2>Gioco del giorno</h2>
  <div class="games">
    ${MIS().length ? misCardHTML() : ''}
    <button class="gcard g2" type="button" data-act="g-quiz"><span class="gicon">?</span><span class="gtx"><small>Ogni giorno una domanda</small><b>Quiz del viaggio</b><span>${qz ? (qz.ok ? 'Risposta giusta! +3 punti' : 'Risposta sbagliata, domani un\'altra') : esc(q.q)}</span></span></button>
  </div>
  <h2>Tutto il viaggio</h2>
  <div class="games">
    <button class="gcard" type="button" data-act="g-bingo"><span class="gicon b">${nb}<small>/16</small></span><span class="gtx"><small>Per i viaggi in auto</small><b>Bingo della strada</b><span>${nb ? `${nb} caselle trovate, ${lines} ${lines === 1 ? 'riga completa' : 'righe complete'}` : 'Una cartella per tutto il gruppo: chi avvista, segna'}</span></span></button>
    <button class="gcard" type="button" data-act="g-pro"><span class="gicon p">${nPro}<small>/${T.pronostici.length}</small></span><span class="gtx"><small>${today() < T.start ? 'Si risponde entro la partenza' : 'Risposte chiuse'}</small><b>Pronostici</b><span>Quante cascate? Chi si addormenta per primo? I risultati nel Rewind.</span></span></button>
    <button class="gcard" type="button" data-act="g-premi"><span class="gicon c">${cupSVG(34, '#fff')}</span><span class="gtx"><small>${cf.voti === 'proclamati' ? 'Vincitori proclamati' : votingOpen() ? 'Votazioni aperte' : 'Si vota l\'ultima sera'}</small><b>Premi di fine viaggio</b><span>Miglior fotografo, Dormiglione d'oro, Navigatore ufficiale…</span></span></button>
    <a class="gcard" href="#mappa"><span class="gicon s">${P.seen.length}<small>/${P.all.length}</small></span><span class="gtx"><small>Timbri e badge del gruppo</small><b>Passaporto</b><span>${P.badges.filter(b => b.done).length} badge su ${P.badges.length}</span></span></a>
  </div>
  <p class="small mute" style="margin-top:18px">Punti: missione personale 5 · missione di squadra 3 a testa · quiz 3 · bingo 2 a casella e 5 a riga · pronostico più vicino 5 · ogni premio vinto 5. Trofei personali: Agente speciale, Enciclopedia, Avvistatore, Profeta.</p>`;
}

// ——— Missione del giorno ———
const shareSVG = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const flagSVG = `<svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true"><path d="M14 6v38" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><path d="M15 8h22l-5 7 5 7H15z" fill="#fff"/></svg>`;
function misCardHTML() {
  const i = misNow(), m = MIS()[i], ph = phase();
  let sm, txt;
  if (ph === 'pre' || i < 0 || !m) { sm = `Dal ${fmtD(T.start)}, ogni giorno`; txt = 'Una sfida di squadra e una personale. La prova è una foto, la conferma un altro del gruppo.'; }
  else if (ph === 'post') { const n = GA().filter(g => g.g === 'mis' && misOk(g)).length; sm = 'Viaggio concluso'; txt = `${n} ${n === 1 ? 'missione compiuta' : 'missioni compiute'}. Rivedile qui.`; }
  else { const sq = misOk(misDoc(i, 's')), mine = misDoc(i, 'p', me); sm = `Oggi · G${i + 1}`; txt = `${sq ? '✓ ' : ''}Squadra: ${m.s} · ${mine ? (misOk(mine) ? '✓ la tua è fatta' : 'la tua aspetta una conferma') : 'più una tutta tua'}`; }
  const pend = misPending().length;
  return `<button class="gcard" type="button" data-act="g-mis"><span class="gicon m">${flagSVG}</span><span class="gtx"><small>${esc(sm)}</small><b>Missione del giorno</b><span>${esc(txt)}${pend ? ` <b class="pendn">${pend} da confermare</b>` : ''}</span></span></button>`;
}
function misSheet() {
  let input = null, upFor = null;
  const proofHTML = (g, label) => {
    const ok = misOk(g), canOk = me && g.tid !== me && !ok && !(g.ok || []).includes(me), canRedo = g.tid === me || isOrg();
    const who = (g.ok || []).filter(x => x !== g.tid).map(nameOf);
    return `<div class="misp"><button type="button" class="misth" data-view="${esc(g.id)}" aria-label="Foto della missione di ${esc(nameOf(g.tid))}"><img alt="" data-ref='${esc(JSON.stringify(g.thumb || g.full))}'></button>
      <span class="misi"><b>${esc(label || nameOf(g.tid))}</b><small>${ok ? `✓ Confermata da ${esc(who.join(', '))}` : 'Aspetta la conferma di un altro del gruppo'}</small>
      <span class="row">${canOk ? `<button class="btn sec" type="button" data-ok="${esc(g.id)}">Confermo ✓</button>` : ''}${canRedo ? `<button class="btn ghost" type="button" data-redo="${esc(g.id)}">${g.tid === me ? 'Rifai' : 'Togli'}</button>` : ''}</span></span></div>`;
  };
  const upBtn = (d, kind, txt) => Store.canUpload ? `<button class="btn" type="button" data-up="${d}|${kind}">${txt}</button>` : '<p class="small mute">Per caricare la prova serve la versione online dell\'app.</p>';
  const dayHTML = (d, open) => {
    const m = MIS()[d]; if (!m) return '';
    const sq = misDoc(d, 's'), mine = misDoc(d, 'p', me);
    const others = GA().filter(g => g.g === 'mis' && g.kind === 'p' && g.d === d && g.tid !== me).sort((a, b) => a.t - b.t);
    return `<div class="misday"><p class="dh">${esc(dayLabel(d))} · ${esc(DAYS[d].t)}</p>
      <div class="misc"><span class="tag sq">Di squadra · 3 punti a testa</span><p>${esc(m.s)}</p>${sq ? proofHTML(sq, 'Prova caricata da ' + nameOf(sq.tid)) : open ? upBtn(d, 's', 'Fatto! Carica la foto') : ''}</div>
      <div class="misc"><span class="tag pe">Personale · 5 punti</span><p>${esc(m.p)}</p>${me ? (mine ? proofHTML(mine, 'La tua prova') : open ? upBtn(d, 'p', 'Fatto! Carica la foto') : '') : ''}
      ${others.length ? `<div class="misothers">${others.map(g => proofHTML(g)).join('')}</div>` : ''}</div></div>`;
  };
  const body = () => {
    const i = misNow(), ph = phase();
    if (window.OSPITE) return `<p class="small mute">Sei ospite: puoi provare tutte le missioni del viaggio, con una foto qualsiasi. Per la conferma serve un altro del gruppo, quindi qui resteranno in attesa.</p>${DAYS.map((_, d) => dayHTML(d, true)).join('')}`;
    if (ph === 'pre' || i < 0) return `<p class="mute">Ogni giorno del viaggio ci sono due missioni: una <b>di squadra</b>, da fare tutti insieme, e una <b>personale</b>. La prova è una foto, che finisce anche nell'album del gruppo; vale quando un altro del gruppo la conferma.</p><p class="small mute">Si parte il ${fmtD(T.start)}. Ecco la prima, per farsi un'idea:</p>${dayHTML(0, false)}`;
    const days = [...Array(i + 1).keys()].reverse();
    return `<p class="small mute">La prova è una foto, che finisce anche nell'album del gruppo. Vale quando un altro del gruppo la conferma. Le missioni dei giorni passati si possono ancora completare.</p>${days.map(d => dayHTML(d, true)).join('')}`;
  };
  sheet('Missione del giorno', `<div id="mis-b">${body()}</div><input type="file" accept="image/*" id="mis-f" hidden>`, {
    mount: (b) => {
      const box = b.querySelector('#mis-b'); input = b.querySelector('#mis-f');
      const redraw = () => { box.innerHTML = body(); hydrate(box); };
      hydrate(box);
      box.onclick = async ev => {
        const up = ev.target.closest('[data-up]'), okb = ev.target.closest('[data-ok]'), rd = ev.target.closest('[data-redo]'), vw = ev.target.closest('[data-view]');
        if (up) { upFor = up.dataset.up.split('|'); input.value = ''; input.click(); }
        else if (okb) { const g = G(okb.dataset.ok); if (!g) return; await Store.put('giochi', g.id, { ...g, ok: [...new Set([...(g.ok || []), me])] }); toast(g.kind === 's' ? 'Confermata: 3 punti a testa' : `Confermata: 5 punti a ${nameOf(g.tid)}`); redraw(); }
        else if (rd) { if (await ask('La prova di questa missione viene tolta. La foto resta nell\'album.', rd.dataset.redo.endsWith('_s') || G(rd.dataset.redo).tid !== me ? 'Togli' : 'Rifai')) { await Store.del('giochi', rd.dataset.redo); redraw(); } }
        else if (vw) { const g = G(vw.dataset.view); g && viewImage(g.full, 'Missione · ' + nameOf(g.tid)); }
      };
      input.onchange = async () => {
        const f = input.files && input.files[0]; if (!f || !upFor) return;
        const [d, kind] = [+upFor[0], upFor[1]], m = MIS()[d], id = kind === 's' ? `mis_${d}_s` : `mis_${d}_p_${me}`;
        if (G(id)) { toast('Qualcuno ha già caricato la prova'); return redraw(); }
        box.querySelectorAll('[data-up]').forEach(x => x.disabled = true); toast('Carico la foto…');
        try {
          const full = await compress(f, 1600, .82), th = await compress(f, 480, .74);
          const fr = await Store.savePhoto(full.b), tr_ = await Store.savePhoto(th.b), fid = Store.newId(), now = Date.now();
          await Store.put('foto', fid, { by: me, day: d, cap: 'Missione: ' + (kind === 's' ? m.s : m.p), t: now, w: full.w, h: full.h, full: fr, thumb: tr_, top: false, mis: true });
          await Store.put('giochi', id, { g: 'mis', d, kind, tid: me, foto: fid, full: fr, thumb: tr_, ok: [], t: now });
          toast('Prova caricata: ora serve la conferma di un altro del gruppo');
        } catch (e) { console.warn(e); toast('La foto non è stata caricata. Riprova'); }
        redraw();
      };
    }
  });
}
function rngSeed(seed) { let x = seed * 9301 + 49297; return () => ((x = (x * 9301 + 49297) % 233280) / 233280); }

// ——— Quiz ———
function quizSheet() {
  const qi = quizIdx(), q = T.quiz[qi], done = G(`quiz_${today()}_${me}`);
  sheet('Quiz del viaggio', `<p class="qq">${esc(q.q)}</p><div class="opts" id="q-opts">${q.o.map((o, i) => `<button type="button" data-i="${i}" ${done ? 'disabled' : ''} class="${done ? (i === q.a ? 'right' : i === done.a ? 'wrong' : '') : ''}">${esc(o)}</button>`).join('')}</div><div id="q-end">${done ? qEnd(done.ok) : ''}</div>`, {
    mount: b => {
      if (done) return;
      b.querySelector('#q-opts').onclick = ev => {
        const x = ev.target.closest('button'); if (!x || x.disabled) return;
        const a = +x.dataset.i, ok = a === q.a;
        b.querySelectorAll('#q-opts button').forEach(y => { y.disabled = true; if (+y.dataset.i === q.a) y.classList.add('right'); });
        if (!ok) x.classList.add('wrong');
        Store.put('giochi', `quiz_${today()}_${me}`, { g: 'quiz', date: today(), tid: me, qi, a, ok, pts: ok ? 3 : 0 });
        b.querySelector('#q-end').innerHTML = qEnd(ok);
      };
    }
  });
  function qEnd(ok) { return `<div class="gend ${ok ? 'ok' : ''}"><b>${ok ? 'Giusto! +3 punti' : 'Non era questa'}</b><p>${esc(q.x)}</p><p class="small mute">Domani una nuova domanda.</p></div>`; }
}

// ——— Bingo ———
function bingoSheet() {
  const draw = b => {
    const lines = bingoLines(), inLine = new Set(lines.flatMap(l => l.l));
    b.innerHTML = `<p class="mute small">Chi avvista per primo, tocca la casella: 2 punti a casella, 5 a chi chiude una riga, colonna o diagonale.</p>
    <div class="bingo">${T.bingo.map((x, i) => { const c = bingoCell(i); return `<button type="button" data-i="${i}" class="${c ? 'on' : ''}${inLine.has(i) ? ' line' : ''}" aria-pressed="${!!c}">${esc(x)}${c ? `<span class="bw">${esc(ini(nameOf(c.tid)))}</span>` : ''}</button>`; }).join('')}</div>
    <p class="small mute">${lines.length ? `${lines.length} ${lines.length === 1 ? 'riga completa' : 'righe complete'}!` : 'Nessuna riga ancora.'} Tocca una casella già segnata per toglierla (solo chi l'ha segnata o l'organizzatore).</p>`;
  };
  sheet('Bingo della strada', '', {
    mount: (b) => {
      draw(b);
      b.onclick = async ev => {
        const x = ev.target.closest('[data-i]'); if (!x) return;
        const i = +x.dataset.i, c = bingoCell(i);
        if (c) { if (c.tid === me || isOrg()) { await Store.del('giochi', 'bingo_' + i); draw(b); } return; }
        const before = bingoLines().length;
        await Store.put('giochi', 'bingo_' + i, { g: 'bingo', cell: i, tid: me, t: Date.now() });
        draw(b);
        const after = bingoLines().length;
        if (after > before) party(cupSVG(80), after === 10 ? 'Tombola!' : 'Bingo!', 'Riga completa: +5 punti');
      };
    }
  });
}

// ——— Pronostici ———
function proSheet() {
  const lock = today() >= T.start, l = travellers();
  const qHTML = q => {
    const mine = G(`pro_${q.id}_${me}`), r = proResult(q), all = GA().filter(g => g.g === 'pro' && g.q === q.id && g.v !== '' && g.v != null);
    let inp;
    if (q.tipo === 'num') inp = `<input class="i" type="number" inputmode="decimal" data-q="${q.id}" value="${mine ? esc(mine.v) : ''}" ${lock ? 'disabled' : ''} placeholder="${q.unit ? esc(q.unit) : 'Numero'}" aria-label="${esc(q.q)}">`;
    else inp = `<div class="chips wrap" data-q="${q.id}">${l.map(t => `<button type="button" data-v="${esc(t.id)}" aria-pressed="${mine && mine.v === t.id}" ${lock ? 'disabled' : ''}>${esc(t.nome)}</button>`).join('')}</div>`;
    const res = r != null ? `<p class="pres"><b>Risultato: ${esc(q.tipo === 'chi' ? nameOf(r) : r + (q.unit || ''))}</b></p>` : '';
    const seen = lock || r != null ? `<p class="small mute">${all.map(a => `${esc(nameOf(a.tid))}: ${esc(q.tipo === 'chi' ? nameOf(a.v) : a.v + (q.unit || ''))}`).join(' · ') || 'Nessuna risposta'}</p>` : `<p class="small mute">${all.length} ${all.length === 1 ? 'ha' : 'hanno'} già risposto. Le risposte degli altri si vedono alla partenza.</p>`;
    const orgIn = isOrg() && !q.auto ? `<div class="row" style="margin-top:6px"><label class="small mute" for="r-${q.id}">Risultato vero</label>${q.tipo === 'num' ? `<input class="i" style="max-width:120px" type="number" inputmode="decimal" id="r-${q.id}" data-r="${q.id}" value="${esc((G('pror_' + q.id) || {}).v ?? '')}">` : `<select class="i" style="max-width:180px" id="r-${q.id}" data-r="${q.id}"><option value="">—</option>${l.map(t => `<option value="${esc(t.id)}" ${(G('pror_' + q.id) || {}).v === t.id ? 'selected' : ''}>${esc(t.nome)}</option>`).join('')}</select>`}</div>` : (q.auto ? '<p class="small mute">Il risultato lo calcola l\'app a fine viaggio.</p>' : '');
    return `<div class="pq"><b>${esc(q.q)}</b>${inp}${res}${seen}${orgIn}</div>`;
  };
  sheet('Pronostici', `<p class="mute small">${lock ? 'Le risposte sono chiuse dalla partenza.' : 'Rispondi entro la partenza: chi ci va più vicino prende 5 punti.'}</p><div id="pros">${T.pronostici.map(qHTML).join('')}</div>`, {
    mount: b => {
      b.addEventListener('change', ev => {
        const x = ev.target;
        if (x.dataset.q && x.tagName === 'INPUT') Store.put('giochi', `pro_${x.dataset.q}_${me}`, { g: 'pro', q: x.dataset.q, tid: me, v: x.value === '' ? '' : +x.value });
        if (x.dataset.r) Store.put('giochi', 'pror_' + x.dataset.r, { g: 'pror', q: x.dataset.r, v: x.value === '' ? '' : (x.type === 'number' ? +x.value : x.value) });
      });
      b.addEventListener('click', ev => {
        const x = ev.target.closest('[data-q] button'); if (!x || lock) return;
        const q = x.closest('[data-q]').dataset.q;
        Store.put('giochi', `pro_${q}_${me}`, { g: 'pro', q, tid: me, v: x.dataset.v });
        x.parentNode.querySelectorAll('button').forEach(y => y.setAttribute('aria-pressed', y === x));
      });
    }
  });
}

// ——— Premi di fine viaggio ———
function premiSheet() {
  const cf = gcfg(), l = travellers(), W = awardWinners();
  if (cf.voti === 'proclamati') {
    return sheet('Premi di fine viaggio', `<div class="awards">${W.map(w => `<div class="aw">${cupSVG(44)}<span><small>${esc(w.p.n)}</small><b>${w.ids.length ? w.ids.map(id => esc(nameOf(id))).join(' e ') : 'Nessun voto'}</b></span></div>`).join('')}</div>${isOrg() ? '<div class="ft"><button class="btn sec" type="button" data-reopen>Riapri le votazioni</button></div>' : ''}`, {
      mount: (b, close) => { const r = b.querySelector('[data-reopen]'); if (r) r.onclick = () => { Store.put('giochi', 'cfg', { ...gcfg(), g: 'cfg', voti: 'aperti' }); close(); }; }
    });
  }
  if (!votingOpen()) {
    return sheet('Premi di fine viaggio', `<p>Si vota l'ultima sera del viaggio: ${T.premi.map(p => esc(p.n)).join(', ')}. Ogni premio vinto vale 5 punti.</p>${isOrg() ? '<div class="ft"><button class="btn" type="button" data-open>Apri le votazioni adesso</button></div>' : ''}`, {
      mount: (b, close) => { const o = b.querySelector('[data-open]'); if (o) o.onclick = () => { Store.put('giochi', 'cfg', { ...gcfg(), g: 'cfg', voti: 'aperti' }); close(); premiSheet(); }; }
    });
  }
  sheet('Vota i premi', `<p class="mute small">Un voto per premio, non puoi votare te stesso. I vincitori si scoprono quando l'organizzatore li proclama.</p>
  ${T.premi.map(p => { const mine = G(`voto_${p.id}_${me}`); return `<div class="pq"><b>${esc(p.n)}</b><div class="chips wrap" data-cat="${p.id}">${l.filter(t => t.id !== me).map(t => `<button type="button" data-v="${esc(t.id)}" aria-pressed="${mine && mine.v === t.id}">${esc(t.nome)}</button>`).join('')}</div></div>`; }).join('')}
  <p class="small mute">${new Set(GA().filter(g => g.g === 'voto').map(g => g.tid)).size} di ${l.length} hanno votato.</p>
  ${isOrg() ? '<div class="ft"><button class="btn" type="button" data-proc>Proclama i vincitori</button></div>' : ''}`, {
    mount: (b, close) => {
      b.addEventListener('click', ev => {
        const x = ev.target.closest('[data-cat] button'); if (!x) return;
        const cat = x.closest('[data-cat]').dataset.cat;
        Store.put('giochi', `voto_${cat}_${me}`, { g: 'voto', cat, tid: me, v: x.dataset.v });
        x.parentNode.querySelectorAll('button').forEach(y => y.setAttribute('aria-pressed', y === x));
      });
      const pr = b.querySelector('[data-proc]');
      if (pr) pr.onclick = async () => { if (await ask('I vincitori diventano visibili a tutti e prendono 5 punti a premio.', 'Proclama')) { await Store.put('giochi', 'cfg', { ...gcfg(), g: 'cfg', voti: 'proclamati' }); close(); party(cupSVG(80), 'I vincitori sono…', 'Guarda nei Giochi e nel Rewind'); } };
    }
  });
}
function premioSheet() {
  sheet('Premio per il primo in classifica', `<p class="mute small">Scrivi cosa vince chi chiude il viaggio in testa alla classifica. Lo vedono tutti nei Giochi e nel Rewind.</p><label class="f" for="pz">Premio</label><input class="i" id="pz" maxlength="120" placeholder="Es. sceglie il ristorante dell'ultima sera" value="${esc(gcfg().premio || '')}"><div class="ft"><button class="btn" type="button" data-save>Salva</button></div>`, {
    mount: (b, close) => b.querySelector('[data-save]').onclick = () => { Store.put('giochi', 'cfg', { ...gcfg(), g: 'cfg', premio: b.querySelector('#pz').value.trim() }); close(); toast('Premio salvato'); }
  });
}
function party(icon, title, sub) {
  const w = document.createElement('div'); w.className = 'cele'; w.setAttribute('role', 'status');
  const r = Math.random, bits = matchMedia('(prefers-reduced-motion: reduce)').matches ? '' : Array.from({ length: 36 }, () => `<i style="left:${(r() * 100).toFixed(0)}%;background:${['#e4682b', '#f6c344', '#7fb3d1', '#3fd1a0', '#fff'][Math.floor(r() * 5)]};animation-delay:${(r() * .4).toFixed(2)}s;animation-duration:${(1.4 + r()).toFixed(2)}s"></i>`).join('');
  w.innerHTML = `${bits}<div class="cbox">${icon}<span class="hand">${esc(title)}</span><b>${esc(sub)}</b><button class="btn" type="button">Evviva</button></div>`;
  document.body.appendChild(w); const close = () => w.remove(); w.querySelector('button').onclick = close; setTimeout(close, 5000);
}

// ——— PROGRAMMA ———
const openDays = new Set();
const segPM = v => `<nav class="seg pm" aria-label="Programma o mappa"><a href="#programma" ${v === 'programma' ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 9h18M8 2v4M16 2v4M7 13h4M7 17h7"/></svg>Giorni</a><a href="#mappa" ${v === 'mappa' ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/></svg>Mappa</a></nav>`;
function renderProg() {
  const el = $('#v-programma'), opts = optStops(), l = travellers();
  el.innerHTML = `${segPM('programma')}<h2>Programma</h2><p style="margin-top:-6px" class="mute">${fmtD(T.start)} – ${fmtD(T.end)} · ${DAYS.length} giorni, ${DAYS.filter(d => d.base).length} notti${T.formula ? ', ' + esc(T.formula) : ''}${kmTot() ? ` · <b>circa ${kmFmt(kmTot())} km</b> in auto` : ''}</p>
  <div class="calrow"><button class="shr cal" type="button" data-act="ics"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg> Aggiungi al calendario</button>${sitiGruppi().length ? `<a class="shr cal sitib" href="#siti"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3.2-3.2a4.5 4.5 0 0 0-6.4-6.4L12 5.6M14 10a4.5 4.5 0 0 0-6.4 0l-3.2 3.2a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg> Siti utili</a>` : ''}</div>
  ${SC.length ? `<a class="scban" href="#scopri">${SC.slice(0, 3).map(s => `<img src="${imgURL(s.k)}" alt="" loading="lazy">`).join('')}<span><b>Scopri ${artN(SC.length)} luoghi in foto</b><span class="hand">prima di partire →</span></span></a>` : ''}
  ${opts.length ? `<h2>Attività facoltative</h2>${opts.map(s => { const y = l.filter(t => rsvpOf(s.opt.id, t.id) === 'si').length, f = l.filter(t => rsvpOf(s.opt.id, t.id) === 'forse').length, m = rsvpOf(s.opt.id, me); return `<a class="optsum" href="#programma" data-act="open-day" data-i="${s.i}"><span><b>${esc(s.n)}</b><br><small>${esc(dayLabel(s.i))} · ${m ? 'hai risposto: ' + (m === 'si' ? 'partecipo' : m) : '<span style="color:var(--or2);font-weight:700">manca la tua risposta</span>'}</small></span>${isOrg() ? `<span class="cnt">${y}/${l.length}<small>${f ? f + ' forse' : 'sì'}</small></span>` : '<span class="go" aria-hidden="true">›</span>'}</a>`; }).join('')}` : ''}
  <h2>Giorno per giorno</h2><div id="acc">${DAYS.map((d, i) => { const risk = d.stops.some(x => x.s === 'risk'); const o = openDays.has(i); return `<div class="acc${o ? ' open' : ''}"><button type="button" data-act="acc" data-i="${i}" aria-expanded="${o}"><span class="num">${pd(d.d).getDate()}<small>${pd(d.d).toLocaleDateString('it-IT', { month: 'short' })}</small></span>${cover(d, 'thumb')}<span><span class="ti">${esc(d.t)}</span>${risk ? ' <span class="tag risk">a rischio</span>' : ''}<br><span class="ro">${d.base ? 'Notte a ' + esc(d.base) : 'Volo di rientro'}${d.km ? ' · ' + kmFmt(d.km) + ' km' : ''}</span></span><span class="chev">›</span></button><div class="body">${o ? dayHTML(d, i) : ''}</div></div>`; }).join('')}</div>`;
}

// ——— MAPPA ———
// Due mappe: quella interattiva (MapLibre su OpenFreeMap, con rilievi 3D) quando c'è rete,
// e quella disegnata (SVG) che funziona sempre, anche offline. Si passa dall'una all'altra in un tocco.
let msel = null;
const ML_DIR = 'vendor/maplibre-5.24.2/';
const MAP_STYLE = 'https://tiles.openfreemap.org/styles/liberty';
const DEM_TILES = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png';
let gm = null, gmState = 'idle', gm3d = false, gmBaseMk = [], gmSel;
const webglOK = () => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } };
const mapLive = () => ls('mapmode') !== 'svg' && webglOK();
function loadML() {
  if (window.maplibregl) return Promise.resolve();
  return loadML.p || (loadML.p = new Promise((ok, ko) => {
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = ML_DIR + 'maplibre-gl.css'; document.head.appendChild(l);
    const sc = document.createElement('script'); sc.src = ML_DIR + 'maplibre-gl.js';
    sc.onload = () => ok(); sc.onerror = () => { loadML.p = null; ko(new Error('maplibre')); };
    document.head.appendChild(sc);
  }));
}
const lonlat = ll => [ll[1], ll[0]];
function gmData() {
  const stamped = (i, j) => !!Store.get('timbri', stopKey(i, j));
  return {
    stops: { type: 'FeatureCollection', features: DAYS.flatMap((d, i) => d.stops.map((x, j) => ({ type: 'Feature', id: i * 100 + j, geometry: { type: 'Point', coordinates: lonlat(x.ll) }, properties: { i, j, done: stamped(i, j) ? 1 : 0, opt: x.opt ? 1 : 0 } }))) },
    lines: { type: 'FeatureCollection', features: DAYS.map((d, i) => ({ type: 'Feature', geometry: { type: 'LineString', coordinates: [...(i ? [DAYS[i - 1].ll] : []), ...d.stops.map(x => x.ll), d.ll].map(lonlat) }, properties: { i } })) }
  };
}
function gmBounds(sel) {
  const pts = sel == null ? DAYS.flatMap(d => [...d.stops.map(x => x.ll), d.ll]) : [...DAYS[sel].stops.map(x => x.ll), DAYS[sel].ll, ...(sel ? [DAYS[sel - 1].ll] : [])];
  const la = pts.map(p => p[0]), lo = pts.map(p => p[1]);
  return [[Math.min(...lo), Math.min(...la)], [Math.max(...lo), Math.max(...la)]];
}
class Gm3D {
  onAdd() { this.el = document.createElement('div'); this.el.className = 'maplibregl-ctrl maplibregl-ctrl-group'; this.el.innerHTML = '<button type="button" class="gm3d" aria-pressed="false" title="Montagne e fiordi in 3D" aria-label="Rilievi in 3D">3D</button>'; this.el.firstChild.onclick = gmToggle3D; return this.el; }
  onRemove() { this.el.remove(); }
}
function gmToggle3D() {
  if (!gm || gmState !== 'ok') return;
  gm3d = !gm3d;
  if (!gm.getSource('dem')) {
    const src = { type: 'raster-dem', tiles: [DEM_TILES], encoding: 'terrarium', tileSize: 256, maxzoom: 14, attribution: 'Rilievi: <a href="https://registry.opendata.aws/terrain-tiles/" target="_blank" rel="noopener">Terrain Tiles</a>' };
    gm.addSource('dem', src); gm.addSource('demh', { ...src });
  }
  const firstLabel = (gm.getStyle().layers.find(l => l.type === 'symbol') || {}).id;
  if (gm3d) {
    if (!gm.getLayer('hill')) gm.addLayer({ id: 'hill', type: 'hillshade', source: 'demh', paint: { 'hillshade-exaggeration': 0.4, 'hillshade-shadow-color': '#2b4a5c' } }, firstLabel);
    gm.setTerrain({ source: 'dem', exaggeration: 1.4 });
    gm.easeTo({ pitch: 62, bearing: gm.getBearing() || -15, duration: 900 });
  } else {
    gm.setTerrain(null); if (gm.getLayer('hill')) gm.removeLayer('hill');
    gm.easeTo({ pitch: 0, bearing: 0, duration: 700 });
  }
  document.querySelectorAll('.gm3d').forEach(b => b.setAttribute('aria-pressed', gm3d));
}
function gmFail(why) {
  if (gm) { try { gm.remove(); } catch (e) {} }
  gm = null; gmState = 'fail'; gmBaseMk = [];
  $('#gmap').hidden = true; $('#map').style.display = '';
  $('#gmnote').textContent = why || 'La mappa interattiva ha bisogno della rete: intanto ecco la mappa disegnata, che funziona sempre.';
  $('#gmnote').hidden = false;
}
async function renderLiveMap() {
  const box = $('#gmap');
  if (gm) { box.hidden = false; $('#map').style.display = 'none'; gm.resize(); gmUpdate(gmSel !== msel); gmSel = msel; return; }
  if (gmState === 'loading') return;
  if (!navigator.onLine) return gmFail();
  gmState = 'loading'; box.hidden = false; $('#map').style.display = 'none'; $('#gmnote').hidden = true;
  box.innerHTML = '<p class="gmwait">Carico la mappa…</p>';
  try {
    await Promise.race([loadML(), new Promise((_, ko) => setTimeout(() => ko(new Error('timeout')), 15000))]);
  } catch (e) { return gmFail(); }
  box.innerHTML = '';
  try {
    gm = new maplibregl.Map({ container: box, style: MAP_STYLE, bounds: gmBounds(msel), fitBoundsOptions: { padding: 40 }, attributionControl: { compact: true }, maxPitch: 75, dragRotate: true });
  } catch (e) { return gmFail(); }
  gm.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'top-right');
  gm.addControl(new maplibregl.GeolocateControl({ positionOptions: { enableHighAccuracy: true }, trackUserLocation: true }), 'top-right');
  gm.addControl(new Gm3D(), 'top-right');
  gm.on('load', gmSetup);
  gm.on('error', () => { if (gmState === 'loading' && !gm.isStyleLoaded()) gmFail(); });
  setTimeout(() => { if (gmState === 'loading') gmFail(); }, 20000);
}
function gmSetup() {
  gmState = 'ok';
  // Nomi in italiano dove la mappa li ha (Zagabria, Copenaghen…), altrimenti quelli locali
  for (const l of gm.getStyle().layers) if (l.type === 'symbol' && l.layout && /name/.test(JSON.stringify(l.layout['text-field'] || ''))) { try { gm.setLayoutProperty(l.id, 'text-field', ['coalesce', ['get', 'name:it'], ['get', 'name:latin'], ['get', 'name']]); } catch (e) {} }
  const g = gmData();
  gm.addSource('route', { type: 'geojson', data: g.lines });
  gm.addSource('stops', { type: 'geojson', data: g.stops });
  gm.addLayer({ id: 'route', type: 'line', source: 'route', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#1c4a66', 'line-width': 2, 'line-opacity': 0.55, 'line-dasharray': [2, 1.5] } });
  gm.addLayer({ id: 'route-sel', type: 'line', source: 'route', filter: ['==', ['get', 'i'], -1], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#e4682b', 'line-width': 4 } });
  gm.addLayer({ id: 'stops', type: 'circle', source: 'stops', paint: {
    'circle-radius': ['case', ['boolean', ['feature-state', 'on'], true], 6, 4],
    'circle-color': ['case', ['==', ['get', 'done'], 1], '#f2b705', ['==', ['get', 'opt'], 1], '#7aa6c2', '#1c4a66'],
    'circle-stroke-color': '#fff', 'circle-stroke-width': 1.5,
    'circle-opacity': ['case', ['boolean', ['feature-state', 'on'], true], 1, 0.35], 'circle-stroke-opacity': ['case', ['boolean', ['feature-state', 'on'], true], 1, 0.35] } });
  const seen = new Set();
  DAYS.forEach((d, i) => {
    if (!d.base || seen.has(d.base)) return; seen.add(d.base);
    const el = document.createElement('button'); el.type = 'button'; el.className = 'gmbase'; el.innerHTML = `<i></i><span>${esc(d.base.split(' /')[0])}</span>`;
    el.setAttribute('aria-label', 'Si dorme a ' + d.base);
    el.onclick = ev => { ev.stopPropagation(); const nights = DAYS.map((x, k) => x.base === d.base ? k : -1).filter(k => k >= 0);
      new maplibregl.Popup({ offset: 14, maxWidth: '260px' }).setLngLat(lonlat(d.ll)).setHTML(`<b>Si dorme a ${esc(d.base)}</b><small>${nights.map(k => fmtD(DAYS[k].d)).join(', ')}</small><div class="row"><a class="btn sec" href="${gmaps(d.ll)}" target="_blank" rel="noopener">Portami lì</a><button class="btn sec" type="button" data-act="msel" data-i="${nights[0]}">Il giorno</button></div>`).addTo(gm); };
    gmBaseMk.push(new maplibregl.Marker({ element: el, anchor: 'left', offset: [-7, 0] }).setLngLat(lonlat(d.ll)).addTo(gm));
  });
  gm.on('click', 'stops', e => {
    const f = e.features[0], { i, j } = f.properties, x = DAYS[i].stops[j];
    const txt = (x.p || '').length > 150 ? x.p.slice(0, 147).replace(/\s+\S*$/, '') + '…' : (x.p || '');
    new maplibregl.Popup({ offset: 10, maxWidth: '270px' }).setLngLat(f.geometry.coordinates).setHTML(`<b>${esc(x.n)}</b><small>Giorno ${i + 1} · ${fmtD(DAYS[i].d)}${x.h ? ' · ' + esc(x.h) : ''}</small>${txt ? `<p>${esc(txt)}</p>` : ''}<div class="row"><a class="btn sec" href="${gmaps(x.ll)}" target="_blank" rel="noopener">Portami lì</a><button class="btn sec" type="button" data-act="msel" data-i="${i}">Il giorno</button></div>`).addTo(gm);
  });
  gm.on('mouseenter', 'stops', () => gm.getCanvas().style.cursor = 'pointer');
  gm.on('mouseleave', 'stops', () => gm.getCanvas().style.cursor = '');
  gmUpdate(false); gmSel = msel;
}
function gmUpdate(fly) {
  if (!gm || gmState !== 'ok') return;
  const g = gmData();
  gm.getSource('stops').setData(g.stops);
  g.stops.features.forEach(f => gm.setFeatureState({ source: 'stops', id: f.id }, { on: msel == null || f.properties.i === msel }));
  gm.setFilter('route-sel', ['==', ['get', 'i'], msel == null ? -1 : msel]);
  gm.setPaintProperty('route', 'line-opacity', msel == null ? 0.7 : 0.3);
  gmBaseMk.forEach(m => m.getElement().classList.toggle('dim', msel != null && !DAYS[msel].base?.startsWith(m.getElement().textContent)));
  document.querySelectorAll('.maplibregl-popup').forEach(p => p.remove());
  if (fly !== false) gm.fitBounds(gmBounds(msel), { padding: { top: 50, bottom: 40, left: 40, right: 60 }, duration: 900, maxZoom: 11.5, pitch: gm3d ? 62 : 0 });
}
window.__mappa = () => ({ gm, state: gmState, msel, webgl: webglOK(), d3: gm3d });   // per i test automatici
function renderMap() {
  $('#mseg').innerHTML = segPM('mappa');
  const c = $('#mchips');
  c.innerHTML = `<button type="button" data-act="msel" data-i="" aria-pressed="${msel == null}">Tutto</button>` + DAYS.slice(0, DAYS.length - 1).map((d, i) => `<button type="button" data-act="msel" data-i="${i}" aria-pressed="${msel === i}">G${i + 1}</button>`).join('');
  const m = $('#map'), w = m.clientWidth || Math.min(innerWidth, 640), tmp = document.createElement('div');
  tmp.innerHTML = mapSVG(msel, null, w); const s = tmp.firstElementChild;
  m.setAttribute('viewBox', s.getAttribute('viewBox')); m.innerHTML = s.innerHTML;
  const live = mapLive() && gmState !== 'fail';
  $('#mlegend').textContent = live
    ? 'Pizzica per ingrandire, trascina con due dita per inclinare, "3D" per vedere montagne e fiordi. Arancio: dove si dorme. Blu: tappe (gialle se timbrate, azzurre se facoltative). Tocca una tappa per i dettagli e "Portami lì".'
    : 'Quadrati arancio: dove si dorme. Punti blu: tappe. Punti gialli: tappe già timbrate. La linea tratteggiata collega le tappe in ordine, non segue le strade. Tocca un giorno per ingrandire.';
  $('#mmode').innerHTML = webglOK() ? `<button class="lnk" type="button" data-act="mapmode">${mapLive() ? 'Usa la mappa semplice (funziona anche senza rete)' : 'Usa la mappa interattiva'}</button>` : '';
  if (live) renderLiveMap(); else { $('#gmap').hidden = true; m.style.display = ''; }
  $('#mlist').innerHTML = msel == null ? '' : dayHTML(DAYS[msel], msel);
  $('#mpass').innerHTML = passHTML(false);
}

// ——— SPESE ———
let spTab = 'spese';
function renderSpese() {
  const el = $('#v-spese');
  const seg = `<div class="seg" role="group" aria-label="Sezione"><button type="button" data-act="sptab" data-v="spese" aria-pressed="${spTab === 'spese'}">Spese di gruppo</button><button type="button" data-act="sptab" data-v="quota" aria-pressed="${spTab === 'quota'}">Quota del viaggio</button></div>`;
  el.innerHTML = `<h2>Spese</h2>${seg}${spTab === 'spese' ? speseHTML() : quotaHTML()}`;
}
function speseHTML() {
  const all = Store.all('spese'), l = travellers();
  const exp = all.filter(e => e.tipo !== 'saldo');
  const { net, share } = balances(), tot = exp.reduce((a, e) => a + toEur(e.amt, e.cur, e.r), 0);
  const tx = settleUp(net), mx = Math.max(1, ...Object.values(net).map(Math.abs));
  const mine = me ? r2(net[me] || 0) : 0;
  let h = `<div class="kpis"><div><small>Totale gruppo</small><b>${fmtE(tot)}</b></div><div><small>La tua parte</small><b>${fmtE(share[me] || 0)}</b></div><div><small>${mine >= 0 ? 'Ti devono' : 'Devi'}</small><b class="${mine > 0 ? 'pos' : mine < 0 ? 'neg' : ''}">${fmtE(Math.abs(mine))}</b></div></div>`;
  if (!all.length) return h + `<div class="empty">Nessuna spesa ancora. Aggiungi il primo pieno o la prima spesa al supermercato: l'app calcola chi deve cosa a chi.</div><button class="btn fab" type="button" data-act="exp-new">+ Spesa</button>`;
  h += `<h2>Saldi</h2>${l.map(t => { const v = r2(net[t.id] || 0), w = Math.abs(v) / mx * 50; return `<div class="bal">${av(t.id)}<div class="track" aria-hidden="true"><i style="${v >= 0 ? `left:50%;width:${w}%;background:var(--pos)` : `right:50%;width:${w}%;background:var(--neg)`}"></i></div><b style="color:${v > 0 ? 'var(--pos)' : v < 0 ? 'var(--neg)' : 'inherit'}">${v > 0 ? '+' : ''}${fmtE(v)}</b></div>`; }).join('')}`;
  h += `<h2>Per pareggiare</h2>${tx.length ? tx.map(x => `<div class="transfer"><span><b>${esc(nameOf(x.from))}</b> dà <b>${fmtE(x.amt)}</b> a <b>${esc(nameOf(x.to))}</b></span><button class="btn sec" type="button" data-act="settle" data-from="${esc(x.from)}" data-to="${esc(x.to)}" data-amt="${x.amt}">Fatto</button></div>`).join('') : '<p class="mute">Tutti in pari.</p>'}`;
  const byCat = {}; exp.forEach(e => { byCat[e.cat || 'altro'] = (byCat[e.cat || 'altro'] || 0) + toEur(e.amt, e.cur, e.r); });
  const cm = Math.max(1, ...Object.values(byCat));
  h += `<h2>Per categoria</h2>${CATS.filter(c => byCat[c[0]]).sort((a, b) => byCat[b[0]] - byCat[a[0]]).map(c => `<div class="cat"><span>${c[1]}</span><div class="bar" style="width:${byCat[c[0]] / cm * 100}%;background:${c[2]}"></div><b>${fmtE(byCat[c[0]])}</b></div>`).join('')}`;
  const groups = {}; all.forEach(e => { (groups[e.date] = groups[e.date] || []).push(e); });
  h += `<h2>Movimenti</h2>${Object.keys(groups).sort().reverse().map(dt => `<p class="dh">${esc(dayIdx(dt) >= 0 ? dayLabel(dayIdx(dt)) : fmtD(dt))}</p>${groups[dt].sort((a, b) => b.t - a.t).map(e => {
    if (e.tipo === 'saldo') { const to = Object.keys(e.split || {})[0]; return `<button class="exp" type="button" data-act="exp-edit" data-id="${esc(e.id)}"><span class="ic" style="background:var(--mute)">↔</span><span><b>${esc(nameOf(e.by))} ha dato ${fmtE(e.amt)} a ${esc(nameOf(to))}</b><small>Pareggio</small></span><span class="amt">${fmtE(e.amt)}</span></button>`; }
    const c = CAT[e.cat] || CAT.altro, n = Object.keys(e.split || {}).length;
    return `<button class="exp" type="button" data-act="exp-edit" data-id="${esc(e.id)}"><span class="ic" style="background:${c[2]}">${esc(c[1].slice(0, 2))}</span><span><b>${esc(e.desc)}</b><small>Pagato da ${esc(nameOf(e.by))} · ${n === l.length ? 'diviso tra tutti' : n === 1 ? 'solo per ' + esc(nameOf(Object.keys(e.split)[0])) : 'diviso tra ' + n}${e.foto ? ' · con scontrino' : ''}${e.demo ? ' · esempio' : ''}</small></span><span class="amt">${e.cur === 'EUR' ? fmtE(e.amt) : fmtK(e.amt)}${e.cur !== 'EUR' ? `<small>${fmtE(toEur(e.amt, e.cur, e.r))}</small>` : ''}</span></button>`;
  }).join('')}`).join('')}`;
  return h + `${EURO ? '' : `<p class="mute small">Le spese in ${esc(T.valuta.nome || VAL)} sono convertite al cambio di 1 € = ${rate().toLocaleString('it-IT')} ${VAL}${isOrg() ? ' (lo cambi in Info → Cambio)' : ''}.</p>`}<button class="btn fab" type="button" data-act="exp-new">+ Spesa</button>`;
}
function quotaHTML() {
  const q = Store.get('quote', 'config');
  if (!q) return isOrg() ? `<div class="empty">Nessuna quota impostata.<br>Se i partecipanti ti pagano una quota, imposta importo, rate e scadenze: ognuno vedrà cosa ha versato e cosa manca.</div><button class="btn wide" type="button" data-act="quota-edit">Imposta la quota</button>` : `<div class="empty">Per questo viaggio non c'è una quota da versare all'organizzatore.</div>`;
  let h = '';
  const mine = quotaState(me);
  if (mine) {
    const pct = mine.tot ? Math.min(100, mine.paid / mine.tot * 100) : 0;
    h += `<div class="card"><small class="mute">Hai versato</small><div class="big">${fmtE(mine.paid)} <span class="mute" style="font-size:18px">di ${fmtE(mine.tot)}</span></div><div class="prog"><i style="width:${pct}%"></i></div>${mine.left ? `<b>Mancano ${fmtE(mine.left)}</b>` : '<b>Quota saldata. Grazie!</b>'}</div>
    ${mine.rate.map(x => `<div class="inst"><b>${esc(x.n)} · ${fmtE(+x.imp)}</b><span class="tag ${x.ok ? 'ok' : x.late ? 'risk' : 'check'}">${x.ok ? 'pagata' : x.late ? 'scaduta' : 'da pagare'}</span><small>${x.entro ? 'Entro il ' + fmtD(x.entro) : ''}</small></div>`).join('')}`;
  } else if (!isOrg()) h += `<div class="empty">Non hai una quota da versare per questo viaggio.</div>`;
  if (q.istr) h += `<h2>Come pagare</h2><div class="card" style="white-space:pre-wrap">${esc(q.istr)}</div>`;
  if (isOrg()) {
    const rows = (q.chi || []).map(id => ({ id, s: quotaState(id) })).filter(r => r.s);
    h += `<h2>Situazione del gruppo</h2><table class="ptable"><thead><tr><th>Chi</th><th class="r">Versato</th><th class="r">Manca</th><th>Prossima</th></tr></thead><tbody>${rows.map(r => `<tr><td>${esc(nameOf(r.id))}</td><td class="r">${fmtE(r.s.paid)}</td><td class="r">${fmtE(r.s.left)}</td><td>${r.s.next ? `<span class="tag ${r.s.next.late ? 'risk' : 'check'}">${esc(r.s.next.n)}${r.s.next.entro ? ' · ' + fmtS(r.s.next.entro) : ''}</span>` : '<span class="tag ok">saldato</span>'}</td></tr>`).join('')}</tbody></table>
    <div class="row" style="margin-top:14px"><button class="btn" type="button" data-act="pay-new">Registra un pagamento</button><button class="btn sec" type="button" data-act="quota-edit">Modifica quota</button></div>`;
    const pays = Store.all('pagamenti').sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    if (pays.length) h += `<h2>Pagamenti ricevuti</h2><ul class="list">${pays.map(p => `<li class="row"><span style="flex:1"><b>${esc(nameOf(p.tid))}</b> · ${fmtE(+p.imp)}<br><span class="small mute">${p.date ? fmtD(p.date) : ''}${p.nota ? ' · ' + esc(p.nota) : ''}</span></span><button class="btn ghost" type="button" data-act="pay-del" data-id="${esc(p.id)}">Elimina</button></li>`).join('')}</ul>`;
  }
  return h;
}

// ——— foglio spesa ———
function expenseSheet(id, preset) {
  const l = travellers(), e = id ? Store.get('spese', id) : null;
  if (e && e.tipo === 'saldo') {
    return sheet('Pareggio', `<p>${esc(nameOf(e.by))} ha dato ${fmtE(e.amt)} a ${esc(nameOf(Object.keys(e.split)[0]))}.</p><div class="ft"><button class="btn sec" type="button" data-del>Elimina il pareggio</button></div>`, {
      mount: (b, close) => { b.querySelector('[data-del]').onclick = async () => { if (await ask('Il pareggio verrà tolto dai saldi.', 'Elimina')) { Store.del('spese', e.id); close(); } }; }
    });
  }
  const st = e ? { desc: e.desc, amt: e.amt, cur: e.cur, by: e.by, among: new Set(Object.keys(e.split || {})), mode: e.mode || 'eq', ex: { ...e.split }, cat: e.cat || 'altro', date: e.date } :
    { desc: '', amt: '', cur: VAL, by: me || l[0].id, among: new Set(l.map(t => t.id)), mode: 'eq', ex: {}, cat: 'cibo', date: dayIdx(today()) >= 0 ? today() : T.start, ...(preset || {}) };
  const html = `
  <label class="f" for="e-desc">Descrizione</label><input class="i" id="e-desc" maxlength="80" placeholder="Pieno, spesa, traghetto…" value="${esc(st.desc)}">
  <label class="f" for="e-amt">Importo</label><div class="row" style="flex-wrap:nowrap"><input class="i" id="e-amt" type="number" inputmode="decimal" min="0" step="0.01" value="${esc(st.amt)}" style="flex:1"><div class="chips" style="padding:0" id="e-cur"${EURO ? ' hidden' : ''}>${(EURO ? ['EUR'] : [VAL, 'EUR']).map(c => `<button type="button" data-c="${c}" aria-pressed="${st.cur === c}">${c === 'EUR' ? '€' : esc(T.valuta.simbolo)}</button>`).join('')}</div></div>
  <p class="small mute" id="e-conv"></p>
  <label class="f">Pagato da</label><div class="chips wrap" id="e-by">${l.map(t => `<button type="button" data-t="${esc(t.id)}" aria-pressed="${st.by === t.id}">${esc(t.nome)}</button>`).join('')}</div>
  <label class="f">Diviso tra</label><div class="chips wrap" id="e-among">${l.map(t => `<button type="button" data-t="${esc(t.id)}" aria-pressed="${st.among.has(t.id)}">${esc(t.nome)}</button>`).join('')}</div>
  <div class="seg" id="e-mode"><button type="button" data-m="eq" aria-pressed="${st.mode === 'eq'}">In parti uguali</button><button type="button" data-m="ex" aria-pressed="${st.mode === 'ex'}">Importi diversi</button></div>
  <div id="e-ex"></div>
  <label class="f">Foto dello scontrino (facoltativa)</label><div class="row"><label class="btn sec" for="e-file">${e && e.foto ? 'Cambia foto' : 'Aggiungi foto'}</label><input type="file" id="e-file" accept="image/*" hidden>${e && e.foto ? '<button class="btn ghost" type="button" data-rc>Vedi scontrino</button>' : ''}<span id="e-fn" class="small mute"></span></div>
  <label class="f">Categoria</label><div class="chips wrap" id="e-cat">${CATS.map(c => `<button type="button" data-k="${c[0]}" aria-pressed="${st.cat === c[0]}">${c[1]}</button>`).join('')}</div>
  <label class="f" for="e-date">Giorno</label><select class="i" id="e-date">${[T.start === st.date || DAYS.some(d => d.d === st.date) ? '' : `<option value="${esc(st.date)}">${esc(fmtD(st.date))}</option>`, ...DAYS.map((d, i) => `<option value="${d.d}" ${d.d === st.date ? 'selected' : ''}>${esc(dayLabel(i))}</option>`)].join('')}</select>
  <p class="err" id="e-err" role="alert"></p>
  <div class="ft">${e ? '<button class="btn sec" type="button" data-del>Elimina</button>' : ''}<button class="btn" type="button" data-save>${e ? 'Salva' : 'Aggiungi spesa'}</button></div>`;
  sheet(e ? 'Modifica spesa' : 'Nuova spesa', html, {
    mount: (b, close) => {
      const amtI = b.querySelector('#e-amt');
      const press = (wrap, attr, val) => wrap.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset[attr] === val));
      const conv = () => { const a = +amtI.value || 0; b.querySelector('#e-conv').textContent = a && !EURO ? (st.cur !== 'EUR' ? '≈ ' + fmtE(a / rate()) : '≈ ' + fmtK(a * rate())) : ''; };
      const drawEx = () => {
        const box = b.querySelector('#e-ex');
        if (st.mode !== 'ex') { box.innerHTML = ''; return; }
        box.innerHTML = [...st.among].map(id => `<div class="splitrow"><span>${esc(nameOf(id))}</span><input class="i" type="number" inputmode="decimal" step="0.01" min="0" data-ex="${esc(id)}" value="${st.ex[id] ?? ''}" aria-label="Quota di ${esc(nameOf(id))}"></div>`).join('') + `<p class="small mute" id="e-left"></p>`;
        box.querySelectorAll('[data-ex]').forEach(i => i.oninput = () => { st.ex[i.dataset.ex] = i.value === '' ? '' : +i.value; left(); });
        left();
      };
      const left = () => { const p = b.querySelector('#e-left'); if (!p) return; const s = [...st.among].reduce((a, id) => a + (+st.ex[id] || 0), 0), d = r2((+amtI.value || 0) - s); p.textContent = d === 0 ? 'Le quote tornano.' : (d > 0 ? 'Mancano ' : 'Troppo di ') + Math.abs(d).toLocaleString('it-IT') + (st.cur === 'EUR' ? ' €' : ' kr'); };
      amtI.oninput = () => { conv(); left(); };
      b.querySelector('#e-cur').onclick = ev => { const x = ev.target.closest('button'); if (!x) return; st.cur = x.dataset.c; press(b.querySelector('#e-cur'), 'c', st.cur); conv(); left(); };
      b.querySelector('#e-by').onclick = ev => { const x = ev.target.closest('button'); if (!x) return; st.by = x.dataset.t; press(b.querySelector('#e-by'), 't', st.by); };
      b.querySelector('#e-among').onclick = ev => { const x = ev.target.closest('button'); if (!x) return; const t = x.dataset.t; st.among.has(t) ? st.among.delete(t) : st.among.add(t); x.setAttribute('aria-pressed', st.among.has(t)); drawEx(); };
      b.querySelector('#e-mode').onclick = ev => { const x = ev.target.closest('button'); if (!x) return; st.mode = x.dataset.m; press(b.querySelector('#e-mode'), 'm', st.mode); drawEx(); };
      b.querySelector('#e-cat').onclick = ev => { const x = ev.target.closest('button'); if (!x) return; st.cat = x.dataset.k; press(b.querySelector('#e-cat'), 'k', st.cat); };
      conv(); drawEx();
      b.querySelector('#e-file').onchange = ev => { st.file = ev.target.files[0]; b.querySelector('#e-fn').textContent = st.file ? 'Foto pronta: ' + st.file.name.slice(0, 30) : ''; };
      const rc = b.querySelector('[data-rc]'); if (rc) rc.onclick = () => viewImage(e.foto, 'Scontrino · ' + e.desc);
      if (e) b.querySelector('[data-del]').onclick = async () => { if (await ask('La spesa verrà tolta dai saldi di tutti.', 'Elimina')) { Store.del('spese', e.id); close(); toast('Spesa eliminata'); } };
      b.querySelector('[data-save]').onclick = async () => {
        const err = b.querySelector('#e-err'), amt = r2(+amtI.value), ids = [...st.among];
        let desc = b.querySelector('#e-desc').value.trim();
        if (!(amt > 0)) return err.textContent = 'Scrivi un importo maggiore di zero.';
        if (!ids.length) return err.textContent = 'Scegli almeno una persona con cui dividere.';
        if (!desc) desc = (CAT[st.cat] || CAT.altro)[1];
        let split = {};
        if (st.mode === 'ex') {
          const s = r2(ids.reduce((a, id) => a + (+st.ex[id] || 0), 0));
          if (Math.abs(s - amt) > 0.009) return err.textContent = 'Le quote devono sommare all\'importo totale.';
          ids.forEach(id => split[id] = r2(+st.ex[id] || 0));
        } else {
          const cents = Math.round(amt * 100), n = ids.length, base_ = Math.floor(cents / n); let rem = cents - base_ * n;
          ids.forEach(id => { split[id] = (base_ + (rem-- > 0 ? 1 : 0)) / 100; });
        }
        const doc = { tipo: 'spesa', desc, amt, cur: st.cur, r: st.cur === 'EUR' ? 1 : (e && e.cur === VAL ? e.r : rate()), by: st.by, split, mode: st.mode, cat: st.cat, date: b.querySelector('#e-date').value, t: e ? e.t : Date.now(), autore: me };
        if (e && e.demo) doc.demo = true;
        if (e && e.foto) doc.foto = e.foto;
        if (st.file) { try { const c = await compress(st.file, 1400, .8); doc.foto = await Store.savePhoto(c.b); } catch (err) { toast('La foto dello scontrino non è stata letta'); } }
        close();
        const ok = await Store.put('spese', e ? e.id : Store.newId(), doc);
        if (ok) toast(e ? 'Spesa aggiornata' : 'Spesa aggiunta');
      };
    }
  });
}

// ——— foglio quota e pagamenti ———
function quotaSheet() {
  const q = Store.get('quote', 'config') || { tot: '', rate: [{ n: 'Acconto', imp: '', entro: '' }, { n: 'Saldo', imp: '', entro: '' }], chi: travellers().filter(t => !t.org).map(t => t.id), istr: '' };
  const st = JSON.parse(JSON.stringify(q)); st.chi = new Set(st.chi);
  const rowsH = () => st.rate.map((x, i) => `<div class="card" style="padding:12px"><div class="row" style="flex-wrap:nowrap"><input class="i" data-r="${i}" data-f="n" value="${esc(x.n)}" aria-label="Nome della rata" style="flex:1"><button class="btn ghost" type="button" data-rm="${i}" aria-label="Togli la rata">Togli</button></div><div class="row" style="flex-wrap:nowrap;margin-top:8px"><input class="i" data-r="${i}" data-f="imp" type="number" inputmode="decimal" min="0" placeholder="Importo €" value="${esc(x.imp)}" aria-label="Importo"><input class="i" data-r="${i}" data-f="entro" type="date" value="${esc(x.entro)}" aria-label="Scadenza"></div></div>`).join('');
  sheet('Quota del viaggio', `
  <label class="f" for="q-tot">Quota a persona (€)</label><input class="i" id="q-tot" type="number" inputmode="decimal" min="0" value="${esc(st.tot)}">
  <label class="f">Chi la paga</label><div class="chips wrap" id="q-chi">${travellers().map(t => `<button type="button" data-t="${esc(t.id)}" aria-pressed="${st.chi.has(t.id)}">${esc(t.nome)}</button>`).join('')}</div>
  <label class="f">Rate</label><div id="q-rows">${rowsH()}</div><button class="btn sec" type="button" id="q-add">+ Aggiungi rata</button>
  <label class="f" for="q-istr">Come pagare (lo vedono tutti)</label><textarea class="i" id="q-istr" placeholder="Es. bonifico o contanti a Daniele">${esc(st.istr || '')}</textarea>
  <p class="err" id="q-err" role="alert"></p>
  <div class="ft">${Store.get('quote', 'config') ? '<button class="btn sec" type="button" data-del>Togli la quota</button>' : ''}<button class="btn" type="button" data-save>Salva</button></div>`, {
    mount: (b, close) => {
      const rows = b.querySelector('#q-rows');
      const bind = () => { rows.querySelectorAll('[data-r]').forEach(i => i.oninput = () => { st.rate[+i.dataset.r][i.dataset.f] = i.value; }); rows.querySelectorAll('[data-rm]').forEach(x => x.onclick = () => { st.rate.splice(+x.dataset.rm, 1); rows.innerHTML = rowsH(); bind(); }); };
      bind();
      b.querySelector('#q-add').onclick = () => { st.rate.push({ n: 'Rata ' + (st.rate.length + 1), imp: '', entro: '' }); rows.innerHTML = rowsH(); bind(); };
      b.querySelector('#q-chi').onclick = ev => { const x = ev.target.closest('button'); if (!x) return; st.chi.has(x.dataset.t) ? st.chi.delete(x.dataset.t) : st.chi.add(x.dataset.t); x.setAttribute('aria-pressed', st.chi.has(x.dataset.t)); };
      const del = b.querySelector('[data-del]');
      if (del) del.onclick = async () => { if (await ask('La quota sparirà per tutti. I pagamenti registrati restano.', 'Togli')) { Store.del('quote', 'config'); close(); } };
      b.querySelector('[data-save]').onclick = () => {
        const tot = r2(+b.querySelector('#q-tot').value), err = b.querySelector('#q-err');
        const rate_ = st.rate.filter(x => +x.imp > 0).map(x => ({ n: x.n.trim() || 'Rata', imp: r2(+x.imp), entro: x.entro }));
        if (!(tot > 0)) return err.textContent = 'Scrivi la quota a persona.';
        const s = r2(rate_.reduce((a, x) => a + x.imp, 0));
        if (rate_.length && Math.abs(s - tot) > 0.009) return err.textContent = `Le rate sommano ${fmtE(s)}: devono fare ${fmtE(tot)}.`;
        Store.put('quote', 'config', { tot, rate: rate_.length ? rate_ : [{ n: 'Quota', imp: tot, entro: '' }], chi: [...st.chi], istr: b.querySelector('#q-istr').value.trim(), ...(q.demo ? { demo: true } : {}) });
        close(); toast('Quota salvata');
      };
    }
  });
}
function paySheet() {
  const q = Store.get('quote', 'config'); if (!q) return;
  const chi = q.chi || [];
  let tid = chi[0];
  sheet('Pagamento ricevuto', `
  <label class="f">Da chi</label><div class="chips wrap" id="p-who">${chi.map(id => `<button type="button" data-t="${esc(id)}" aria-pressed="${id === tid}">${esc(nameOf(id))}</button>`).join('')}</div>
  <label class="f" for="p-imp">Importo (€)</label><input class="i" id="p-imp" type="number" inputmode="decimal" min="0">
  <label class="f" for="p-date">Data</label><input class="i" id="p-date" type="date" value="${realToday()}">
  <label class="f" for="p-nota">Nota</label><input class="i" id="p-nota" maxlength="80" placeholder="Bonifico, contanti…">
  <p class="err" id="p-err" role="alert"></p>
  <div class="ft"><button class="btn" type="button" data-save>Registra</button></div>`, {
    mount: (b, close) => {
      const fill = () => { const s = quotaState(tid); if (s && s.next) b.querySelector('#p-imp').placeholder = 'Prossima rata: ' + s.next.imp; };
      fill();
      b.querySelector('#p-who').onclick = ev => { const x = ev.target.closest('button'); if (!x) return; tid = x.dataset.t; b.querySelectorAll('#p-who button').forEach(y => y.setAttribute('aria-pressed', y === x)); fill(); };
      b.querySelector('[data-save]').onclick = () => {
        const imp = r2(+b.querySelector('#p-imp').value);
        if (!tid) return b.querySelector('#p-err').textContent = 'Scegli chi ha pagato.';
        if (!(imp > 0)) return b.querySelector('#p-err').textContent = 'Scrivi l\'importo.';
        Store.put('pagamenti', Store.newId(), { tid, imp, date: b.querySelector('#p-date').value, nota: b.querySelector('#p-nota').value.trim(), t: Date.now() });
        close(); toast('Pagamento registrato');
      };
    }
  });
}

// ——— foglio avviso e ritrovo ———
function newsSheet(preset) {
  let tipo = (preset && preset.tipo) || 'info';
  const di = dayIdx(today());
  sheet('Nuovo avviso', `
  <div class="chips wrap" id="a-tipo">${Object.entries(AV_T).map(([k, v]) => `<button type="button" data-k="${k}" aria-pressed="${k === tipo}">${v}</button>`).join('')}</div>
  <label class="f" for="a-txt">Messaggio</label><textarea class="i" id="a-txt" maxlength="600" placeholder="Es. Domani si parte mezz'ora prima per il traghetto">${esc((preset && preset.txt) || '')}</textarea>
  <label class="f" for="a-day">Riguarda il giorno</label><select class="i" id="a-day"><option value="">Nessuno in particolare</option>${DAYS.map((d, i) => `<option value="${i}" ${i === di ? 'selected' : ''}>${esc(dayLabel(i))}</option>`).join('')}</select>
  <label class="switch"><input type="checkbox" id="a-poll"><span>Aggiungi un sondaggio</span></label>
  <div id="a-opts" hidden><p class="small mute">Da 2 a 4 risposte. Ognuno può sceglierne una e cambiarla quando vuole.</p>${[1, 2, 3, 4].map(k => `<input class="i aopt" maxlength="60" placeholder="Risposta ${k}${k > 2 ? ' (facoltativa)' : ''}" aria-label="Risposta ${k}">`).join('')}</div>
  ${Store.firebase ? '<label class="switch"><input type="checkbox" id="a-push" checked><span>Manda anche una notifica ai telefoni</span></label>' : ''}
  <p class="err" id="a-err" role="alert"></p>
  <div class="ft"><button class="btn" type="button" data-save>Pubblica</button></div>`, {
    mount: (b, close) => {
      b.querySelector('#a-tipo').onclick = ev => { const x = ev.target.closest('button'); if (!x) return; tipo = x.dataset.k; b.querySelectorAll('#a-tipo button').forEach(y => y.setAttribute('aria-pressed', y === x)); };
      const pc = b.querySelector('#a-poll'), po = b.querySelector('#a-opts');
      pc.onchange = () => { po.hidden = !pc.checked; if (pc.checked) po.querySelector('input').focus(); };
      b.querySelector('[data-save]').onclick = () => {
        const txt = b.querySelector('#a-txt').value.trim();
        if (!txt) return b.querySelector('#a-err').textContent = 'Scrivi il messaggio.';
        const opts = pc.checked ? [...po.querySelectorAll('input')].map(x => x.value.trim()).filter(Boolean) : [];
        if (pc.checked && opts.length < 2) return b.querySelector('#a-err').textContent = 'Il sondaggio ha bisogno di almeno 2 risposte.';
        const dv = b.querySelector('#a-day').value;
        Store.put('avvisi', Store.newId(), { txt, tipo, by: me, t: Date.now(), day: dv === '' ? null : +dv, ...(opts.length ? { opts } : {}) });
        const np = b.querySelector('#a-push');
        close(); if (np && np.checked) sendNews(txt, tipo); else toast('Avviso pubblicato');
      };
    }
  });
}
function ritSheet(i) {
  const d = DAYS[i], r = ritOf(i);
  sheet('Ritrovo di ' + fmtD(d.d), `
  <label class="f" for="r-h">Ora di partenza</label><input class="i" id="r-h" type="time" value="${esc(r.h)}">
  <label class="f" for="r-dove">Dove</label><input class="i" id="r-dove" maxlength="120" value="${esc(r.dove)}">
  <label class="switch"><input type="checkbox" id="r-news" checked><span>Pubblica anche come avviso${Store.firebase ? ' e manda una notifica' : ''}, così lo vedono tutti</span></label>
  <div class="ft">${Store.get('ritrovi', String(i)) ? '<button class="btn sec" type="button" data-reset>Torna all\'orario previsto</button>' : ''}<button class="btn" type="button" data-save>Salva</button></div>`, {
    mount: (b, close) => {
      const rs = b.querySelector('[data-reset]'); if (rs) rs.onclick = () => { Store.del('ritrovi', String(i)); close(); };
      b.querySelector('[data-save]').onclick = () => {
        const h = b.querySelector('#r-h').value || r.h, dove = b.querySelector('#r-dove').value.trim() || r.dove;
        Store.put('ritrovi', String(i), { h, dove, by: me, t: Date.now() });
        const news = b.querySelector('#r-news').checked, txt = `${fmtD(d.d)}: partenza alle ${h}. ${dove}`;
        if (news) Store.put('avvisi', Store.newId(), { txt, tipo: 'cambio', by: me, t: Date.now(), day: i });
        close();
        if (news && Store.firebase) sendNews(txt, 'cambio'); else toast('Ritrovo aggiornato');
      };
    }
  });
}

// ——— FOTO ———
let fotoFilter = 'tutte';
const imgQueue = new Set();
function photoList() {
  let l = Store.all('foto');
  if (fotoFilter === 'mie') l = l.filter(f => f.by === me);
  if (fotoFilter === 'amate') l = l.filter(f => f.top || hearts(f.id).length);
  return l.sort((a, b) => (a.day - b.day) || (a.t - b.t));
}
function renderFoto() {
  const el = $('#v-foto'), all = Store.all('foto'), l = photoList();
  const groups = {}; l.forEach(f => (groups[f.day] = groups[f.day] || []).push(f));
  el.innerHTML = `<h2>Foto del gruppo</h2>
  <div class="upl"><label class="btn" for="filein">Carica foto</label><span class="mute small">${all.length} foto · le vede solo chi viaggia</span></div>
  <p class="podhint">${heartSVG(true)} Ogni giorno la foto con più cuori diventa la copertina dell'app il giorno dopo.</p>
  <div class="chips">${[['tutte', 'Tutte'], ['amate', 'Più amate'], ['mie', 'Le mie']].map(([k, v]) => `<button type="button" data-act="ffilter" data-v="${k}" aria-pressed="${fotoFilter === k}">${v}</button>`).join('')}</div>
  ${!l.length ? `<div class="empty">${all.length ? 'Nessuna foto con questo filtro.' : 'Ancora nessuna foto. Le foto caricate qui finiscono nel Rewind di fine viaggio.'}</div>` :
    Object.keys(groups).sort((a, b) => a - b).map(k => { const pd_ = photoOfDay(+k), win = pd_ && pd_.f.id, live = phase() === 'during' && +k === dayIdx(today()); return `<p class="dh">${esc(dayLabel(+k))}</p><div class="grid">${groups[k].map(f => { const n = hearts(f.id).length; return `<button type="button" data-act="lb" data-id="${esc(f.id)}" aria-label="${esc(f.cap || 'Foto di ' + nameOf(f.by))}"><img alt="" data-ref='${esc(JSON.stringify(f.thumb || f.full))}'>${n ? `<span class="h">${heartSVG(true)}${n}</span>` : ''}${f.top ? '<span class="star" aria-hidden="true">★</span>' : ''}${f.id === win ? `<span class="pod">${live ? 'In testa oggi' : 'Foto del giorno'}</span>` : ''}</button>`; }).join('')}</div>`; }).join('')}`;
  hydrate(el);
  if (curView === 'foto') { const mx = Math.max(0, ...all.map(f => f.t)); if (mx > (ls('seenFoto') || 0)) ls('seenFoto', mx); }
}
function hydrate(root) {
  root.querySelectorAll('img[data-ref]').forEach(async img => {
    let ref; try { ref = JSON.parse(img.dataset.ref); } catch (e) { return; }
    img.removeAttribute('data-ref');
    const u = await Store.photoURL(ref);
    if (u) img.src = u;
  });
}
const heartSVG = f => `<svg viewBox="0 0 24 24" width="14" height="14" fill="${f ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M12 21s-7.5-4.6-9.5-9.3C1.1 8.3 3.3 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.7 0 5.9 3.8 4.5 7.2C19.5 16.4 12 21 12 21z"/></svg>`;

async function compress(file, max, q) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image(); img.src = url; await img.decode();
    const s = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return await new Promise(r => c.toBlob(b => r({ b, w: c.width, h: c.height }), 'image/jpeg', q));
  } finally { URL.revokeObjectURL(url); }
}
function uploadSheet(files) {
  if (!Store.canUpload) return toast('Il caricamento delle foto non è disponibile per te su questa pagina.');
  const di = dayIdx(today()), def = di >= 0 ? di : (phase() === 'pre' ? -1 : DAYS.length);
  let day = def;
  sheet(`Carica ${files.length} ${files.length === 1 ? 'foto' : 'foto'}`, `
  <label class="f">Di quale giorno?</label><div class="chips" id="u-day">${[-1, ...DAYS.map((_, i) => i), DAYS.length].map(i => `<button type="button" data-i="${i}" aria-pressed="${i === day}">${i < 0 ? 'Prima' : i >= DAYS.length ? 'Dopo' : 'G' + (i + 1)}</button>`).join('')}</div>
  <label class="f" for="u-cap">Didascalia (facoltativa)</label><input class="i" id="u-cap" maxlength="140" placeholder="${SC.length ? 'Es. ' + esc(SC[0].n) : 'Es. Il panorama dalla cima'}">
  <p class="small mute" id="u-st" role="status"></p>
  <div class="ft"><button class="btn" type="button" data-go>Carica</button></div>`, {
    mount: (b, close) => {
      b.querySelector('#u-day').onclick = ev => { const x = ev.target.closest('button'); if (!x) return; day = +x.dataset.i; b.querySelectorAll('#u-day button').forEach(y => y.setAttribute('aria-pressed', y === x)); };
      setTimeout(() => { const x = b.querySelector(`#u-day [aria-pressed=true]`); x && x.scrollIntoView({ inline: 'center', block: 'nearest' }); }, 80);
      b.querySelector('[data-go]').onclick = async ev => {
        ev.target.disabled = true;
        const cap = b.querySelector('#u-cap').value.trim(), stE = b.querySelector('#u-st');
        let ok = 0;
        for (const [n, f] of [...files].entries()) {
          stE.textContent = `Carico ${n + 1} di ${files.length}…`;
          try {
            const full = await compress(f, 1600, .82), th = await compress(f, 480, .74);
            const fr = await Store.savePhoto(full.b), tr_ = await Store.savePhoto(th.b);
            await Store.put('foto', Store.newId(), { by: me, day, cap, t: Date.now() + n, w: full.w, h: full.h, full: fr, thumb: tr_, top: false });
            ok++;
          } catch (e) { console.warn(e); }
        }
        close();
        toast(ok === files.length ? (ok === 1 ? 'Foto caricata' : ok + ' foto caricate') : `Caricate ${ok} su ${files.length}: alcune non sono state lette`);
        if (curView !== 'foto') location.hash = '#foto';
      };
    }
  });
}
function lightbox(id) {
  const l = photoList(); let idx = Math.max(0, l.findIndex(f => f.id === id));
  const w = document.createElement('div'); w.className = 'lb'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', 'Foto');
  const slide = f => {
    const hs = hearts(f.id), mine = hs.some(h => h.tid === me), can = f.by === me || isOrg(), cons = (Store.get('consensi', f.by) || {}).ok;
    return `<div class="slide" data-id="${esc(f.id)}"><img alt="${esc(f.cap || '')}" data-ref='${esc(JSON.stringify(f.full))}'><div class="cap">${f.cap ? `<p>${esc(f.cap)}</p>` : ''}<small>${esc(nameOf(f.by))} · ${esc(dayLabel(f.day))}${hs.length ? ' · piace a ' + hs.map(h => esc(nameOf(h.tid))).join(', ') : ''}${isOrg() && cons ? ' · ok per i social' : ''}</small>
    <div class="acts">${me ? `<button type="button" data-a="heart" aria-pressed="${mine}">${heartSVG(mine)} Mi piace</button>` : ''}${isOrg() ? `<button type="button" data-a="top" aria-pressed="${!!f.top}">★ Nel Rewind</button>` : ''}${can ? `<button type="button" data-a="del">Elimina</button>` : ''}</div></div></div>`;
  };
  w.innerHTML = `<div class="top"><button type="button" data-a="close" aria-label="Chiudi">×</button><span class="mute small" id="lb-n"></span><span style="flex:1"></span><button type="button" data-a="prev" aria-label="Precedente">‹</button><button type="button" data-a="next" aria-label="Successiva">›</button></div><div class="track">${l.map(slide).join('')}</div>`;
  document.body.appendChild(w);
  const track = w.querySelector('.track');
  hydrate(w);
  const count = () => { idx = Math.round(track.scrollLeft / track.clientWidth); w.querySelector('#lb-n').textContent = `${idx + 1} di ${l.length}`; };
  track.scrollTo({ left: idx * track.clientWidth }); count();
  track.addEventListener('scroll', () => requestAnimationFrame(count), { passive: true });
  const go = n => { idx = Math.max(0, Math.min(l.length - 1, n)); track.scrollTo({ left: idx * track.clientWidth, behavior: 'smooth' }); };
  w.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(idx + 1); if (e.key === 'ArrowLeft') go(idx - 1); });
  w.tabIndex = -1; w.focus();
  w.onclick = async e => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    const a = b.dataset.a, s = b.closest('.slide'), f = s && Store.get('foto', s.dataset.id);
    if (a === 'close') return w.remove();
    if (a === 'prev') return go(idx - 1);
    if (a === 'next') return go(idx + 1);
    if (!f) return;
    if (a === 'heart') {
      const k = f.id + '_' + me, on = !Store.get('reazioni', k);
      on ? Store.put('reazioni', k, { f: f.id, tid: me, t: Date.now() }) : Store.del('reazioni', k);
      b.setAttribute('aria-pressed', on); b.innerHTML = heartSVG(on) + ' Mi piace';
    }
    if (a === 'top') { Store.put('foto', f.id, { ...f, top: !f.top }); b.setAttribute('aria-pressed', !f.top); }
    if (a === 'del' && await ask('La foto verrà tolta per tutti.', 'Elimina')) {
      await Store.del('foto', f.id); Store.dropPhoto(f.full); Store.dropPhoto(f.thumb);
      Store.all('reazioni').filter(r => r.f === f.id).forEach(r => Store.del('reazioni', r.id));
      w.remove(); toast('Foto eliminata');
    }
  };
}

function viewImage(ref, title) {
  const w = document.createElement('div'); w.className = 'lb'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', title);
  w.innerHTML = `<div class="top"><button type="button" aria-label="Chiudi">×</button><span class="small" style="color:#cfe0ea">${esc(title)}</span></div><div class="track"><div class="slide"><img alt="${esc(title)}" data-ref='${esc(JSON.stringify(ref))}'></div></div>`;
  document.body.appendChild(w); hydrate(w); w.querySelector('button').onclick = () => w.remove();
}
// ——— REWIND ———
const rw = { open: false, i: 0, slides: [], timer: null };
function rewindSlides() {
  const bases = DAYS.filter(d => d.base), stops = DAYS.flatMap(d => d.stops).filter(s => !['volo', 'auto'].includes(s.c));
  const cnt = c => stops.filter(s => s.c === c).length;
  const suns = bases.map(d => ({ d, s: sun(d.d, d.ll[0], d.ll[1]) }));
  const light = Math.round(suns.reduce((a, x) => a + x.s.h, 0)), late = suns.reduce((a, x) => x.s.set > a.s.set ? x : a, suns[0]);
  const fotos = Store.all('foto'), reac = Store.all('reazioni');
  const ranked = fotos.map(f => ({ f, n: reac.filter(r => r.f === f.id).length + (f.top ? 5 : 0) })).sort((a, b) => b.n - a.n).slice(0, 7);
  const exp = Store.all('spese').filter(e => e.tipo !== 'saldo'), spent = exp.reduce((a, e) => a + toEur(e.amt, e.cur, e.r), 0);
  const fbs = Store.all('feedback'), favs = {}; fbs.forEach(f => { if (f.giorno != null && f.giorno !== '') favs[f.giorno] = (favs[f.giorno] || 0) + 1; });
  const fav = Object.entries(favs).sort((a, b) => b[1] - a[1])[0];
  const quotes = fbs.filter(f => f.momento).slice(0, 2);
  const names = travellers().map(t => t.nome);
  const S = [];
  const P = passport(), useSeen = P.seen.length > 0, cnt2 = c => useSeen ? P.seen.filter(s => s.c === c).length : cnt(c);
  const diary = Store.all('diario').sort((x, y) => x.day - y.day);
  S.push(`<div class="sl cov"><div class="covart">${ART.card('benvenuto')}</div><img src="logo.png" alt="" class="rwlogo"><span class="hand">il nostro viaggio</span><h2>${esc(T.titolo)}</h2><p class="lead">${fmtD(T.start)} – ${fmtD(T.end)}</p><p class="lead">${esc(names.join(', '))}</p></div>`);
  S.push(`<div class="sl">${mapSVG(null, 'rw')}<h2 style="font-size:32px">${DAYS.length} giorni, ${new Set(bases.map(d => d.base)).size} basi</h2>${T.rewind ? `<p class="lead">${esc(T.rewind)}</p>` : ''}</div>`);
  S.push(`<div class="sl"><span class="hand">in numeri</span>${useSeen ? `<p class="lead">${P.seen.length} tappe timbrate su ${P.all.length}</p>` : ''}<div class="nums">${(T.numeri || [['cascate', ['cascata']], ['ghiacciai', ['ghiacciaio']], ['traghetti e crociere', ['traghetto']], ['panorami dall\'alto', ['panorama', 'funivia']]]).map(([l, cs]) => `<div><b>${cs.reduce((a, c) => a + cnt2(c), 0)}</b><small>${esc(l)}</small></div>`).join('')}</div><p class="lead">${light} ore di luce in ${bases.length} giorni. Il tramonto più tardi: ${esc(late.s.set)} a ${esc(late.d.base)}.</p></div>`);
  if (ranked.length) S.push({ html: `<div class="sl"><span class="hand">i vostri scatti</span><div class="collage">${ranked.map(r => `<img alt="" data-ref='${esc(JSON.stringify(r.f.thumb || r.f.full))}'>`).join('')}</div><p class="lead">${fotos.length} foto e ${reac.length} cuori.</p></div>`, hyd: true });
  if (fav || quotes.length) S.push(`<div class="sl"><span class="hand">il momento più bello</span>${fav ? `<h2 style="font-size:34px">${esc(DAYS[+fav[0]].t)}</h2><p class="lead">Il giorno preferito del gruppo (${fav[1]} ${fav[1] === 1 ? 'voto' : 'voti'}).</p>` : ''}${quotes.map(q => `<q>${esc(q.momento.slice(0, 150))}</q><p class="who">${esc(nameOf(q.id))}</p>`).join('')}</div>`);
  const PT = points(), lb = travellers().map(t => ({ t, p: (PT[t.id] || { tot: 0 }).tot })).sort((x, y) => y.p - x.p);
  if (lb.some(x => x.p > 0)) S.push(`<div class="sl"><span class="hand">la classifica</span><div class="podium">${lb.slice(0, 3).map((x, i) => `<div class="pd p${i + 1}">${av(x.t.id)}<b>${esc(x.t.nome)}</b><small>${x.p} punti</small><i>${i + 1}</i></div>`).join('')}</div>${gcfg().premio ? `<p class="lead">${esc(lb[0].t.nome)} vince: ${esc(gcfg().premio)}</p>` : ''}</div>`);
  if (gcfg().voti === 'proclamati') S.push(`<div class="sl"><span class="hand">i premi del viaggio</span><div class="awards rwa">${awardWinners().filter(w => w.ids.length).map(w => `<div class="aw">${cupSVG(36)}<span><small>${esc(w.p.n)}</small><b>${w.ids.map(id => esc(nameOf(id))).join(' e ')}</b></span></div>`).join('')}</div></div>`);
  const won = P.badges.filter(b => b.done);
  if (won.length) S.push(`<div class="sl"><span class="hand">i badge del gruppo</span><h2 style="font-size:34px">${won.length} su ${P.badges.length}</h2><div class="rwb">${won.map(b => `<div>${badgeSVG(b, 72)}<small>${esc(b.n)}</small></div>`).join('')}</div></div>`);
  if (diary.length) S.push(`<div class="sl"><span class="hand">dal diario di bordo</span>${diary.slice(-3).map(e => `<q>${esc(e.txt.slice(0, 140))}</q><p class="who">${esc(nameOf(e.tid))} · ${esc(dayLabel(e.day))}</p>`).join('')}</div>`);
  if (exp.length) {
    const bc = {}; exp.forEach(e => bc[e.cat || 'altro'] = (bc[e.cat || 'altro'] || 0) + toEur(e.amt, e.cur, e.r));
    const top = Object.entries(bc).sort((a, b) => b[1] - a[1])[0];
    S.push(`<div class="sl"><span class="hand">i conti</span><div class="nums"><div><b style="font-size:30px">${fmtE(spent)}</b><small>spese condivise</small></div><div><b style="font-size:30px">${fmtE(spent / Math.max(1, travellers().length))}</b><small>a testa</small></div></div><p class="lead">La voce più pesante: ${esc((CAT[top[0]] || CAT.altro)[1].toLowerCase())}, ${fmtE(top[1])}.</p></div>`);
  }
  const fbMine = Store.get('feedback', me);
  S.push(`<div class="sl"><img src="logo.png" alt="" class="rwlogo sm"><span class="hand">alla prossima</span><h2>${esc(T.grazie || 'Grazie!')}</h2>${T.prossimi.map(p => `<div class="next"><b>${esc(p.t)}</b><br><span>${esc(p.d)} · ${esc(p.p)}</span></div>`).join('')}${me && !fbMine ? '<button class="btn" type="button" data-rwfb>Lascia il tuo feedback</button>' : ''}</div>`);
  return S.map(s => typeof s === 'string' ? { html: s } : s);
}
function rewind() {
  rw.slides = rewindSlides(); rw.i = 0; rw.open = true;
  const w = document.createElement('div'); w.className = 'rw'; w.id = 'rw'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', 'Rewind del viaggio');
  w.innerHTML = `<div class="bars">${rw.slides.map(() => '<i><b></b></i>').join('')}</div><button class="close" type="button" aria-label="Chiudi">×</button><div class="stage"><button class="zone l" type="button" aria-label="Indietro"></button><button class="zone r" type="button" aria-label="Avanti"></button><div id="rw-s"></div></div>`;
  document.body.appendChild(w);
  w.querySelector('.close').onclick = rwClose;
  w.querySelector('.zone.l').onclick = () => rwGo(rw.i - 1);
  w.querySelector('.zone.r').onclick = () => rwGo(rw.i + 1);
  w.addEventListener('keydown', e => { if (e.key === 'ArrowRight') rwGo(rw.i + 1); if (e.key === 'ArrowLeft') rwGo(rw.i - 1); });
  w.tabIndex = -1; w.focus();
  rwGo(0);
}
function rwGo(n) {
  const w = $('#rw'); if (!w) return;
  if (n >= rw.slides.length) return rwClose();
  rw.i = Math.max(0, n); clearTimeout(rw.timer);
  const dur = rw.i === 1 ? 7000 : 6000, s = rw.slides[rw.i];
  w.querySelectorAll('.bars i').forEach((b, k) => { b.className = k < rw.i ? 'done' : k === rw.i ? 'now' : ''; const x = b.firstChild; x.style.animationDuration = dur + 'ms'; x.style.width = ''; });
  const st = $('#rw-s'); st.innerHTML = s.html;
  const route = st.querySelector('.route-anim'); if (route) { const len = route.getTotalLength ? route.getTotalLength() : 4000; route.style.setProperty('--len', len); }
  if (s.hyd) hydrate(st);
  const fb = st.querySelector('[data-rwfb]'); if (fb) fb.onclick = () => { rwClose(); feedbackSheet(); };
  rw.timer = setTimeout(() => rwGo(rw.i + 1), dur);
}
function rwClose() { clearTimeout(rw.timer); rw.open = false; const w = $('#rw'); if (w) w.remove(); }

// ——— feedback ———
function feedbackSheet() {
  const f = Store.get('feedback', me) || {}, st = { stelle: f.stelle || 0, nps: f.nps ?? null, torna: f.torna || '' };
  sheet('Com\'è andata?', `
  <label class="f">Il viaggio nel complesso</label><div class="stars" id="f-st">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-n="${n}" aria-pressed="${st.stelle === n}" aria-label="${n} su 5">${n}</button>`).join('')}</div>
  <label class="f" for="f-day">Il giorno che ti è piaciuto di più</label><select class="i" id="f-day"><option value="">—</option>${DAYS.map((d, i) => `<option value="${i}" ${+f.giorno === i && f.giorno !== '' && f.giorno != null ? 'selected' : ''}>${esc(dayLabel(i))} · ${esc(d.t)}</option>`).join('')}</select>
  <label class="f" for="f-mom">Il momento più bello</label><textarea class="i" id="f-mom" maxlength="400">${esc(f.momento || '')}</textarea>
  <label class="f" for="f-mig">Cosa cambieresti</label><textarea class="i" id="f-mig" maxlength="600">${esc(f.migliorare || '')}</textarea>
  <label class="f">Quanto lo consiglieresti a un amico? (0–10)</label><div class="nps" id="f-nps">${[...Array(11).keys()].map(n => `<button type="button" data-n="${n}" aria-pressed="${st.nps === n}">${n}</button>`).join('')}</div>
  <label class="f">Rifaresti un viaggio con noi?</label><div class="chips" id="f-tor">${[['si', 'Sì'], ['forse', 'Forse'], ['no', 'No']].map(([k, v]) => `<button type="button" data-k="${k}" aria-pressed="${st.torna === k}">${v}</button>`).join('')}</div>
  <p class="err" id="f-err" role="alert"></p>
  <div class="ft"><button class="btn" type="button" data-save>Invia</button></div>`, {
    mount: (b, close) => {
      const pick = (sel, key, attr, cast) => b.querySelector(sel).onclick = ev => { const x = ev.target.closest('button'); if (!x) return; st[key] = cast(x.dataset[attr]); b.querySelectorAll(sel + ' button').forEach(y => y.setAttribute('aria-pressed', y === x)); };
      pick('#f-st', 'stelle', 'n', Number); pick('#f-nps', 'nps', 'n', Number); pick('#f-tor', 'torna', 'k', String);
      b.querySelector('[data-save]').onclick = () => {
        if (!st.stelle) return b.querySelector('#f-err').textContent = 'Dai almeno un voto da 1 a 5.';
        const dv = b.querySelector('#f-day').value;
        Store.put('feedback', me, { stelle: st.stelle, giorno: dv === '' ? null : +dv, momento: b.querySelector('#f-mom').value.trim(), migliorare: b.querySelector('#f-mig').value.trim(), nps: st.nps, torna: st.torna, t: Date.now() });
        close(); toast('Grazie!');
      };
    }
  });
}

// ——— INFO ———
let simOpen = false;
function renderInfo() {
  const el = $('#v-info'), t = meT(), l = travellers(), cons = (Store.get('consensi', me) || {}).ok, bag = ls('bag') || {};
  let h = `<h2>Il tuo profilo</h2>`;
  h += t ? `<div class="person">${av(me).replace('class="av"', 'class="av"')}<span style="flex:1"><b>${esc(t.nome)}</b>${t.org ? ' <span class="tag ok">organizzatore</span>' : ''}<br><span class="small mute">L'app ricorda chi sei su questo dispositivo</span></span><button class="btn sec" type="button" data-act="who">Cambia</button></div>
  <label class="switch"><input type="checkbox" data-act="consent" ${cons ? 'checked' : ''}><span><b>Le mie foto possono essere usate per raccontare i viaggi</b><br><span class="small mute">Su Instagram e nei materiali dei prossimi viaggi. Puoi cambiare idea quando vuoi.</span></span></label>`
    : `<button class="btn" type="button" data-act="who">Dimmi chi sei</button>`;
  const tm = window.temaGet ? temaGet() : 'auto';
  h += `<h3 style="margin-top:20px">Aspetto</h3><div class="seg tema" role="group" aria-label="Tema dell'app">${[['auto', 'Automatico'], ['chiaro', 'Chiaro'], ['scuro', 'Scuro']].map(([k, n]) => `<button type="button" data-act="tema" data-k="${k}" aria-pressed="${k === tm}">${n}</button>`).join('')}</div><p class="small mute" style="margin:4px 0 0">Automatico segue l'impostazione del telefono.</p>`;
  h += `<h2>Chi viaggia</h2>${l.map(p => `<div class="person">${av(p.id)}<span style="flex:1"><b>${esc(p.nome)}</b>${p.org ? ' <span class="tag ok">organizzatore</span>' : ''}</span>${isOrg() && p.id !== me ? `<button class="btn ghost" type="button" data-act="tr-del" data-id="${esc(p.id)}">Togli</button>` : ''}</div>`).join('')}
  ${isOrg() ? `<button class="btn sec" type="button" data-act="tr-add" style="margin-top:10px">+ Aggiungi viaggiatore</button>` : ''}`;
  if (isOrg()) h += `<h2>Prenotazioni</h2><ul class="book">${T.prenotazioni.map(([a, b, s, x]) => `<li><b>${esc(a)}</b><small>${esc(b)}</small><span class="tag ${s}">${esc(x)}</span></li>`).join('')}</ul>`;
  h += prepHTML();
  h += `<h2>Valigia</h2><ul class="todo">${T.valigia.map(([k, a, b]) => `<li class="${bag[k] ? 'done' : ''}"><input type="checkbox" data-act="bag" data-k="${k}" id="bg-${k}" ${bag[k] ? 'checked' : ''}><label for="bg-${k}"><b>${esc(a)}</b>${b ? `<small>${esc(b)}</small>` : ''}</label></li>`).join('')}</ul>`;
  h += `<h2>Emergenze${T.paese ? ' in ' + esc(T.paese) : ''}</h2><div class="grid2">${T.emergenze.map(([n, w]) => `<div class="box"><a class="sos" href="tel:${n.replace(/\s/g, '')}">${esc(n)}</a><b>${esc(w)}</b></div>`).join('')}</div>`;
  if (T.guida.length) h += `<h2>Guidare${T.paese ? ' in ' + esc(T.paese) : ''}</h2><ul class="tips">${T.guida.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  h += `<div style="margin-top:24px">${sitiCard()}</div>`;
  if (!EURO) h += `<h2>Cambio</h2><div class="box conv"><div><label for="nok">${esc(T.valuta.nome || VAL)} (${VAL})</label><input id="nok" type="number" inputmode="decimal" value="100"></div><div><label for="eur">Euro (€)</label><input id="eur" type="number" inputmode="decimal"></div>
  <div style="grid-column:1/-1"><label for="rate">1 € = ${VAL} (indicativo${isOrg() ? ', usato anche per le spese' : ''})</label><input id="rate" type="number" inputmode="decimal" step="0.01" value="${rate()}" style="font-size:17px" ${isOrg() ? '' : 'readonly'}></div></div>`;
  if (T.frasi.length) h += `<h2>Due parole${T.lingua ? ' di ' + esc(T.lingua) : ''}</h2><ul class="phr">${T.frasi.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ul>`;
  if (isOrg()) {
    const fbs = Store.all('feedback'), demo = hasDemo();
    h += `<div class="orgbox"><h2>Strumenti dell'organizzatore</h2>
    <p class="mute small">Solo tu vedi questa parte.</p>
    <h3 style="margin-top:14px">Prova l'app in un altro momento</h3><p class="small mute">Cambia la data solo su questo dispositivo, per vedere l'app come sarà durante o dopo il viaggio.</p>
    <div class="chips wrap">${[['', 'Oggi vero'], [addDays(T.start, -1), 'Vigilia'], [addDays(T.start, 2), 'Durante (G3)'], [addDays(T.start, 8), 'Durante (G9)'], [addDays(T.end, 1), 'Dopo il viaggio']].map(([v, x]) => `<button type="button" data-act="sim" data-v="${v}" aria-pressed="${(ls('sim') || '') === v}">${x}</button>`).join('')}</div>
    <p class="small mute">Data in uso: <b>${esc(fmtD(today()))}</b></p>
    <h3 style="margin-top:18px">Cosa aspettano di più</h3>${(() => { const c = SC.map(s => ({ s, n: attese(s.k).length })).filter(x => x.n).sort((x, y) => y.n - x.n).slice(0, 5); return c.length ? `<ol class="small">${c.map(x => `<li>${esc(x.s.n)} · ${x.n} ${x.n === 1 ? 'cuore' : 'cuori'}</li>`).join('')}</ol>` : '<p class="small mute">Ancora nessun "Non vedo l\'ora" nella sezione Scopri.</p>'; })()}
    <h3 style="margin-top:18px">Rewind</h3><button class="btn sec" type="button" data-act="rewind">Guarda l'anteprima del Rewind</button>
    <h3 style="margin-top:18px">Feedback ricevuti (${fbs.length})</h3>${fbSummary(fbs)}
    ${Store.mode === 'local' && T.demo ? `<h3 style="margin-top:18px">Dati di esempio</h3><p class="small mute">Riempie l'app con spese, foto, avvisi e risposte di prova, segnati come esempio, solo su questo dispositivo.</p>${demo ? `<button class="btn sec" type="button" data-act="demo-clear">Cancella i dati di esempio</button>` : `<button class="btn sec" type="button" data-act="demo-load">Carica i dati di esempio</button>`}` : ''}
    ${Store.mode === 'firebase' ? `<h3 style="margin-top:18px">Link d'invito per i partecipanti</h3><p class="small mute">Mandalo su WhatsApp: chi lo apre entra nel viaggio. Se cambi codice, chi è già dentro resta dentro.</p><div id="invbox"><p class="small mute">Carico il link…</p></div>
    <h3 style="margin-top:18px">Alloggi</h3><p class="small mute">Indirizzi e orari stanno nel database, non nel codice pubblico dell'app. Puoi importarli tutti insieme o cambiarli giorno per giorno dal programma.</p><button class="btn sec" type="button" data-act="stays-import">Importa gli alloggi</button>
    <h3 style="margin-top:18px">Copia del viaggio</h3><p class="small mute">Il database si salva da solo ogni giorno. Questo pulsante ti dà in più un file con tutto il viaggio (spese, pagamenti, risposte, avvisi, diario, link alle foto) da tenere sul telefono o su Drive, per esempio a fine viaggio.</p><button class="btn sec" type="button" data-act="trip-export">Scarica una copia del viaggio</button>
    <h3 style="margin-top:18px">Il tuo numero per le emergenze</h3><p class="small mute">Compare nella scheda SOS, con i pulsanti Chiama e WhatsApp. Lo vede solo chi è nel viaggio.</p>
    <div class="row"><input class="i" id="org-tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="+39 …" value="${esc((Store.get('impostazioni', 'contatti') || {}).tel || '')}" style="flex:1" aria-label="Il tuo numero di telefono"><button class="btn sec" type="button" data-act="org-tel">Salva</button></div>
    <h3 style="margin-top:18px">Promemoria automatici</h3><p class="small mute">Partono da soli come notifica, anche se tu non apri l'app. Se cambi un ritrovo, il promemoria si aggiorna.</p>
    ${[['sera', 'La sera prima (20:00): orario e punto di ritrovo di domani'], ['prima', '45 minuti prima della partenza'], ['quota', 'Rate della quota: 7 giorni prima e il giorno della scadenza, solo a chi non ha ancora pagato']].map(([k, t]) => `<label class="switch"><input type="checkbox" data-prom="${k}" ${promCfg()[k] ? 'checked' : ''}><span>${t}</span></label>`).join('')}
    <p class="small" style="margin:10px 0 4px"><b>I prossimi</b></p>${nextRemindersHTML()}
    <h3 style="margin-top:18px">Accesso</h3><p class="small mute">Sei entrato come ${esc(Store.userEmail)}.</p><button class="btn ghost" type="button" data-act="org-logout">Esci dall'account organizzatore</button>` : ''}
    <h3 style="margin-top:18px">Dove stanno i dati</h3><p class="small mute">${Store.mode === 'firebase' ? 'Su Firebase (Google), in Belgio. Li vede solo chi è entrato con il link d\'invito, e tu.' : Store.mode === 'db' ? 'Condivisi tramite claude.ai: li vedono e li modificano le persone che inviti a questa pagina come editor.' : 'Su questo dispositivo (modalità demo): quello che fai qui non arriva al viaggio vero, dove si entra solo con il link d\'invito.'}</p></div>`;
  }
  { const org = (travellers().find(t => t.org) || {}).nome || 'l\'organizzatore', mesi = (T.privacy || {}).mesi || 12;
    h += `<h2>I tuoi dati</h2><details class="priv"><summary>Cosa salva l'app e chi lo vede</summary>
    <p><b>Cosa salva.</b> Il nome con cui ti presenti, le foto che carichi, le spese, i pagamenti della quota, le risposte sulle attività facoltative, i giochi, il diario e il feedback.</p>
    <p><b>Chi lo vede.</b> Solo chi partecipa a questo viaggio e ${esc(org)}, che lo organizza. Niente viene venduto o passato ad altri.</p>
    <p><b>Dove sta.</b> ${Store.mode === 'firebase' ? 'Su Firebase, il servizio di Google che ospita i dati dell\'app, in un centro dati in Belgio. Si entra solo con il link d\'invito del viaggio.' : Store.mode === 'db' ? 'Sullo spazio di claude.ai che ospita questa pagina.' : 'Per ora solo su questo telefono.'}</p>
    <p><b>Le foto.</b> Fuori dall'app, su Instagram o nei materiali dei prossimi viaggi, finiscono solo se hai attivato l'interruttore in cima a questa pagina. Prima di caricare una foto in cui ci sono altre persone, chiedi a loro.</p>
    <p><b>Per quanto.</b> I dati restano fino a ${mesi} mesi dopo il rientro, poi vengono cancellati. Restano solo le foto che hai permesso di usare e che sono già state pubblicate.</p>
    <p><b>I tuoi diritti.</b> Puoi chiedere a ${esc(org)} quando vuoi di vedere, correggere o cancellare i tuoi dati.</p></details>`; }
  if (Store.mode === 'firebase' && !isOrg()) h += `<p class="small mute" style="margin-top:22px">Sei l'organizzatore? <button class="lnk" type="button" data-act="org-login">Accedi con Google</button></p>`;
  h += pushHTML();
  h += installHTML();
  h += `<p class="ver">Versione ${esc(T.versione)}${Store.mode === 'firebase' ? '' : ' · prototipo'}. Orari e aperture segnati "da verificare" vanno confermati più vicino alla partenza. Previsioni meteo: <a href="https://www.met.no/en" target="_blank" rel="noopener">MET Norway</a> (yr.no), licenza CC BY 4.0.</p><p class="ver" style="margin-top:8px">App <span data-appver>—</span> · <button type="button" class="lnk" data-agg>Controlla aggiornamenti</button></p>`;
  el.innerHTML = h;
  const nok = $('#nok'), eur = $('#eur'), rt = $('#rate');
  if (nok) { const fromN = () => eur.value = r2((+nok.value || 0) / (+rt.value || 1)), fromE = () => nok.value = r2((+eur.value || 0) * (+rt.value || 1));
  nok.oninput = fromN; eur.oninput = fromE; fromN();
  rt.oninput = fromN;
  rt.onchange = () => { if (isOrg() && +rt.value > 0) { Store.put('quote', 'cambio', { r: +rt.value }); toast('Cambio aggiornato per tutti'); } }; }
  if ($('#invbox')) inviteBox();
  if ($('#pushdev')) pushDevBox();
}
// ——— invito, accesso organizzatore, import alloggi (solo versione Firebase) ———
async function inviteBox(fresh) {
  const box = $('#invbox'); if (!box) return;
  try {
    const k = fresh ? await Store.newInvite() : await Store.inviteCode();
    const url = location.origin + location.pathname + '?v=' + encodeURIComponent(VIAGGIO.id) + '&k=' + k;
    box.innerHTML = `<div class="box"><p class="small" style="margin:0 0 8px;word-break:break-all"><b>${esc(url)}</b></p><p class="small mute" style="margin:0 0 10px">Codice: <b>${esc(k)}</b></p>
    <div class="chips wrap"><button type="button" data-act="inv-copy">Copia</button>${navigator.share ? '<button type="button" data-act="inv-share">Condividi</button>' : ''}<button type="button" data-act="inv-new">Nuovo codice</button></div></div>`;
    box.dataset.url = url;
  } catch (e) { box.innerHTML = '<p class="small mute">Non riesco a leggere il link adesso: serve la connessione.</p>'; }
}
// Copia di tutto il viaggio in un file (niente attese prima della condivisione: su iPhone serve il tocco)
function tripExport() {
  const data = { viaggio: T.titolo, id: T.id, esportato: new Date().toISOString(), versione: T.versione, dati: {} };
  for (const c of Store.COLS) data.dati[c] = Object.fromEntries(Store.all(c).map(d => [d.id, d]));
  const n = Store.COLS.reduce((a, c) => a + Store.all(c).length, 0);
  const name = `${T.titolo.replace(/[^\w]+/g, '-').toLowerCase()}-copia-${new Date().toISOString().slice(0, 10)}.json`;
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const file = typeof File === 'function' ? new File([blob], name, { type: 'application/json' }) : null;
  if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
    navigator.share({ files: [file], title: name }).then(() => toast(`Copia salvata: ${n} elementi`)).catch(e => { if (e && e.name !== 'AbortError') toast('Non sono riuscito a condividere il file'); });
    return;
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  toast(`Copia scaricata: ${n} elementi`);
}
function staysImportSheet() {
  sheet('Importa gli alloggi', `<p class="mute">Incolla qui il testo degli alloggi che ti ha preparato Claude. Sostituisce i dati degli stessi giorni.</p><textarea class="i" id="si-t" rows="8" style="font:13px/1.4 monospace"></textarea><p class="err" id="si-err" role="alert"></p><div class="ft"><button class="btn" type="button" data-save>Importa</button></div>`, {
    mount: (b, close) => b.querySelector('[data-save]').onclick = async () => {
      let o; try { o = JSON.parse(b.querySelector('#si-t').value); } catch (e) { return b.querySelector('#si-err').textContent = 'Il testo non è nel formato giusto: copialo di nuovo per intero.'; }
      let n = 0;
      for (const [k, v] of Object.entries(o || {})) { if (!/^\d+$/.test(k) || !DAYS[+k] || typeof v !== 'object') continue; await Store.put('alloggi', k, { ...v, by: me, t: Date.now() }); n++; }
      close(); toast(n ? `${n} alloggi importati` : 'Nessun alloggio trovato nel testo');
    }
  });
}
function joinSheet() {
  if (document.querySelector('.sheet[data-join]')) return;
  sheet('Entra nel viaggio', `<p class="mute">Per vedere il viaggio serve il link d'invito che ti ha mandato l'organizzatore: aprilo da questo telefono. Oppure scrivi qui il codice.</p>
  <label class="f" for="j-k">Codice d'invito</label><input class="i" id="j-k" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="12" style="text-transform:uppercase;letter-spacing:.1em">
  <p class="err" id="j-err" role="alert">${esc(Store.joinError)}</p><div class="ft"><button class="btn" type="button" data-join-go>Entra</button></div>
  <p class="small mute" style="margin-top:18px">Sei l'organizzatore? <button class="lnk" type="button" data-org>Accedi con Google</button></p>`, {
    lock: true,
    mount: (b, close) => {
      b.closest('.sheet').dataset.join = '1';
      const go = async () => { const btn = b.querySelector('[data-join-go]'); btn.disabled = true; const ok = await Store.join(b.querySelector('#j-k').value); btn.disabled = false; if (ok) { b.closest('.sheet').remove(); afterJoin(); } else b.querySelector('#j-err').textContent = Store.joinError; };
      b.querySelector('[data-join-go]').onclick = go;
      b.querySelector('#j-k').onkeydown = e => { if (e.key === 'Enter') go(); };
      b.querySelector('[data-org]').onclick = () => Store.orgLogin();
    }
  });
}
function afterJoin() {
  const j = document.querySelector('.sheet[data-join]'); if (j && Store.member) j.remove();
  renderAll();
  if (!me || !tr(me)) { me = null; ls('welcomed') ? whoSheet(true) : welcome(() => whoSheet(true)); }
  else if (ls('welcomed') && splashDue()) splash();
}
// Cambio viaggio dal titolo in alto (si vede solo se su questo telefono c'è più di un viaggio)
function tripsSheet() {
  const last = VIAGGIO.id;
  document.addEventListener('click', e => { const a = e.target.closest('.tripr'); if (a && !a.classList.contains('cur')) try { sessionStorage.setItem('apri-viaggio', new URLSearchParams(a.getAttribute('href').slice(1)).get('v')); } catch (x) {} }, { once: true });
  sheet('I tuoi viaggi', `<div class="trips">${myTrips().map(v => `<a class="tripr${v.id === last ? ' cur' : ''}" href="?v=${encodeURIComponent(v.id)}"${v.id === last ? ' aria-current="true"' : ''}>
    <span class="tx"><b>${esc(v.titolo)}</b><small>${esc(v.date)}${v.stato === 'bozza' ? ' · bozza, la vedi solo tu' : ''}</small></span>${v.id === last ? '<span class="tag ok">aperto</span>' : '<span class="go" aria-hidden="true">›</span>'}</a>`).join('')}</div>
    <p class="small mute" style="margin-top:12px">Quando apri l'app dall'icona ti mostra sempre questo elenco; i link d'invito e le notifiche portano direttamente al loro viaggio.</p>`);
}

// ——— scheda emergenza (SOS): sempre a un tocco, funziona anche senza rete ———
const telHref = n => 'tel:' + String(n).replace(/[^\d+]/g, '');
function sosSheet() {
  const c = Store.get('impostazioni', 'contatti') || {}, ph = phase();
  const i = ph === 'during' ? dayIdx(today()) : ph === 'pre' ? 0 : -1, d = DAYS[i];
  const st = d && d.base ? stayOf(i) : null, amb = T.ambasciata;
  const wa = c.tel ? 'https://wa.me/' + String(c.tel).replace(/\D/g, '') : '';
  sheet('Emergenza', `
  <div class="sosgrid">${T.emergenze.map(([n, w]) => `<a class="sosn" href="${telHref(n)}"><b>${esc(n)}</b><span>${esc(w)}</span></a>`).join('')}</div>
  ${c.tel ? `<h3>${esc(c.nome || 'Organizzatore')}, l'organizzatore</h3><div class="row"><a class="btn" href="${telHref(c.tel)}">Chiama</a><a class="btn sec" href="${wa}" target="_blank" rel="noopener">WhatsApp</a></div>` : ''}
  ${d && d.base ? `<h3>${ph === 'pre' ? 'Prima notte' : 'Stanotte'} · ${esc(d.base)}</h3><p style="margin:0"><b>${esc((st && st.nome) || d.base)}</b>${st && st.ind ? `<br>${esc(st.ind)}` : ''}</p>
  <div class="row" style="margin-top:8px"><a class="btn sec" href="${st && st.ind ? gmapsAddr(st.ind) : gmaps(d.ll)}" target="_blank" rel="noopener">Portami lì</a>${st && st.tel ? `<a class="btn sec" href="${telHref(st.tel)}">Chiama l'alloggio</a>` : ''}</div>` : ''}
  <h3>Dove sono</h3><p class="small mute" style="margin:0 0 8px">Manda la tua posizione a chi vuoi (organizzatore, gruppo, soccorsi).</p><button class="btn sec" type="button" data-sos-loc>Condividi la mia posizione</button>
  ${amb ? `<h3>${esc(amb.n)}</h3><p class="small" style="margin:0">${esc(amb.ind)}</p><div class="row" style="margin-top:8px"><a class="btn sec" href="${telHref(amb.tel)}">Centralino</a>${amb.urg ? `<a class="btn sec" href="${telHref(amb.urg)}">Emergenze</a>` : ''}</div>` : ''}`, {
    mount: b => {
      b.closest('.sheet').classList.add('sos-sheet');
      b.querySelector('[data-sos-loc]').onclick = ev => {
        const btn = ev.currentTarget; if (!navigator.geolocation) return toast('Questo telefono non dà la posizione all\'app');
        btn.disabled = true; btn.textContent = 'Cerco la posizione…';
        navigator.geolocation.getCurrentPosition(p => {
          btn.disabled = false; btn.textContent = 'Condividi la mia posizione';
          const url = `https://maps.google.com/?q=${p.coords.latitude.toFixed(5)},${p.coords.longitude.toFixed(5)}`, txt = 'La mia posizione: ' + url;
          if (navigator.share) navigator.share({ text: txt }).catch(() => {});
          else if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => toast('Posizione copiata: incollala in un messaggio'));
          else prompt('La tua posizione', txt);
        }, () => { btn.disabled = false; btn.textContent = 'Condividi la mia posizione'; toast('Posizione non disponibile: controlla che il GPS sia acceso'); }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
      };
    }
  });
}

// ——— promemoria automatici (li calcola il telefono dell'organizzatore, li manda il servizio ogni 15 minuti) ———
const PROM_DEF = { sera: true, prima: true, quota: true };
const promCfg = () => ({ ...PROM_DEF, ...(Store.get('impostazioni', 'promemoria') || {}) });
function tzOffset(t) {
  const p = new Intl.DateTimeFormat('en-US', { timeZone: T.tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(new Date(t));
  const g = k => +p.find(x => x.type === k).value;
  return Date.UTC(g('year'), g('month') - 1, g('day'), g('hour'), g('minute'), g('second')) - t;
}
// Ora "da orologio" nel fuso del viaggio (es. 20:00 a destinazione) -> istante
function zoned(ds, hm) {
  const [y, m, d] = ds.split('-').map(Number), [H, M] = String(hm).split(':').map(Number);
  const guess = Date.UTC(y, m - 1, d, H, M || 0); let t = guess - tzOffset(guess);
  const o2 = tzOffset(t); if (guess - o2 !== t) t = guess - o2;
  return t;
}
function reminderPlan() {
  const cfg = promCfg(), out = [], now = Date.now();
  DAYS.forEach((d, i) => {
    const prev = addDays(d.d, -1), first = d.stops[0] || {};
    if (d.rit) {
      const r = ritOf(i);
      if (cfg.sera) out.push({ id: 'sera-' + i, at: zoned(prev, '20:00'), title: `${T.titolo} · Domani`, body: `${fmtD(d.d)}: partenza alle ${r.h}. ${r.dove}. Prima tappa: ${first.n || d.t}.`, url: tripLink('#oggi'), tag: 'domani' });
      if (cfg.prima) out.push({ id: 'prima-' + i, at: zoned(d.d, r.h) - 45 * 6e4, title: `${T.titolo} · Si parte alle ${r.h}`, body: `Tra 45 minuti: ${r.dove}.`, url: tripLink('#oggi'), tag: 'partenza' });
    } else if (i === 0 && cfg.sera) {
      out.push({ id: 'sera-0', at: zoned(prev, '20:00'), title: `${T.titolo} · Domani si parte!`, body: `${first.n || d.t}${first.h ? ' alle ' + first.h : ''}. Documenti, caricabatterie e valigia: la lista è nell'app.`, url: tripLink('#info'), tag: 'domani' });
    }
  });
  const q = Store.get('quote', 'config');
  if (cfg.quota && q) (q.rate || []).forEach((x, k) => {
    if (!x.entro) return;
    const who = (q.chi || []).filter(tid => { const st = quotaState(tid); return st && st.rate[k] && !st.rate[k].ok; });
    if (!who.length) return;
    const amt = fmtE(+x.imp || 0);
    out.push({ id: `quota-${k}-7`, at: zoned(addDays(x.entro, -7), '10:00'), title: `${T.titolo} · ${x.n}`, body: `${x.n} di ${amt} entro ${fmtD(x.entro)}. Come pagare e quanto manca: sezione Spese.`, url: tripLink('#spese'), tag: 'quota', to: who });
    out.push({ id: `quota-${k}-0`, at: zoned(x.entro, '10:00'), title: `${T.titolo} · ${x.n} in scadenza oggi`, body: `${x.n} di ${amt}: scade oggi. Se hai già pagato, ignora questo messaggio.`, url: tripLink('#spese'), tag: 'quota', to: who });
  });
  return out.filter(x => x.at > now - 36e5).sort((a, b) => a.at - b.at);
}
let planTimer = null;
function syncPlan() {
  if (!Store.firebase || !Store.orgAuth || Store.status !== 'db') return;
  clearTimeout(planTimer);
  planTimer = setTimeout(async () => {
    const items = reminderPlan(), sig = JSON.stringify(items);
    if (sig === ls('planSig')) return;
    try { if (await Store.savePlan(items)) ls('planSig', sig); } catch (e) { console.warn('piano', e); }
  }, 3000);
}
['ritrovi', 'quote', 'pagamenti', 'impostazioni', '_status'].forEach(c => Store.on(c, syncPlan));
// Telefono dell'organizzatore: in "I miei viaggi" vede tutti i viaggi, anche quelli in preparazione
Store.on('_status', () => { if (Store.orgAuth) { try { localStorage.setItem('org-device', '1'); } catch (e) {} } });
const myTrips = () => window.OSPITE ? (window.VIAGGI || []).filter(v => v.stato === 'attivo') : myTripsReal();
const myTripsReal = () => { const L = window.VIAGGI || [], org = (() => { try { return localStorage.getItem('org-device') === '1'; } catch (e) { return false; } })(); return L.filter(v => (v.stato !== 'bozza' || org) && (org || (() => { try { return localStorage.getItem('invito:' + v.id); } catch (e) { return null; } })())); };
const tripLink = (h = '') => './?v=' + encodeURIComponent(VIAGGIO.id) + h;
Store.on('impostazioni', () => { if (curView === 'info' && !document.activeElement.matches('#org-tel')) renderInfo(); });
function nextRemindersHTML() {
  const l = reminderPlan().slice(0, 3);
  if (!l.length) return '<p class="small mute">Nessun promemoria in programma.</p>';
  return `<ul class="small tolist2">${l.map(x => `<li><b>${new Date(x.at).toLocaleString('it-IT', { timeZone: T.tz, weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</b> · ${esc(x.title.replace(T.titolo + ' · ', ''))}${x.to ? ` <span class="mute">(a ${x.to.map(nameOf).map(esc).join(', ')})</span>` : ''}</li>`).join('')}</ul>`;
}

// ——— notifiche ———
const PUSH_MSG = {
  'ios-install': 'Su iPhone le notifiche arrivano solo all\'app sulla schermata Home. Aggiungila (qui sotto come si fa), aprila dall\'icona e torna qui per attivarle.',
  nosupport: 'Questo browser non riceve notifiche. Prova con Chrome o Safari aggiornati.',
  denied: 'Le notifiche sono bloccate per questa app. Su iPhone: Impostazioni › Notifiche › Viaggi. Su Android: tieni premuta l\'icona › Info app › Notifiche.',
};
function pushHTML() {
  const st = Store.pushState();
  if (st === 'none') return '';
  let h = `<h2>Notifiche</h2><div class="box">`;
  if (st === 'on') h += `<p style="margin:0 0 10px"><b>Attive su questo telefono.</b> Ti arrivano gli avvisi del viaggio anche ad app chiusa.</p><div class="chips wrap">${isOrg() ? '<button type="button" data-act="push-test">Mandami una prova</button>' : ''}<button type="button" data-act="push-off">Disattiva</button></div>`;
  else if (st === 'off') h += `<p style="margin:0 0 10px">Ricevi gli avvisi del viaggio (cambi di orario, ritrovi, novità) anche quando l'app è chiusa.</p><button class="btn" type="button" data-act="push-on">Attiva le notifiche</button>`;
  else h += `<p class="small mute" style="margin:0">${PUSH_MSG[st]}</p>`;
  h += `</div>`;
  if (isOrg()) h += `<p class="small mute" id="pushdev" style="margin-top:8px"></p>`;
  return h;
}
async function pushDevBox() {
  const b = $('#pushdev'); if (!b) return;
  try {
    const l = await Store.pushDevices();
    b.textContent = l.length ? `Notifiche attive su ${l.length} ${l.length === 1 ? 'dispositivo' : 'dispositivi'} (${l.join(', ')}). Quando pubblichi un avviso puoi mandarlo anche come notifica.` : 'Nessuno ha ancora attivato le notifiche.';
  } catch (e) { b.textContent = ''; }
}
function pushNudgeHTML() {
  if (!me || phase() === 'post' || Store.pushOptOut) return '';
  const st = Store.pushState();
  if (st === 'off') return `<button class="nudge" type="button" data-act="push-on"><span><b>Attiva le notifiche</b><br><span class="small mute">Così ti arrivano gli avvisi del viaggio anche ad app chiusa</span></span><span class="n">🔔</span></button>`;
  if (st === 'ios-install') return `<a class="nudge" href="#info" data-act="go-install"><span><b>Metti l'app sul telefono</b><br><span class="small mute">Per ricevere le notifiche e usarla anche senza rete</span></span><span class="n">→</span></a>`;
  return '';
}
async function pushOn() {
  const r = await Store.pushEnable();
  toast(r === 'on' ? 'Notifiche attive' : r === 'denied' ? 'Notifiche non consentite. Puoi cambiarlo nelle impostazioni del telefono.' : r === 'error' ? 'Non sono riuscito ad attivarle: riprova con la connessione.' : 'Notifiche non attivate');
}
// L'organizzatore pubblica un avviso: parte anche la notifica
async function sendNews(txt, tipo) {
  const r = await Store.notify({ title: T.titolo + ' · ' + (tipo === 'info' ? 'Avviso' : AV_T[tipo] || 'Avviso'), body: txt, url: tripLink('#oggi'), tag: 'avviso' });
  if (!r) return;
  if (r.queued) toast('Senza rete: la notifica parte appena torna il segnale');
  else if (r.error) toast('Avviso pubblicato, ma la notifica non è partita');
  else if (r.devices === 0) toast('Avviso pubblicato. Nessuno ha ancora attivato le notifiche');
  else toast(`Avviso pubblicato e mandato a ${r.sent} ${r.sent === 1 ? 'telefono' : 'telefoni'}`);
}
Store.on('_push', () => { if (curView === 'info') renderInfo(); if (curView === 'oggi') renderOggi(); });

// ——— installazione sul telefono ———
let installEvt = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (curView === 'info') renderInfo(); });
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function installHTML() {
  if (Store.mode !== 'firebase' || standalone()) return '';
  return `<h2>Mettila sul telefono</h2><div class="box"><p style="margin:0 0 10px">Aggiungi l'app alla schermata Home: si apre come un'app vera e funziona anche senza rete.</p>${installEvt ? `<button class="btn" type="button" data-act="install">Installa l'app</button>` : isIOS() ? `<p class="small mute" style="margin:0">Su iPhone: apri questa pagina con <b>Safari</b>, tocca <b>Condividi</b> (il quadrato con la freccia), poi <b>Aggiungi alla schermata Home</b>.</p>` : `<p class="small mute" style="margin:0">Su Android: menu del browser (i tre puntini), poi <b>Installa app</b> o <b>Aggiungi a schermata Home</b>.</p>`}</div>`;
}
function fbSummary(fbs) {
  if (!fbs.length) return '<p class="small mute">Ancora nessuno. Il modulo compare ai partecipanti dopo il rientro.</p>';
  const avg = fbs.reduce((a, f) => a + (f.stelle || 0), 0) / fbs.length, n = fbs.filter(f => f.nps != null);
  const nps = n.length ? Math.round((n.filter(f => f.nps >= 9).length - n.filter(f => f.nps <= 6).length) / n.length * 100) : null;
  return `<div class="kpis"><div><small>Voto medio</small><b>${avg.toLocaleString('it-IT', { maximumFractionDigits: 1 })} / 5</b></div><div><small>NPS</small><b>${nps == null ? '—' : nps}</b></div><div><small>Tornerebbero</small><b>${fbs.filter(f => f.torna === 'si').length} di ${fbs.length}</b></div></div>
  ${fbs.map(f => `<div class="fb"><b>${esc(nameOf(f.id))}</b> · ${f.stelle}/5${f.giorno != null ? ' · preferito: ' + esc(DAYS[f.giorno].t) : ''}${f.momento ? `<q>${esc(f.momento)}</q>` : ''}${f.migliorare ? `<p class="small" style="margin:6px 0 0"><b>Da cambiare:</b> ${esc(f.migliorare)}</p>` : ''}</div>`).join('')}`;
}
function whoSheet(lock) {
  const l = travellers();
  sheet(lock ? 'Benvenuto! Chi sei?' : 'Chi sei?', `<p class="mute">Scegli il tuo nome: l'app lo ricorda su questo dispositivo, così le spese, le foto e le risposte sono a tuo nome.</p>
  ${l.map(t => `<button class="nudge" type="button" data-t="${esc(t.id)}">${av(t.id)}<b>${esc(t.nome)}</b>${t.org ? '<span class="tag ok">organizzatore</span>' : ''}</button>`).join('')}`, {
    lock,
    mount: (b, close) => b.onclick = ev => { const x = ev.target.closest('[data-t]'); if (!x) return; me = x.dataset.t; ls('me', me); b.closest('.sheet').remove(); renderAll(); toast('Ciao ' + nameOf(me) + '!'); if (Store.firebase) Store.pushRefresh(); }
  });
}
function travellerSheet() {
  sheet('Nuovo viaggiatore', `<label class="f" for="t-n">Nome</label><input class="i" id="t-n" maxlength="30"><p class="err" id="t-err" role="alert"></p><div class="ft"><button class="btn" type="button" data-save>Aggiungi</button></div>`, {
    mount: (b, close) => b.querySelector('[data-save]').onclick = async () => {
      const n = b.querySelector('#t-n').value.trim(); if (!n) return b.querySelector('#t-err').textContent = 'Scrivi il nome.';
      const l = travellers();
      let id = n.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '').slice(0, 20) || 'v'; while (l.some(t => t.id === id)) id += '2';
      await Store.put('viaggiatori', id, { nome: n, org: false, ord: l.length });
      close(); toast(n + ' aggiunto');
    }
  });
}

// ——— foglio alloggio e diario ———
function alloggioSheet(i) {
  const a = stayOf(i) || {}, d = DAYS[i], base = !!(T.alloggi || {})[i], own = !!Store.get('alloggi', String(i));
  const F = [['nome', 'Nome dell\'alloggio', d.base], ['ind', 'Indirizzo', 'Via, numero, città'], ['checkin', 'Check-in', 'Es. dalle 16:00'], ['checkout', 'Check-out', 'Es. entro le 11:00'], ['accesso', 'Come si entra', 'Es. cassetta delle chiavi a destra della porta, codice 1234'], ['wifi', 'Rete wifi', ''], ['pw', 'Password wifi', ''], ['host', 'Host', ''], ['tel', 'Telefono dell\'host', '+47 …'], ['note', 'Note', 'Parcheggio, regole della casa, check-out…']];
  sheet('Alloggio · notte ' + (i + 1), `<p class="small mute">Lo vede tutto il gruppo nel giorno ${i + 1} e, durante il viaggio, nella schermata Oggi.</p>
  ${F.map(([k, l, ph]) => `<label class="f" for="al-${k}">${l}</label>${k === 'note' || k === 'accesso' ? `<textarea class="i" id="al-${k}" maxlength="400" placeholder="${esc(ph)}">${esc(a[k] || '')}</textarea>` : `<input class="i" id="al-${k}" maxlength="160" placeholder="${esc(ph)}" value="${esc(a[k] || '')}">`}`).join('')}
  <div class="ft">${own ? `<button class="btn sec" type="button" data-del>${base ? 'Torna ai dati della prenotazione' : 'Svuota'}</button>` : ''}<button class="btn" type="button" data-save>Salva</button></div>`, {
    mount: (b, close) => {
      const del = b.querySelector('[data-del]'); if (del) del.onclick = async () => { if (await ask(base ? 'Le modifiche fatte dall\'app verranno tolte: restano i dati della prenotazione.' : 'I dettagli di questo alloggio verranno cancellati per tutti.', base ? 'Ripristina' : 'Svuota')) { Store.del('alloggi', String(i)); close(); } };
      b.querySelector('[data-save]').onclick = () => {
        const o = {}; F.forEach(([k]) => { const v = b.querySelector('#al-' + k).value.trim(); if (v) o[k] = v; });
        if (!Object.keys(o).length) return close();
        Store.put('alloggi', String(i), { ...o, by: me, t: Date.now() }); close(); toast('Alloggio salvato');
      };
    }
  });
}
function diarioSheet(i) {
  const e = Store.get('diario', i + '_' + me);
  sheet('Il tuo momento · giorno ' + (i + 1), `<p class="mute">Una frase sola: la cosa che ricorderai di oggi. La leggono gli altri e finisce nel Rewind.</p>
  <textarea class="i" id="dy-t" maxlength="200" placeholder="Es. Il silenzio in cima al Pulpito">${esc(e ? e.txt : '')}</textarea><p class="small mute" id="dy-n"></p>
  <div class="ft">${e ? '<button class="btn sec" type="button" data-del>Cancella</button>' : ''}<button class="btn" type="button" data-save>Salva</button></div>`, {
    mount: (b, close) => {
      const t = b.querySelector('#dy-t'), n = b.querySelector('#dy-n'), cnt = () => n.textContent = (200 - t.value.length) + ' caratteri liberi';
      t.oninput = cnt; cnt();
      const del = b.querySelector('[data-del]'); if (del) del.onclick = () => { Store.del('diario', i + '_' + me); close(); };
      b.querySelector('[data-save]').onclick = () => { const v = t.value.trim(); if (!v) return close(); Store.put('diario', i + '_' + me, { txt: v, day: i, tid: me, t: Date.now() }); close(); toast('Scritto nel diario'); };
    }
  });
}

// ——— festa per un badge nuovo ———
let badgeState = null, badgeMute = false;   // badgeMute: mentre si caricano i dati di esempio, nessuna festa
function checkBadges() {
  const now = passport().badges.filter(b => b.done).map(b => b.k);
  if (badgeState && !badgeMute) {
    const nw = now.filter(k => !badgeState.includes(k));
    if (nw.length) { const b = passport().badges.find(x => x.k === nw[0]); celebrate(b); }
  }
  badgeState = now;
}
function celebrate(b) {
  const w = document.createElement('div'); w.className = 'cele'; w.setAttribute('role', 'status');
  const r = Math.random, bits = matchMedia('(prefers-reduced-motion: reduce)').matches ? '' : Array.from({ length: 36 }, () => `<i style="left:${(r() * 100).toFixed(0)}%;background:${['#e4682b', '#f6c344', '#7fb3d1', '#3fd1a0', '#fff'][Math.floor(r() * 5)]};animation-delay:${(r() * .4).toFixed(2)}s;animation-duration:${(1.4 + r()).toFixed(2)}s"></i>`).join('');
  w.innerHTML = `${bits}<div class="cbox">${badgeSVG({ ...b, done: true }, 96)}<span class="hand">Nuovo badge!</span><b>${esc(b.n)}</b><button class="btn" type="button">Evviva</button></div>`;
  document.body.appendChild(w);
  const close = () => w.remove(); w.querySelector('button').onclick = close; setTimeout(close, 6000);
}

// ——— benvenuto ———
// Pannello d'ingresso: si vede aprendo un viaggio dal menu dei viaggi
function splash() {
  const ph = phase(), di = dayIdx(today()), n = DAYS.length;
  // Copertina: durante il viaggio la foto del giorno prima (la più amata dal gruppo), dopo il viaggio la più amata in assoluto
  const pod = ph === 'during' && di > 0 ? photoOfDay(di - 1) : ph === 'post' ? photoOfDay(null) : null;
  const dayPic = ph === 'during' && di >= 0 ? SC.find(x => x.day === di) : null;
  const pic = pod ? null : dayPic || SC.find(x => x.k === T.copertina) || SC[0];
  const sl = (T.slogan || [])[dayN() % Math.max(1, (T.slogan || []).length)] || T.motto || '';
  const left = Math.round((pd(T.start) - pd(today())) / 864e5);
  const chip = ph === 'pre' ? (left === 1 ? 'Si parte domani!' : `Mancano <b>${left}</b> giorni`) : ph === 'during' && di >= 0 ? `Giorno <b>${di + 1}</b> di ${n} · ${esc(DAYS[di].t)}` : 'Il viaggio è finito, i ricordi no';
  const go = ph === 'post' ? 'Rivivi il viaggio' : 'Entra nel viaggio';
  // Prima della partenza lo sfondo è il globo: la rotta dalla propria città ("Parto da") fino alla meta del viaggio.
  // Durante e dopo il viaggio resta la foto del giorno o la più amata dal gruppo.
  const globe = ph === 'pre' && VIAGGIO.ll && !pod;
  const citta = (() => { try { return localStorage.getItem('parto-da') || ''; } catch (e) { return ''; } })();
  const w = document.createElement('div'); w.className = 'spl'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-label', T.titolo);
  w.innerHTML = `${globe ? '<div class="splglobo" aria-hidden="true"></div>' : pod ? `<img class="splimg" alt="" data-ref='${esc(JSON.stringify(pod.f.full))}'>` : pic ? `<img class="splimg" src="${imgURL(pic.k)}" alt="">` : `<div class="splimg">${ART.card((T.benvenuto || [])[0] || 'benvenuto')}</div>`}<div class="splsh"></div>
  <div class="spltop"><img src="logo.png" alt="" width="40" height="40"><span>${greet()}${me && tr(me) ? ', ' + esc(nameOf(me)) : ''}</span></div>
  <div class="spltx"><span class="hand">${esc(VIAGGIO.date || '')}</span><h1>${esc(T.titolo)}</h1><p class="splsl">${esc(sl)}</p><p class="splchip">${chip}</p>${globe ? `<label class="hubfrom splfrom"><span>Parto da</span><select data-citta><option value="">tutta Italia</option>${citta ? `<option selected>${esc(citta)}</option>` : ''}</select></label>` : ''}
  <button class="btn splgo" type="button" data-go>${go} <span aria-hidden="true">→</span></button><button class="splalt" type="button" data-prog>Guarda il programma</button>
  ${pod ? `<p class="splcr splpod">${ph === 'post' ? 'La foto più amata del viaggio' : 'Foto del giorno di ieri'} · di ${esc(nameOf(pod.f.by))} · ${pod.n} ${pod.n === 1 ? 'cuore' : 'cuori'}</p>` : pic && !globe ? `<p class="splcr">Foto: ${esc(pic.n)} · ${esc(pic.cr.a)}, ${esc(pic.cr.l)}</p>` : ''}</div>`;
  const close = h => { w.classList.add('out'); setTimeout(() => { w.remove(); if (globe && window.hubSfondoStop) hubSfondoStop(); }, 280); location.hash = h; };
  w.querySelector('[data-go]').onclick = () => close('#oggi');
  w.querySelector('[data-prog]').onclick = () => close('#programma');
  w.addEventListener('keydown', e => { if (e.key === 'Escape') close('#oggi'); });
  document.body.appendChild(w); if (pod) hydrate(w); w.querySelector('[data-go]').focus({ focusVisible: false });
  if (globe) {
    const bg = w.querySelector('.splglobo'), sel = w.querySelector('[data-citta]');
    const avvia = () => { window.hubCitta = sel.value; window.hubSfondo(bg, [VIAGGIO], 'globo', true); };
    const pronto = () => {
      if (!sel.dataset.ok) { sel.dataset.ok = 1; sel.innerHTML = '<option value="">tutta Italia</option>' + (window.HUB_CITTA || []).map(c => `<option${c === citta ? ' selected' : ''}>${esc(c)}</option>`).join(''); }
      avvia();
    };
    sel.addEventListener('change', () => { window.hubCittaFade = true; try { sel.value ? localStorage.setItem('parto-da', sel.value) : localStorage.removeItem('parto-da'); } catch (e) {} avvia(); });
    if (window.hubSfondo) pronto(); else { const sc = document.createElement('script'); sc.src = 'hub-sfondo.js'; sc.onload = pronto; document.head.appendChild(sc); }
  }
}
const splashDue = () => { try { const v = sessionStorage.getItem('apri-viaggio'); if (v === VIAGGIO.id) { sessionStorage.removeItem('apri-viaggio'); return true; } } catch (e) {} return false; };
function welcome(done) {
  const S = [
    { art: 'benvenuto', logo: true, h: 'Ciao! Benvenuto nell\'app del viaggio', p: `${T.titolo}: ${DAYS.length} giorni${T.motto ? ' tra ' + T.motto.replace(/, ([^,]*)$/, ' e $1') : ''}. Qui trovi tutto, anche senza chiedere su WhatsApp.` },
    { art: (T.benvenuto || [])[0] || 'benvenuto', h: 'Ogni giorno sai cosa ti aspetta', p: 'Il programma, l\'ora del ritrovo, l\'alloggio di stanotte con indirizzo e orari, la strada in Google Maps e gli avvisi in tempo reale.' },
    { art: (T.benvenuto || [])[1] || 'benvenuto', h: 'Insieme, anche nei conti e nei ricordi', p: 'Spese divise in un tocco, foto del gruppo, un passaporto da timbrare tappa dopo tappa e, alla fine, il Rewind del viaggio.' }
  ];
  let k = 0;
  const w = document.createElement('div'); w.className = 'wel'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', 'Benvenuto');
  const draw = () => {
    const s = S[k];
    w.innerHTML = `<div class="wart">${ART.card(s.art)}${s.logo ? '<img src="logo.png" alt="Logo" class="wlogo">' : ''}</div>
    <div class="wtx"><h2>${esc(s.h)}</h2><p>${esc(s.p)}</p>
    <div class="wdots">${S.map((_, i) => `<i class="${i === k ? 'on' : ''}"></i>`).join('')}</div>
    <div class="row" style="justify-content:space-between"><button class="btn ghost" type="button" data-skip>${k < S.length - 1 ? 'Salta' : ''}</button><button class="btn" type="button" data-next>${k < S.length - 1 ? 'Avanti' : 'Iniziamo'}</button></div></div>`;
    w.querySelector('[data-next]').onclick = () => { if (k < S.length - 1) { k++; draw(); } else end(); };
    w.querySelector('[data-skip]').onclick = end;
    if (k) w.querySelector('[data-next]').focus();
  };
  const end = () => { w.remove(); ls('welcomed', 1); done && done(); };
  document.body.appendChild(w); draw();
}

// ——— dati di esempio (solo modalità demo) ———
function hasDemo() { return Store.COLS.some(c => Store.all(c).some(d => d.demo)); }
function paint(seed, kind) {
  let s = seed; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const c = document.createElement('canvas'); c.width = 1200; c.height = 900; const g = c.getContext('2d');
  const skies = [['#9cc3dc', '#e8f1f5'], ['#f2b48a', '#fbe3c9'], ['#6f8fa6', '#c9d6de'], ['#7fb0d6', '#dceaf2']];
  const [a, b] = skies[seed % skies.length]; let gr = g.createLinearGradient(0, 0, 0, 600); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, 0, 1200, 900);
  const layers = [['#5d7488', 380], ['#3f5a6e', 470], ['#2b4253', 560]];
  layers.forEach(([col, y0], k) => {
    g.fillStyle = col; g.beginPath(); g.moveTo(0, 900); let x = 0, y = y0 - rnd() * 120;
    g.lineTo(0, y);
    while (x < 1200) { x += 60 + rnd() * 120; y = y0 - 60 - rnd() * (260 - k * 60); g.lineTo(x, y); }
    g.lineTo(1200, 900); g.closePath(); g.fill();
    if (k === 0) { g.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 6; i++) { const px = rnd() * 1200, py = y0 - 200 + rnd() * 60; g.beginPath(); g.moveTo(px, py); g.lineTo(px + 40, py + 30); g.lineTo(px - 40, py + 30); g.fill(); } }
  });
  if (kind === 'cascata') { g.fillStyle = 'rgba(255,255,255,.85)'; const x = 520 + rnd() * 160; g.fillRect(x, 330, 26, 330); g.globalAlpha = .4; g.fillRect(x - 20, 640, 66, 40); g.globalAlpha = 1; }
  if (kind === 'ghiacciaio') { g.fillStyle = '#d9eef7'; g.beginPath(); g.moveTo(420, 380); g.quadraticCurveTo(600, 330, 780, 380); g.lineTo(700, 680); g.lineTo(500, 680); g.fill(); g.fillStyle = '#9fd0e6'; g.fillRect(560, 420, 80, 240); }
  if (kind === 'strada') { g.strokeStyle = '#d9d2c4'; g.lineWidth = 14; g.beginPath(); g.moveTo(600, 900); for (let i = 0; i < 8; i++) g.lineTo(i % 2 ? 420 : 780, 860 - i * 50); g.stroke(); }
  gr = g.createLinearGradient(0, 640, 0, 900); gr.addColorStop(0, '#2c5a73'); gr.addColorStop(1, '#173a4e'); g.fillStyle = gr; g.fillRect(0, 660, 1200, 240);
  g.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 30; i++) g.fillRect(rnd() * 1200, 680 + rnd() * 200, 40 + rnd() * 80, 2);
  return new Promise(r => c.toBlob(r, 'image/jpeg', .8));
}
async function loadDemo() {
  const D = { demo: true }, now = Date.now(), ids = travellers().map(t => t.id), o = ids.find(i => tr(i).org) || ids[0], p = ids.find(i => i !== o) || o;
  const put = (c, id, d) => Store.put(c, id, { ...d, ...D });
  put('avvisi', 'demo1', { txt: 'Benvenuti! Qui trovate gli avvisi del viaggio: orari, cambi di programma e novità.', tipo: 'info', by: o, t: now - 2 * 864e5, day: null });
  put('avvisi', 'demo2', { txt: 'Trollstigen ancora chiusa: giovedì seguiamo il piano B via E136. Partenza confermata alle 8:30.', tipo: 'cambio', by: o, t: now - 3 * 36e5, day: 8 });
  put('adesioni', 'soria_' + o, { opt: 'soria', tid: o, v: 'si', t: now }); put('adesioni', 'soria_' + p, { opt: 'soria', tid: p, v: 'forse', t: now });
  put('adesioni', 'gondola_' + o, { opt: 'gondola', tid: o, v: 'si', t: now }); put('adesioni', 'gondola_' + p, { opt: 'gondola', tid: p, v: 'si', t: now });
  const eq = (amt, among = ids) => { const c = Math.round(amt * 100), n = among.length, b = Math.floor(c / n); let r = c - b * n; return Object.fromEntries(among.map(i => [i, (b + (r-- > 0 ? 1 : 0)) / 100])); };
  const E = [['Pieno a Gardermoen', 812, 'NOK', o, 'carburante', 0], ['Spesa al supermercato', 486, 'NOK', p, 'cibo', 1], ['Sessione a Soria Moria', 400, 'NOK', o, 'attivita', 1], ['Pranzo a Stavanger', 690, 'NOK', p, 'cibo', 2], ['Parcheggio Preikestolen', 250, 'NOK', o, 'parcheggi', 2], ['Caffè e kanelbolle', 168, 'NOK', p, 'cibo', 3], ['Pieno a Odda', 905, 'NOK', o, 'carburante', 4], ['Crociera sul Nærøyfjord', 1180, 'NOK', p, 'attivita', 5], ['Cena ad Åndalsnes', 1340, 'NOK', o, 'cibo', 8], ['Assicurazione auto', 96, 'EUR', o, 'altro', 0]];
  E.forEach(([desc, amt, cur, by, cat, d], k) => put('spese', 'demo-e' + k, { tipo: 'spesa', desc, amt, cur, r: cur === 'EUR' ? 1 : rate(), by, split: eq(amt), mode: 'eq', cat, date: DAYS[d].d, t: now - (20 - k) * 36e5, autore: by }));
  put('spese', 'demo-e10', { tipo: 'spesa', desc: 'Maglione di lana', amt: 899, cur: 'NOK', r: rate(), by: p, split: { [p]: 899 }, mode: 'eq', cat: 'altro', date: DAYS[6].d, t: now - 5 * 36e5, autore: p });
  if (p !== o) {
    put('quote', 'config', { tot: 1250, rate: [{ n: 'Acconto', imp: 400, entro: '2027-02-28' }, { n: 'Saldo', imp: 850, entro: '2027-05-10' }], chi: [p], istr: 'Bonifico o contanti a ' + nameOf(o) + '.' });
    put('pagamenti', 'demo-p1', { tid: p, imp: 400, date: '2027-02-20', nota: 'Bonifico', t: now });
  }
  const P = [[1, 'cascata', 'Il trenino dentro la montagna è stato pazzesco'], [2, 'natura', 'In cima al Preikestolen'], [3, 'cascata', 'Låtefossen ci ha fatto la doccia'], [4, 'cascata', 'Vøringsfossen dalla passerella'], [5, 'natura', 'Nærøyfjord dalla barca'], [6, 'ghiacciaio', 'Il blu del Briksdalsbreen'], [7, 'strada', 'Verso Geiranger'], [8, 'strada', 'Trollstigen, finalmente aperta']];
  for (const [k, [d, kind, cap]] of P.entries()) {
    const b = await paint(17 + k * 31, kind), ref = await Store.savePhoto(b);
    await put('foto', 'demo-f' + k, { by: k % 2 ? p : o, day: d, cap, t: now - (10 - k) * 36e5, w: 1200, h: 900, full: ref, thumb: ref, top: k === 1 || k === 5 });
  }
  put('reazioni', 'demo-f1_' + p, { f: 'demo-f1', tid: p }); put('reazioni', 'demo-f1_' + o, { f: 'demo-f1', tid: o }); put('reazioni', 'demo-f5_' + p, { f: 'demo-f5', tid: p }); put('reazioni', 'demo-f3_' + o, { f: 'demo-f3', tid: o });
  if (p !== o) put('feedback', p, { stelle: 5, giorno: 2, momento: 'Il silenzio in cima al Preikestolen, con il fiordo sotto i piedi.', migliorare: 'Meno ore di guida il secondo giorno.', nps: 10, torna: 'si', t: now });
  put('consensi', p, { ok: true });
  DAYS.slice(0, 9).forEach((d, i) => d.stops.forEach((s, j) => { if (!['volo', 'auto'].includes(s.c) && !(i === 3 && j === 4) && !s.opt) put('timbri', stopKey(i, j), { by: (i + j) % 2 ? p : o, t: now - (9 - i) * 864e5 }); }));
  const DI = [[1, o, 'Uscire dal trenino in cima al Gaustatoppen e vedere mezza Norvegia.'], [2, p, 'Il silenzio in cima al Pulpito, con il fiordo sotto i piedi.'], [2, o, 'Papà più veloce di me in salita. Non lo dirò a nessuno.'], [4, p, 'Camminare dietro la Steinsdalsfossen senza bagnarsi (quasi).'], [6, o, 'Quel blu del ghiaccio non sembra vero.'], [8, p, 'Undici tornanti contati uno per uno.']];
  DI.forEach(([d, t, txt]) => put('diario', d + '_' + t, { txt, day: d, tid: t, t: now }));
  const d0 = today();
  { const f2 = G('demo-f1') || Store.get('foto', 'demo-f1'), f3 = Store.get('foto', 'demo-f3');
    if (f2) put('giochi', 'mis_2_s', { g: 'mis', d: 2, kind: 's', tid: o, foto: 'demo-f1', full: f2.full, thumb: f2.thumb, ok: [p], t: now });
    if (f3) put('giochi', `mis_3_p_${p}`, { g: 'mis', d: 3, kind: 'p', tid: p, foto: 'demo-f3', full: f3.full, thumb: f3.thumb, ok: [], t: now }); }
  put('giochi', `quiz_${addDays(d0, -1)}_${o}`, { g: 'quiz', date: addDays(d0, -1), tid: o, qi: 0, a: 1, ok: true, pts: 3 });
  put('giochi', `quiz_${addDays(d0, -1)}_${p}`, { g: 'quiz', date: addDays(d0, -1), tid: p, qi: 0, a: 0, ok: false, pts: 0 });
  [0, 1, 2, 4, 5, 6, 9, 13].forEach((c, k) => put('giochi', 'bingo_' + c, { g: 'bingo', cell: c, tid: k % 2 ? p : o, t: now - (20 - k) * 6e5 }));
  put('giochi', `pro_cascate_${o}`, { g: 'pro', q: 'cascate', tid: o, v: 7 }); put('giochi', `pro_cascate_${p}`, { g: 'pro', q: 'cascate', tid: p, v: 10 });
  put('giochi', `pro_neve_${o}`, { g: 'pro', q: 'neve', tid: o, v: p }); put('giochi', `pro_neve_${p}`, { g: 'pro', q: 'neve', tid: p, v: p });
  put('giochi', `pro_gausta_${o}`, { g: 'pro', q: 'gausta', tid: o, v: 3 }); put('giochi', `pro_gausta_${p}`, { g: 'pro', q: 'gausta', tid: p, v: -2 });
  put('giochi', 'pror_neve', { g: 'pror', q: 'neve', v: p }); put('giochi', 'pror_gausta', { g: 'pror', q: 'gausta', v: 1 });
  put('giochi', 'cfg', { g: 'cfg', premio: 'Sceglie il ristorante dell\'ultima sera (esempio)', voti: 'aperti' });
  ['fotografo', 'dormiglione', 'risate'].forEach(c => put('giochi', `voto_${c}_${p}`, { g: 'voto', cat: c, tid: p, v: o }));
  toast('Dati di esempio caricati');
}
async function clearDemo() {
  for (const c of Store.COLS) for (const d of Store.all(c)) if (d.demo) { if (c === 'foto') Store.dropPhoto(d.full); await Store.del(c, d.id); }
  toast('Dati di esempio cancellati');
}

// ——— azioni (un solo gestore per tutta l'app) ———
document.addEventListener('click', async e => {
  const a = e.target.closest('[data-act]'); if (!a) return;
  const act = a.dataset.act, i = +a.dataset.i;
  switch (act) {
    case 'preview': preview = i; renderOggi(); break;
    case 'tema': if (window.temaSet) { temaSet(a.dataset.k); a.parentElement.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === a)); temaIcon(); } break;
    case 'tema-flip': if (window.temaSet) { temaSet(temaDark() ? 'chiaro' : 'scuro'); temaIcon(); if (curView === 'info') renderInfo(); } break;
    case 'g-mis': misSheet(); break;
    case 'g-quiz': if (me) quizSheet(); break;
    case 'g-bingo': if (me) bingoSheet(); break;
    case 'g-pro': if (me) proSheet(); break;
    case 'g-premi': if (me) premiSheet(); break;
    case 'g-premio': premioSheet(); break;
    case 'scopri-go': scTarget = a.dataset.k; if (curView === 'scopri') { e.preventDefault(); renderScopri(); } break;
    case 'wish': { const k = a.dataset.k + '_' + me; Store.get('attese', k) ? Store.del('attese', k) : Store.put('attese', k, { k: a.dataset.k, tid: me, t: Date.now() }); break; }
    case 'car': { const c = $('#car'); if (c) c.scrollBy({ left: (+a.dataset.d) * c.clientWidth * .8, behavior: 'smooth' }); break; }
    case 'preview-go': preview = i; renderOggi(); setTimeout(() => { const x = $('#anteprima'); x && x.scrollIntoView({ behavior: 'smooth' }); }, 30); break;
    case 'stamp': {
      const k = stopKey(i, +a.dataset.j);
      if (stamp(i, +a.dataset.j)) { if (await ask('Il timbro di questa tappa verrà tolto per tutto il gruppo.', 'Togli il timbro')) Store.del('timbri', k); }
      else { Store.put('timbri', k, { by: me, t: Date.now() }); a.classList.add('pop'); }
      break;
    }
    case 'allog-edit': alloggioSheet(i); break;
    case 'diario': diarioSheet(i); break;
    case 'copy': try { await navigator.clipboard.writeText(a.dataset.v); toast('Password copiata'); } catch (err) { toast('Password: ' + a.dataset.v); } break;
    case 'receipt': { const e = Store.get('spese', a.dataset.id); if (e && e.foto) viewImage(e.foto, 'Scontrino · ' + e.desc); } break;
    case 'fact': factIdx[i] = (factIdx[i] || 0) + 1; { const box = a.closest('.day'); if (box) box.outerHTML = dayHTML(DAYS[i], i); } break;
    case 'acc': openDays.has(i) ? openDays.delete(i) : openDays.add(i); renderProg(); break;
    case 'open-day': {
      openDays.add(i);
      const go = () => setTimeout(() => { const d = $('#day-' + i); d && d.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
      if (curView === 'programma') { e.preventDefault(); renderProg(); go(); } else { setTimeout(go, 60); }
      break;
    }
    case 'msel': msel = a.dataset.i === '' ? null : i; if (location.hash !== '#mappa') location.hash = '#mappa'; renderMap(); break;   // si resta sulla mappa: la scheda del giorno è sotto, ci si scorre a mano
    case 'mapmode': ls('mapmode', mapLive() ? 'svg' : 'live'); if (!mapLive() && gm) { gm.remove(); gm = null; gmState = 'idle'; gmBaseMk = []; } if (mapLive()) gmState = 'idle'; renderMap(); break;
    case 'rsvp': {
      const k = a.dataset.opt + '_' + me, cur = rsvpOf(a.dataset.opt, me);
      if (cur === a.dataset.v) Store.del('adesioni', k); else Store.put('adesioni', k, { opt: a.dataset.opt, tid: me, v: a.dataset.v, t: Date.now() });
      break;
    }
    case 'news-new': newsSheet(); break;
    case 'story': storyPlace(a.dataset.k); break;
    case 'musica': musToggle(); break;
    case 'story-count': storyCountdown(); break;
    case 'ics': calendarExport(); break;
    case 'vote': { if (!me) break; const k = 'poll_' + a.dataset.a + '_' + me, o = +a.dataset.o, cur = Store.get('reazioni', k);
      cur && cur.o === o ? Store.del('reazioni', k) : Store.put('reazioni', k, { poll: a.dataset.a, o, tid: me, t: Date.now() }); break; }
    case 'news-all': showAllNews = !showAllNews; renderOggi(); break;
    case 'news-del': if (await ask('L\'avviso sparirà per tutti.', 'Elimina')) Store.del('avvisi', a.dataset.id); break;
    case 'rit-edit': ritSheet(i); break;
    case 'exp-new': expenseSheet(); break;
    case 'exp-edit': expenseSheet(a.dataset.id); break;
    case 'settle': {
      const amt = +a.dataset.amt, from = a.dataset.from, to = a.dataset.to;
      if (await ask(`Segniamo che ${nameOf(from)} ha dato ${fmtE(amt)} a ${nameOf(to)}?`, 'Sì, fatto')) {
        Store.put('spese', Store.newId(), { tipo: 'saldo', desc: 'Pareggio', amt, cur: 'EUR', r: 1, by: from, split: { [to]: amt }, cat: 'altro', date: dayIdx(today()) >= 0 ? today() : T.end, t: Date.now(), autore: me });
        toast('Pareggio registrato');
      }
      break;
    }
    case 'sptab': spTab = a.dataset.v; renderSpese(); break;
    case 'go-quota': spTab = 'quota'; break;
    case 'quota-edit': quotaSheet(); break;
    case 'pay-new': paySheet(); break;
    case 'pay-del': if (await ask('Il pagamento verrà tolto.', 'Elimina')) Store.del('pagamenti', a.dataset.id); break;
    case 'photo-pick': $('#filein').click(); break;
    case 'ffilter': fotoFilter = a.dataset.v; renderFoto(); break;
    case 'lb': lightbox(a.dataset.id); break;
    case 'rewind': rewind(); break;
    case 'feedback': feedbackSheet(); break;
    case 'who': whoSheet(false); break;
    case 'tr-add': travellerSheet(); break;
    case 'tr-del': if (await ask(`${nameOf(a.dataset.id)} verrà tolto dalla lista. Spese e foto restano.`, 'Togli')) {
      const p = tr(a.dataset.id) || {};
      Store.put('viaggiatori', a.dataset.id, { nome: p.nome || a.dataset.id, org: false, ord: p.ord ?? 99, rimosso: true });
    } break;
    case 'sim': ls('sim', a.dataset.v || null); renderAll(); toast('Data in uso: ' + fmtD(today())); break;
    case 'demo-load': a.disabled = true; await loadDemo(); break;
    case 'org-login': Store.orgLogin(); break;
    case 'org-logout': if (await ask('Esci dall\'account organizzatore su questo dispositivo? Per rientrare serve di nuovo l\'accesso con Google.', 'Esci')) Store.logout(); break;
    case 'inv-copy': try { await navigator.clipboard.writeText($('#invbox').dataset.url); toast('Link copiato'); } catch (e) { toast('Copia non riuscita: tieni premuto sul link'); } break;
    case 'inv-share': try { await navigator.share({ title: T.titolo, text: 'Ecco l\'app del viaggio ' + T.titolo + ':', url: $('#invbox').dataset.url }); } catch (e) {} break;
    case 'inv-new': if (await ask('Il vecchio link smette di funzionare per chi non è ancora entrato. Chi è già dentro resta dentro.', 'Cambia codice')) inviteBox(true); break;
    case 'stays-import': staysImportSheet(); break;
    case 'trip-export': tripExport(); break;
    case 'org-tel': { const v = ($('#org-tel').value || '').trim(); if (v && !/^\+?[\d\s().-]{6,20}$/.test(v)) { toast('Scrivi il numero con il prefisso, es. +39 333 1234567'); break; } Store.put('impostazioni', 'contatti', { tel: v, nome: (meT() || {}).nome || 'Organizzatore', t: Date.now() }); toast(v ? 'Numero salvato: compare nella scheda SOS' : 'Numero tolto dalla scheda SOS'); break; }
    case 'sos': sosSheet(); break;
    case 'trips': tripsSheet(); break;
    case 'install': if (installEvt) { installEvt.prompt(); installEvt = null; } break;
    case 'push-on': pushOn(); break;
    case 'opt-remind': optRemind(i, a); break;
    case 'push-off': await Store.pushDisable(); toast('Notifiche disattivate su questo telefono'); break;
    case 'push-test': { const r = await Store.notify({ title: T.titolo, body: 'Prova riuscita: così arriveranno gli avvisi del viaggio.', url: tripLink('#info'), tag: 'prova', solo: true });
      toast(!r || r.error ? 'La prova non è partita' : r.queued ? 'Serve la connessione per la prova' : r.sent ? 'Prova mandata: arriva tra pochi secondi' : 'Questo telefono non risulta ancora registrato: riprova tra un attimo'); break; }
    case 'go-install': setTimeout(() => { const x = [...document.querySelectorAll('#v-info h2')].find(h => /telefono/.test(h.textContent)); if (x) x.scrollIntoView({ behavior: 'smooth' }); }, 120); break;
    case 'demo-clear': if (await ask('Tutti i dati segnati come esempio verranno cancellati da questo dispositivo.', 'Cancella')) clearDemo(); break;
  }
});
document.addEventListener('keydown', e => {
  if (e.target && e.target.id === 'car' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); e.target.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * e.target.clientWidth * .8, behavior: 'smooth' }); }
});
document.addEventListener('change', e => {
  const pr = e.target.closest('[data-prom]');
  if (pr && isOrg()) { Store.put('impostazioni', 'promemoria', { ...promCfg(), [pr.dataset.prom]: pr.checked, t: Date.now() }); toast(pr.checked ? 'Promemoria attivato' : 'Promemoria disattivato'); return; }
  const a = e.target.closest('[data-act]'); if (!a) return;
  if (a.dataset.act === 'todo' || a.dataset.act === 'bag') {
    const k = a.dataset.act, s = ls(k) || {}; s[a.dataset.k] = a.checked; ls(k, s); a.closest('li').classList.toggle('done', a.checked);
  }
  if (a.dataset.act === 'consent') Store.put('consensi', me, { ok: a.checked, t: Date.now() });
  if (a.dataset.act === 'prep' && me) { const id = `prep_${a.dataset.k}_${me}`; a.checked ? Store.put('attese', id, { k: 'prep:' + a.dataset.k, tid: me, t: Date.now() }) : Store.del('attese', id);
    a.closest('li').classList.toggle('done', a.checked); const pc = $('.pcount'); if (pc) pc.textContent = `${PREP().filter(([k]) => k === a.dataset.k ? a.checked : prepDone(k, me)).length}/${PREP().length}`; }
});
const fileIn = document.createElement('input');
fileIn.type = 'file'; fileIn.accept = 'image/*'; fileIn.multiple = true; fileIn.id = 'filein'; fileIn.hidden = true;
document.body.appendChild(fileIn);
fileIn.onchange = () => { if (fileIn.files.length) uploadSheet([...fileIn.files]); fileIn.value = ''; };

// ——— navigazione e ridisegno ———
const VIEWS = ['oggi', 'programma', 'mappa', 'spese', 'foto', 'info', 'scopri', 'giochi', 'siti'];
let curView = 'oggi';
const RENDER = { oggi: renderOggi, programma: renderProg, mappa: renderMap, spese: renderSpese, foto: renderFoto, info: renderInfo, scopri: renderScopri, giochi: renderGiochi, siti: renderSiti };
function route() {
  const v = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'oggi';
  const changed = v !== curView; curView = v;
  document.querySelectorAll('section[data-v]').forEach(s => s.classList.toggle('on', s.dataset.v === v));
  const tabOf = v === 'mappa' || v === 'siti' ? 'programma' : v;
  document.querySelectorAll('nav.tabs a').forEach(a => a.hash === '#' + tabOf ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  RENDER[v](); renderHeader();
  if (changed) scrollTo(0, 0);
  if (v !== 'oggi') musSet(false);
}
function renderAll() { RENDER[curView](); renderHeader(); }
let pend = false, deferred = false;
function schedule() {
  if (pend) return; pend = true;
  requestAnimationFrame(() => {
    pend = false;
    const ae = document.activeElement;
    if (ae && ae.closest('main') && /INPUT|TEXTAREA|SELECT/.test(ae.tagName)) { deferred = true; renderHeader(); return; }
    renderAll();
  });
}
document.addEventListener('focusout', () => { if (deferred) { deferred = false; setTimeout(schedule, 0); } });
Store.on('*', schedule);
Store.on('timbri', () => setTimeout(checkBadges, 0));
Store.on('_status', renderHeader);
addEventListener('hashchange', route);
addEventListener('resize', () => { if (curView === 'mappa') renderMap(); });

window.__app = { balances, settleUp, quotaState, passport, routeURL };
// Il pannello di benvenuto va su prima di tutto il resto, così non si intravede Oggi
if (ls('welcomed') && splashDue()) splash();
route();
checkBadges();
if (Store.firebase) {
  Store.on('_status', () => { if (Store.status === 'join') joinSheet(); });
  Store.connect().then(() => { if (Store.status === 'join') joinSheet(); else afterJoin(); });
  // Foto dei luoghi: si scaricano in sottofondo, così ci sono anche senza rete durante il viaggio
  if (navigator.onLine && 'serviceWorker' in navigator) setTimeout(() => SC.forEach((x, k) => setTimeout(() => fetch(imgURL(x.k)).catch(() => {}), k * 300)), 15000);
  // Se l'organizzatore accede con Google dalla schermata d'invito
  Store.on('_status', () => { if (Store.member && document.querySelector('.sheet[data-join]')) afterJoin(); });
} else if (window.OSPITE) {
  // Ospite: entra come "Ospite", senza scegliere un nome; i viaggi con dati di esempio partono già pieni
  (async () => {
    if (!tr('ospite')) await Store.put('viaggiatori', 'ospite', { nome: 'Ospite', org: false, ord: 99 });
    me = 'ospite'; ls('me', me);
    // Il segno "fatto" si mette a caricamento finito: se la pagina si ricarica a metà (primo avvio dell'app offline), si ricarica tutto.
    // I badge dei dati di esempio diventano il punto di partenza, senza festa.
    if (T.demo && !ls('demo-ospite')) { badgeMute = true; try { await loadDemo(); ls('demo-ospite', 1); } finally { badgeMute = false; badgeState = null; checkBadges(); } }
    renderAll();
    if (!ls('welcomed')) welcome(() => renderAll()); else if (splashDue()) splash();
  })();
  const gb = document.createElement('div'); gb.className = 'guestbar'; gb.setAttribute('role', 'status');
  gb.innerHTML = `<span><b>Modalità ospite</b> · niente arriva al viaggio vero</span><a href="./">Tutti i viaggi</a>`;
  document.querySelector('header').after(gb);
} else {
  if (!me || !tr(me)) { me = null; ls('welcomed') ? whoSheet(true) : welcome(() => whoSheet(true)); }
  else if (ls('welcomed') && splashDue()) splash();
  Store.connect().then(() => { if (Store.mode === 'db' && me && !tr(me)) { me = null; whoSheet(true); } });
}
}
