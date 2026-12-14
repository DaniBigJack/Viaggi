// Cartoline illustrate dei giorni, disegnate in SVG con la palette "Fiordo".
// ART.card(key) restituisce un <svg> 400×240. Sono illustrazioni, non foto.
(function () {
  let uid = 0;
  const C = { fjord: '#1c4a66', deep: '#123548', mid: '#2f6a8d', far: '#8fb3c8', mist: '#c9dbe5', ice: '#eaf3f7', or: '#e4682b', sand: '#f3d9b8', snow: '#f7fbfd', rock: '#3e5a6c', green: '#3f6b5c', wood: '#5a3a26' };
  function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

  // gradiente verticale con id univoco
  function grad(stops) {
    const id = 'g' + (++uid);
    return { id, def: `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>` };
  }
  // catena di montagne: [x, altezza, larghezza]; neve sopra una certa altezza
  function range(base, peaks, fill, snow) {
    return peaks.map(([x, h, w]) => {
      const top = base - h, l = x - w / 2, r = x + w / 2;
      let s = `<path d="M${l},${base} L${x - w * .12},${top + h * .1} Q${x},${top - 2} ${x + w * .1},${top + h * .08} L${r},${base}Z" fill="${fill}"/>`;
      if (snow && h > snow) {
        const d = h * .26;
        s += `<path d="M${x - w * .12 + 1},${top + h * .1} Q${x},${top - 2} ${x + w * .1},${top + h * .08} L${x + w * .1 + d * .35},${top + d} L${x + w * .03},${top + d * .7} L${x - w * .04},${top + d * 1.05} L${x - w * .12 - d * .2},${top + d * .8}Z" fill="${C.snow}" opacity=".92"/>`;
      }
      return s;
    }).join('');
  }
  function water(y, c1, c2, seed) {
    const g = grad([[0, c1], [1, c2]]), r = rng(seed);
    let lines = '';
    for (let i = 0; i < 14; i++) { const x = r() * 380, yy = y + 6 + r() * (240 - y - 8), w = 14 + r() * 40; lines += `<rect x="${x.toFixed(0)}" y="${yy.toFixed(0)}" width="${w.toFixed(0)}" height="1.6" rx=".8" fill="#fff" opacity="${(.12 + r() * .2).toFixed(2)}"/>`; }
    return { def: g.def, svg: `<rect x="0" y="${y}" width="400" height="${240 - y}" fill="url(#${g.id})"/>${lines}` };
  }
  function sky(stops) { const g = grad(stops); return { def: g.def, svg: `<rect width="400" height="240" fill="url(#${g.id})"/>` }; }
  function stars(n, seed, maxY) { const r = rng(seed); let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${(r() * 400).toFixed(0)}" cy="${(r() * maxY).toFixed(0)}" r="${(.5 + r() * 1.1).toFixed(1)}" fill="#fff" opacity="${(.4 + r() * .6).toFixed(2)}"/>`; return s; }
  function falls(x, y1, y2, w) { return `<path d="M${x},${y1} C${x + 2},${(y1 + y2) / 2} ${x - 2},${(y1 + y2) / 2} ${x + 1},${y2}" stroke="#fff" stroke-width="${w}" stroke-linecap="round" fill="none" opacity=".95"/><path d="M${x + w * .3},${y1 + 4} L${x + w * .3},${y2}" stroke="${C.mist}" stroke-width="${w * .35}" opacity=".7"/><ellipse cx="${x + 1}" cy="${y2 + 2}" rx="${w * 2.2}" ry="${w * .8}" fill="#fff" opacity=".55"/>`; }
  function sun(x, y, r, c, glow) { return `<circle cx="${x}" cy="${y}" r="${r * 2.2}" fill="${glow}" opacity=".35"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`; }
  function wrap(defs, body, label) { return `<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid slice"><defs>${defs.join('')}</defs>${body}</svg>`; }
  function birds(x, y) { return `<path d="M${x},${y} q4,-4 8,0 q4,-4 8,0 M${x + 22},${y - 8} q3,-3 6,0 q3,-3 6,0" stroke="${C.deep}" stroke-width="1.4" fill="none" opacity=".6"/>`; }

  const S = {
    arrivo() {
      const s = sky([[0, '#0f2a3d'], [.55, '#3c5f7d'], [1, '#f2a46f']]), w = water(196, '#24506b', '#10293a', 3);
      const lights = (() => { const r = rng(9); let o = ''; for (let i = 0; i < 40; i++) o += `<circle cx="${(20 + r() * 360).toFixed(0)}" cy="${(184 + r() * 10).toFixed(0)}" r="${(.8 + r()).toFixed(1)}" fill="#ffd58a" opacity="${(.6 + r() * .4).toFixed(2)}"/>`; return o; })();
      return wrap([s.def, w.def], s.svg + stars(40, 4, 90) +
        range(198, [[60, 40, 160], [180, 30, 180], [320, 46, 200]], '#2a4a62') + range(200, [[120, 18, 200], [300, 22, 220]], '#1b3a4f') +
        w.svg + lights +
        `<g transform="translate(250 70) rotate(12)"><path d="M0,0 L46,0 Q54,0 56,3 Q54,6 46,6 L0,6 Z" fill="#fff"/><path d="M20,3 L8,-14 L14,-14 L32,3Z M20,4 L10,18 L15,18 L30,4Z M2,3 L-4,-6 L1,-6 L7,3Z" fill="#fff"/></g>` +
        `<path d="M250,70 Q170,40 60,52" stroke="#fff" stroke-width="1" stroke-dasharray="3 4" fill="none" opacity=".5"/>`, 'Aereo in arrivo su Oslo al tramonto');
    },
    telemark() {
      const s = sky([[0, '#86b8d6'], [1, '#e8f2f6']]);
      const g = grad([[0, '#6f9a7c'], [1, '#3f6b5c']]);
      const church = `<g transform="translate(250 132)">
        <rect x="-4" y="70" width="88" height="34" fill="${C.wood}"/>
        <path d="M-14,72 L40,48 L94,72Z" fill="#3a2518"/><rect x="10" y="44" width="60" height="16" fill="${C.wood}"/>
        <path d="M2,46 L40,26 L78,46Z" fill="#3a2518"/><rect x="22" y="22" width="36" height="10" fill="${C.wood}"/>
        <path d="M14,24 L40,8 L66,24Z" fill="#3a2518"/><rect x="34" y="-6" width="12" height="16" fill="${C.wood}"/>
        <path d="M30,-4 L40,-40 L50,-4Z" fill="#3a2518"/>
        <path d="M-14,72 l-6,-8 M94,72 l6,-8 M2,46 l-5,-7 M78,46 l5,-7" stroke="#3a2518" stroke-width="3" stroke-linecap="round"/>
        <rect x="34" y="82" width="12" height="22" rx="6" fill="#2a1a10"/></g>`;
      return wrap([s.def, g.def], s.svg + sun(330, 46, 14, '#fff4d6', '#ffe9b0') + birds(70, 50) +
        range(170, [[150, 120, 260]], C.far, 70) + range(172, [[40, 50, 140], [330, 60, 180]], '#7c9fb3', 40) +
        `<path d="M0,190 Q120,160 240,182 T400,176 L400,240 L0,240Z" fill="url(#${g.id})"/>` + church +
        `<path d="M0,222 Q200,206 400,222 L400,240 L0,240Z" fill="#2f5a4a"/>`, 'Chiesa di legno e Gaustatoppen');
    },
    preikestolen() {
      const s = sky([[0, '#f6b98f'], [.6, '#fbe3c9'], [1, '#fdf1e2']]), w = water(206, '#2f6a8d', '#173a4e', 7);
      const cliffL = `<path d="M0,240 L0,96 L60,92 L96,100 L150,104 L176,112 L176,128 L150,132 L140,240Z" fill="#4a5f6d"/><path d="M96,100 L176,112 L176,128 L96,118Z" fill="#5f7686"/><path d="M176,112 L176,128 L168,240 L140,240 L150,132Z" fill="#33485a"/>`;
      return wrap([s.def, w.def], s.svg + sun(300, 70, 18, '#fff1d0', '#ffd7a1') +
        range(212, [[300, 120, 260], [390, 90, 160]], '#9cb3c2', 100) + range(214, [[250, 80, 240], [380, 100, 200]], '#6d8798') +
        w.svg + cliffL + `<circle cx="150" cy="99" r="2.6" fill="${C.or}"/><rect x="148.6" y="101" width="2.8" height="6" fill="${C.or}"/><circle cx="160" cy="101" r="2.4" fill="${C.deep}"/><rect x="158.8" y="103" width="2.4" height="6" fill="${C.deep}"/>` +
        `<path d="M200,226 l40,0" stroke="#fff" stroke-width="1" opacity=".5"/>`, 'Il Preikestolen sopra il Lysefjord');
    },
    ryfylke() {
      const s = sky([[0, '#9cc6df'], [1, '#e4f0f5']]);
      return wrap([s.def], s.svg + birds(300, 40) +
        range(200, [[90, 150, 240], [290, 170, 280]], '#5d7c8f', 120) +
        `<path d="M120,60 L160,58 L190,200 L110,200Z" fill="#4c6a7c"/>` + falls(140, 70, 196, 7) + falls(162, 66, 196, 6) +
        `<path d="M0,196 L400,196 L400,240 L0,240Z" fill="#3e5a4f"/>` +
        `<path d="M96,214 Q150,180 204,214 L204,226 L96,226Z" fill="#8a8f93"/><path d="M112,226 Q150,196 188,226Z" fill="#3e5a4f"/><path d="M60,214 L240,214" stroke="#6e7378" stroke-width="3"/>` +
        `<path d="M0,232 L400,226" stroke="#d9d2c4" stroke-width="5" opacity=".6"/>`, 'Låtefossen, la doppia cascata');
    },
    hardanger() {
      const s = sky([[0, '#8dbcd8'], [1, '#eaf3f7']]), w = water(170, '#4f8aa8', '#1f4d66', 11);
      const r = rng(5); let bl = ''; for (let i = 0; i < 70; i++) bl += `<circle cx="${(r() * 400).toFixed(0)}" cy="${(212 + r() * 28).toFixed(0)}" r="${(1.4 + r() * 2.4).toFixed(1)}" fill="${r() > .5 ? '#fbd3df' : '#fff'}" opacity=".95"/>`;
      return wrap([s.def, w.def], s.svg + sun(70, 48, 12, '#fff6dc', '#fff0c0') +
        range(172, [[50, 110, 200], [370, 120, 220]], '#6f8fa3', 80) + range(174, [[200, 60, 300]], C.far, 90) +
        w.svg + `<rect x="92" y="88" width="6" height="96" fill="#cfd8de"/><rect x="302" y="88" width="6" height="96" fill="#cfd8de"/>` +
        `<path d="M20,150 Q95,88 95,88 Q200,160 305,88 Q380,140 380,150" stroke="#e8eef2" stroke-width="2" fill="none"/>` +
        `<path d="M0,150 L400,150" stroke="#e8eef2" stroke-width="5"/>` +
        Array.from({ length: 20 }, (_, i) => { const x = 105 + i * 10; const y = 88 + Math.pow((x - 200) / 105, 2) * 60; return `<path d="M${x},${y.toFixed(1)} L${x},150" stroke="#e8eef2" stroke-width=".8"/>`; }).join('') +
        `<path d="M0,214 Q100,200 200,212 T400,206 L400,240 L0,240Z" fill="#4a7a5c"/>` + bl, 'Il ponte di Hardanger e i ciliegi in fiore');
    },
    naeroy() {
      const s = sky([[0, '#a9cbe0'], [1, '#eef5f8']]), w = water(168, '#3c7896', '#163d52', 13);
      return wrap([s.def, w.def], s.svg +
        range(170, [[200, 60, 160]], C.far, 50) +
        `<path d="M0,240 L0,20 L60,30 L120,90 L170,150 L180,170 L150,240Z" fill="#3f5f52"/><path d="M400,240 L400,10 L330,40 L270,100 L228,150 L220,170 L250,240Z" fill="#355447"/>` +
        `<path d="M0,20 L60,30 L72,44 L20,40Z M400,10 L330,40 L320,52 L390,30Z" fill="${C.snow}" opacity=".85"/>` +
        falls(300, 60, 160, 3) + w.svg +
        `<g transform="translate(176 196)"><path d="M0,0 L48,0 L42,10 L6,10Z" fill="#fff"/><rect x="12" y="-10" width="22" height="10" fill="${C.fjord}"/><rect x="16" y="-8" width="5" height="4" fill="#bfe0f0"/><rect x="25" y="-8" width="5" height="4" fill="#bfe0f0"/></g>` +
        `<path d="M170,208 Q120,214 60,226 M226,208 Q280,214 340,226" stroke="#fff" stroke-width="1.4" fill="none" opacity=".6"/>`, 'Battello nello stretto Nærøyfjord');
    },
    ghiacciai() {
      const s = sky([[0, '#9ccbe2'], [1, '#eef6fa']]), g = grad([[0, '#ffffff'], [.5, '#cfeaf5'], [1, '#7cc4df']]), w = water(196, '#5fb3c9', '#2a7b94', 17);
      return wrap([s.def, g.def, w.def], s.svg +
        range(150, [[70, 100, 200], [330, 110, 220]], '#7d9aad', 60) +
        `<path d="M110,40 Q200,20 290,40 L262,120 Q236,170 226,196 L174,196 Q164,170 138,120Z" fill="url(#${g.id})"/>` +
        `<path d="M168,90 Q200,110 232,90 M160,120 Q200,140 240,120 M168,150 Q200,166 232,150" stroke="#8fcde4" stroke-width="2" fill="none"/>` +
        `<path d="M0,240 L0,130 L60,120 L140,140 L176,198 L150,240Z" fill="${C.rock}"/><path d="M400,240 L400,120 L330,124 L262,140 L224,198 L250,240Z" fill="#344e5f"/>` +
        w.svg + `<path d="M150,214 l14,-6 l10,6Z M230,222 l10,-5 l8,5Z" fill="#fff" opacity=".9"/>`, 'Lingua di ghiacciaio sul lago');
    },
    geiranger() {
      const s = sky([[0, '#94c2dc'], [1, '#e9f3f7']]), w = water(180, '#2f7593', '#123a50', 19);
      let sis = ''; for (let i = 0; i < 7; i++) sis += falls(110 + i * 14, 70 + (i % 3) * 6, 176, 2.4);
      return wrap([s.def, w.def], s.svg + birds(300, 46) +
        range(182, [[60, 130, 220], [340, 140, 240]], '#56778b', 100) +
        `<path d="M70,182 L90,60 L230,58 L250,182Z" fill="#4a6b5e"/>` + sis + w.svg +
        `<g transform="translate(270 200)"><path d="M0,0 L70,0 L62,12 L8,12Z" fill="#fff"/><rect x="10" y="-12" width="44" height="12" fill="#fff"/><rect x="18" y="-20" width="28" height="8" fill="#fff"/><rect x="34" y="-28" width="6" height="8" fill="${C.or}"/></g>`, 'Le Sette Sorelle sul Geirangerfjord');
    },
    trollstigen() {
      const s = sky([[0, '#8cb9d3'], [1, '#e6f0f4']]);
      let road = 'M40,232 L150,214', y = 214, left = true;
      for (let i = 0; i < 10; i++) {
        const xl = 150 + i * 5, xr = 262 - i * 5, ny = y - 15 + i * .4;
        if (left) road += ` Q${xl - 16},${y - 7} ${xl},${ny} L${xr},${ny - 2}`;
        else road += ` Q${xr + 16},${y - 8} ${xr},${ny} L${xl},${ny - 2}`;
        y = ny - 2; left = !left;
      }
      return wrap([s.def], s.svg + birds(320, 40) +
        range(200, [[80, 170, 200], [320, 180, 220]], '#4e6d7d', 120) +
        `<path d="M30,240 L90,46 Q200,30 310,44 L380,240Z" fill="#46655a"/>` +
        `<path d="${road}" stroke="#d9d2c4" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="${road}" stroke="#f4efe6" stroke-width="1" stroke-dasharray="3 4" fill="none"/>` +
        falls(206, 40, 226, 6) + `<path d="M196,150 Q206,142 216,150" stroke="#8a8f93" stroke-width="5" fill="none"/>` +
        `<rect x="176" y="176" width="11" height="6" rx="2" fill="${C.or}"/>` +
        `<path d="M0,226 L400,226 L400,240 L0,240Z" fill="#355447"/>`, 'I tornanti della Trollstigen');
    },
    dovre() {
      const s = sky([[0, '#a7c8db'], [1, '#eef4f6']]), g = grad([[0, '#9a9c74'], [1, '#6e7a55']]);
      const ox = `<g transform="translate(150 150)">
        <path d="M0,40 Q-6,10 20,4 Q50,-8 84,6 Q106,14 108,34 L112,52 Q96,60 84,52 L80,66 L72,66 L70,52 L32,54 L30,68 L22,68 L20,54 Q4,56 0,40Z" fill="#3b2c22"/>
        <path d="M2,40 Q10,58 26,60 L82,58 Q100,58 108,48" stroke="#2a1f18" stroke-width="7" fill="none"/>
        <path d="M84,10 Q100,6 106,18 Q100,14 92,16" fill="#e8dcc4"/><circle cx="100" cy="26" r="1.8" fill="#111"/></g>`;
      return wrap([s.def, g.def], s.svg + sun(320, 50, 12, '#fff8e2', '#fff2c6') +
        range(170, [[260, 110, 300]], '#c4d6e0', 40) + range(176, [[90, 60, 240], [380, 50, 200]], '#8da3ae', 40) +
        `<path d="M0,180 Q200,168 400,182 L400,240 L0,240Z" fill="url(#${g.id})"/>` + ox +
        `<path d="M0,226 Q200,214 400,228 L400,240 L0,240Z" fill="#5f6b4a"/>`, 'Bue muschiato sul Dovrefjell');
    },
    rientro() {
      const s = sky([[0, '#2b5675'], [.6, '#e48a5a'], [1, '#f7c99c']]);
      return wrap([s.def], s.svg + sun(200, 180, 30, '#ffe0b0', '#ffc78a') +
        range(200, [[60, 40, 200], [340, 34, 220]], '#5a4a5a') + `<rect y="198" width="400" height="42" fill="#2a2a3a"/>` +
        `<path d="M0,222 L400,222" stroke="#f4efe6" stroke-width="2" stroke-dasharray="14 10" opacity=".7"/>` +
        `<g transform="translate(110 120) rotate(-14)"><path d="M0,0 L70,0 Q82,0 84,4 Q82,8 70,8 L0,8 Z" fill="#fff"/><path d="M30,4 L14,-20 L22,-20 L48,4Z M30,6 L16,28 L24,28 L46,6Z M4,4 L-4,-10 L2,-10 L10,4Z" fill="#fff"/></g>`, 'Aereo che decolla al tramonto');
    },
    benvenuto() {
      const s = sky([[0, '#0d2233'], [1, '#1c4a66']]), a = grad([[0, '#7c5cc4'], [.5, '#3fd1a0'], [1, '#3fd1a0']]);
      return wrap([s.def, a.def], s.svg + stars(70, 21, 160) +
        `<path d="M-20,90 Q80,20 200,60 T420,30 L420,70 Q300,90 200,100 T-20,130Z" fill="url(#${a.id})" opacity=".55"/><path d="M-20,110 Q120,60 240,96 T420,70" stroke="#9ff0d0" stroke-width="2" fill="none" opacity=".5"/>` +
        range(200, [[80, 90, 200], [230, 120, 240], [360, 80, 200]], '#2d5873', 70) + `<rect y="196" width="400" height="44" fill="#a9c6d6"/><path d="M0,206 Q200,196 400,208 L400,240 L0,240Z" fill="#c9dbe5"/>`, 'Aurora boreale sulle montagne');
    }
  };
  window.ART = { card: k => (S[k] || S.benvenuto)(), keys: Object.keys(S) };
})();
