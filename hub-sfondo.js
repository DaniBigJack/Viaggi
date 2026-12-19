// Sfondo della schermata "I miei viaggi": due versioni da confrontare.
//  trailer — foto a tutto schermo che si dissolvono una nell'altra, con un lento zoom (crediti in basso)
//  globo   — cielo notturno con aurora e un globo che gira, con le rotte da Palermo verso ogni viaggio
// La scelta resta sul telefono (hub-sfondo); si cambia con i pulsanti in fondo alla pagina o con ?sfondo=globo
(function () {
  const ls = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PALERMO = [38.12, 13.36];

  // Foto del trailer: per ora quelle dei nostri viaggi; si possono aggiungere foto del mondo con la stessa forma
  const SLIDES = [
    ['trips/islanda-agosto-2027/img/askja.jpg', 'Askja, Islanda', 'Areuland, CC BY 4.0'],
    ['trips/norvegia-2027/img/geir.jpg', 'Geirangerfjord, Norvegia', 'chillihead, CC BY 2.0'],
    ['trips/croazia-2027/img/plit.jpg', 'Laghi di Plitvice, Croazia', 'jvcaff, CC BY-SA 2.0'],
    ['trips/islanda-settembre-2027/img/jokulsarlon.jpg', 'Jökulsárlón, Islanda', 'Giles Laurent, CC BY-SA 4.0'],
    ['trips/norvegia-2027/img/preik.jpg', 'Preikestolen, Norvegia', 'Jorge CG, CC BY 2.0'],
    ['trips/islanda-agosto-2027/img/landmannalaugar.jpg', 'Landmannalaugar, Islanda', 'Chris 73, CC BY-SA 3.0'],
    ['trips/croazia-2027/img/rastoke.jpg', 'Rastoke, Croazia', 'Miroslav Vajdić, CC BY-SA 2.0'],
    ['trips/norvegia-2027/img/troll.jpg', 'Trollstigen, Norvegia', 'Giuseppe Milo, CC BY 2.0'],
    ['trips/islanda-agosto-2027/img/kerlingarfjoll.jpg', 'Kerlingarfjöll, Islanda', 'Syrio, CC BY-SA 4.0'],
    ['trips/croazia-2027/img/krka.jpg', 'Skradinski buk, Croazia', 'Hotice Hsu, CC BY-SA 2.0'],
    ['trips/islanda-agosto-2027/img/dynjandi.jpg', 'Dynjandi, Islanda', 'Diego Delso, CC BY-SA 4.0'],
    ['trips/norvegia-2027/img/naeroy.jpg', 'Nærøyfjord, Norvegia', 'jafsegal, CC BY 2.0']
  ];

  let stop = () => {};
  function trailer(bg) {
    bg.innerHTML = '<div class="tl"></div><div class="tl"></div><div class="tcap"></div>';
    const L = [...bg.querySelectorAll('.tl')], cap = bg.querySelector('.tcap');
    let cur = 0, i = 0, timer = 0, dead = false;
    const show = k => {
      const [src, name, cr] = SLIDES[k % SLIDES.length], img = new Image();
      img.onload = () => {
        if (dead) return;
        const el = L[cur ^ 1];
        el.style.backgroundImage = `url("${src}")`; el.classList.remove('on', 'z2'); void el.offsetWidth;
        el.classList.add('on'); if (k % 2) el.classList.add('z2'); L[cur].classList.remove('on'); cur ^= 1;
        cap.innerHTML = `<b>${esc(name)}</b><small>Foto: ${esc(cr)}</small>`;
        new Image().src = SLIDES[(k + 1) % SLIDES.length][0];   // la prossima è già pronta
      };
      img.src = src;
    };
    const run = () => { clearInterval(timer); timer = setInterval(() => { if (!document.hidden) show(++i); }, calm ? 9000 : 5500); };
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
    const ARCS = dests.map(d => arc(PALERMO, d.ll, 48));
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
      // aurora: tre veli verdi e viola che ondeggiano piano
      c.globalCompositeOperation = 'lighter';
      [[.10, '#3dffb0', 0, .2], [.15, '#2fd9a0', 2.1, .16], [.07, '#8a6cff', 4.2, .1]].forEach(([y0, col, ph, al]) => {
        const g = c.createLinearGradient(0, H * (y0 - .09), 0, H * (y0 + .16)); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.5, col); g.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = g; c.globalAlpha = al; c.beginPath();
        const top = x => H * y0 + Math.sin(x / W * 5 + t / 2600 + ph) * H * .03 + Math.sin(x / W * 13 + t / 1700 + ph) * H * .01 - H * .07;
        const bot = x => H * y0 + Math.sin(x / W * 4 + t / 3100 + ph) * H * .03 + H * (.07 + .03 * Math.sin(x / W * 7 + t / 2100 + ph));
        c.moveTo(0, top(0)); for (let x = 12; x <= W + 12; x += 12) c.lineTo(x, top(x));
        for (let x = W + 12; x >= 0; x -= 12) c.lineTo(x, bot(x)); c.closePath(); c.fill();
      });
      c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      // globo: proiezione ortografica centrata su un punto che oscilla attorno all'Europa
      const R = Math.min(W * .44, H * .2), cx = W / 2, cy = H * .3 + 20;
      const l0 = rad(12 + 68 * Math.sin(t / 11000)), f0 = rad(36), sf0 = Math.sin(f0), cf0 = Math.cos(f0);
      const P = (f, l, rr = 1) => { const cf = Math.cos(f), sf = Math.sin(f), dl = l - l0, cd = Math.cos(dl); return [cx + R * rr * cf * Math.sin(dl), cy - R * rr * (cf0 * sf - sf0 * cf * cd), sf0 * sf + cf0 * cf * cd]; };
      const halo = c.createRadialGradient(cx, cy, R * .9, cx, cy, R * 1.18); halo.addColorStop(0, 'rgba(90,190,255,.32)'); halo.addColorStop(1, 'rgba(90,190,255,0)');
      c.fillStyle = halo; c.beginPath(); c.arc(cx, cy, R * 1.18, 0, 6.29); c.fill();
      const sea = c.createRadialGradient(cx - R * .35, cy - R * .4, R * .1, cx, cy, R); sea.addColorStop(0, '#16435f'); sea.addColorStop(1, '#061826');
      c.fillStyle = sea; c.beginPath(); c.arc(cx, cy, R, 0, 6.29); c.fill();
      const buckets = [[], [], []];
      for (let k = 0; k < N; k++) { const [x, y, z] = P(LAT[k], LON[k]); if (z > 0) buckets[z > .66 ? 2 : z > .33 ? 1 : 0].push(x, y); }
      buckets.forEach((b, k) => { c.fillStyle = `rgba(160,215,240,${.28 + k * .27})`; const s = 1.3 + k * .55; c.beginPath(); for (let j = 0; j < b.length; j += 2) c.rect(b[j] - s / 2, b[j + 1] - s / 2, s, s); c.fill(); });
      // rotte da Palermo: linea tenue e una scia luminosa che viaggia
      const vis = ([x, y, z], rr) => z > 0 || Math.hypot(x - cx, y - cy) > R * (rr > 1.01 ? 1 : 2);
      ARCS.forEach((A, k) => {
        const pts = A.map(([f, l, rr]) => { const p = P(f, l, rr); p.push(vis(p, rr)); return p; });
        c.lineWidth = 1.4; c.strokeStyle = 'rgba(255,160,110,.45)'; c.beginPath(); let on = false;
        pts.forEach(p => { if (p[3]) { on ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); on = true; } else on = false; }); c.stroke();
        const head = ((t / 3200) + k * .37) % 1, n = pts.length - 1;
        for (let j = 0; j < 12; j++) {
          const s = head - j * .018; if (s < 0) break;
          const p = pts[Math.round(s * n)]; if (!p[3]) continue;
          c.fillStyle = `rgba(255,${190 - j * 6},${120 - j * 6},${(1 - j / 12) * .95})`; c.beginPath(); c.arc(p[0], p[1], 2.6 - j * .15, 0, 6.29); c.fill();
        }
      });
      const mark = (ll, name, col, pulse) => {
        const p = P(rad(ll[0]), rad(ll[1])); if (p[2] <= 0) return;
        if (pulse) { const q = (t / 1600) % 1; c.strokeStyle = `rgba(255,255,255,${.6 * (1 - q)})`; c.lineWidth = 1.5; c.beginPath(); c.arc(p[0], p[1], 4 + q * 12, 0, 6.29); c.stroke(); }
        c.fillStyle = col; c.beginPath(); c.arc(p[0], p[1], 3.6, 0, 6.29); c.fill();
        c.font = '700 12px Montserrat, sans-serif'; c.fillStyle = 'rgba(255,255,255,.92)'; c.shadowColor = 'rgba(0,0,0,.8)'; c.shadowBlur = 4;
        c.fillText(name, p[0] + 7, p[1] - 6); c.shadowBlur = 0;
      };
      dests.forEach(d => mark(d.ll, d.n, '#ffffff', true));
      mark(PALERMO, 'Palermo', '#e4682b', false);
      if (calm) { cancelAnimationFrame(raf); }
    }
    raf = requestAnimationFrame(frame);
    stop = () => { dead = true; cancelAnimationFrame(raf); removeEventListener('resize', resize); };
  }

  window.hubSfondo = function (bg, trips, mode) {
    stop();
    bg.className = 'hubbg ' + mode; document.body.classList.toggle('hubglobo', mode === 'globo');
    if (mode === 'globo') {
      if (window.GLOBO_TERRE) return globo(bg, trips);
      const s = document.createElement('script'); s.src = 'globo-dati.js'; s.onload = () => globo(bg, trips); document.head.appendChild(s);
    } else trailer(bg);
  };
})();
