// ————————————————————————————————————————————————————————————
// ESPERIMENTI · solo nella copia di prova (anteprima/)
//  1. Sfondi da provare (Info → Aspetto → Sfondo): Semplice, Foto, Cielo, Disegno, Diario
//  2. Il Libro delle saghe: un libro vero sul tavolo, con copertina che si apre e si chiude,
//     pagine che si girano e i titoli incisi "come rune", ma in italiano
// Tutto sta in questo file e in esperimenti.css (più il font in fonts/): per toglierli basta non caricarli.
// ————————————————————————————————————————————————————————————
(function () {
  const T = window.TRIP, V = window.VIAGGIO || { id: T.id, dir: '.' };
  const TID = V.id, DIR = V.dir || '.', SC = T.scopri || [];
  const REG = /^is/.test(TID) ? 'is' : /^hr/.test(TID) ? 'hr' : 'no';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const lsG = (k, d) => { try { const v = localStorage.getItem('esp:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const lsS = (k, v) => { try { localStorage.setItem('esp:' + k, JSON.stringify(v)); } catch (e) {} };
  const img = k => DIR + '/img/' + k + '.jpg';
  const ROMAN = n => [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].reduce((s, [v, r]) => { while (n >= v) { s += r; n -= v; } return s; }, '');
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const svgURL = s => 'url("data:image/svg+xml,' + encodeURIComponent(s) + '")';
  const root = document.documentElement;

  // ——— lettere "incise come rune": l'alfabeto italiano disegnato solo con tratti dritti ———
  // Ogni lettera: [larghezza, tratti] su una griglia alta 10. Si legge in italiano, ma ha l'aria di una pietra runica.
  const GL = {
    A: [6, 'M0 10L3 0L6 10M1.1 6.6L4.9 4.8'], B: [5, 'M0 0V10M0 0L5 2.5L0 5L5 7.5L0 10'], C: [5, 'M5 .6L.4 3.6V6.4L5 9.4'],
    D: [5.2, 'M0 0V10M0 0L5.2 3.2V6.8L0 10'], E: [4.8, 'M4.8 .7L0 0V10L4.8 9.3M0 5.2L3.9 4.3'], F: [4.8, 'M0 10V0L4.8 1.3M0 4.6L4 5.6'],
    G: [5.8, 'M5.4 1.4L3 0L0 3V7L3 10L5.8 8.4V5.4H3.2'], H: [5.2, 'M0 0V10M5.2 0V10M0 6.4L5.2 3.8'], I: [1.4, 'M.7 0V10'],
    J: [4.2, 'M3.8 0V7.6L2 10L0 8.6'], K: [5, 'M0 0V10M5 0L.4 5L5 10'], L: [4.4, 'M0 0V10L4.4 8.8'],
    M: [6.6, 'M0 10V0L3.3 5.4L6.6 0V10'], N: [5.4, 'M0 10V0L5.4 10V0'], O: [5.8, 'M2.9 0L5.8 3V7L2.9 10L0 7V3Z'],
    P: [5, 'M0 10V0L5 2.6L0 5.2'], Q: [5.8, 'M2.9 0L5.8 3V7L2.9 10L0 7V3ZM3.4 7.2L6.4 10.6'], R: [5, 'M0 10V0L5 2.5L.2 5L5 10'],
    S: [5, 'M5 .6L.2 3.2L4.8 6.8L0 9.4'], T: [5.8, 'M0 1.3L2.9 0L5.8 1.3M2.9 0V10'], U: [5.2, 'M0 0V7.8L2.6 10L5.2 7.8V0'],
    V: [5.8, 'M0 0L2.9 10L5.8 0'], W: [8, 'M0 0L2 10L4 3.6L6 10L8 0'], X: [5.2, 'M0 0L5.2 10M5.2 0L0 10'],
    Y: [5.8, 'M0 0L2.9 5L5.8 0M2.9 5V10'], Z: [5.2, 'M0 .4H5.2L0 9.6H5.2'], 'Þ': [4.8, 'M0 0V10M0 2.2L4.6 4.4L0 6.8'],
    0: [5.2, 'M2.6 0L5.2 3V7L2.6 10L0 7V3Z'], 1: [3, 'M0 2.4L2.2 0V10'], 2: [5, 'M0 1.8L2.6 0L5 2L0 10H5'], 3: [5, 'M0 .6L5 1.8L1.6 5L5 7.8L0 9.6'],
    4: [5.4, 'M4 10V0L0 7H5.4'], 5: [5, 'M5 0H.6L0 4.6L5 5.8L4.2 9.2L0 10'], 6: [5, 'M4.4 0L0 6L2.4 10L5 7.8L2.6 5L.6 6.4'],
    7: [5, 'M0 0H5L1.6 10'], 8: [5, 'M2.5 0L5 2.4L0 7.6L2.5 10L5 7.6L0 2.4Z'], 9: [5, 'M.6 10L5 4L2.6 0L0 2.2L2.4 5L4.4 3.6'],
    '.': [1.4, 'M.7 9.3V10'], ',': [1.6, 'M1.1 8.8L.3 10.9'], "'": [1.6, 'M1.1 0L.4 2.6'], '’': [1.6, 'M1.1 0L.4 2.6'], '-': [3.4, 'M.4 5.6L3 4.6'], '–': [4.4, 'M.4 5.6L4 4.6'],
    ':': [1.4, 'M.7 3V3.7M.7 9.3V10'], '!': [1.4, 'M.7 0V7M.7 9.3V10'], '?': [5, 'M0 1.8L2.6 0L5 2L2.6 5V7M2.6 9.3V10'],
    '«': [4.4, 'M2.2 3L0 5L2.2 7M4.4 3L2.2 5L4.4 7'], '»': [4.4, 'M0 3L2.2 5L0 7M2.2 3L4.4 5L2.2 7'], '(': [2.4, 'M2.2 0L0 3V7L2.2 10'], ')': [2.4, 'M.2 0L2.4 3V7L.2 10'], '&': [5.4, 'M5.4 10L.6 3.4L2.6 0L4.4 2L0 7.4L2.4 10L5 7']
  };
  const MARKS = { '\u0301': c => `M${c - .5} -1.3L${c + 1.1} -3.4`, '\u0300': c => `M${c - 1.1} -3.4L${c + .5} -1.3`, '\u0308': c => `M${c - 1.4} -2.4v.3M${c + 1.4} -2.4v.3`,
    '\u030a': c => `M${c} -1.2L${c + 1.1} -2.3L${c} -3.4L${c - 1.1} -2.3Z`, '\u030c': c => `M${c - 1.4} -3.4L${c} -1.6L${c + 1.4} -3.4`, '\u0302': c => `M${c - 1.4} -1.6L${c} -3.4L${c + 1.4} -1.6`, '\u0303': c => `M${c - 1.6} -2L${c - .4} -3L${c + .4} -2L${c + 1.6} -3` };
  function glyph(ch) {
    if (ch === 'Ø' || ch === 'ø') { const [w, d] = GL.O; return [w, d + 'M.2 10.6L5.6 -.6']; }
    if (/[ĐđÐð]/.test(ch)) { const [w, d] = GL.D; return [w, d + 'M-.9 5H2.2']; }
    if (ch === 'Æ' || ch === 'æ') return [9.4, 'M0 10L3 0H9.4M3 0V10H9.4M3 5H8M1 6.4H3'];
    if (ch === 'þ') return GL['Þ'];
    const n = ch.normalize('NFD'), base = n[0].toUpperCase(), g = GL[base];
    if (!g) return null;
    let [w, d] = g;
    for (const m of n.slice(1)) if (MARKS[m]) d += MARKS[m](w / 2);
    return [w, d];
  }
  // Scrive un testo "inciso": SVG con le parole che vanno a capo entro la larghezza data (px)
  function carve(text, { w = 320, size = 28, color = '#3a2414', hi = null, sw = 1.15, cls = '' } = {}) {
    const LS = 1.5, WS = 3.6, LH = 16, sc = size / 10, maxU = w / sc;
    const words = String(text).split(/\s+/).filter(Boolean).map(wd => {
      let x = 0; const gs = [];
      for (const ch of wd) { const g = glyph(ch); if (!g) continue; gs.push([x, g[1]]); x += g[0] + LS; }
      return { gs, w: Math.max(0, x - LS) };
    });
    const lines = [[]]; let lw = 0;
    for (const wd of words) {
      const add = (lines[lines.length - 1].length ? WS : 0) + wd.w;
      if (lines[lines.length - 1].length && lw + add > maxU) { lines.push([wd]); lw = wd.w; } else { lines[lines.length - 1].push(wd); lw += add; }
    }
    const widths = lines.map(l => l.reduce((s, wd, i) => s + wd.w + (i ? WS : 0), 0)), W = Math.max(1, ...widths);
    let out = '';
    lines.forEach((l, li) => {
      let x = (W - widths[li]) / 2; const y = li * LH;
      l.forEach(wd => { wd.gs.forEach(([gx, d]) => { out += `<path transform="translate(${(x + gx).toFixed(2)} ${y})" d="${d}"/>`; }); x += wd.w + WS; });
    });
    const H = (lines.length - 1) * LH + 10;
    const grp = (c, dx, dy) => `<g fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="miter"${dx ? ` transform="translate(${dx} ${dy})"` : ''}>${out}</g>`;
    return `<svg class="carve ${cls}" viewBox="-1 -4.5 ${(W + 2).toFixed(2)} ${(H + 6).toFixed(2)}" style="width:min(100%,${Math.round((W + 2) * sc)}px)" role="img" aria-label="${esc(text)}">${hi ? grp(hi, .28, .34) : ''}${grp(color)}</svg>`;
  }

  // ——— i testi del libro, per luogo (chiave = la k di trip.scopri; valgono per tutti i viaggi che passano di lì) ———
  // t: titolo del capitolo · s: la storia · f: "Lo sapevi?" · w: avviso
  // ATTENZIONE: testi scritti per l'esperimento, da rileggere prima di pubblicarli.
  const SAGA = {
    // Norvegia
    heddal: { t: 'Il troll che costruì la chiesa', s: "La leggenda racconta che il contadino Raud, per costruire la chiesa, fece un patto con un troll: in tre giorni la chiesa sarebbe stata pronta, ma in cambio il troll avrebbe preso il sole e la luna, oppure il cuore di Raud. A meno che Raud non indovinasse il suo nome. L'ultimo giorno, camminando disperato nel bosco, Raud sentì la moglie del troll cantare una ninna nanna al figlio, e nella canzone c'era il nome del padre: Finn. Raud lo gridò, e il troll sparì per sempre.", f: "Le chiese di legno si chiamano stavkirker per i grandi pali portanti, gli «stav». Nel Medioevo in Norvegia ne furono costruite più di mille: oggi ne restano 28." },
    gausta: { t: 'Il treno segreto nella montagna', s: "Dentro il Gaustatoppen corre una ferrovia che per decenni nessuno poteva vedere. La costruì la NATO negli anni Cinquanta, per portare uomini e materiali alle antenne militari sulla vetta, a 1.883 metri. Oggi la Gaustabanen porta i visitatori su per un tunnel scavato nel cuore della roccia, fin quasi in cima.", f: "Ai piedi della montagna c'è Rjukan. Nel 1943, nella centrale di Vemork, un commando norvegese sabotò la produzione di acqua pesante che serviva al programma nucleare nazista: è la storia degli «eroi di Telemark»." },
    preik: { t: 'Il pulpito scolpito dal ghiaccio', s: "Circa diecimila anni fa, alla fine dell'era glaciale, l'acqua gelava nelle fessure della roccia e la spaccava, blocco dopo blocco. I ghiacciai si portarono via i pezzi e lasciarono un terrazzo quasi piatto, sospeso a 604 metri sopra il Lysefjord.", f: "Nel 2018 il Pulpito è comparso nel gran finale di Mission: Impossible – Fallout, dove faceva finta di essere in Kashmir." },
    late: { t: 'Le sorelle gemelle', s: "Låtefossen scende dalla montagna in due getti separati che si riuniscono proprio davanti alla strada, dopo un salto di 165 metri. Poi l'acqua passa sotto un vecchio ponte di pietra a sei archi: per questo è una delle cascate più fotografate della Norvegia, e la si vede senza nemmeno scendere dall'auto.", f: "Il nome viene probabilmente da «låt», suono: la cascata che si fa sentire." },
    steins: { t: 'Dietro il velo', s: "A Steinsdalsfossen il sentiero passa dietro la cascata: si cammina in una specie di grotta d'acqua, con il fiume che cade davanti agli occhi. È a due passi da Norheimsund, sulle rive del fiordo di Hardanger.", f: "L'Hardanger è la terra del violino hardingfele: oltre alle quattro corde normali ne ha altre quattro o cinque sotto, che vibrano da sole e danno alla musica popolare norvegese quel suono «incantato»." },
    hbridge: { t: 'Il ponte che vola sul fiordo', s: "Aperto nel 2013, il ponte di Hardanger ha una campata di 1.310 metri: è il ponte sospeso più lungo della Norvegia. Le sue torri sono alte circa 200 metri e da entrambe le parti la strada si infila subito in galleria, dritta dentro la montagna.", f: "Prima del ponte, per passare da una sponda all'altra si prendeva il traghetto. In Norvegia ancora oggi decine di traghetti fanno parte delle strade nazionali, come se fossero ponti galleggianti." },
    voring: { t: 'Il fiume che precipita', s: "Il fiume Bjoreio arriva dall'altopiano dell'Hardangervidda e si getta nella gola di Måbødalen con un salto di circa 180 metri, di cui più di 160 in caduta libera. Terrazze e passerelle permettono di affacciarsi sopra il vuoto.", f: "L'Hardangervidda, sopra la cascata, è il più grande altopiano d'Europa e ospita il branco di renne selvatiche più numeroso del continente." },
    naeroy: { t: 'Il fiordo stretto', s: "Nel 2005 il Nærøyfjord è entrato nel Patrimonio dell'UNESCO insieme al Geirangerfjord. È lungo circa 17 chilometri e nel punto più stretto le pareti distano solo 250 metri: dal battello sembra di navigare dentro una gola.", f: "Secondo una delle ipotesi, il nome ricorda Njord, il dio norreno del mare e dei venti, protettore dei marinai." },
    stega: { t: 'Il trampolino sul vuoto', s: "Stegastein è una piattaforma di legno e acciaio che sporge per circa 30 metri dalla montagna, a 650 metri sopra l'Aurlandsfjord. Finisce con una lastra di vetro: sotto, solo aria e fiordo.", f: "Sotto queste montagne passa il tunnel stradale più lungo del mondo, il Lærdalstunnelen: 24,5 chilometri, con tre grandi grotte illuminate di blu per dare una pausa agli occhi di chi guida." },
    boya: { t: 'La lingua del gigante', s: "Bøyabreen è una lingua del Jostedalsbreen, il ghiacciaio più grande dell'Europa continentale. Scende verso un laghetto dove galleggiano pezzi di ghiaccio azzurro, a pochi minuti a piedi dalla strada.", f: "Il ghiaccio è azzurro perché è così compatto che quasi tutte le bolle d'aria sono state schiacciate via: assorbe il rosso della luce e lascia passare il blu." },
    briks: { t: 'Il ghiacciaio che se ne va', s: "Fino a pochi decenni fa Briksdalsbreen arrivava a toccare il suo lago. Negli anni Novanta era addirittura avanzato, poi ha cominciato a ritirarsi in fretta: oggi la lingua di ghiaccio si è staccata dall'acqua ed è risalita sulla roccia.", f: "Un tempo si saliva verso il ghiacciaio su carretti trainati dai fjording, i cavalli norvegesi color crema con la criniera bicolore." },
    loen: { t: 'Dal fiordo al cielo', s: "Aperta nel 2017, la Loen Skylift sale dal fiordo fino al monte Hoven, a 1.011 metri, in pochi minuti: è una delle funivie più ripide del mondo. In cima la vista abbraccia il Nordfjord e i ghiacciai intorno.", f: "Il lago di Loen, poco lontano, fu colpito due volte da enormi frane, nel 1905 e nel 1936: crollarono in acqua e sollevarono onde alte decine di metri, che cancellarono i villaggi sulle rive." },
    geir: { t: 'Le Sette Sorelle e il Pretendente', s: "Sul Geirangerfjord sette cascate scendono una accanto all'altra: sono le Sette Sorelle. Proprio di fronte, sull'altra sponda, ce n'è una sola: il Pretendente. La leggenda dice che corteggiò le sorelle una per una, ma tutte lo respinsero. Lui, sconsolato, si diede al bere: e infatti la sua cascata ha la forma di una bottiglia.", f: "Le fattorie aggrappate alle pareti, come Skageflå, si raggiungevano solo con sentieri ripidissimi. Si racconta che quando arrivava l'esattore delle tasse, i contadini tirassero su la scala." },
    ornes: { t: 'La strada delle aquile', s: "La Ørnevegen, la «strada delle aquile», sale da Geiranger con 11 tornanti fino alla curva di Ørnesvingen. Aperta nel 1955, regala la vista più famosa sul Geirangerfjord e sulle Sette Sorelle.", f: "Non lontano, sopra il fiordo di Sunnylvsfjorden, la montagna di Åkerneset ha una grande spaccatura che viene sorvegliata giorno e notte: se la roccia cadesse in acqua, solleverebbe un'onda enorme." },
    troll: { t: 'La scala dei troll', s: "Trollstigen, la «scala dei troll», sale la montagna con 11 tornanti e pendenze fino al 10%. Ci vollero anni di lavoro, in gran parte a mano, e fu inaugurata nel 1936 alla presenza del re Haakon VII. D'inverno chiude: la neve la seppellisce.", f: "Le cime intorno si chiamano il Re, la Regina e il Vescovo. Nelle leggende norvegesi i troll diventano pietra se li colpisce la luce del sole: chissà quante di queste montagne erano troll sorpresi dall'alba." },
    tveggen: { t: 'Il muro dei troll', s: "Trollveggen è la parete verticale più alta d'Europa: circa mille metri di roccia che in cima strapiombano in avanti. Fu scalata per la prima volta nel 1958 ed è ancora una delle salite più temute dagli alpinisti.", f: "Negli anni Ottanta divenne famosa per il base jumping, i lanci con il paracadute dalla parete. Dopo diversi incidenti, dal 1986 è vietato." },
    musk: { t: "I sopravvissuti dell'era glaciale", s: "I buoi muschiati vivevano qui ai tempi dei mammut, poi scomparvero dalla Scandinavia. Furono riportati sul Dovrefjell dalla Groenlandia, prima nel 1932 e poi tra la fine degli anni Quaranta e i primi anni Cinquanta: oggi il branco conta qualche centinaio di animali.", w: 'Stai ad almeno 200 metri: un bue muschiato può caricare, e corre più veloce di te.', f: "Dovre è nel giuramento più famoso della Norvegia: nel 1814, a Eidsvoll, i padri della Costituzione promisero di restare «uniti e fedeli finché crolleranno i monti di Dovre»." },
    // Islanda
    vidgelmir: { t: 'Il tunnel lasciato dal fuoco', s: "Più di mille anni fa la lava dello Hallmundarhraun scendeva verso valle. In superficie si raffreddò e diventò una crosta, mentre sotto il fiume di fuoco continuava a scorrere. Quando la lava si svuotò, rimase un tunnel lungo circa un chilometro e mezzo.", f: "Dentro la grotta sono stati trovati resti dell'epoca vichinga: qualcuno la frequentava già poco dopo l'arrivo dei primi coloni." },
    latrabjarg: { t: "La fine dell'Europa", s: "Látrabjarg è il punto più occidentale dell'Islanda: una scogliera lunga 14 chilometri e alta fino a 440 metri, dove d'estate nidificano milioni di uccelli marini, pulcinelle di mare comprese.", f: "Nel dicembre del 1947 un peschereccio inglese, il Dhoon, naufragò sotto la scogliera. I contadini della zona si calarono con le corde lungo la parete ghiacciata e salvarono dodici marinai." },
    dynjandi: { t: 'La rimbombante', s: "Dynjandi vuol dire «la rimbombante»: scende per un centinaio di metri allargandosi come un velo. Sotto, il fiume salta ancora in una serie di cascate più piccole, ognuna con il suo nome.", f: "Gli islandesi di oggi riescono a leggere le saghe scritte nel Medioevo: la loro lingua è cambiata pochissimo rispetto al norreno dei vichinghi." },
    godafoss: { t: 'La cascata degli dei', s: "Nell'anno 1000 l'Islanda doveva scegliere tra gli antichi dei e il cristianesimo. Il saggio Þorgeir rimase un giorno e una notte sotto il suo mantello di pelliccia a riflettere, poi decise: tutti cristiani. Tornato a casa, si racconta che gettò nella cascata le statue degli dei pagani.", f: "Il parlamento islandese, l'Alþingi, fu fondato nel 930: è uno dei più antichi del mondo ancora in funzione." },
    askja: { t: 'Il cratere della Luna', s: "Askja è una caldera, un enorme cratere sprofondato. Dopo la grande eruzione del 1875 si è formato l'Öskjuvatn, uno dei laghi più profondi d'Islanda, e accanto il piccolo cratere Víti, con l'acqua tiepida color latte. Nel 1907 il geologo Walther von Knebel e il pittore Max Rudloff uscirono in barca sul lago e non tornarono mai più.", f: "Nel 1965 e nel 1967 gli astronauti delle missioni Apollo vennero ad allenarsi qui: il paesaggio somigliava alla Luna." },
    dettifoss: { t: 'La più potente', s: "Il fiume Jökulsá á Fjöllum nasce dal ghiacciaio Vatnajökull e qui salta 44 metri in un canyon largo un centinaio: è la cascata più potente d'Europa. L'acqua è grigia perché trasporta la polvere di roccia macinata dal ghiacciaio.", f: "Il film Prometheus di Ridley Scott si apre proprio qui." },
    kerlingarfjoll: { t: 'La troll di pietra', s: "Il nome vuol dire «montagne della vecchia»: una guglia di roccia, la Kerling, sarebbe una troll sorpresa dal sole mentre tornava a casa e rimasta pietrificata. Intorno, nella valle di Hveradalir, il terreno fuma e ribolle tra montagne gialle e rosse.", f: "Le montagne hanno quei colori perché sono di riolite, una roccia vulcanica chiara trasformata dal calore e dai gas del sottosuolo." },
    landmannalaugar: { t: 'Le montagne a strisce', s: "Le montagne di Landmannalaugar sono a strisce rosa, verdi, gialle e azzurre: la riolite cambia colore con i minerali che contiene. Ai piedi della colata di lava Laugahraun sgorga una sorgente calda dove ci si può immergere.", f: "Da qui parte il Laugavegur, uno dei trekking più famosi del mondo: 55 chilometri fino a Þórsmörk, la «foresta di Thor»." },
    jokulsarlon: { t: 'La laguna degli iceberg', s: "Jökulsárlón è giovane: ha cominciato a formarsi negli anni Trenta, quando il ghiacciaio Breiðamerkurjökull ha iniziato a ritirarsi. Oggi è il lago più profondo d'Islanda, e gli iceberg che si staccano galleggiano lentamente verso il mare, fino alla spiaggia di sabbia nera dove brillano come diamanti.", f: "Qui sono state girate scene di due film di James Bond: Bersaglio mobile e La morte può attendere, con un inseguimento in auto sul ghiaccio." },
    // Croazia
    plit: { t: 'La pioggia della Regina Nera', s: "Racconta una leggenda che un'estate la siccità era così terribile che la gente pregò perfino la misteriosa Regina Nera. Lei mandò una pioggia che durò giorni e giorni, finché l'acqua riempì la valle e nacquero i laghi. Nel 1979 Plitvice è stato uno dei primi luoghi al mondo a entrare nel Patrimonio dell'UNESCO.", f: "Le barriere tra un lago e l'altro sono di travertino: muschi e alghe trattengono il calcare dell'acqua e le fanno crescere di circa un centimetro l'anno. Per proteggerle, fare il bagno è vietato." },
    krka: { t: 'La luce del fiume', s: "Skradinski buk scende in 17 gradini di travertino. Lungo le passerelle si vedono ancora i vecchi mulini ad acqua dove per secoli si è macinato il grano.", f: "Nel 1895 sulla Krka entrò in funzione la centrale di Jaruga, una delle prime al mondo a corrente alternata: grazie a lei Šibenik ebbe presto le strade illuminate con la luce elettrica." },
    visovac: { t: "L'isola dei frati", s: "Su un isolotto in mezzo alla Krka vivono i frati francescani, arrivati qui nel 1445. Il convento, circondato dagli alberi e dall'acqua, custodisce libri antichi e una pace che si sente anche dal battello.", f: "In Croazia per secoli si è scritto anche con la glagolitica, il più antico alfabeto slavo: alcuni preti la usarono nella messa fino all'Ottocento." },
    zagreb: { t: 'Il cannone di mezzogiorno', s: "Ogni giorno a mezzogiorno, dal 1877, dalla torre Lotrščak spara il cannone di Grič. La leggenda dice che una volta, con un solo colpo, centrò il pollo che il pascià turco stava mangiando sull'altra riva: l'esercito si spaventò e se ne andò.", f: "Le tegole colorate del tetto di San Marco disegnano due stemmi: a sinistra quello del Regno di Croazia, Dalmazia e Slavonia, a destra quello di Zagabria." }
  };
  const COVER = {
    no: ['Il libro delle saghe', 'Leggende, storie e curiosità della Norvegia, da leggere prima di partire.'],
    is: ['Il libro delle saghe', "Storie dell'isola dove le saghe sono nate, un capitolo per luogo."],
    hr: ['Il libro delle storie', 'Leggende e curiosità della Croazia, un capitolo per luogo.']
  }[REG];
  const chapters = () => SC.map(s => ({ ...s, sg: SAGA[s.k] }));

  // ——— texture: carta, marmorizzata dei risguardi ———
  root.style.setProperty('--esp-paper', svgURL(`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .30  0 0 0 0 .12  0 0 0 .16 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`));
  root.style.setProperty('--esp-marble', svgURL(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600"><filter id="m"><feTurbulence type="turbulence" baseFrequency=".008 .03" numOctaves="4" seed="7"/><feColorMatrix values="0 0 0 .55 .08  0 0 0 .32 .12  0 0 0 .18 .22  0 0 0 0 1"/></filter><rect width="100%" height="100%" filter="url(#m)"/></svg>`));

  // ——— 1. SFONDI DA PROVARE ———
  const BGS = [['semplice', 'Semplice'], ['foto', 'Foto'], ['cielo', 'Cielo'], ['disegno', 'Disegno'], ['diario', 'Diario']];
  const PHOTO = { askja: 'landm', jokulsarlon: 'jok' };
  const ILLU = { no27: 'geiranger', no27b: 'preikestolen', is27a: 'vulcano', is27b: 'iceberg', hr27: 'laghi' };
  function setSky() {
    const h = new Date().getHours(), aur = REG !== 'hr';
    const ph = h >= 5 && h < 8 ? 'alba' : h >= 8 && h < 17 ? 'giorno' : h >= 17 && h < 20 ? 'tramonto' : 'notte';
    const G = {
      alba: ['light-dark(#f6c7b0,#4a2f3f)', 'light-dark(#fbe3d3,#2a2030)'],
      giorno: ['light-dark(#a9d4ee,#183a52)', 'light-dark(#d9ecf7,#12293a)'],
      tramonto: ['light-dark(#f19a6b,#5a2e3c)', 'light-dark(#f0c4b8,#3a2440)'],
      notte: ['light-dark(#c3cdef,#0f1d3a)', 'light-dark(#e3e6f6,#13233a)']
    }[ph];
    let sky = `linear-gradient(180deg,${G[0]} 0,${G[1]} 42%,transparent 100%)`;
    if (ph === 'notte' && aur) sky = `radial-gradient(60% 26% at 28% 16%,rgba(63,209,160,.32),transparent 70%),radial-gradient(40% 18% at 72% 8%,rgba(124,92,196,.24),transparent 70%),` + sky;
    root.style.setProperty('--esp-sky', sky);
    if (ph === 'notte') {
      let s = 0x9e3779b9; const r = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296), st = [];
      for (let i = 0; i < 40; i++) st.push(`radial-gradient(circle at ${(r() * 100).toFixed(1)}% ${(r() * 85).toFixed(1)}%,light-dark(rgba(40,60,120,.5),rgba(255,255,255,.85)) ${r() < .2 ? 1.4 : .8}px,transparent ${r() < .2 ? 2 : 1.4}px)`);
      root.style.setProperty('--esp-stars', st.join(','));
    } else root.style.removeProperty('--esp-stars');
  }
  function applyBg() {
    const v = lsG('sfondo2', 'semplice');
    BGS.forEach(([k]) => root.classList.toggle('bg-' + k, k === v && k !== 'semplice'));
    root.classList.remove('bgx');
    if (v === 'foto') { const f = PHOTO[V.foto] || V.foto || 'geir'; root.style.setProperty('--esp-photo', `url(sfondi/${f}-${innerWidth > innerHeight ? 'l' : 'p'}.webp)`); }
    if (v === 'cielo') setSky();
    if (v === 'disegno' && window.ART) root.style.setProperty('--esp-illu', svgURL(window.ART.card(ILLU[TID] || 'benvenuto').replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"').replace(/xmlns="http:\/\/www.w3.org\/2000\/svg"\s+xmlns="http:\/\/www.w3.org\/2000\/svg"/, 'xmlns="http://www.w3.org/2000/svg"')));
  }
  applyBg(); setInterval(() => { if (lsG('sfondo2', 'semplice') === 'cielo') setSky(); }, 10 * 60e3);

  // ——— 2. IL LIBRO ———
  // disegni a inchiostro sul tavolo intorno al libro
  const INK = {
    compass: [160, 160, `<circle class="ink" cx="80" cy="80" r="70"/><circle class="ink thin" cx="80" cy="80" r="61"/><circle class="ink thin" cx="80" cy="80" r="8"/><path class="ink" d="M80 12L89 80L80 148L71 80ZM12 80L80 71L148 80L80 89Z"/><path class="ink thin" d="M80 80L120 40M80 80L40 40M80 80L120 120M80 80L40 120M80 12V80M114 46L94 66M46 46L66 66"/><path class="ink" d="M75 -6V-18L85 -6V-18"/>`],
    candle: [90, 180, `<defs><radialGradient id="cg"><stop offset="0" stop-color="#ffcf80" stop-opacity=".55"/><stop offset="1" stop-color="#ffb060" stop-opacity="0"/></radialGradient></defs><circle class="glow" cx="45" cy="36" r="78" fill="url(#cg)"/><path class="flame" d="M45 14C52 28 54 38 45 50C36 38 38 28 45 14Z" fill="#ffc35a"/><path class="flame" d="M45 30C48 37 48 43 45 48C42 43 42 37 45 30Z" fill="#fff4c8"/><path d="M45 48V58" stroke="#1c120a" stroke-width="2.5"/><path d="M31 58H59V150H31Z" fill="#efe2c4"/><path d="M31 58q5 12 1 22M52 58q4 16 -1 26M40 58q2 7 0 11" stroke="#d6c39b" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M31 58H59" stroke="#fff8e6" stroke-width="2"/><ellipse cx="45" cy="154" rx="38" ry="10" fill="#7a5a30"/><ellipse cx="45" cy="151" rx="30" ry="6" fill="#9a7840"/><path d="M82 150c14 0 14 18 0 16" stroke="#9a7840" stroke-width="4" fill="none"/>`],
    quill: [150, 170, `<path class="ink" d="M18 158h62a7 7 0 0 0 7-7v-32a22 13 0 0 0-22-13H33a22 13 0 0 0-22 13v32a7 7 0 0 0 7 7z"/><path class="ink" d="M36 106V94h30v12"/><path class="ink thin" d="M20 132h64"/><path class="ink" d="M51 94C62 62 96 26 142 4"/><path class="ink thin" d="M142 4C118 12 100 30 88 52M140 8C134 30 116 52 96 62M128 10L114 34M120 16L102 46M134 14L124 38M110 24L94 54"/>`],
    ship: [230, 150, `<path class="ink" d="M10 92C40 120 175 120 212 94C204 108 172 120 112 120C60 120 26 110 10 92Z"/><path class="ink" d="M212 94C222 72 220 52 206 46C198 44 196 54 203 56"/><path class="ink" d="M10 92C2 74 6 58 17 56C24 56 24 65 17 65"/><path class="ink" d="M112 108V18"/><path class="ink" d="M72 26H152L146 88H78Z"/><path class="ink thin" d="M92 26L90 88M112 26V88M132 26L134 88"/><g class="ink thin">${[40, 62, 84, 140, 162, 184].map(x => `<circle cx="${x}" cy="102" r="7"/>`).join('')}</g><path class="ink thin" d="M40 112L28 138M70 116L62 142M160 116L168 142M186 112L198 138"/><path class="ink thin" d="M0 144q12-7 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0"/>`],
    boat: [200, 150, `<path class="ink" d="M20 104H182L160 128H42Z"/><path class="ink" d="M100 104V14"/><path class="ink" d="M100 18L158 96H100"/><path class="ink" d="M96 26L46 96H96"/><path class="ink thin" d="M100 14l16 6-16 6"/><path class="ink thin" d="M0 140q12-7 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0"/>`],
    mountains: [190, 120, `<path class="ink" d="M0 108L42 42L60 64L88 18L126 84L146 58L190 108"/><path class="ink thin" d="M80 30L88 38L96 30M36 52L42 58L50 50M140 66L146 72L152 66"/><circle class="ink thin" cx="150" cy="20" r="12"/><path class="ink thin" d="M20 24q5-5 10 0q5-5 10 0M52 12q4-4 8 0q4-4 8 0"/>`],
    whale: [190, 100, `<path class="ink" d="M10 60C20 30 90 22 132 40C150 48 158 58 158 66C130 76 60 82 26 74C16 72 10 66 10 60Z"/><path class="ink" d="M156 64L182 42M156 64L184 80M182 42L184 80"/><circle cx="36" cy="54" r="2.4" fill="#e6d2a4" opacity=".6"/><path class="ink thin" d="M60 34C58 22 52 16 46 14M60 34C64 22 70 18 76 16M60 34V18"/><path class="ink thin" d="M30 70Q70 76 130 66"/><path class="ink thin" d="M0 92q12-7 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0"/>`],
    volcano: [190, 130, `<path class="ink" d="M0 124L66 52H96L170 124"/><path class="ink thin" d="M66 52Q81 60 96 52M74 52L70 70M88 52L94 74"/><path class="ink" d="M80 46C70 34 84 26 78 14C90 22 98 10 96 2"/><path class="ink thin" d="M90 44C96 34 108 34 110 24"/>`],
    aurora: [200, 110, `<path class="ink" d="M0 70C40 20 80 60 120 30S180 10 200 30"/><path class="ink thin" d="M0 86C40 40 84 78 124 48S180 28 200 48M20 70V96M50 52V84M80 56V90M110 40V74M140 28V62M170 26V58"/><path class="ink thin" d="M30 14l3 7 7 3-7 3-3 7-3-7-7-3 7-3zM160 70l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>`],
    lighthouse: [110, 190, `<path class="ink" d="M36 176L44 52H66L74 176Z"/><path class="ink thin" d="M40 120H70M42 90H68M38 150H72"/><path class="ink" d="M40 52H70V40H40ZM44 40V28H66V40M48 28L55 18L62 28"/><path class="ink thin" d="M70 34L106 20M70 40L108 44M40 34L4 20M40 40L2 44"/><path class="ink" d="M10 182H100"/>`],
    falls: [170, 140, `<path class="ink" d="M0 30H60V60H96V90H130V120H170"/><path class="ink thin" d="M60 34V58M68 34V58M96 64V88M104 64V88M130 94V118M138 94V118"/><path class="ink thin" d="M10 18q8-6 16 0t16 0M110 40q8-6 16 0t16 0"/>`],
    stars: [140, 80, `<path class="ink thin" d="M20 10l3 7 7 3-7 3-3 7-3-7-7-3 7-3zM100 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM60 60l2 4 4 2-4 2-2 4-2-4-4-2 4-2zM130 6l1.6 3.4 3.4 1.6-3.4 1.6-1.6 3.4-1.6-3.4-3.4-1.6 3.4-1.6z"/>`]
  };
  const SET = { no: ['compass', 'candle', 'ship', 'quill', 'mountains', 'whale', 'stars'], is: ['compass', 'candle', 'ship', 'quill', 'volcano', 'aurora', 'stars'], hr: ['compass', 'candle', 'boat', 'quill', 'lighthouse', 'falls', 'stars'] }[REG];
  const POS = ['top:58px;left:-46px;width:150px;transform:rotate(-12deg)', 'top:44px;right:-6px;width:86px', 'bottom:58px;right:-34px;width:210px;transform:rotate(6deg)', 'bottom:66px;left:-30px;width:130px;transform:rotate(-8deg)',
    'top:40%;left:-70px;width:170px;transform:rotate(80deg)', 'top:58%;right:-64px;width:170px;transform:rotate(-82deg)', 'top:66px;left:38%;width:140px'];
  const desk = () => SET.map((k, i) => { const [w, h, b] = INK[k]; return `<svg viewBox="0 0 ${w} ${h}" style="${POS[i]}" aria-hidden="true">${b}</svg>`; }).join('');
  const emblem = (c = '#d6aa5c') => REG === 'hr'
    ? `<svg class="emb" viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="${c}"><circle cx="100" cy="100" r="92" stroke-width="2.5"/><circle cx="100" cy="100" r="80" stroke-width="1.2" stroke-dasharray="2 5"/><circle cx="100" cy="100" r="58" stroke-width="2"/></g><path d="M100 30L112 88L170 100L112 112L100 170L88 112L30 100L88 88Z" fill="${c}"/><circle cx="100" cy="100" r="10" fill="#3c2012" stroke="${c}" stroke-width="2"/></svg>`
    : `<svg class="emb" viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="${c}" stroke-linejoin="round"><circle cx="100" cy="100" r="92" stroke-width="2.5"/><circle cx="100" cy="100" r="82" stroke-width="1.2"/>${Array.from({ length: 24 }, (_, i) => { const a = i * Math.PI / 12, x = 100 + Math.cos(a) * 87, y = 100 + Math.sin(a) * 87; return `<path d="M${(x - 2.6).toFixed(1)} ${y.toFixed(1)}L${x.toFixed(1)} ${(y - 2.6).toFixed(1)}L${(x + 2.6).toFixed(1)} ${y.toFixed(1)}L${x.toFixed(1)} ${(y + 2.6).toFixed(1)}Z" stroke-width="1"/>`; }).join('')}<rect x="52" y="52" width="96" height="96" stroke-width="3" transform="rotate(45 100 100)"/><rect x="58" y="58" width="84" height="84" stroke-width="3"/><circle cx="100" cy="100" r="30" stroke-width="3"/><path d="M100 70V130M70 100H130M79 79L121 121M121 79L79 121" stroke-width="2"/></g><circle cx="100" cy="100" r="7" fill="${c}"/></svg>`;
  const ornament = `<svg class="orn" viewBox="0 0 160 14" aria-hidden="true"><g fill="none" stroke="#9a6a3a" stroke-width="1.3" stroke-linecap="round"><path d="M4 7H58M102 7H156"/><path d="M80 1L86 7L80 13L74 7Z"/><path d="M62 7l5-4l5 4l-5 4zM88 7l5-4l5 4l-5 4z"/></g></svg>`;
  const credit = c => c.cr ? `Foto: ${c.cr.u ? `<a href="${esc(c.cr.u)}" target="_blank" rel="noopener">${esc(c.cr.a)}</a>` : esc(c.cr.a)} · ${c.cr.lu ? `<a href="${esc(c.cr.lu)}" target="_blank" rel="noopener">${esc(c.cr.l)}</a>` : esc(c.cr.l)}` : '';

  let bk = null, cur = 0, busy = false;
  const LAST = () => chapters().length + 1;      // 0 = indice, 1..n = capitoli, n+1 = fine
  const BM = 'saga-segno:' + TID;

  function pageHTML(i) {
    const C = chapters(), run = `<div class="run"><span>${esc(T.titolo)}</span><span>${i === 0 ? 'Indice' : i === LAST() ? 'Fine' : 'Giorno ' + (C[i - 1].day + 1)}</span></div>`, folio = `<p class="folio">— ${i + 1} —</p>`;
    if (i === 0) {
      return `${run}<div class="ptitle">${carve('Indice', { size: 30, w: 300 })}</div>${ornament}
        <p class="center" style="margin:0 0 6px;font-style:italic">${C.length} capitoli, uno per ogni luogo del viaggio.</p>
        <ul class="toc">${C.map((c, k) => `<li><button type="button" data-go="${k + 1}"${lsG(BM, 0) === k + 1 ? ' class="here"' : ''}><span class="n">${ROMAN(k + 1)}</span><span class="d">${esc(c.n)}${c.sg ? `<small>${esc(c.sg.t)}</small>` : ''}</span><span class="dots"></span><span class="p">${k + 2}</span></button></li>`).join('')}</ul>${folio}`;
    }
    if (i === LAST()) {
      return `${run}<div style="height:40px"></div><div class="ptitle">${carve('Fine', { size: 34, w: 300 })}</div>${ornament}
        <p class="center" style="font-style:italic">Il libro resta qui: puoi tornare a leggerlo quando vuoi, anche durante il viaggio, quando le storie diventano posti veri.</p>
        <div class="center" style="margin:22px 0">${emblem('#9a6a3a').replace('class="emb"', 'class="emb" style="width:110px;opacity:.7"')}</div>
        <p class="disc">Esperimento della copia di prova: testi da rileggere prima di pubblicarli.</p>${folio}`;
    }
    const c = C[i - 1], sg = c.sg;
    return `${run}<p class="chap">Capitolo ${ROMAN(i)}</p>
      <div class="ptitle">${carve(c.n, { size: 27, w: 300 })}</div>${ornament}
      <p class="hook">${esc(sg ? sg.t : c.hook)}</p>
      <figure class="plate"><i></i><i></i><i></i><i></i><img src="${esc(img(c.k))}" alt="${esc(c.n)}" loading="lazy" width="${c.w || 1024}" height="${c.h || 680}"><figcaption>${credit(c)}</figcaption></figure>
      <p class="story">${esc(sg ? sg.s : c.txt)}</p>
      ${sg && sg.w ? `<p class="warn">${esc(sg.w)}</p>` : ''}
      ${sg && sg.f ? `<div class="note"><b>Lo sapevi?</b>${esc(sg.f)}</div>` : ''}${folio}`;
  }
  const makeLeaf = i => { const l = document.createElement('div'); l.className = 'leaf'; l.innerHTML = `<div class="sc">${pageHTML(i)}</div>`; return l; };
  function setNav() {
    bk.querySelector('[data-nav=prev]').disabled = cur <= 0;
    bk.querySelector('[data-nav=next]').disabled = cur >= LAST();
    bk.querySelector('.pn').textContent = cur === 0 ? 'Indice' : cur === LAST() ? 'Fine' : `Capitolo ${ROMAN(cur)}`;
    bk.querySelector('.book').style.setProperty('--sw', (2 + 9 * (1 - cur / LAST())).toFixed(1) + 'px');
  }
  // girare pagina: avanti il foglio di adesso gira verso sinistra; indietro torna giù il foglio precedente
  function go(ni) {
    if (!bk || busy || bk.classList.contains('closed') || ni === cur || ni < 0 || ni > LAST()) return;
    const book = bk.querySelector('.book'), old = book.querySelector('.leaf'), nw = makeLeaf(ni), fwd = ni > cur, ms = reduced() ? 30 : 820;
    busy = true; cur = ni; lsS(BM, cur); setNav();
    const sheet = document.createElement('div'), back = document.createElement('div'), dark = document.createElement('div'), shade = document.createElement('div');
    back.className = 'face back'; dark.className = 'dark'; shade.className = 'shade';
    if (fwd) {
      book.insertBefore(nw, old);
      old.className = 'face front'; old.appendChild(dark);
      sheet.className = 'sheet fwd'; sheet.append(old, back); book.appendChild(sheet); book.appendChild(shade);
      setTimeout(() => { sheet.remove(); shade.remove(); busy = false; }, ms);
    } else {
      nw.className = 'face front'; nw.appendChild(dark);
      sheet.className = 'sheet bwd'; sheet.append(nw, back); shade.classList.add('in'); book.appendChild(shade); book.appendChild(sheet);
      setTimeout(() => { dark.remove(); nw.className = 'leaf'; book.insertBefore(nw, sheet); sheet.remove(); shade.remove(); old.remove(); busy = false; }, ms);
    }
  }
  const openCover = () => { if (bk) { bk.classList.remove('closed'); setNav(); } };
  const closeCover = () => { if (bk && !busy) bk.classList.add('closed'); };

  function openBook(startK) {
    if (bk) return;
    const C = chapters(), si = startK ? C.findIndex(c => c.k === startK) + 1 : 0;
    cur = si > 0 ? si : Math.min(lsG(BM, 0), LAST());
    bk = document.createElement('div'); bk.className = 'bk closed'; bk.setAttribute('role', 'dialog'); bk.setAttribute('aria-modal', 'true'); bk.setAttribute('aria-label', COVER[0]);
    const bookIcon = '<svg viewBox="0 0 24 24"><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5A2.5 2.5 0 0 1 6.5 19H20v3H6.5"/></svg>';
    bk.innerHTML = `<div class="desk">${desk()}</div>
      <div class="bar"><button type="button" data-x aria-label="Torna all'app">×</button><span class="t">${esc(T.titolo)}</span><button type="button" class="txt when-open" data-go="0">Indice</button><button type="button" class="txt when-open" data-shut aria-label="Chiudi il libro">${bookIcon} Chiudi</button></div>
      <div class="bkwrap"><div class="book"><div class="hard"></div><div class="stack"></div><div class="stackb"></div><div class="ribbon"></div>
        <div class="bkcover" role="button" tabindex="0" aria-label="Apri il libro"><div class="cf front">${emblem()}<div class="tt">${carve(COVER[0], { size: 26, w: 280, color: '#f0cf86', hi: '#1c0e06', sw: 1.3 })}</div><p>${esc(COVER[1])}</p><span class="tap">Apri il libro</span></div><div class="cf back"></div></div>
      </div></div>
      <div class="nav"><button type="button" class="when-open" data-nav="prev" aria-label="Pagina precedente">‹</button><span class="pn when-open"></span><button type="button" class="when-open" data-nav="next" aria-label="Pagina successiva">›</button></div>`;
    const book = bk.querySelector('.book'); book.insertBefore(makeLeaf(cur), book.querySelector('.ribbon'));
    document.body.appendChild(bk); document.body.style.overflow = 'hidden';
    setNav();
    bk.addEventListener('click', onClick);
    let x0 = null, y0 = 0;
    book.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; });
    book.addEventListener('pointerup', e => { if (x0 == null) return; const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null; if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) go(cur + (dx < 0 ? 1 : -1)); });
    addEventListener('keydown', onKey);
    if (startK) setTimeout(openCover, reduced() ? 0 : 450);
  }
  function exitBook() { if (!bk) return; bk.remove(); bk = null; busy = false; document.body.style.overflow = ''; removeEventListener('keydown', onKey); injectAll(); }
  function onKey(e) {
    if (!bk) return;
    if (e.key === 'Escape') bk.classList.contains('closed') ? exitBook() : closeCover();
    else if (e.key === 'ArrowRight') go(cur + 1); else if (e.key === 'ArrowLeft') go(cur - 1);
    else if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.bkcover')) { e.preventDefault(); openCover(); }
  }
  function onClick(e) {
    if (e.target.closest('.bkcover')) return openCover();
    const t = e.target.closest('button'); if (!t) return;
    if (t.matches('[data-x]')) return exitBook();
    if (t.matches('[data-shut]')) return closeCover();
    if (t.dataset.nav) return go(cur + (t.dataset.nav === 'next' ? 1 : -1));
    if (t.dataset.go != null) return go(+t.dataset.go);
  }

  // ——— punti d'ingresso: scheda in Oggi e in Scopri, "Leggi la saga" su ogni luogo, scelta dello sfondo in Info ———
  const bookCard = () => {
    const C = chapters(), b = lsG(BM, 0), here = b > 0 && b <= C.length;
    return `<button type="button" class="esp-bookcard" data-esp-book><span class="ic">${emblem('#e8c77a').replace('class="emb"', 'class="emb" width="30" height="30"')}</span><span style="min-width:0;flex:1"><span class="tt">${carve(COVER[0], { size: 17, w: 200, color: '#f6dc9c', hi: '#1c0e06', sw: 1.35 })}</span><small>${here ? `Sei al capitolo ${ROMAN(b)}: ${esc(C[b - 1].n)}` : `${C.length} capitoli · leggende e curiosità dei luoghi`}</small></span><span class="go">${here ? 'Continua' : 'Apri'}</span></button>`;
  };
  function injectAll() {
    if (!SC.length) return;
    const o = document.getElementById('v-oggi');
    if (o && o.children.length) {
      const c = o.querySelector('[data-esp-book]');
      if (!c) { const a = o.querySelector('.hero') || o.firstElementChild; a && a.insertAdjacentHTML('afterend', bookCard()); }
      else if (c.outerHTML !== bookCard()) c.outerHTML = bookCard();
    }
    const sc = document.getElementById('v-scopri');
    if (sc && sc.querySelector('.schead') && !sc.querySelector('[data-esp-book]')) sc.querySelector('.schead').insertAdjacentHTML('afterend', bookCard());
    if (sc) sc.querySelectorAll('article.sc').forEach(a => {
      const row = a.querySelector('.row'), k = a.id.replace(/^sc-/, '');
      if (row && !row.querySelector('[data-esp-saga]')) row.insertAdjacentHTML('afterbegin', `<button type="button" class="esp-saga-btn" data-esp-saga="${esc(k)}">📖 Leggi la saga</button>`);
    });
    const inf = document.getElementById('v-info'), tema = inf && inf.querySelector('.seg.tema:not(.esp-sf)');
    if (tema && !inf.querySelector('.esp-sf')) {
      const v = lsG('sfondo2', 'semplice'), after = tema.nextElementSibling && tema.nextElementSibling.tagName === 'P' ? tema.nextElementSibling : tema;
      after.insertAdjacentHTML('afterend', `<h3 style="margin:18px 0 0">Sfondo <span class="esp-tag">prova</span></h3><div class="seg tema esp-sf" role="group" aria-label="Sfondo delle pagine">${BGS.map(([k, n]) => `<button type="button" data-esp-bg="${k}" aria-pressed="${k === v}">${n}</button>`).join('')}</div><p class="small mute" style="margin:4px 0 0">Foto: una foto del viaggio in cima alle pagine · Cielo: il colore del cielo di quest'ora · Disegno: l'illustrazione del viaggio in fondo · Diario: carta e quadretti.</p>`);
    }
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-esp-book],[data-esp-saga],[data-esp-bg]'); if (!b) return;
    if (b.dataset.espBg) { lsS('sfondo2', b.dataset.espBg); applyBg(); b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); return; }
    openBook(b.dataset.espSaga || null);
  });
  const mo = new MutationObserver(() => { mo.disconnect(); try { injectAll(); } finally { watch(); } });
  const watch = () => ['v-oggi', 'v-scopri', 'v-info'].forEach(id => { const el = document.getElementById(id); el && mo.observe(el, { childList: true }); });
  injectAll(); watch();
  window.__esp = { applyBg, openBook, exitBook, openCover, closeCover, go, carve, chapters };   // per le prove
})();
