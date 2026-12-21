// Mappamondo interattivo: puntini delle terre emerse, rotte ad arco dalla città scelta alle mete.
// window.Globe(canvas, { dests:[{key,name,ll,sub}], onPick(key) }) → { setFrom(ll), focus(key), spinTo(key, cb) }
(function () {
  const R2D = 180 / Math.PI, D2R = Math.PI / 180;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.Globe = function (cv, opt) {
    const ctx = cv.getContext('2d');
    const T = window.GLOBO_TERRE || [], N = T.length / 2;
    const LAT = new Float32Array(N), LON = new Float32Array(N);
    for (let k = 0; k < N; k++) { LAT[k] = T[2 * k] / 10 * D2R; LON[k] = T[2 * k + 1] / 10 * D2R; }
    let W = 0, H = 0, dpr = 1, R = 0, cx = 0, cy = 0;
    let lon0 = 6 * D2R, lat0 = 46 * D2R;            // centro della vista: Europa
    let from = [38.12, 13.36], hover = null, sel = null;
    let drag = null, idle = 0, anim = null, t0 = performance.now(), visible = true;
    const dests = opt.dests;

    function size() {
      const r = cv.getBoundingClientRect(); dpr = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      R = Math.min(W, H) * 0.47; cx = W / 2; cy = H / 2;
    }
    // proiezione ortografica di un punto (lat, lon in radianti) a distanza r dal centro (1 = superficie)
    function proj(la, lo, r = 1) {
      const cl = Math.cos(la), dl = lo - lon0;
      const x = cl * Math.sin(dl), y = Math.cos(lat0) * Math.sin(la) - Math.sin(lat0) * cl * Math.cos(dl);
      const z = Math.sin(lat0) * Math.sin(la) + Math.cos(lat0) * cl * Math.cos(dl);
      return [cx + R * r * x, cy - R * r * y, z, r * r * (x * x + y * y)];
    }
    const vec = (la, lo) => [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)];
    function arc(a, b, n = 64) {   // a, b in gradi [lat, lon]: punti sull'arco sollevato
      const A = vec(a[0] * D2R, a[1] * D2R), B = vec(b[0] * D2R, b[1] * D2R);
      const om = Math.acos(Math.max(-1, Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2]))), so = Math.sin(om) || 1, pts = [];
      for (let i = 0; i <= n; i++) {
        const t = i / n, s1 = Math.sin((1 - t) * om) / so, s2 = Math.sin(t * om) / so;
        const v = [A[0] * s1 + B[0] * s2, A[1] * s1 + B[1] * s2, A[2] * s1 + B[2] * s2];
        const la = Math.asin(Math.max(-1, Math.min(1, v[2]))), lo = Math.atan2(v[1], v[0]);
        pts.push(proj(la, lo, 1 + Math.sin(Math.PI * t) * om * 0.32));
      }
      return pts;
    }
    const visPt = p => p[2] > 0 || p[3] > 1;
    const km = (a, b) => { const A = vec(a[0] * D2R, a[1] * D2R), B = vec(b[0] * D2R, b[1] * D2R); return Math.round(6371 * Math.acos(Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2]))); };

    function draw(now) {
      const t = (now - t0) / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      // alone e disco del globo
      let g = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.35);
      g.addColorStop(0, 'rgba(95,211,165,0.18)'); g.addColorStop(1, 'rgba(95,211,165,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.35, 0, 7); ctx.fill();
      g = ctx.createRadialGradient(cx - R * .35, cy - R * .4, R * .1, cx, cy, R);
      g.addColorStop(0, '#1d4a63'); g.addColorStop(1, '#0c2230');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
      // terre
      const ds = Math.max(1.1, R / 210);
      for (let k = 0; k < N; k++) {
        const p = proj(LAT[k], LON[k]); if (p[2] <= 0) continue;
        ctx.fillStyle = `rgba(207,228,238,${(0.22 + p[2] * 0.6).toFixed(2)})`;
        ctx.fillRect(p[0] - ds / 2, p[1] - ds / 2, ds, ds);
      }
      // bordo
      ctx.strokeStyle = 'rgba(127,179,209,0.35)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke();
      // rotte
      const fp = proj(from[0] * D2R, from[1] * D2R);
      dests.forEach((d, i) => {
        const pts = arc(from, d.ll), on = sel === d.key || hover === d.key;
        ctx.lineWidth = on ? 2.6 : 1.6; ctx.lineCap = 'round';
        ctx.strokeStyle = on ? 'rgba(243,154,104,0.95)' : 'rgba(243,154,104,0.45)';
        ctx.beginPath(); let pen = false;
        pts.forEach(p => { if (visPt(p)) { pen ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); pen = true; } else pen = false; });
        ctx.stroke();
        // la cometa che viaggia lungo la rotta
        const ph = calm ? 1 : ((t * 0.35 + i * 0.23) % 1.3) / 1.0;
        if (ph <= 1) {
          const j = Math.floor(ph * (pts.length - 1)), p = pts[j];
          if (visPt(p)) { const gg = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], 9); gg.addColorStop(0, 'rgba(255,240,220,1)'); gg.addColorStop(1, 'rgba(243,154,104,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(p[0], p[1], 9, 0, 7); ctx.fill(); }
        }
      });
      // città di partenza
      if (fp[2] > 0) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(fp[0], fp[1], 4, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.arc(fp[0], fp[1], 8, 0, 7); ctx.stroke(); }
      // mete
      ctx.font = '800 13px Montserrat, sans-serif'; ctx.textBaseline = 'middle';
      dests.forEach(d => {
        const p = proj(d.ll[0] * D2R, d.ll[1] * D2R); d._p = p; if (p[2] <= 0.02) return;
        const on = sel === d.key || hover === d.key, pr = calm ? 0 : (t * 0.8 + d.ll[1] / 50) % 1;
        ctx.strokeStyle = `rgba(95,211,165,${(1 - pr) * 0.8})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p[0], p[1], 6 + pr * 16, 0, 7); ctx.stroke();
        ctx.fillStyle = on ? '#e4682b' : '#5fd3a5'; ctx.beginPath(); ctx.arc(p[0], p[1], on ? 7 : 5.5, 0, 7); ctx.fill();
        ctx.strokeStyle = '#0b1820'; ctx.lineWidth = 2; ctx.stroke();
        const tx = d.name, tw = ctx.measureText(tx).width, lx = d.left ? p[0] - 12 - tw : p[0] + 12, ly = d.left ? p[1] + 14 : p[1] - 14;
        ctx.fillStyle = on ? 'rgba(228,104,43,.95)' : 'rgba(11,24,32,.8)';
        ctx.beginPath(); ctx.roundRect ? ctx.roundRect(lx - 7, ly - 11, tw + 14, 22, 11) : ctx.rect(lx - 7, ly - 11, tw + 14, 22); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.fillText(tx, lx, ly + 1);
      });
    }

    function frame(now) {
      if (anim) {
        const k = Math.min(1, (now - anim.s) / anim.d), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        lon0 = anim.a[0] + (anim.b[0] - anim.a[0]) * e; lat0 = anim.a[1] + (anim.b[1] - anim.a[1]) * e;
        if (k >= 1) { const cb = anim.cb; anim = null; cb && cb(); }
      } else if (!drag && !calm && now - idle > 2500) {
        lon0 += 0.0009;            // deriva lenta verso est
        if (lon0 > 75 * D2R) lon0 -= 2 * Math.PI;
      }
      draw(now);
      raf = visible ? requestAnimationFrame(frame) : 0;
    }
    let raf = 0;
    const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(frame); });
    io.observe(cv);

    function pick(x, y) {
      let best = null, bd = 22 * 22;
      dests.forEach(d => { const p = d._p; if (!p || p[2] <= 0.02) return; const dd = (p[0] - x) ** 2 + (p[1] - y) ** 2; if (dd < bd) { bd = dd; best = d; } });
      return best;
    }
    const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.addEventListener('pointerdown', e => { const [x, y] = pos(e); drag = { x, y, lon: lon0, lat: lat0, moved: false, id: e.pointerId }; anim = null; });
    addEventListener('pointermove', e => {
      if (!drag) { if (e.target === cv) { const [x, y] = pos(e); const d = pick(x, y); hover = d ? d.key : null; cv.style.cursor = d ? 'pointer' : ''; } return; }
      const [x, y] = pos(e), dx = x - drag.x, dy = y - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) { drag.moved = true; cv.classList.add('drag'); opt.onDrag && opt.onDrag(); }
      if (drag.moved) { lon0 = drag.lon - dx / R; lat0 = Math.max(-1.2, Math.min(1.35, drag.lat + dy / R)); }
    });
    addEventListener('pointerup', e => {
      if (!drag) return; const d0 = drag; drag = null; idle = performance.now(); cv.classList.remove('drag');
      if (!d0.moved && e.target === cv) { const [x, y] = pos(e); const d = pick(x, y); if (d) opt.onPick && opt.onPick(d.key); }
    });
    addEventListener('pointercancel', () => { drag = null; cv.classList.remove('drag'); });
    // sul telefono il trascinamento orizzontale gira il globo, quello verticale fa scorrere la pagina
    cv.addEventListener('touchmove', e => { if (drag && drag.moved) e.preventDefault(); }, { passive: false });
    new ResizeObserver(size).observe(cv); size();

    const api = {
      setFrom(ll) { from = ll; },
      select(key) { sel = key; },
      km: ll => km(from, ll),
      spinTo(key, cb, dur = 1400) {
        const d = dests.find(x => x.key === key); if (!d) return;
        sel = key; idle = performance.now() + 4000;
        let tl = d.ll[1] * D2R - 6 * D2R; while (tl - lon0 > Math.PI) tl -= 2 * Math.PI; while (lon0 - tl > Math.PI) tl += 2 * Math.PI;
        anim = { s: performance.now(), d: calm ? 1 : dur, a: [lon0, lat0], b: [tl, Math.min(1.2, d.ll[0] * D2R - 8 * D2R)], cb };
      },
      spinWild(key, cb) {   // "Portami via!": un giro e mezzo, poi la meta
        const d = dests.find(x => x.key === key); if (!d) return;
        sel = null; let tl = d.ll[1] * D2R - 6 * D2R; while (tl < lon0 + 2.5 * Math.PI) tl += 2 * Math.PI;
        anim = { s: performance.now(), d: calm ? 1 : 2600, a: [lon0, lat0], b: [tl, d.ll[0] * D2R - 8 * D2R], cb: () => { sel = key; lon0 = ((lon0 + Math.PI) % (2 * Math.PI)) - Math.PI; cb && cb(); } };
        idle = performance.now() + 6000;
      }
    };
    return api;
  };
})();
