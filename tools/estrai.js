// Estrae dall'app dei partecipanti (repo Viaggi) solo i dati pubblici dei viaggi, per la vetrina.
// Uso: node tools/estrai.js /percorso/del/repo/Viaggi
// Scrive data/viaggi.js e copia le foto in img/foto/<id>/ e gli sfondi in img/sfondi/.
// NON copia: prenotazioni, cose da fare, viaggiatori, numeri di emergenza, orari dei ritrovi, prezzi interni.
const fs = require('fs'), path = require('path'), vm = require('vm');
const SRC = process.argv[2] || '../viaggi', OUT = path.join(__dirname, '..');
const load = (file, name) => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(file, 'utf8'), ctx); return ctx.window[name]; };
const ctxV = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(SRC, 'viaggi.js'), 'utf8'), ctxV);
const VIAGGI = ctxV.window.VIAGGI;

// I capitoli del Libro delle saghe (dentro esperimenti.js)
const esp = fs.readFileSync(path.join(SRC, 'esperimenti.js'), 'utf8');
const grab = (start, end) => { const i = esp.indexOf(start); const j = esp.indexOf(end, i); return esp.slice(i + start.length - 1, j + 4); };
const SAGA = vm.runInNewContext('(' + grab('const SAGA = {', '\n  };') + ')');
const XCH = vm.runInNewContext('(' + grab('const XCH = {', '\n  };') + ')');

// Quale viaggio va in vetrina e come si presenta (stato: esplorazione | aperto)
const VETRINA = {
  no27: { stato: 'esplorazione', tipo: 'Esplorazione', persone: 2, auto: 1, foto: 'geir' },
  hr27: { stato: 'aperto', tipo: 'Piccolo gruppo', persone: 8, auto: 2 },
  is27a: { stato: 'aperto', tipo: 'Piccolo gruppo', persone: 8, auto: 2, mezzi: 'due 4x4' },
  is27b: { stato: 'aperto', tipo: 'Piccolo gruppo', persone: 8, auto: 2 },
  no27b: { stato: 'aperto', tipo: 'Piccolo gruppo', persone: 8, auto: 2, foto: 'preik' }
};

const rmdir = d => fs.rmSync(d, { recursive: true, force: true });
rmdir(path.join(OUT, 'img/foto')); fs.mkdirSync(path.join(OUT, 'img/foto'), { recursive: true });
const trips = [];
for (const v of VIAGGI) {
  const meta = VETRINA[v.id]; if (!meta) continue;
  const T = load(path.join(SRC, v.dir, 'trip.js'), 'TRIP'), M = load(path.join(SRC, v.dir, 'mapdata.js'), 'MAPDATA');
  const imgDir = path.join(SRC, v.dir, 'img'), outImg = path.join(OUT, 'img/foto', v.id);
  fs.mkdirSync(outImg, { recursive: true });
  const has = k => fs.existsSync(path.join(imgDir, k + '.jpg'));
  const copy = k => { if (has(k)) fs.copyFileSync(path.join(imgDir, k + '.jpg'), path.join(outImg, k + '.jpg')); return has(k); };
  const days = T.days.map(d => ({
    d: d.d, t: d.t, base: d.base, ll: d.ll, km: d.km || 0, drive: d.drive || '', art: d.art || '',
    stops: d.stops.filter(s => s.c !== 'volo' || true).map(s => {
      const o = { n: s.n, c: s.c, ll: s.ll, p: s.p };
      if (s.noKm) o.alt = 1;               // alternativa per una parte del gruppo: non entra nel percorso disegnato
      if (s.trek) o.trek = s.trek;
      if (s.opt) o.opt = 1;                // attività facoltativa
      if (s.foto && has(s.foto)) o.foto = s.foto;
      return o;
    }),
    sap: d.sap || []
  }));
  const scopri = (T.scopri || []).filter(s => copy(s.k)).map(s => ({ k: s.k, n: s.n, hook: s.hook, txt: s.txt, day: s.day, cr: { a: s.cr.a, l: s.cr.l, u: s.cr.u } }));
  const cover = meta.foto || T.copertina; copy(cover);
  // capitoli: uno per luogo di Scopri + quelli agganciati alle tappe
  const saga = [];
  for (const s of scopri) if (SAGA[s.k]) saga.push({ k: s.k, n: s.n, ...SAGA[s.k] });
  for (const [k, , n] of (XCH[v.id] || [])) if (SAGA[k] && !saga.some(x => x.k === k)) saga.push({ k, n, ...SAGA[k] });
  // numeri del viaggio, contati sul programma
  const cats = {}; days.forEach(d => d.stops.forEach(s => { cats[s.c] = (cats[s.c] || 0) + 1; }));
  const treks = days.flatMap(d => d.stops.filter(s => s.trek).map(s => ({ n: s.n, ...s.trek })));
  trips.push({
    id: v.id, titolo: T.titolo, motto: T.motto, start: T.start, end: T.end, paese: T.paese, giro: T.giro, formula: T.formula,
    slogan: T.slogan, rewind: T.rewind, cover, ll: v.ll, dove: v.dove, ...meta,
    km: days.reduce((a, d) => a + d.km, 0), cats, treks, days, scopri, saga,
    map: { w: M.w, h: M.h, B: M.B, K: M.K, sx: M.sx, d: M.d }
  });
}
const out = '// Generato da tools/estrai.js dai dati dell\'app dei viaggi: non modificare a mano, si rigenera.\nwindow.VIAGGI_DATA = ' + JSON.stringify(trips) + ';\n';
fs.writeFileSync(path.join(OUT, 'data/viaggi.js'), out);

// Sfondi del trailer (Unsplash), solo i luoghi dei nostri viaggi
const SF = ['kirk', 'geir', 'plit', 'selja', 'preik', 'jok', 'krka', 'dynj', 'troll', 'aur', 'landm', 'skoga', 'cave', 'sand', 'puff', 'zag', 'lofo'];
for (const k of SF) for (const t of ['l', 'p']) fs.copyFileSync(path.join(SRC, 'sfondi', `${k}-${t}.webp`), path.join(OUT, 'img/sfondi', `${k}-${t}.webp`));
fs.copyFileSync(path.join(SRC, 'logo.png'), path.join(OUT, 'img/logo.png'));
fs.copyFileSync(path.join(SRC, 'globo-dati.js'), path.join(OUT, 'data/globo-dati.js'));
fs.copyFileSync(path.join(SRC, 'art.js'), path.join(OUT, 'art.js'));
console.log(trips.map(t => `${t.id}: ${t.days.length} giorni, ${t.km} km, ${t.scopri.length} foto, ${t.saga.length} capitoli`).join('\n'));
console.log('data/viaggi.js', (out.length / 1024).toFixed(0), 'KB');
