// Sfondo della schermata "I miei viaggi": due versioni da confrontare.
//  trailer — foto a tutto schermo che si dissolvono una nell'altra, con un lento zoom (crediti in basso)
//  globo   — cielo notturno con aurora e un globo che gira, con le rotte da Palermo verso ogni viaggio
// La scelta resta sul telefono (hub-sfondo); si cambia con i pulsanti in fondo alla pagina o con ?sfondo=globo
(function () {
  const ls = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Si parte da tutta Italia: le città con un aeroporto da cui di solito si vola
  const CITTA = [['Torino', 45.07, 7.69], ['Milano', 45.46, 9.19], ['Bergamo', 45.70, 9.67], ['Venezia', 45.44, 12.33], ['Verona', 45.44, 10.99], ['Bologna', 44.49, 11.34], ['Pisa', 43.72, 10.40], ['Firenze', 43.77, 11.25],
    ['Roma', 41.90, 12.50], ['Napoli', 40.85, 14.27], ['Bari', 41.12, 16.87], ['Brindisi', 40.63, 17.94], ['Lamezia Terme', 38.96, 16.31], ['Palermo', 38.12, 13.36], ['Catania', 37.50, 15.09], ['Cagliari', 39.22, 9.12], ['Olbia', 40.92, 9.50]];
  window.HUB_CITTA = CITTA.map(c => c[0]);

  // Foto del trailer (Unsplash, licenza libera): 70% dai nostri viaggi, 30% dal mondo.
  // Ogni foto ha due tagli: verticale per i telefoni (-p, 1350×2560) e orizzontale per i computer (-l, 2560×1440)
  const SLIDES = [
    ['kirk', 'Kirkjufell, Islanda', 'Joshua Earle'],
    ['vulc', 'Fagradalsfjall, Islanda', 'Jacob Lawler'],
    ['geir', 'Geirangerfjord, Norvegia', 'Sven'],
    ['capp2', 'Alba in Cappadocia, Turchia', 'Musa Ortaç'],
    ['plit', 'Laghi di Plitvice, Croazia', 'Mike Swigunski'],
    ['husky', 'Husky in Lapponia', 'Simon Smith'],
    ['selja', 'Seljalandsfoss, Islanda', 'Robert Lukeman'],
    ['petra', 'Petra, Giordania', 'Filippo Cesarini'],
    ['kjer', 'Kjeragbolten, Norvegia', 'Liam Hans'],
    ['cavalli', 'Cavalli islandesi', 'redcharlie'],
    ['krka', 'Cascate del Krka, Croazia', 'Christian Thöni'],
    ['saha', 'Sahara, Marocco', 'Sergey Pesterev'],
    ['lapp', 'Aurora in Lapponia', 'Regard Vrai IDF'],
    ['preik', 'Preikestolen, Norvegia', 'Karoline Vargdal'],
    ['jok', 'Jökulsárlón, Islanda', 'Vincent Croos'],
    ['inari', 'Fushimi Inari, Giappone', 'Jezael Melgoza'],
    ['stud', 'Canyon di Stuðlagil, Islanda', 'Justin Wei'],
    ['dubr', 'Dubrovnik, Croazia', 'Geio Tischler'],
    ['dynj', 'Dynjandi, Islanda', 'Kristina Delp'],
    ['giza', 'Piramidi di Giza, Egitto', 'Andrés Dallimonti'],
    ['trollt', 'Trolltunga, Norvegia', 'Dong Zhang'],
    ['aur', 'Aurora boreale', 'Jonatan Pie'],
    ['renna', 'Renna, Norvegia', 'Andreas Vonlanthen'],
    ['mora', 'Lago Moraine, Canada', 'James Wheeler'],
    ['landm', 'Landmannalaugar, Islanda', 'Joshua Sortino'],
    ['berg', 'Bergen, Norvegia', 'Michael Fousert'],
    ['zag', 'Zagabria, Croazia', 'martin bennie'],
    ['fuji', 'Monte Fuji, Giappone', 'Spenser Sembrat'],
    ['puff', 'Pulcinelle di mare, Islanda', 'Jonatan Pie'],
    ['skoga', 'Skógafoss, Islanda', 'Lukas Tennie'],
    ['machu', 'Machu Picchu, Perù', 'Eddie Kiszka'],
    ['lofo', 'Lofoten, Norvegia', 'Benoît Deschasaux'],
    ['cave', 'Grotta di ghiaccio, Islanda', 'Davide Cantelli'],
    ['santo', 'Santorini, Grecia', 'Dan'],
    ['troll', 'Trollstigen, Norvegia', 'Freysteinn G. Jonsson'],
    ['masai', 'Maasai Mara, Kenya', 'sutirta budiman'],
    ['sand', 'Spiaggia nera, Islanda', 'David Becker'],
    ['torres', 'Torres del Paine, Cile', 'Marek Piwnicki'],
    ['capp', 'Cappadocia, Turchia', 'Ricky LK']
  ];
  const srcOf = k => `sfondi/${k}-${innerWidth / innerHeight < 0.8 ? 'p' : 'l'}.webp`;

  let stop = () => {};
  function trailer(bg) {
    bg.innerHTML = '<div class="tl"></div><div class="tl"></div><div class="tcap"></div>';
    const L = [...bg.querySelectorAll('.tl')], cap = bg.querySelector('.tcap');
    let cur = 0, i = 0, timer = 0, dead = false;
    const show = k => {
      const [key, name, cr] = SLIDES[k % SLIDES.length], src = srcOf(key), img = new Image();
      img.onload = () => {
        if (dead) return;
        const el = L[cur ^ 1];
        el.style.backgroundImage = `url("${src}")`; el.classList.remove('on', 'z2'); void el.offsetWidth;
        el.classList.add('on'); if (k % 2) el.classList.add('z2'); L[cur].classList.remove('on'); cur ^= 1;
        cap.innerHTML = `<b>${esc(name)}</b><small>Foto: ${esc(cr)} / Unsplash</small>`;
        const hc = document.querySelector('.hubcap');   // sul telefono il nome del luogo sta in alto, sotto il titolo
        if (hc) hc.innerHTML = `<b>${esc(name)}</b> · Foto: ${esc(cr)} / Unsplash`;
        new Image().src = srcOf(SLIDES[(k + 1) % SLIDES.length][0]);   // la prossima è già pronta
      };
      img.src = src;
    };
    const run = () => { clearInterval(timer); timer = setInterval(() => { if (!document.hidden) show(++i); }, calm ? 6750 : 4125); };
    show(0); run();
    stop = () => { dead = true; clearInterval(timer); };
  }

  function globo(bg, trips) {
    bg.innerHTML = '<canvas class="gcv"></canvas>';
    const cv = bg.querySelector('canvas'), ctx = cv.getContext('2d');
    let W = 0, H = 0, dpr = 1, raf = 0, dead = false, last = 0;
    const T = window.GLOBO_TERRE || [], N = T.length / 2;
    const LAT = new Float32Array(N), LON = new Float32Array(N);
    for (let k = 0; k < N; k++) { LAT[k] = T[2 * k] / 10 * Math.PI / 180; LON[k] = T[2 * k + 1] / 10 * Math.PI / 180; }
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const stars = Array.from({ length: 140 }, () => [rnd(), rnd() * 0.75, rnd() * 1.3 + .3, rnd() * 6.28]);
    const dests = []; trips.forEach(v => { if (v.ll && !dests.some(d => d.n === v.dove)) dests.push({ ll: v.ll, n: v.dove || v.titolo }); });
    const rad = d => d * Math.PI / 180;
    const resize = () => { dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; };
    resize(); addEventListener('resize', resize);
    // punti di un arco di cerchio massimo tra a e b (in gradi)
    const arc = (a, b, n) => {
      const p = [a, b].map(([la, lo]) => [Math.cos(rad(la)) * Math.cos(rad(lo)), Math.cos(rad(la)) * Math.sin(rad(lo)), Math.sin(rad(la))]);
      const om = Math.acos(Math.min(1, p[0][0] * p[1][0] + p[0][1] * p[1][1] + p[0][2] * p[1][2])), out = [];
      for (let k = 0; k <= n; k++) {
        const s = k / n, A = Math.sin((1 - s) * om) / Math.sin(om), B = Math.sin(s * om) / Math.sin(om);
        const x = A * p[0][0] + B * p[1][0], y = A * p[0][1] + B * p[1][1], z = A * p[0][2] + B * p[1][2];
        out.push([Math.asin(z), Math.atan2(y, x), 1 + 0.32 * om * Math.sin(Math.PI * s)]);
      }
      return out;
    };
    const mia = CITTA.find(x => x[0] === window.hubCitta);
    // scelta la città, le rotte delle altre spariscono: con una dissolvenza se la scelta è appena cambiata
    const fadeFrom = window.hubCittaFade ? performance.now() : null; window.hubCittaFade = false;
    // rotte da ogni città verso ogni viaggio; quella di chi ha scelto "Parto da" è in evidenza
    const ARCS = [];
    CITTA.forEach((ct, i) => dests.forEach((d, j) => ARCS.push({ pts: arc([ct[1], ct[2]], d.ll, 36), me: ct === mia, ph: (i * 0.61 + j * 0.37) % 1, sp: 2800 + (i * 337 + j * 211) % 2200 })));
    ARCS.sort((a, b) => a.me - b.me);   // la propria rotta si disegna per ultima, sopra le altre
    function frame(t) {
      if (dead) return;
      raf = requestAnimationFrame(frame);
      if (!calm && t - last < 33) return; last = t;   // ~30 fotogrammi al secondo bastano
      if (document.hidden) return;
      const c = ctx; c.setTransform(dpr, 0, 0, dpr, 0, 0);
      // cielo
      const sky = c.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#030b14'); sky.addColorStop(.55, '#0a2233'); sky.addColorStop(1, '#0d2c40');
      c.fillStyle = sky; c.fillRect(0, 0, W, H);
      for (const [x, y, r, ph] of stars) { c.globalAlpha = .35 + .35 * Math.sin(ph + t / 900); c.fillStyle = '#fff'; c.fillRect(x * W, y * H, r, r); }
      c.globalAlpha = 1;
      // aurora: tende di luce verde con raggi verticali e un bordo rosa in alto, che ondeggiano piano
      c.globalCompositeOperation = 'lighter';
      const curtain = (y0, amp, len, ph, sp, alpha) => {
        const base = x => H * y0 + Math.sin(x / W * 4.2 + t / (2600 * sp) + ph) * H * amp + Math.sin(x / W * 11 + t / (1500 * sp) + ph * 2) * H * amp * .35;
        const glow = c.createLinearGradient(0, H * (y0 - len), 0, H * (y0 + .04));
        glow.addColorStop(0, 'rgba(170,90,255,0)'); glow.addColorStop(.35, 'rgba(190,90,255,.5)'); glow.addColorStop(.7, 'rgba(70,255,170,.9)'); glow.addColorStop(1, 'rgba(60,255,160,0)');
        c.globalAlpha = alpha * .55; c.fillStyle = glow; c.beginPath();
        c.moveTo(0, base(0) - H * len); for (let x = 0; x <= W + 10; x += 10) c.lineTo(x, base(x) - H * len * (.75 + .25 * Math.sin(x / W * 9 + t / 2200 + ph)));
        for (let x = W + 10; x >= 0; x -= 10) c.lineTo(x, base(x) + H * .03); c.closePath(); c.fill();
        // raggi: righe sottili più luminose che si accendono e si spengono
        c.fillStyle = glow;
        for (let x = 0; x < W; x += 3) {
          const k = Math.sin(x * .37 + ph * 3) * .5 + Math.sin(x * .071 + t / 700 + ph) * .5;
          if (k < .15) continue;
          const yb = base(x), hh = H * len * (.55 + .45 * Math.sin(x * .053 + t / 1900 + ph));
          [[0, .45, .8], [.45, .75, .4], [.75, 1, .14]].forEach(([u, v, f]) => { c.globalAlpha = alpha * k * f; c.fillRect(x, yb + H * .02 - (hh + H * .02) * v, 1.4, (hh + H * .02) * (v - u)); });
        }
      };
      c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      // globo: proiezione ortografica centrata su un punto che oscilla attorno all'Europa
      const R = Math.min(W * .54, H * .245), cx = W / 2, cy = H * .3 + 14;
      const l0 = rad(4 + 26 * Math.sin(t / 11000)), f0 = rad(50), sf0 = Math.sin(f0), cf0 = Math.cos(f0);
      const P = (f, l, rr = 1) => { const cf = Math.cos(f), sf = Math.sin(f), dl = l - l0, cd = Math.cos(dl); return [cx + R * rr * cf * Math.sin(dl), cy - R * rr * (cf0 * sf - sf0 * cf * cd), sf0 * sf + cf0 * cf * cd]; };
      const halo = c.createRadialGradient(cx, cy, R * .9, cx, cy, R * 1.18); halo.addColorStop(0, 'rgba(90,190,255,.32)'); halo.addColorStop(1, 'rgba(90,190,255,0)');
      c.fillStyle = halo; c.beginPath(); c.arc(cx, cy, R * 1.18, 0, 6.29); c.fill();
      const sea = c.createRadialGradient(cx - R * .35, cy - R * .4, R * .1, cx, cy, R); sea.addColorStop(0, '#16435f'); sea.addColorStop(1, '#061826');
      c.fillStyle = sea; c.beginPath(); c.arc(cx, cy, R, 0, 6.29); c.fill();
      // le tende dell'aurora davanti al bordo alto del globo, come viste dallo spazio sopra l'Artico
      c.globalCompositeOperation = 'lighter';
      curtain(.16, .03, .13, 0, 1, .95);
      curtain(.1, .025, .1, 2.3, 1.3, .7);
      curtain(.21, .02, .09, 4.1, .8, .45);
      c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      const buckets = [[], [], []];
      for (let k = 0; k < N; k++) { const [x, y, z] = P(LAT[k], LON[k]); if (z > 0) buckets[z > .66 ? 2 : z > .33 ? 1 : 0].push(x, y); }
      buckets.forEach((b, k) => { c.fillStyle = `rgba(160,215,240,${.28 + k * .27})`; const s = 1.3 + k * .55; c.beginPath(); for (let j = 0; j < b.length; j += 2) c.rect(b[j] - s / 2, b[j + 1] - s / 2, s, s); c.fill(); });
      // ovale dell'aurora sopra l'Artico: anello di luce verde attorno al polo nord geomagnetico (80,7° N, 72,7° O)
      c.globalCompositeOperation = 'lighter';
      const pf = rad(80.7), pl = rad(-72.7), col = rad(19);
      for (let k = 0; k < 120; k++) {
        const az = k / 120 * 6.283, az2 = (k + 1) / 120 * 6.283;
        const pt = (a, h) => { const f = Math.asin(Math.sin(pf) * Math.cos(col) + Math.cos(pf) * Math.sin(col) * Math.cos(a)); const l = pl + Math.atan2(Math.sin(a) * Math.sin(col) * Math.cos(pf), Math.cos(col) - Math.sin(pf) * Math.sin(f)); return P(f, l, h); };
        const a0 = pt(az, 1.01), a1 = pt(az2, 1.01); if (a0[2] <= 0 && a1[2] <= 0) continue;
        const shim = .55 + .45 * Math.sin(az * 6 + t / 900) * Math.sin(az * 2.3 - t / 1700);
        [[9, .07], [4.5, .16], [1.8, .55]].forEach(([w, al]) => { c.lineWidth = w; c.strokeStyle = `rgba(80,255,170,${al * shim})`; c.beginPath(); c.moveTo(a0[0], a0[1]); c.lineTo(a1[0], a1[1]); c.stroke(); });
        if (k % 2 === 0 && a0[2] > 0) { const top = pt(az, 1.07 + .03 * shim); const g = c.createLinearGradient(a0[0], a0[1], top[0], top[1]); g.addColorStop(0, `rgba(80,255,170,${.45 * shim})`); g.addColorStop(1, 'rgba(180,90,255,0)'); c.strokeStyle = g; c.lineWidth = 2; c.beginPath(); c.moveTo(a0[0], a0[1]); c.lineTo(top[0], top[1]); c.stroke(); }
      }
      c.globalCompositeOperation = 'source-over';
      // rotte da tutta Italia: linee sottili e piccole scie; la propria rotta arancione e più luminosa
      const vis = ([x, y, z], rr) => z > 0 || Math.hypot(x - cx, y - cy) > R * (rr > 1.01 ? 1 : 2);
      const others = mia ? (fadeFrom ? Math.max(0, 1 - (t - fadeFrom) / 900) : 0) : 1;
      ARCS.forEach(A => {
        if (!A.me && others <= 0) return;
        c.globalAlpha = A.me ? 1 : others;
        const pts = A.pts.map(([f, l, rr]) => { const p = P(f, l, rr); p.push(vis(p, rr)); return p; });
        c.lineWidth = A.me ? 2.2 : .9; c.strokeStyle = A.me ? 'rgba(255,140,80,.95)' : 'rgba(255,175,130,.2)'; c.beginPath(); let on = false;
        pts.forEach(p => { if (p[3]) { on ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); on = true; } else on = false; }); c.stroke();
        const head = ((t / (A.me ? 2600 : A.sp)) + A.ph) % 1, n = pts.length - 1, L = A.me ? 12 : 6;
        for (let j = 0; j < L; j++) {
          const q = head - j * .02; if (q < 0) break;
          const p = pts[Math.round(q * n)]; if (!p[3]) continue;
          c.fillStyle = A.me ? `rgba(255,${190 - j * 6},${120 - j * 6},${(1 - j / L) * .95})` : `rgba(255,215,180,${(1 - j / L) * .5})`;
          c.beginPath(); c.arc(p[0], p[1], (A.me ? 2.8 : 1.5) - j * (A.me ? .15 : .15), 0, 6.29); c.fill();
        }
      });
      c.globalAlpha = 1;
      const mark = (ll, name, col, pulse, left) => {
        const p = P(rad(ll[0]), rad(ll[1])); if (p[2] <= 0) return;
        if (pulse) { const q = (t / 1600) % 1; c.strokeStyle = `rgba(255,255,255,${.6 * (1 - q)})`; c.lineWidth = 1.5; c.beginPath(); c.arc(p[0], p[1], 4 + q * 12, 0, 6.29); c.stroke(); }
        c.fillStyle = col; c.beginPath(); c.arc(p[0], p[1], 3.6, 0, 6.29); c.fill();
        c.font = '700 12px Montserrat, sans-serif'; c.fillStyle = 'rgba(255,255,255,.92)'; c.shadowColor = 'rgba(0,0,0,.8)'; c.shadowBlur = 4;
        c.textAlign = left ? 'right' : 'left'; c.fillText(name, p[0] + (left ? -7 : 7), p[1] - 6); c.textAlign = 'left'; c.shadowBlur = 0;
      };
      CITTA.forEach(ct => { if (ct === mia) return; const p = P(rad(ct[1]), rad(ct[2])); if (p[2] > 0) { c.fillStyle = 'rgba(255,200,160,.85)'; c.beginPath(); c.arc(p[0], p[1], 1.7, 0, 6.29); c.fill(); } });
      dests.forEach(d => mark(d.ll, d.n, '#ffffff', true));
      if (mia) mark([mia[1], mia[2]], mia[0], '#e4682b', false, true);
      if (calm) { cancelAnimationFrame(raf); }
    }
    raf = requestAnimationFrame(frame);
    stop = () => { dead = true; cancelAnimationFrame(raf); removeEventListener('resize', resize); };
  }

  // solo = true: sfondo di un singolo pannello (benvenuto del viaggio), senza toccare la pagina dell'elenco
  window.hubSfondoStop = () => stop();
  window.hubSfondo = function (bg, trips, mode, solo) {
    stop();
    if (!solo) { const hc0 = document.querySelector('.hubcap'); if (hc0) hc0.textContent = ''; document.body.classList.toggle('hubglobo', mode === 'globo'); }
    bg.className = (solo ? 'splglobo ' : '') + 'hubbg ' + mode;
    if (mode === 'globo') {
      if (window.GLOBO_TERRE) return globo(bg, trips);
      const s = document.createElement('script'); s.src = 'globo-dati.js'; s.onload = () => globo(bg, trips); document.head.appendChild(s);
    } else trailer(bg);
  };
})();
