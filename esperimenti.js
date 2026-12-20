// ————————————————————————————————————————————————————————————
// ESPERIMENTI · solo nella copia di prova (anteprima/)
//  1. Sfondo "Paesaggio": linee di livello e profilo dei monti, nei colori di ogni viaggio (si sceglie in Info → Aspetto)
//  2. Il Libro delle saghe: leggende, storia e curiosità dei luoghi, con rune da decifrare e un sigillo per capitolo
// Tutto sta in questo file e in esperimenti.css: per toglierli basta non caricarli.
// ————————————————————————————————————————————————————————————
(function () {
  const T = window.TRIP, V = window.VIAGGIO || { id: T.id, dir: '.' };
  const TID = V.id, DIR = V.dir || '.', SC = T.scopri || [], DAYS = T.days || [];
  const REG = /^is/.test(TID) ? 'is' : /^hr/.test(TID) ? 'hr' : 'no';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const lsG = (k, d) => { try { const v = localStorage.getItem('esp:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const lsS = (k, v) => { try { localStorage.setItem('esp:' + k, JSON.stringify(v)); } catch (e) {} };
  const img = k => DIR + '/img/' + k + '.jpg';
  const ROMAN = n => [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].reduce((s, [v, r]) => { while (n >= v) { s += r; n -= v; } return s; }, '');
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Font del libro: si scaricano solo la prima volta che si apre
  let fontsP = null;
  const loadFonts = () => fontsP || (fontsP = new Promise(res => {
    const l = document.createElement('link'); l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,700;1,500&family=Noto+Sans+Runic&family=Noto+Sans+Glagolitic&display=swap';
    l.onload = l.onerror = () => res(); document.head.appendChild(l); setTimeout(res, 2500);
  }));

  // ——— alfabeti: rune (Futhark antico) per Norvegia e Islanda, glagolitico per la Croazia ———
  // Trascrizione per gioco, lettera per lettera: i vichinghi non scrivevano così i nomi di oggi.
  const RUNE = { a: 'ᚨ', b: 'ᛒ', c: 'ᚲ', d: 'ᛞ', e: 'ᛖ', f: 'ᚠ', g: 'ᚷ', h: 'ᚺ', i: 'ᛁ', j: 'ᛃ', k: 'ᚲ', l: 'ᛚ', m: 'ᛗ', n: 'ᚾ', o: 'ᛟ', p: 'ᛈ', q: 'ᚲ', r: 'ᚱ', s: 'ᛊ', t: 'ᛏ', u: 'ᚢ', v: 'ᚹ', w: 'ᚹ', x: 'ᚲᛊ', y: 'ᛁ', z: 'ᛉ', 'å': 'ᚨ', 'æ': 'ᚨ', 'ø': 'ᛟ', 'ö': 'ᛟ', 'ð': 'ᚦ', 'þ': 'ᚦ', 'á': 'ᚨ', 'é': 'ᛖ', 'í': 'ᛁ', 'ó': 'ᛟ', 'ú': 'ᚢ', 'ý': 'ᛁ', th: 'ᚦ', ng: 'ᛜ' };
  const GLAG = { a: 'Ⰰ', b: 'Ⰱ', c: 'Ⱌ', 'č': 'Ⱍ', 'ć': 'Ⰼ', d: 'Ⰴ', 'đ': 'Ⰼ', e: 'Ⰵ', f: 'Ⱇ', g: 'Ⰳ', h: 'Ⱈ', i: 'Ⰹ', j: 'Ⰼ', k: 'Ⰽ', l: 'Ⰾ', m: 'Ⰿ', n: 'Ⱀ', o: 'Ⱁ', p: 'Ⱂ', r: 'Ⱃ', s: 'Ⱄ', 'š': 'Ⱎ', t: 'Ⱅ', u: 'Ⱆ', v: 'Ⰲ', z: 'Ⰸ', 'ž': 'Ⰶ', y: 'Ⰹ', w: 'Ⰲ', x: 'ⰍⰔ', q: 'Ⰽ' };
  const SCRIPT = REG === 'hr' ? GLAG : RUNE;
  const FONT = REG === 'hr' ? 'glagolitica' : 'rune';
  function tokens(word) {     // [{r: segno, l: lettere latine}]
    const out = [], s = String(word);
    for (let i = 0; i < s.length; i++) {
      const lo = s[i].toLowerCase(), two = s.slice(i, i + 2).toLowerCase();
      if (SCRIPT === RUNE && (two === 'th' || two === 'ng')) { out.push({ r: RUNE[two], l: s.slice(i, i + 2) }); i++; continue; }
      if (lo === ' ' || lo === '-') { out.push({ r: '᛫', l: ' ', sp: true }); continue; }
      const r = SCRIPT[lo] || SCRIPT[lo.normalize('NFD').replace(/[\u0300-\u036f]/g, '')];
      out.push(r ? { r, l: s[i] } : { r: s[i], l: s[i] });
    }
    return out;
  }
  const toScript = w => tokens(w).map(t => t.r).join('');
  const ALPHA = REG === 'hr' ? 'ⰀⰁⰂⰃⰄⰅⰆⰇⰈⰉⰊⰋⰌⰍⰎⰏⰐⰑⰒⰓⰔⰕⰖⰗⰘⰙⰚⰛⰜⰝⰞ' : 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ';

  // ——— i testi del libro, per luogo (chiave = la k di trip.scopri; valgono per tutti i viaggi che passano di lì) ———
  // t: titolo del capitolo · s: la storia · f: "Lo sapevi?" · w: avviso · q: [domanda, [risposta giusta, sbagliata, sbagliata]]
  // ATTENZIONE: testi scritti per l'esperimento, da rileggere prima di pubblicarli.
  const SAGA = {
    // Norvegia
    heddal: { t: 'Il troll che costruì la chiesa', s: "La leggenda racconta che il contadino Raud, per costruire la chiesa, fece un patto con un troll: in tre giorni la chiesa sarebbe stata pronta, ma in cambio il troll avrebbe preso il sole e la luna, oppure il cuore di Raud. A meno che Raud non indovinasse il suo nome. L'ultimo giorno, camminando disperato nel bosco, Raud sentì la moglie del troll cantare una ninna nanna al figlio, e nella canzone c'era il nome del padre: Finn. Raud lo gridò, e il troll sparì per sempre.", f: "Le chiese di legno si chiamano stavkirker per i grandi pali portanti, gli «stav». Nel Medioevo in Norvegia ne furono costruite più di mille: oggi ne restano 28.", q: ['Che cosa voleva il troll in cambio della chiesa?', ['Il sole e la luna, o il cuore di Raud', "Una botte piena d'oro", 'Il primo figlio di Raud']] },
    gausta: { t: 'Il treno segreto nella montagna', s: "Dentro il Gaustatoppen corre una ferrovia che per decenni nessuno poteva vedere. La costruì la NATO negli anni Cinquanta, per portare uomini e materiali alle antenne militari sulla vetta, a 1.883 metri. Oggi la Gaustabanen porta i visitatori su per un tunnel scavato nel cuore della roccia, fin quasi in cima.", f: "Ai piedi della montagna c'è Rjukan. Nel 1943, nella centrale di Vemork, un commando norvegese sabotò la produzione di acqua pesante che serviva al programma nucleare nazista: è la storia degli «eroi di Telemark».", q: ['Chi costruì la ferrovia dentro il Gaustatoppen?', ['La NATO, per scopi militari', 'I minatori del Telemark', 'Una compagnia di turismo']] },
    preik: { t: 'Il pulpito scolpito dal ghiaccio', s: "Circa diecimila anni fa, alla fine dell'era glaciale, l'acqua gelava nelle fessure della roccia e la spaccava, blocco dopo blocco. I ghiacciai si portarono via i pezzi e lasciarono un terrazzo quasi piatto, sospeso a 604 metri sopra il Lysefjord.", f: "Nel 2018 il Pulpito è comparso nel gran finale di Mission: Impossible – Fallout, dove faceva finta di essere in Kashmir.", q: ['Quanto è alto il Pulpito sopra il fiordo?', ['604 metri', '1.010 metri', '250 metri']] },
    late: { t: 'Le sorelle gemelle', s: "Låtefossen scende dalla montagna in due getti separati che si riuniscono proprio davanti alla strada, dopo un salto di 165 metri. Poi l'acqua passa sotto un vecchio ponte di pietra a sei archi: per questo è una delle cascate più fotografate della Norvegia, e la si vede senza nemmeno scendere dall'auto.", f: "Il nome viene probabilmente da «låt», suono: la cascata che si fa sentire.", q: ['Che cosa passa sopra il fiume, sotto la cascata?', ['Un ponte di pietra a sei archi', 'Una ferrovia', 'Un acquedotto vichingo']] },
    steins: { t: 'Dietro il velo', s: "A Steinsdalsfossen il sentiero passa dietro la cascata: si cammina in una specie di grotta d'acqua, con il fiume che cade davanti agli occhi. È a due passi da Norheimsund, sulle rive del fiordo di Hardanger.", f: "L'Hardanger è la terra del violino hardingfele: oltre alle quattro corde normali ne ha altre quattro o cinque sotto, che vibrano da sole e danno alla musica popolare norvegese quel suono «incantato».", q: ['Che cosa ha di speciale il violino di Hardanger?', ['Corde in più che vibrano da sole', 'È fatto di osso di balena', 'Si suona con due archetti']] },
    hbridge: { t: 'Il ponte che vola sul fiordo', s: "Aperto nel 2013, il ponte di Hardanger ha una campata di 1.310 metri: è il ponte sospeso più lungo della Norvegia. Le sue torri sono alte circa 200 metri e da entrambe le parti la strada si infila subito in galleria, dritta dentro la montagna.", f: "Prima del ponte, per passare da una sponda all'altra si prendeva il traghetto. In Norvegia ancora oggi decine di traghetti fanno parte delle strade nazionali, come se fossero ponti galleggianti.", q: ['Quanto è lunga la campata del ponte di Hardanger?', ['1.310 metri', '604 metri', '3 chilometri']] },
    voring: { t: 'Il fiume che precipita', s: "Il fiume Bjoreio arriva dall'altopiano dell'Hardangervidda e si getta nella gola di Måbødalen con un salto di circa 180 metri, di cui più di 160 in caduta libera. Terrazze e passerelle permettono di affacciarsi sopra il vuoto.", f: "L'Hardangervidda, sopra la cascata, è il più grande altopiano d'Europa e ospita il branco di renne selvatiche più numeroso del continente.", q: ["Da quale altopiano arriva l'acqua di Vøringsfossen?", ['Hardangervidda', 'Dovrefjell', 'Jotunheimen']] },
    naeroy: { t: 'Il fiordo stretto', s: "Nel 2005 il Nærøyfjord è entrato nel Patrimonio dell'UNESCO insieme al Geirangerfjord. È lungo circa 17 chilometri e nel punto più stretto le pareti distano solo 250 metri: dal battello sembra di navigare dentro una gola.", f: "Secondo una delle ipotesi, il nome ricorda Njord, il dio norreno del mare e dei venti, protettore dei marinai.", q: ['Quanto distano le pareti nel punto più stretto?', ['Circa 250 metri', 'Circa 2 chilometri', 'Circa 25 metri']] },
    stega: { t: 'Il trampolino sul vuoto', s: "Stegastein è una piattaforma di legno e acciaio che sporge per circa 30 metri dalla montagna, a 650 metri sopra l'Aurlandsfjord. Finisce con una lastra di vetro: sotto, solo aria e fiordo.", f: "Sotto queste montagne passa il tunnel stradale più lungo del mondo, il Lærdalstunnelen: 24,5 chilometri, con tre grandi grotte illuminate di blu per dare una pausa agli occhi di chi guida.", q: ['Quanto è lungo il tunnel di Lærdal?', ['24,5 km', '5 km', '60 km']] },
    boya: { t: 'La lingua del gigante', s: "Bøyabreen è una lingua del Jostedalsbreen, il ghiacciaio più grande dell'Europa continentale. Scende verso un laghetto dove galleggiano pezzi di ghiaccio azzurro, a pochi minuti a piedi dalla strada.", f: "Il ghiaccio è azzurro perché è così compatto che quasi tutte le bolle d'aria sono state schiacciate via: assorbe il rosso della luce e lascia passare il blu.", q: ['Perché il ghiaccio dei ghiacciai è azzurro?', ['È così compatto che assorbe il rosso della luce', 'Contiene minerali di rame', 'Riflette il colore del cielo']] },
    briks: { t: 'Il ghiacciaio che se ne va', s: "Fino a pochi decenni fa Briksdalsbreen arrivava a toccare il suo lago. Negli anni Novanta era addirittura avanzato, poi ha cominciato a ritirarsi in fretta: oggi la lingua di ghiaccio si è staccata dall'acqua ed è risalita sulla roccia.", f: "Un tempo si saliva verso il ghiacciaio su carretti trainati dai fjording, i cavalli norvegesi color crema con la criniera bicolore.", q: ['Che cosa è successo a Briksdalsbreen negli ultimi anni?', ['Si è ritirato e non tocca più il lago', 'È diventato il più grande della Norvegia', 'Si è sciolto del tutto']] },
    loen: { t: 'Dal fiordo al cielo', s: "Aperta nel 2017, la Loen Skylift sale dal fiordo fino al monte Hoven, a 1.011 metri, in pochi minuti: è una delle funivie più ripide del mondo. In cima la vista abbraccia il Nordfjord e i ghiacciai intorno.", f: "Il lago di Loen, poco lontano, fu colpito due volte da enormi frane, nel 1905 e nel 1936: crollarono in acqua e sollevarono onde alte decine di metri, che cancellarono i villaggi sulle rive.", q: ['A che altezza arriva la Loen Skylift?', ['1.011 metri', '604 metri', '1.883 metri']] },
    geir: { t: 'Le Sette Sorelle e il Pretendente', s: "Sul Geirangerfjord sette cascate scendono una accanto all'altra: sono le Sette Sorelle. Proprio di fronte, sull'altra sponda, ce n'è una sola: il Pretendente. La leggenda dice che corteggiò le sorelle una per una, ma tutte lo respinsero. Lui, sconsolato, si diede al bere: e infatti la sua cascata ha la forma di una bottiglia.", f: "Le fattorie aggrappate alle pareti, come Skageflå, si raggiungevano solo con sentieri ripidissimi. Si racconta che quando arrivava l'esattore delle tasse, i contadini tirassero su la scala.", q: ['Perché la cascata del Pretendente ha la forma di una bottiglia?', ['Si diede al bere dopo i rifiuti delle sorelle', 'Era un mercante di vino', 'Un troll la riempì di birra']] },
    ornes: { t: 'La strada delle aquile', s: "La Ørnevegen, la «strada delle aquile», sale da Geiranger con 11 tornanti fino alla curva di Ørnesvingen. Aperta nel 1955, regala la vista più famosa sul Geirangerfjord e sulle Sette Sorelle.", f: "Non lontano, sopra il fiordo di Sunnylvsfjorden, la montagna di Åkerneset ha una grande spaccatura che viene sorvegliata giorno e notte: se la roccia cadesse in acqua, solleverebbe un'onda enorme.", q: ['Quanti tornanti ha la strada delle aquile?', ['11', '3', '27']] },
    troll: { t: 'La scala dei troll', s: "Trollstigen, la «scala dei troll», sale la montagna con 11 tornanti e pendenze fino al 10%. Ci vollero anni di lavoro, in gran parte a mano, e fu inaugurata nel 1936 alla presenza del re Haakon VII. D'inverno chiude: la neve la seppellisce.", f: "Le cime intorno si chiamano il Re, la Regina e il Vescovo. Nelle leggende norvegesi i troll diventano pietra se li colpisce la luce del sole: chissà quante di queste montagne erano troll sorpresi dall'alba.", q: ['Che cosa succede ai troll se li colpisce il sole?', ['Diventano pietra', 'Diventano invisibili', 'Si trasformano in aquile']] },
    tveggen: { t: 'Il muro dei troll', s: "Trollveggen è la parete verticale più alta d'Europa: circa mille metri di roccia che in cima strapiombano in avanti. Fu scalata per la prima volta nel 1958 ed è ancora una delle salite più temute dagli alpinisti.", f: "Negli anni Ottanta divenne famosa per il base jumping, i lanci con il paracadute dalla parete. Dopo diversi incidenti, dal 1986 è vietato.", q: ['Che cosa è vietato su Trollveggen dal 1986?', ['Il base jumping', "L'arrampicata", 'Il volo dei droni']] },
    musk: { t: "I sopravvissuti dell'era glaciale", s: "I buoi muschiati vivevano qui ai tempi dei mammut, poi scomparvero dalla Scandinavia. Furono riportati sul Dovrefjell dalla Groenlandia, prima nel 1932 e poi tra la fine degli anni Quaranta e i primi anni Cinquanta: oggi il branco conta qualche centinaio di animali.", w: 'Stai ad almeno 200 metri: un bue muschiato può caricare, e corre più veloce di te.', f: "Dovre è nel giuramento più famoso della Norvegia: nel 1814, a Eidsvoll, i padri della Costituzione promisero di restare «uniti e fedeli finché crolleranno i monti di Dovre».", q: ['Da dove furono riportati i buoi muschiati?', ['Dalla Groenlandia', 'Dalla Siberia', "Dall'Islanda"]] },
    // Islanda
    vidgelmir: { t: 'Il tunnel lasciato dal fuoco', s: "Più di mille anni fa la lava dello Hallmundarhraun scendeva verso valle. In superficie si raffreddò e diventò una crosta, mentre sotto il fiume di fuoco continuava a scorrere. Quando la lava si svuotò, rimase un tunnel lungo circa un chilometro e mezzo.", f: "Dentro la grotta sono stati trovati resti dell'epoca vichinga: qualcuno la frequentava già poco dopo l'arrivo dei primi coloni.", q: ['Come si forma un tunnel di lava?', ['La lava scorre sotto una crosta già solidificata', "L'acqua scava la roccia per secoli", 'Lo scavano gli uomini']] },
    latrabjarg: { t: "La fine dell'Europa", s: "Látrabjarg è il punto più occidentale dell'Islanda: una scogliera lunga 14 chilometri e alta fino a 440 metri, dove d'estate nidificano milioni di uccelli marini, pulcinelle di mare comprese.", f: "Nel dicembre del 1947 un peschereccio inglese, il Dhoon, naufragò sotto la scogliera. I contadini della zona si calarono con le corde lungo la parete ghiacciata e salvarono dodici marinai.", q: ['Quale uccello nidifica sulla scogliera?', ['La pulcinella di mare', 'Il pinguino', 'Il fenicottero']] },
    dynjandi: { t: 'La rimbombante', s: "Dynjandi vuol dire «la rimbombante»: scende per un centinaio di metri allargandosi come un velo. Sotto, il fiume salta ancora in una serie di cascate più piccole, ognuna con il suo nome.", f: "Gli islandesi di oggi riescono a leggere le saghe scritte nel Medioevo: la loro lingua è cambiata pochissimo rispetto al norreno dei vichinghi.", q: ['Che cosa vuol dire Dynjandi?', ['La rimbombante', 'La silenziosa', 'La bianca']] },
    godafoss: { t: 'La cascata degli dei', s: "Nell'anno 1000 l'Islanda doveva scegliere tra gli antichi dei e il cristianesimo. Il saggio Þorgeir rimase un giorno e una notte sotto il suo mantello di pelliccia a riflettere, poi decise: tutti cristiani. Tornato a casa, si racconta che gettò nella cascata le statue degli dei pagani.", f: "Il parlamento islandese, l'Alþingi, fu fondato nel 930: è uno dei più antichi del mondo ancora in funzione.", q: ['Che cosa fece Þorgeir per decidere?', ['Rimase un giorno e una notte sotto il mantello', 'Lanciò una moneta', 'Fece una gara di forza']] },
    askja: { t: 'Il cratere della Luna', s: "Askja è una caldera, un enorme cratere sprofondato. Dopo la grande eruzione del 1875 si è formato l'Öskjuvatn, uno dei laghi più profondi d'Islanda, e accanto il piccolo cratere Víti, con l'acqua tiepida color latte. Nel 1907 il geologo Walther von Knebel e il pittore Max Rudloff uscirono in barca sul lago e non tornarono mai più.", f: "Nel 1965 e nel 1967 gli astronauti delle missioni Apollo vennero ad allenarsi qui: il paesaggio somigliava alla Luna.", q: ['Perché gli astronauti vennero ad Askja?', ['Il paesaggio somigliava alla Luna', "Per vedere l'aurora", 'Per provare le tute nel freddo']] },
    dettifoss: { t: 'La più potente', s: "Il fiume Jökulsá á Fjöllum nasce dal ghiacciaio Vatnajökull e qui salta 44 metri in un canyon largo un centinaio: è la cascata più potente d'Europa. L'acqua è grigia perché trasporta la polvere di roccia macinata dal ghiacciaio.", f: "Il film Prometheus di Ridley Scott si apre proprio qui.", q: ["Perché l'acqua di Dettifoss è grigia?", ['Porta la roccia macinata dal ghiacciaio', 'È inquinata', 'Riflette le nuvole']] },
    kerlingarfjoll: { t: 'La troll di pietra', s: "Il nome vuol dire «montagne della vecchia»: una guglia di roccia, la Kerling, sarebbe una troll sorpresa dal sole mentre tornava a casa e rimasta pietrificata. Intorno, nella valle di Hveradalir, il terreno fuma e ribolle tra montagne gialle e rosse.", f: "Le montagne hanno quei colori perché sono di riolite, una roccia vulcanica chiara trasformata dal calore e dai gas del sottosuolo.", q: ["Che cos'è la Kerling, secondo la leggenda?", ['Una troll diventata pietra', 'Una regina vichinga', 'Una nave arenata']] },
    landmannalaugar: { t: 'Le montagne a strisce', s: "Le montagne di Landmannalaugar sono a strisce rosa, verdi, gialle e azzurre: la riolite cambia colore con i minerali che contiene. Ai piedi della colata di lava Laugahraun sgorga una sorgente calda dove ci si può immergere.", f: "Da qui parte il Laugavegur, uno dei trekking più famosi del mondo: 55 chilometri fino a Þórsmörk, la «foresta di Thor».", q: ['Che cosa si può fare ai piedi della colata di lava?', ['Il bagno in una sorgente calda', 'Pattinare sul ghiaccio', 'Visitare una miniera']] },
    jokulsarlon: { t: 'La laguna degli iceberg', s: "Jökulsárlón è giovane: ha cominciato a formarsi negli anni Trenta, quando il ghiacciaio Breiðamerkurjökull ha iniziato a ritirarsi. Oggi è il lago più profondo d'Islanda, e gli iceberg che si staccano galleggiano lentamente verso il mare, fino alla spiaggia di sabbia nera dove brillano come diamanti.", f: "Qui sono state girate scene di due film di James Bond: Bersaglio mobile e La morte può attendere, con un inseguimento in auto sul ghiaccio.", q: ['Dove finiscono gli iceberg della laguna?', ['In mare, sulla spiaggia nera', 'Restano lì per sempre', 'Si sciolgono in un giorno']] },
    // Croazia
    plit: { t: 'La pioggia della Regina Nera', s: "Racconta una leggenda che un'estate la siccità era così terribile che la gente pregò perfino la misteriosa Regina Nera. Lei mandò una pioggia che durò giorni e giorni, finché l'acqua riempì la valle e nacquero i laghi. Nel 1979 Plitvice è stato uno dei primi luoghi al mondo a entrare nel Patrimonio dell'UNESCO.", f: "Le barriere tra un lago e l'altro sono di travertino: muschi e alghe trattengono il calcare dell'acqua e le fanno crescere di circa un centimetro l'anno. Per proteggerle, fare il bagno è vietato.", q: ['Che cosa fa crescere le barriere tra i laghi?', ['Muschi e alghe che trattengono il calcare', 'I castori', 'La sabbia portata dal vento']] },
    krka: { t: 'La luce del fiume', s: "Skradinski buk scende in 17 gradini di travertino. Lungo le passerelle si vedono ancora i vecchi mulini ad acqua dove per secoli si è macinato il grano.", f: "Nel 1895 sulla Krka entrò in funzione la centrale di Jaruga, una delle prime al mondo a corrente alternata: grazie a lei Šibenik ebbe presto le strade illuminate con la luce elettrica.", q: ['Che cosa illuminò la centrale di Jaruga?', ['Le strade di Šibenik', 'Il faro di Spalato', 'Il palazzo di Zagabria']] },
    visovac: { t: "L'isola dei frati", s: "Su un isolotto in mezzo alla Krka vivono i frati francescani, arrivati qui nel 1445. Il convento, circondato dagli alberi e dall'acqua, custodisce libri antichi e una pace che si sente anche dal battello.", f: "In Croazia per secoli si è scritto anche con la glagolitica, il più antico alfabeto slavo: è quello delle lettere misteriose in cima a queste pagine.", q: ['Chi vive sull\'isola di Visovac?', ['I frati francescani', 'Una famiglia di pescatori', 'Nessuno, è disabitata']] },
    zagreb: { t: 'Il cannone di mezzogiorno', s: "Ogni giorno a mezzogiorno, dal 1877, dalla torre Lotrščak spara il cannone di Grič. La leggenda dice che una volta, con un solo colpo, centrò il pollo che il pascià turco stava mangiando sull'altra riva: l'esercito si spaventò e se ne andò.", f: "Le tegole colorate del tetto di San Marco disegnano due stemmi: a sinistra quello del Regno di Croazia, Dalmazia e Slavonia, a destra quello di Zagabria.", q: ['A che ora spara il cannone di Grič?', ['A mezzogiorno', 'A mezzanotte', "All'alba"]] }
  };

  const COVER = {
    no: ['Il libro delle saghe', 'Leggende, storie e curiosità della Norvegia, da leggere prima di partire.'],
    is: ['Il libro delle saghe', "Storie dell'isola dove le saghe sono nate, un capitolo per luogo."],
    hr: ['Il libro delle storie', 'Leggende e curiosità della Croazia, con le lettere della glagolitica.']
  }[REG];

  // ——— stato: sigilli conquistati (su questo telefono) ———
  const SK = 'saga:' + TID;
  const st = () => lsG(SK, { seals: {}, dec: {} });
  const save = s => lsS(SK, s);
  const chapters = () => SC.map(s => ({ ...s, sg: SAGA[s.k] }));
  const sealCount = () => { const s = st().seals; return chapters().filter(c => s[c.k]).length; };

  // ——— 1. SFONDO A TEMA ———
  const TINT = { no: ['rgba(28,74,102,.13)', 'rgba(127,179,209,.10)', 'rgba(28,74,102,.09)', 'rgba(127,179,209,.07)'], is: ['rgba(31,122,108,.14)', 'rgba(110,214,180,.09)', 'rgba(31,122,108,.09)', 'rgba(110,214,180,.07)'], hr: ['rgba(14,120,140,.14)', 'rgba(110,200,214,.09)', 'rgba(14,120,140,.09)', 'rgba(110,200,214,.07)'] }[REG];
  const RIDGE = {
    no: 'M0 118V70l22-18 14 10 26-44 18 30 14-12 30 42 20-22 24 30 28-50 22 36 16-14 26 30 22-24 30 40 22-30 26 24V118z',
    is: 'M0 118V86l40-6 30-26h70l26 20 40-4 34-30h60l22 22 40 8 38-12V118z',
    hr: 'M0 118V88c30-14 60-20 92-10s58 4 86-12 66-14 98 4 60 10 82-2 30-6 42-4V118z'
  }[REG];
  const RIDGE2 = { no: 'M0 118V92l30-14 24 12 34-26 26 20 30-10 28 18 36-24 30 22 28-12 34 18 30-16 30 14 40-8V118z', is: 'M0 118V98l60-8 50 6 70-10 60 8 70-6 90 10V118z', hr: 'M0 118V100c40-8 80-10 120-2s80 6 120-4 80-6 160 2V118z' }[REG];
  function ridgeURL() {
    const c = 'rgb(' + (REG === 'no' ? '28,74,102' : REG === 'is' ? '31,122,108' : '14,120,140') + ')';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 118" preserveAspectRatio="none"><path d="${RIDGE}" fill="${c}" fill-opacity=".07"/><path d="${RIDGE2}" fill="${c}" fill-opacity=".06"/></svg>`;
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  }
  // Linee di livello come su una carta topografica: rumore morbido + "marching squares"
  function topoURL() {
    const W = 420, H = 900, cs = 7, cw = Math.ceil(W / cs) + 1, ch = Math.ceil(H / cs) + 1;
    let seed = 0; for (const ch2 of TID) seed = (seed * 31 + ch2.charCodeAt(0)) >>> 0;
    const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
    const G = 12, grid = Array.from({ length: (G + 1) * (G * 2 + 1) }, rnd);
    const val = (x, y, s) => { // rumore a valori, interpolato morbido
      const gx = x / s, gy = y / s, x0 = Math.floor(gx), y0 = Math.floor(gy), fx = gx - x0, fy = gy - y0;
      const at = (i, j) => grid[((j % (G * 2 + 1)) * (G + 1) + (i % (G + 1)))];
      const sm = t => t * t * (3 - 2 * t), a = at(x0, y0), b = at(x0 + 1, y0), c = at(x0, y0 + 1), d = at(x0 + 1, y0 + 1);
      return a + (b - a) * sm(fx) + (c - a) * sm(fy) + (a - b - c + d) * sm(fx) * sm(fy);
    };
    const f = new Float32Array(cw * ch);
    for (let j = 0; j < ch; j++) for (let i = 0; i < cw; i++) { const x = i * cs, y = j * cs; f[j * cw + i] = val(x, y, 210) * .62 + val(x + 50, y + 90, 95) * .28 + val(x, y, 40) * .10; }
    const cv = document.createElement('canvas'); cv.width = W * 2; cv.height = H * 2;
    const g = cv.getContext('2d'); g.scale(2, 2); g.lineWidth = 1.1; g.strokeStyle = '#000'; g.lineCap = 'round';
    for (let lv = .18; lv < .9; lv += .045) {
      g.beginPath();
      for (let j = 0; j < ch - 1; j++) for (let i = 0; i < cw - 1; i++) {
        const a = f[j * cw + i], b = f[j * cw + i + 1], c = f[(j + 1) * cw + i + 1], d = f[(j + 1) * cw + i];
        const idx = (a > lv ? 8 : 0) | (b > lv ? 4 : 0) | (c > lv ? 2 : 0) | (d > lv ? 1 : 0);
        if (idx === 0 || idx === 15) continue;
        const x = i * cs, y = j * cs, t = (p, q) => (lv - p) / (q - p);
        const T_ = [x + cs * t(a, b), y], R = [x + cs, y + cs * t(b, c)], B = [x + cs * t(d, c), y + cs], L = [x, y + cs * t(a, d)];
        const seg = { 1: [L, B], 2: [B, R], 3: [L, R], 4: [T_, R], 5: [L, T_, B, R], 6: [T_, B], 7: [L, T_], 8: [L, T_], 9: [T_, B], 10: [T_, R, L, B], 11: [T_, R], 12: [L, R], 13: [B, R], 14: [L, B] }[idx];
        for (let k = 0; k < seg.length; k += 2) { g.moveTo(seg[k][0], seg[k][1]); g.lineTo(seg[k + 1][0], seg[k + 1][1]); }
      }
      g.globalAlpha = Math.abs((lv * 100 | 0) % 18) < 5 ? 1 : .55; g.stroke();
    }
    return 'url(' + cv.toDataURL('image/png') + ')';
  }
  function paperURL() {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .30  0 0 0 0 .12  0 0 0 .16 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`;
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  }
  const root = document.documentElement;
  root.style.setProperty('--esp-t1', TINT[0]); root.style.setProperty('--esp-t2', TINT[1]); root.style.setProperty('--esp-g1', TINT[2]); root.style.setProperty('--esp-g2', TINT[3]);
  root.style.setProperty('--esp-ridge', ridgeURL()); root.style.setProperty('--esp-paper', paperURL());
  let topoDone = false;
  function applyBg() {
    const on = lsG('sfondo', 'paesaggio') === 'paesaggio';
    if (on && !topoDone) { topoDone = true; root.style.setProperty('--esp-topo', topoURL()); }
    root.classList.toggle('bgx', on);
  }
  applyBg();

  // ——— 2. IL LIBRO ———
  let bk = null, cur = 0, busy = false;
  const LAST = () => chapters().length + 1;      // 0 = indice, 1..n = capitoli, n+1 = fine
  const emblem = () => {
    const r = 92, letters = ALPHA.split('');
    return `<svg viewBox="0 0 240 240" aria-hidden="true"><defs><path id="ec" d="M120 120m-${r},0a${r},${r} 0 1,1 ${r * 2},0a${r},${r} 0 1,1 -${r * 2},0"/></defs>
      <circle cx="120" cy="120" r="112" fill="none" stroke="#d6aa5c" stroke-width="2.5"/><circle cx="120" cy="120" r="76" fill="none" stroke="#d6aa5c" stroke-width="1.5"/>
      <text font-size="17" fill="#e8c77a" style="font-family:'Noto Sans Runic','Noto Sans Glagolitic',serif" letter-spacing="3.2"><textPath href="#ec">${letters.join(' ')}</textPath></text>
      ${REG === 'hr' ? '<path d="M120 62 L134 112 L178 120 L134 128 L120 178 L106 128 L62 120 L106 112Z" fill="#d6aa5c" opacity=".85"/>'
      : '<g stroke="#e8c77a" stroke-width="3" stroke-linecap="round" fill="none"><path d="M120 54v132M63 87l114 66M63 153l114-66"/><path d="M120 54l-9 12M120 54l9 12M120 186l-9-12M120 186l9-12M63 87l14 2M63 87l5 13M177 153l-14-2M177 153l-5-13M63 153l5-13M63 153l14-2M177 87l-5 13M177 87l-14 2"/></g><circle cx="120" cy="120" r="9" fill="#d6aa5c"/>'}</svg>`;
  };
  const waxSVG = ch => `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 4c7 0 9 6 15 8s12-1 15 4 0 10 3 15 9 7 8 13-6 8-6 14 5 9 2 14-10 4-14 8-5 11-11 12-9-4-15-4-10 6-15 3-4-10-9-13-12-2-14-8 2-10 0-15-8-8-5-14 9-6 11-11-1-11 4-15 11 0 16-4 6-11 13-11z" fill="#a8231a"/><circle cx="50" cy="50" r="31" fill="none" stroke="#7a140d" stroke-width="3"/><circle cx="50" cy="50" r="31" fill="#b42a1f"/><text x="50" y="63" text-anchor="middle" font-size="38" fill="#ffd6c8" fill-opacity=".6" stroke="#6d120b" stroke-width=".8" style="font-family:'Noto Sans Runic','Noto Sans Glagolitic',serif">${ch}</text><ellipse cx="38" cy="34" rx="12" ry="6" fill="#fff" opacity=".18" transform="rotate(-30 38 34)"/></svg>`;
  const shuffle = (a, seed) => { const r = a.map((x, i) => [x, i]); let s = 0; for (const c of seed) s = (s * 33 + c.charCodeAt(0)) >>> 0; for (let i = r.length - 1; i > 0; i--) { s = (s * 1103515245 + 12345) >>> 0; const j = s % (i + 1); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const credit = c => c.cr ? `Foto: ${c.cr.u ? `<a href="${esc(c.cr.u)}" target="_blank" rel="noopener">${esc(c.cr.a)}</a>` : esc(c.cr.a)} · ${c.cr.lu ? `<a href="${esc(c.cr.lu)}" target="_blank" rel="noopener">${esc(c.cr.l)}</a>` : esc(c.cr.l)}` : '';

  function pageHTML(i) {
    const C = chapters(), S = st();
    if (i === 0) {   // indice
      const n = sealCount();
      return `<p class="chap">${esc(T.titolo)}</p><h2>Indice</h2><span class="orn">✦ ✦ ✦</span>
        <p class="center" style="margin:0">${n ? `Hai ${n} ${n === 1 ? 'sigillo' : 'sigilli'} su ${C.length}.` : `${C.length} capitoli, uno per luogo. Leggi, decifra il nome e conquista il sigillo.`}</p>
        <div class="prog" aria-hidden="true"><i style="width:${Math.round(n / Math.max(1, C.length) * 100)}%"></i></div>
        <ul class="toc">${C.map((c, k) => `<li><button type="button" data-go="${k + 1}"><span class="n">${ROMAN(k + 1)}</span><span class="d">${S.dec[c.k] ? esc(c.n) : `<span style="font-family:'Noto Sans Runic','Noto Sans Glagolitic',serif;letter-spacing:.06em">${esc(toScript(c.n))}</span>`}<small>Giorno ${c.day + 1}${c.sg ? ' · ' + esc(c.sg.t) : ''}</small></span><span class="s${S.seals[c.k] ? ' on' : ''}" aria-label="${S.seals[c.k] ? 'sigillo conquistato' : 'senza sigillo'}"></span></button></li>`).join('')}</ul>`;
    }
    if (i === LAST()) {   // fine
      const n = sealCount(), all = n === C.length;
      return `<p class="chap">Fine</p><h2>${all ? 'Il libro è completo' : 'Arrivederci al prossimo capitolo'}</h2><span class="orn">✦ ✦ ✦</span>
        <div class="center" style="margin:16px 0">${all ? waxSVG(toScript('saga')[0]) : ''}</div>
        <p class="center">${all ? `Hai conquistato tutti i ${C.length} sigilli: adesso ne sai più della guida.` : `Hai ${n} sigilli su ${C.length}. Le pagine restano qui: puoi tornare quando vuoi, anche durante il viaggio.`}</p>
        <p class="disc">Esperimento della copia di prova. Testi da rileggere prima di pubblicarli; le rune sono una trascrizione per gioco, lettera per lettera.</p>`;
    }
    const c = C[i - 1], sg = c.sg, done = !!S.seals[c.k], dec = !!S.dec[c.k], d = DAYS[c.day];
    const tk = tokens(c.n);
    const runes = dec ? `<div class="runes done" aria-hidden="true">${tk.map(t => esc(t.r)).join('')}</div>`
      : `<button type="button" class="runes" data-dec="${esc(c.k)}" aria-label="Nome scritto in ${FONT}: tocca per decifrarlo">${tk.map(t => `<span class="${t.sp ? 'sp' : ''}" data-l="${esc(t.l)}">${esc(t.r)}</span>`).join('')}</button>`;
    let seal;
    if (done) seal = `<div class="wax">${waxSVG(tokens(c.n)[0].r)}<span><b>Sigillo conquistato</b><small>Capitolo ${ROMAN(i)} completato.</small></span></div>`;
    else if (sg && sg.q) {
      const [q, opts] = sg.q;
      seal = `<p>${esc(q)}</p><div class="opts">${shuffle(opts, c.k).map(([o, k]) => `<button type="button" data-ans="${k}" data-k="${esc(c.k)}">${esc(o)}</button>`).join('')}</div>`;
    } else seal = `<p>Hai letto il capitolo?</p><button type="button" class="readbtn" data-read="${esc(c.k)}">Metti il sigillo</button>`;
    return `<p class="chap">Capitolo ${ROMAN(i)} · Giorno ${c.day + 1}</p>
      ${dec ? `<h2>${esc(c.n)}</h2>` : ''}${runes}${dec ? '' : `<p class="hint">Tocca le ${REG === 'hr' ? 'lettere' : 'rune'} per decifrare il nome</p>`}
      <p class="hook">${esc(sg ? sg.t : c.hook)}</p>
      <figure><img src="${esc(img(c.k))}" alt="${esc(c.n)}" loading="lazy" width="${c.w || 1024}" height="${c.h || 680}"><figcaption>${credit(c)}</figcaption></figure>
      <p class="story">${esc(sg ? sg.s : c.txt)}</p>
      ${sg && sg.w ? `<p class="warn">⚠ ${esc(sg.w)}</p>` : ''}
      ${sg && sg.f ? `<div class="note"><b>Lo sapevi?</b>${esc(sg.f)}</div>` : ''}
      <span class="orn">✦</span>
      <div class="seal" data-seal="${esc(c.k)}">${seal}</div>`;
  }
  function makePage(i) { const p = document.createElement('div'); p.className = 'pg'; p.innerHTML = pageHTML(i); p.dataset.i = i; return p; }
  function setNav() {
    bk.querySelector('[data-nav=prev]').disabled = cur <= 0;
    bk.querySelector('[data-nav=next]').disabled = cur >= LAST();
    bk.querySelector('.pn').textContent = cur === 0 ? 'Indice' : cur === LAST() ? 'Fine' : `${ROMAN(cur)} / ${ROMAN(chapters().length)}`;
  }
  function go(ni) {
    if (busy || ni === cur || ni < 0 || ni > LAST()) return;
    const stage = bk.querySelector('.stage'), old = stage.querySelector('.pg.cur'), nw = makePage(ni), fwd = ni > cur;
    busy = true; cur = ni; setNav();
    if (fwd) { nw.classList.add('under'); stage.insertBefore(nw, old); old.classList.remove('cur'); old.classList.add('flip-out'); }
    else { nw.classList.add('flip-in'); stage.appendChild(nw); }
    setTimeout(() => { old.remove(); nw.classList.remove('under', 'flip-in'); nw.classList.add('cur'); busy = false; }, reduced() ? 20 : 640);
  }
  function refresh() { const p = bk && bk.querySelector('.pg.cur'); if (p) { const y = p.scrollTop; p.innerHTML = pageHTML(cur); p.scrollTop = y; } }

  async function openBook(startK) {
    if (bk) return;
    await loadFonts();
    const C = chapters(), si = startK ? C.findIndex(c => c.k === startK) + 1 : 0;
    cur = si > 0 ? si : 0;
    bk = document.createElement('div'); bk.className = 'bk'; bk.setAttribute('role', 'dialog'); bk.setAttribute('aria-modal', 'true'); bk.setAttribute('aria-label', COVER[0]);
    bk.innerHTML = `<div class="bar"><button type="button" data-x aria-label="Chiudi il libro">×</button><span class="t">${esc(COVER[0])} · ${esc(T.titolo)}</span><button type="button" class="idx" data-go="0">Indice</button></div>
      <div class="stage"></div>
      <div class="nav"><button type="button" data-nav="prev" aria-label="Pagina precedente">‹</button><span class="pn"></span><button type="button" data-nav="next" aria-label="Pagina successiva">›</button></div>`;
    const stage = bk.querySelector('.stage'), first = makePage(cur); first.classList.add('cur'); stage.appendChild(first);
    if (!startK && !lsG('saga-aperto:' + TID, false)) {   // la prima volta si apre la copertina
      const cv = document.createElement('div'); cv.className = 'bkcov';
      cv.innerHTML = `${emblem()}<h2>${esc(COVER[0])}</h2><div class="rn">${esc(toScript(T.titolo))}</div><p>${esc(COVER[1])}</p><span class="open-btn">Apri il libro</span>`;
      cv.onclick = () => { cv.classList.add('open'); lsS('saga-aperto:' + TID, true); setTimeout(() => cv.remove(), 1000); };
      stage.appendChild(cv);
    }
    document.body.appendChild(bk); document.body.style.overflow = 'hidden';
    setNav();
    bk.addEventListener('click', onClick);
    // scorrere col dito per girare pagina
    let x0 = null, y0 = 0;
    stage.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; });
    stage.addEventListener('pointerup', e => { if (x0 == null) return; const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4 && !stage.querySelector('.bkcov')) go(cur + (dx < 0 ? 1 : -1)); });
    addEventListener('keydown', onKey);
  }
  function closeBook() { if (!bk) return; bk.remove(); bk = null; document.body.style.overflow = ''; removeEventListener('keydown', onKey); injectAll(); }
  function onKey(e) { if (!bk) return; if (e.key === 'Escape') closeBook(); else if (e.key === 'ArrowRight') go(cur + 1); else if (e.key === 'ArrowLeft') go(cur - 1); }
  function onClick(e) {
    const t = e.target.closest('button,[data-go]'); if (!t) return;
    if (t.matches('[data-x]')) return closeBook();
    if (t.dataset.nav) return go(cur + (t.dataset.nav === 'next' ? 1 : -1));
    if (t.dataset.go != null) return go(+t.dataset.go);
    if (t.dataset.dec) return decipher(t);
    if (t.dataset.read) return seal(t.dataset.read);
    if (t.dataset.ans != null) {
      if (t.dataset.ans === '0') { t.classList.add('ok'); setTimeout(() => seal(t.dataset.k), 350); }
      else { t.classList.remove('no'); void t.offsetWidth; t.classList.add('no'); if (navigator.vibrate) navigator.vibrate(40); }
    }
  }
  function decipher(btn) {
    const k = btn.dataset.dec, s = st(); if (s.dec[k]) return;
    btn.querySelectorAll('span.sp').forEach(x => { x.textContent = ' '; });
    const sp = [...btn.querySelectorAll('span:not(.sp)')];
    sp.forEach((x, n) => setTimeout(() => { x.classList.add('glow'); setTimeout(() => { x.textContent = x.dataset.l; x.classList.remove('glow'); x.classList.add('lat'); }, 220); }, reduced() ? 0 : n * 110));
    s.dec[k] = true; save(s);
    setTimeout(() => { if (bk) refresh(); }, reduced() ? 50 : sp.length * 110 + 700);
  }
  function seal(k) {
    const s = st(); s.seals[k] = true; save(s);
    if (navigator.vibrate) navigator.vibrate([30, 40, 60]);
    refresh();
    const w = bk && bk.querySelector('.pg.cur .wax'); if (w) { w.classList.add('new'); w.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' }); }
  }

  // ——— punti d'ingresso: scheda in Oggi, in Scopri e "Leggi la saga" su ogni luogo; scelta dello sfondo in Info ———
  const bookCard = () => {
    const C = chapters(), n = sealCount();
    return `<button type="button" class="esp-bookcard" data-esp-book><span class="ic">${REG === 'hr' ? 'Ⰰ' : 'ᛟ'}</span><span style="min-width:0"><b>${esc(COVER[0])}</b><small>${C.length} capitoli · ${n ? `${n} ${n === 1 ? 'sigillo' : 'sigilli'} su ${C.length}` : 'leggende e curiosità dei luoghi'}</small><span class="rn">${esc(toScript(T.titolo))}</span></span><span class="go">${n ? 'Continua' : 'Apri'}</span></button>`;
  };
  function injectAll() {
    if (!SC.length) return;
    const o = document.getElementById('v-oggi');
    if (o && o.children.length && !o.querySelector('[data-esp-book]')) {
      const anchor = o.querySelector('.hero') || o.firstElementChild;
      anchor && anchor.insertAdjacentHTML('afterend', bookCard());
    } else if (o) { const c = o.querySelector('[data-esp-book]'); if (c && c.outerHTML !== bookCard()) c.outerHTML = bookCard(); }
    const sc = document.getElementById('v-scopri');
    if (sc && sc.querySelector('.schead') && !sc.querySelector('[data-esp-book]')) sc.querySelector('.schead').insertAdjacentHTML('afterend', bookCard());
    if (sc) sc.querySelectorAll('article.sc').forEach(a => {
      const row = a.querySelector('.row'), k = a.id.replace(/^sc-/, '');
      if (row && !row.querySelector('[data-esp-saga]')) row.insertAdjacentHTML('afterbegin', `<button type="button" class="esp-saga-btn" data-esp-saga="${esc(k)}">📜 Leggi la saga</button>`);
    });
    const inf = document.getElementById('v-info'), tema = inf && inf.querySelector('.seg.tema:not(.esp-sf)');
    if (tema && !inf.querySelector('.esp-sf')) {
      const v = lsG('sfondo', 'paesaggio'), after = tema.nextElementSibling && tema.nextElementSibling.tagName === 'P' ? tema.nextElementSibling : tema;
      after.insertAdjacentHTML('afterend', `<h3 style="margin:18px 0 0">Sfondo <span class="esp-tag">prova</span></h3><div class="seg tema esp-sf" role="group" aria-label="Sfondo delle pagine" style="grid-template-columns:repeat(2,minmax(0,1fr))">${[['semplice', 'Semplice'], ['paesaggio', 'Paesaggio']].map(([k, n]) => `<button type="button" data-esp-bg="${k}" aria-pressed="${k === v}">${n}</button>`).join('')}</div><p class="small mute" style="margin:4px 0 0">Paesaggio: linee di livello e profilo dei monti, nei colori di questo viaggio.</p>`);
    }
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-esp-book],[data-esp-saga],[data-esp-bg]'); if (!b) return;
    if (b.dataset.espBg) { lsS('sfondo', b.dataset.espBg); applyBg(); b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); return; }
    openBook(b.dataset.espSaga || null);
  });
  const mo = new MutationObserver(() => { mo.disconnect(); try { injectAll(); } finally { watch(); } });
  const watch = () => ['v-oggi', 'v-scopri', 'v-info'].forEach(id => { const el = document.getElementById(id); el && mo.observe(el, { childList: true }); });
  injectAll(); watch();
  window.__esp = { openBook, closeBook, sealCount, chapters };   // per le prove
})();
