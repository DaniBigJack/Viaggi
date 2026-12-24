// Gli animali del viaggio: ritratti a tutto schermo, uno per animale, con una curiosità, una leggenda e una storia. Niente giochi né punti (scelta di Daniele, dic 2026).
// Si apre dalla scheda in Oggi e in Scopri. Ogni viaggio mostra solo i suoi animali: si scelgono in VIAGGI_ANIMALI.
// Stili e animazioni in animali.css. I testi sono in TESTI, i disegni in ARTE, le leggende disegnate in EMB.
(function () {
const VIAGGI_ANIMALI = { // animale → "Nel nostro viaggio" (il primo è quello sulla scheda)
no27: {
 alce: 'Lo cerchiamo ogni sera, ai margini dei boschi tra il Telemark e Dombås. A fine maggio c\'è luce fino a tardi: è un vantaggio.',
 bue: 'Il 4 giugno siamo sul Dovrefjell, casa sua. A Hjerkinn partono i safari a piedi.',
 renna: 'Passiamo su due altopiani dove vive libera: il Suleskarvegen e il Dovrefjell. Serve fortuna, e un binocolo.',
 pulcinella: 'Nidifica sull\'isola di Runde, vicino ad Ålesund. Non è sul nostro percorso, ma a Stranda non ne siamo lontani.',
 foca: 'Lungo i fiordi può capitare. Dal traghetto conviene guardare gli scogli, non solo le cascate.',
 squalo: 'Il Sognefjord supera i 1.300 metri di profondità: è il posto giusto per lui. Noi, per fortuna, passiamo sopra.' },
no27b: {
 bue: 'Il 3 ottobre siamo sul Dovrefjell, casa sua. A Hjerkinn partono i safari a piedi.',
 alce: 'Lo cerchiamo al tramonto, ai margini dei boschi tra il Telemark e Dombås. In autunno è la stagione degli amori e si muove di più.',
 renna: 'Passiamo su due altopiani dove vive libera: il Suleskarvegen e il Dovrefjell. Serve fortuna, e un binocolo.',
 foca: 'Lungo i fiordi può capitare. Dal traghetto conviene guardare gli scogli, non solo le cascate.',
 squalo: 'Il Sognefjord supera i 1.300 metri di profondità: è il posto giusto per lui. Noi, per fortuna, passiamo sopra.',
 pulcinella: 'A fine settembre è già in mare aperto: non la vedremo. Consideratelo un motivo per tornare in primavera.' },
is27a: {
 volpe: 'Il 31 agosto e il 1° settembre siamo nei Fiordi Occidentali, dove ce ne sono di più. Occhi aperti lungo la costa.',
 cavallo: 'Lo vedremo quasi ogni giorno. Sauðárkrókur, dove dormiamo il 2 settembre, è terra di allevatori.',
 pecora: 'A inizio settembre cominciano i réttir: può capitare di incrociare un gregge che scende dagli altopiani.',
 foca: 'Dal traghetto e lungo i fiordi può capitare. Conviene guardare gli scogli con la bassa marea.',
 megattera: 'Il 31 agosto attraversiamo il Breiðafjörður in traghetto: uno sbuffo all\'orizzonte potrebbe essere lei.',
 squalo: 'Vicino a Stykkishólmur, a Bjarnarhöfn, c\'è un piccolo museo dedicato proprio a lui.',
 pulcinella: 'Il 31 agosto siamo a Látrabjarg, dove nidificano a migliaia. Ma a quella data sono quasi tutte partite.',
 capodoglio: 'Passa al largo, dove il fondale è profondo. Vederlo dalla costa sarebbe un colpo di fortuna.',
 renna: 'Vive solo nell\'est dell\'isola, e questo giro non ci arriva. È nell\'altro viaggio.' },
is27b: {
 pulcinella: 'Il 12 settembre siamo a Látrabjarg, dove nidificano a migliaia. Ma a quella data sono già in mare aperto.',
 megattera: 'Il 15 settembre siamo a Húsavík: chi vuole esce in barca a cercarla. È il posto migliore d\'Islanda.',
 foca: 'Il primo giorno, il 10 settembre, ci fermiamo a Ytri Tunga: con un po\' di fortuna sono lì, distese sugli scogli.',
 cavallo: 'Lo vedremo quasi ogni giorno. Varmahlíð, dove dormiamo il 13 settembre, è terra di allevatori.',
 pecora: 'Settembre è il mese dei réttir: può capitare di incrociare un gregge che scende dagli altopiani.',
 renna: 'Tra il 16 e il 17 settembre siamo nell\'est, l\'unica zona dove vive. Occhi aperti intorno a Egilsstaðir.',
 volpe: 'Il 12 settembre siamo nei Fiordi Occidentali, dove ce ne sono di più. Occhi aperti lungo la costa.',
 squalo: 'Sullo Snæfellsnes, a Bjarnarhöfn, c\'è un piccolo museo dedicato proprio a lui.',
 capodoglio: 'Passa al largo, dove il fondale è profondo. A Húsavík è molto più facile incontrare le megattere.' },
hr27: {
 dalmata: 'A Skradin siamo in Dalmazia. Se ne incontriamo uno, è a casa sua.',
 orso: 'A Plitvice e nel Gorski Kotar siamo nel suo territorio. Lui ci evita: nel bosco basta restare sui sentieri e fare un po\' di rumore.',
 lince: 'Il 27 giugno siamo nel Gorski Kotar, uno dei suoi boschi. Quasi di sicuro ci vedrà lei.',
 lupo: 'Tra Plitvice e il Gorski Kotar siamo nel suo territorio. A giugno però ulula poco: i cuccioli sono ancora piccoli.',
 proteo: 'Camminiamo sul Carso per quasi tutto il viaggio: potrebbe essere sotto di noi in qualsiasi momento.' }
};
const TID = (window.VIAGGIO || {}).id, MIEI = (window.TRIP && TRIP.animali) || VIAGGI_ANIMALI[TID];
if (!MIEI) return;
/* ——— ARTE: disegni (400×700, disegnati per questa app) ——— */
const sp=d=>d+`<g transform="matrix(-1 0 0 1 400 0)">${d}</g>`;
const PUL=`<path d="M-90 760C-110 560 -120 440 -92 320C-70 200 10 132 110 132C210 132 262 200 262 300C262 380 236 430 214 480C240 560 250 660 250 760Z" fill="var(--nero)"/>
<path d="M214 480C240 560 250 660 250 760H60C70 640 120 540 214 480Z" fill="var(--petto)"/>
<path d="M246 236C180 188 86 200 44 266C10 322 26 398 84 424C140 446 210 432 248 400Z" fill="var(--viso)"/>
<path d="M150 296C110 304 74 326 50 360" stroke="var(--grigio)" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M240 244C318 232 402 268 440 340C430 350 424 356 412 360C372 398 312 414 240 408C250 356 250 296 240 244Z" fill="var(--rosso)"/>
<path d="M240 244C262 240 282 241 300 245C318 298 318 356 302 402C282 407 262 409 240 408C250 356 250 296 240 244Z" fill="var(--blu)"/>
<path d="M300 245C320 298 320 356 302 402" stroke="var(--giallo)" stroke-width="12" fill="none"/>
<path d="M241 242C254 296 254 356 241 410" stroke="var(--giallo)" stroke-width="15" fill="none" stroke-linecap="round"/>
<path d="M346 262C362 302 362 346 350 386M384 284C396 312 397 342 388 372" stroke="var(--solco)" stroke-width="8" fill="none" stroke-linecap="round"/>
<path d="M250 340C310 336 372 342 436 344" stroke="var(--nero)" stroke-width="4" fill="none" opacity=".75"/>
<ellipse cx="243" cy="350" rx="17" ry="24" fill="var(--giallo)"/><path d="M243 332v36" stroke="var(--rosso)" stroke-width="4"/>
<path d="M150 238L196 292L136 302Z" fill="var(--grigio)"/><path d="M138 312H190L180 324H146Z" fill="var(--grigio)"/>
<g class="oc"><circle cx="164" cy="288" r="22" fill="var(--rosso)"/><circle cx="164" cy="288" r="14" fill="#10131f"/><circle cx="169" cy="282" r="4.6" fill="#fff"/></g>`;
const VOL=`<ellipse cx="200" cy="640" rx="190" ry="170" fill="var(--ombra)"/>${sp('<path d="M200 470C120 474 60 540 40 760H200Z" fill="var(--pelo)"/>')}
<path d="M200 520L164 566L180 562L168 610L190 596L200 640L210 596L232 610L220 562L236 566Z" fill="var(--ombra)"/>
${sp(`<path d="M74 330C34 250 34 176 62 140C108 148 146 192 160 250Z" fill="var(--pelo)"/><path d="M84 292C62 240 60 200 72 176C100 188 122 214 132 248Z" fill="var(--orecchio)"/>`)}
${sp('<path d="M201 214C130 212 82 256 66 326L28 372L62 372L40 414L84 410L78 448C118 462 160 500 201 504Z" fill="var(--pelo)"/>')}
${sp('<path d="M28 372L62 372L40 414L84 410L78 448C118 462 160 500 200 504V470C160 462 130 430 112 396C94 376 74 366 28 372Z" fill="var(--ombra)"/>')}
${sp('<path d="M200 470C176 466 156 440 152 410C164 384 184 372 200 372Z" fill="var(--muso)"/><g class="oc"><path d="M106 340C122 318 152 320 164 346C144 362 122 360 106 340Z" fill="#1c1a22"/><circle cx="138" cy="342" r="11" fill="var(--occhio)"/><circle cx="138" cy="342" r="6" fill="#1c1a22"/><circle cx="142" cy="338" r="2.6" fill="#fff"/></g><path d="M200 452C190 466 174 468 164 460" stroke="#1c1a22" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M182 250C186 290 184 320 178 350" stroke="var(--ombra)" stroke-width="7" fill="none" stroke-linecap="round"/>')}
<path d="M172 414C180 402 220 402 228 414C224 434 208 442 200 442C192 442 176 434 172 414Z" fill="#1c1a22"/><path d="M200 440V454" stroke="#1c1a22" stroke-width="5"/>`;
const REN=`${sp('<path d="M166 262C146 214 70 206 42 136C22 84 40 26 70 -40M44 140C10 128 -14 100 -24 60M38 84C14 70 0 44 -2 10M96 200C62 206 36 200 14 182M160 250C150 208 146 180 168 142C176 126 176 110 168 92M160 158C142 146 136 130 136 112" stroke="var(--palco)" stroke-width="17" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')}
${sp('<path d="M200 520C120 520 60 600 20 900H200Z" fill="var(--collo)"/>')}
<path d="M200 540L150 600L170 604L148 680L178 664L200 760L222 664L252 680L230 604L250 600Z" fill="var(--chiaro)"/>
${sp('<path d="M140 300C104 268 48 266 16 292C40 330 92 342 138 332Z" fill="var(--pelo)"/><path d="M126 306C98 288 62 284 38 294C62 314 96 322 128 318Z" fill="var(--scuro)"/>')}
<path d="M200 236C258 236 286 276 284 330C282 386 262 420 254 470C252 520 236 560 200 560C164 560 148 520 146 470C138 420 118 386 116 330C114 276 142 236 200 236Z" fill="var(--pelo)"/>
<path d="M200 262C222 262 232 300 226 350C222 400 230 440 238 476C232 500 216 506 200 506C184 506 168 500 162 476C170 440 178 400 174 350C168 300 178 262 200 262Z" fill="var(--scuro)"/>
<path d="M200 486C234 486 250 500 250 520C246 548 226 562 200 562C174 562 154 548 150 520C150 500 166 486 200 486Z" fill="var(--chiaro)"/>
<path d="M200 500C220 498 232 504 230 516C224 530 212 534 200 534C188 534 176 530 170 516C168 504 180 498 200 500Z" fill="#241a1c"/><path d="M200 534V544M180 550C192 556 208 556 220 550" stroke="#241a1c" stroke-width="4" fill="none" stroke-linecap="round"/>
${sp('<circle class="luce" cx="141" cy="352" r="46" fill="var(--luce)" opacity=".28"/><g class="oc"><path d="M116 350C124 328 154 326 166 354C152 374 126 374 116 350Z" fill="#241a1c"/><circle cx="141" cy="351" r="17" fill="var(--luce)"/><circle cx="141" cy="351" r="7" fill="var(--luce2)"/><circle cx="147" cy="345" r="3.6" fill="#fff"/></g>')}`;
const COD=[ // disegni bianchi sotto la coda (metà sinistra)
'<path d="M196 300C150 290 96 250 30 214C44 262 104 306 170 330Z"/><path d="M190 356C182 340 176 330 160 322L186 312Z"/>',
'<path d="M184 276C150 272 120 256 92 238C104 274 140 300 186 306Z"/><circle cx="62" cy="236" r="9"/><circle cx="82" cy="262" r="6"/><circle cx="50" cy="218" r="5"/><path d="M130 312L172 330L166 338L126 318Z"/>',
'<path d="M20 200C50 214 74 226 96 244L84 276C52 256 28 232 20 200Z"/><path d="M112 252L128 262L108 296L96 286ZM142 270L156 276L140 316L126 306Z"/><circle cx="178" cy="300" r="8"/>'];
const MEG=i=>`<path d="M-1500 470H1900V1100H-1500Z" fill="var(--mare)"/><path d="M-1500 470H-300C-200 454 -100 486 0 470S200 454 300 470S520 486 700 470H1900V500H-1500Z" fill="var(--onda)"/>
<g class="alza"><path d="M164 540C176 440 172 390 150 340H250C228 390 224 440 236 540Z" fill="var(--pelle)"/>
${sp(`<path d="M200 300C180 262 120 226 8 188C10 250 60 306 130 334C160 346 186 350 200 372Z" fill="var(--pelle)"/><g fill="#f3f8fb">${COD[i]}</g><path d="M200 372C186 350 160 346 130 334C60 306 10 250 8 188C22 234 66 280 116 300C150 314 184 322 200 344Z" fill="var(--bordo)" opacity=".55"/><path d="M40 268L36 330M84 304L82 384M124 326L122 372M150 344L148 420" class="gocce" stroke="#d6f1f5" stroke-width="5" stroke-linecap="round" stroke-dasharray="14 12"/>`)}
<path d="M200 300V372" stroke="var(--bordo)" stroke-width="5"/></g>
<path d="M96 506C120 480 150 494 164 484C180 498 220 498 236 484C252 494 282 480 304 506C270 520 130 520 96 506Z" fill="#e8f7f8"/>
<path class="onda" d="M-60 560q26-12 52 0t52 0 52 0M250 600q26-12 52 0t52 0 52 0M60 650q26-12 52 0t52 0" stroke="var(--onda)" stroke-width="7" fill="none" stroke-linecap="round"/>`;
const PV='--nero:#1a1c2b;--petto:#fff;--viso:#fff;--rosso:#f2542d;--blu:#51698c;--giallo:#ffc53a;--solco:#ffd98a;--grigio:#5f6f86;';


const R=[
{k:'pulcinella',n:'Pulcinella di mare',v:['--bg:#ffb43b;--ink:#1a1c2b;'+PV,'--bg:#1b1147;--ink:#c9fff0;--nero:#0c0828;--petto:#4a3f9a;--viso:#5b4fb0;--rosso:#3b2280;--blu:#2a1a66;--giallo:#4dffd8;--solco:#4dffd8;--grigio:#372a80'],
 art:`<g transform="translate(26 88) scale(.82)"><g class="testa-p">${PUL}</g></g>`},
{k:'volpe',n:'Volpe artica',v:['--bg:#2f6fb5;--ink:#fff;--pelo:#fff;--ombra:#c4d9ee;--orecchio:#8fb2d6;--muso:#e6f0f9;--occhio:#f0a63a','--bg:#e2a33c;--ink:#33200f;--pelo:#6d4b36;--ombra:#4b3225;--orecchio:#2f1f18;--muso:#c7a27e;--occhio:#ffc75a'],
 art:`<g transform="translate(20 62) scale(.9)"><g class="resp">${VOL}</g></g>`},
{k:'renna',n:'Renna',v:['--bg:#e9c46a;--ink:#3a2016;--pelo:#8b5a3c;--scuro:#6b412b;--chiaro:#f6e6cb;--collo:#a87450;--palco:#5a3423;--luce:#ffd23f;--luce2:#fff3b0','--bg:#10204a;--ink:#dbe8ff;--pelo:#93a3c4;--scuro:#6d7fa8;--chiaro:#e8eefb;--collo:#b7c4de;--palco:#c3cee6;--luce:#2f7dff;--luce2:#9cc6ff'],
 art:`<g transform="translate(54 116) scale(.73)"><g class="resp">${REN}</g></g>`},
{k:'megattera',n:'Megattera',v:['--bg:#ff8f6b;--ink:#14233f;--mare:#17657d;--onda:#2c8aa0;--pelle:#1c2b45;--bordo:#0f1a2e'],
 art:`<g class="cod" transform="translate(0 60)">${MEG(0)}</g>`}];

const pelo=(a,c,w=5)=>`<path d="${a}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const occhi=(x,y,r,c)=>sp(`<g class="oc"><ellipse cx="${x}" cy="${y}" rx="${r*1.35}" ry="${r}" fill="#1c1418"/><circle cx="${x+2}" cy="${y}" r="${r*.62}" fill="${c}"/><circle cx="${x+2}" cy="${y}" r="${r*.34}" fill="#1c1418"/><circle cx="${x+5}" cy="${y-4}" r="${r*.2}" fill="#fff"/></g>`);
const ALC=`${sp('<path d="M200 440C110 450 20 540 -10 900H200Z" fill="var(--collo)"/>')}
${sp('<path d="M172 246C150 232 120 236 96 220C46 208 2 180 -18 122C-6 126 4 130 12 138C6 108 8 84 18 60C28 84 36 102 46 116C46 86 52 62 64 40C74 70 80 92 86 112C92 90 102 74 116 60C120 90 124 112 126 134C138 164 154 200 184 226Z" fill="var(--palco)"/><path d="M150 214C110 196 70 180 34 146M128 188C104 168 90 150 82 128" stroke="var(--palco2)" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M150 268C118 244 76 246 46 270C72 300 116 306 150 294Z" fill="var(--pelo)"/><path d="M138 274C114 260 88 260 68 272C88 288 116 290 138 284Z" fill="var(--scuro)"/>')}
<path d="M180 510C176 560 186 600 200 640C214 600 224 560 220 510Z" fill="var(--scuro)"/>
<path d="M200 214C238 214 258 240 256 284C254 330 246 356 254 396C276 430 278 484 254 514C238 534 162 534 146 514C122 484 124 430 146 396C154 356 146 330 144 284C142 240 162 214 200 214Z" fill="var(--pelo)"/>
<path d="M200 250C218 260 222 320 220 370C224 400 246 420 252 452C240 420 160 420 148 452C154 420 176 400 180 370C178 320 182 260 200 250Z" fill="var(--scuro)"/>
<path d="M146 470C164 500 236 500 254 470C262 492 262 506 252 516C236 534 164 534 148 516C138 506 138 492 146 470Z" fill="var(--chiaro)"/>
${sp('<path d="M178 440C160 432 146 446 148 464C162 474 180 462 178 440Z" fill="#1c1418"/>')}${pelo('M200 474V502M176 512C190 518 210 518 224 512','#1c1418',5)}${occhi(162,300,13,'#c98a3c')}
<g style="opacity:var(--ac)"><path d="M-40 60q20-14 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0V-300H-40Z" fill="#1a8b9c" class="sf"/><path d="M-1600 -300H-39V60H-1600ZM439 -300H2000V60H439Z" fill="#1a8b9c" class="sf"/><g class="sale" fill="none" stroke="#c9f3f5" stroke-width="5"><circle cx="58" cy="400" r="14"/><circle cx="86" cy="362" r="8"/><circle cx="50" cy="340" r="6"/><circle cx="340" cy="430" r="11"/><circle cx="318" cy="396" r="6"/></g><path d="M30 760C10 640 60 600 34 500C70 560 60 640 60 760ZM370 760C400 640 340 610 366 520C326 580 336 650 340 760ZM330 760C340 690 300 660 310 590C280 650 296 700 300 760Z" fill="#3f9a4d"/></g>`;
const BUE=`<path d="M200 118C90 96 -20 180 -60 420V900H460V420C420 180 310 96 200 118Z" fill="var(--pelo)"/>
${sp(['M176 128C150 170 120 190 96 250','M140 124C100 160 70 200 52 280','M96 140C50 190 20 260 6 360','M40 330C20 400 10 460 8 540','M84 400C64 450 56 500 54 560','M130 440C116 480 110 520 108 570','M20 210C-6 280 -20 340 -26 420','M168 470C160 500 158 530 158 570'].map(d=>pelo(d,'var(--luce)',8)).join(''))}
<path d="M200 226C252 226 276 262 270 330C264 410 250 486 200 492C150 486 136 410 130 330C124 262 148 226 200 226Z" fill="var(--viso)"/>
<path d="M200 416C234 414 250 434 246 460C240 492 220 502 200 502C180 502 160 492 154 460C150 434 166 414 200 416Z" fill="var(--muso)"/>
${sp('<path d="M184 440C172 434 162 444 164 456C174 462 184 454 184 440Z" fill="#1c1418"/>')}${pelo('M200 456V476M180 484C192 490 208 490 220 484','#1c1418',5)}
${sp('<path d="M197 206C150 196 104 214 92 270C86 316 84 358 54 380C40 390 28 380 26 364C14 412 48 442 86 418C126 392 124 326 144 294C158 276 178 274 197 276Z" fill="var(--corno)"/><path d="M26 364C14 412 48 442 86 418C104 406 112 388 118 368C98 402 50 416 26 364Z" fill="var(--punta)"/>')}
${sp(pelo('M176 214V262M154 220C154 236 152 250 146 264M132 230C130 246 124 260 116 272','var(--punta)',5))}
${pelo('M200 204V278','var(--viso)',7)}${occhi(158,346,12,'#d59a4a')}
<g style="opacity:var(--ac)" fill="#fff" class="sf"><g class="cade">${[0,-570].map(dy=>`<g transform="translate(0 ${dy})">${Array.from({length:44},(_,i)=>`<circle cx="${(Math.abs(Math.sin(i*12.9898)*43758.5)%1*440-20).toFixed(0)}" cy="${(Math.abs(Math.sin(i*78.233)*24634.6)%1*560+10).toFixed(0)}" r="${3+(i*7)%7}"/>`).join('')}</g>`).join('')}</g>${sp('<path d="M200 112C140 100 90 118 50 160C90 140 110 150 130 136C150 146 176 128 200 134Z"/>')}</g>`;
const nuvola=(cx,cy,rx,ry,n,r)=>Array.from({length:n},(_,i)=>{const a=i/n*6.283;return`<circle cx="${(cx+rx*Math.cos(a)).toFixed(0)}" cy="${(cy+ry*Math.sin(a)).toFixed(0)}" r="${r}"/>`}).join('');
const ricci=[[70,430],[116,500],[288,506],[340,440],[60,540],[340,548],[200,560],[150,570],[256,566],[24,480],[380,490]].map(([x,y])=>pelo(`M${x-16} ${y}a16 16 0 1 1 24 12`,'var(--riccio)',7)).join('');
const PEC=`<g fill="var(--lana)"><ellipse cx="200" cy="580" rx="230" ry="190"/>${nuvola(200,560,220,176,18,48)}</g>${ricci}
${sp('<path d="M142 306C104 284 58 290 26 320C58 352 108 352 142 336Z" fill="var(--viso)"/><path d="M126 312C100 302 72 306 50 320C76 334 104 334 126 328Z" fill="var(--orec)"/>')}
<path d="M200 224C246 222 264 256 262 310C260 372 246 440 226 470C216 484 184 484 174 470C154 440 140 372 138 310C136 256 154 222 200 224Z" fill="var(--viso)"/>
<path d="M200 236C216 260 218 330 212 400C224 430 226 456 214 474C206 482 194 482 186 474C174 456 176 430 188 400C182 330 184 260 200 236Z" fill="var(--lista)"/>
${sp(pelo('M170 232C112 176 46 200 36 262C30 316 76 344 106 316C122 296 108 270 88 280','var(--corno)',30))}${sp(pelo('M150 204l-10 24M116 188l-4 26M82 192l6 24M54 218l18 16M40 256l24 2M46 294l20-12','var(--corno2)',5))}
<g fill="var(--lana)">${nuvola(200,226,40,14,9,25)}</g>${sp('<path d="M184 440C174 436 168 442 168 450C176 456 184 450 184 440Z" fill="#1c1418"/>')}${pelo('M200 448V462M182 470C192 478 208 478 218 470','#1c1418',4.5)}
${sp('<g class="oc"><ellipse cx="160" cy="322" rx="17" ry="13" fill="#1c1418"/><ellipse cx="160" cy="322" rx="13" ry="10" fill="#e0a83a"/><rect x="150" y="318" width="20" height="8" rx="3" fill="#1c1418"/></g>')}
<g style="opacity:var(--ac)"><g fill="#66738c" class="sf"><ellipse cx="60" cy="120" rx="130" ry="30"/><circle cx="20" cy="102" r="38"/><circle cx="84" cy="94" r="46"/><ellipse cx="360" cy="150" rx="120" ry="26"/><circle cx="340" cy="132" r="36"/><circle cx="390" cy="128" r="40"/></g>${pelo('M20 170l-16 40M70 170l-16 40M340 196l-14 36M384 196l-14 36','#c4cfe2',5)}</g>`;
const FOC=`<path d="M200 170C120 170 64 226 62 310C40 420 16 560 0 900H400C384 560 360 420 338 310C336 226 280 170 200 170Z" fill="var(--pelo)"/>
<path d="M200 430C140 430 110 520 100 900H300C290 520 260 430 200 430Z" fill="var(--pancia)"/>
<g fill="var(--mac)">${[[120,220,12],[150,196,7],[270,214,10],[300,250,8],[96,268,7],[230,190,7],[60,430,14],[84,490,9],[44,520,11],[338,430,13],[318,490,9],[360,520,12],[330,372,8],[72,372,8],[190,200,6],[292,290,6],[60,580,14],[346,580,14]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}"/>`).join('')}</g>
${sp('<ellipse cx="164" cy="394" rx="46" ry="38" fill="var(--pancia)"/>')}<path d="M172 352C184 342 216 342 228 352C224 376 210 384 200 386C190 384 176 376 172 352Z" fill="#141a26"/>${sp('<path d="M190 356C184 352 180 356 182 364Z" fill="#4a566c"/>')}${pelo('M200 386V408M200 408C186 424 168 424 158 414M200 408C214 424 232 424 242 414','#141a26',5)}
${sp('<g class="oc"><circle cx="132" cy="298" r="29" fill="#141a26"/><circle cx="142" cy="286" r="9" fill="#fff"/><circle cx="122" cy="308" r="4" fill="#fff"/></g><path d="M108 252q18-10 34-2" stroke="var(--mac)" stroke-width="6" fill="none" stroke-linecap="round"/>')}
${sp(pelo('M150 384C110 370 60 366 14 374M148 396C104 394 54 404 10 424M150 408C114 418 72 438 38 466M154 420C130 440 104 466 86 494','var(--baffi)',4.5))}${sp('<g fill="var(--baffi)"><circle cx="158" cy="386" r="3.6"/><circle cx="156" cy="398" r="3.6"/><circle cx="160" cy="410" r="3.6"/><circle cx="174" cy="394" r="3.6"/><circle cx="174" cy="406" r="3.6"/></g>')}
<g style="opacity:var(--ac)"><g class="traccia">${pelo('M386 376C420 330 380 300 350 290C320 270 350 230 320 216C290 200 310 160 280 150C262 144 262 130 270 124','#7ff2e4',5)}</g>${pelo('M368 330a14 14 0 1 1 14-16M334 262a12 12 0 1 1 14-12M306 190a10 10 0 1 1 12-10','#7ff2e4',4)}</g>
<g class="pesce"><path d="M270 122C250 100 214 98 192 116C214 138 250 138 270 122L292 106V138Z" fill="var(--pesce)"/><circle cx="208" cy="114" r="4" fill="#141a26"/></g>`;
const CAV=`<path d="M156 176C160 146 172 118 190 92C206 116 214 144 214 172C254 204 286 268 310 338C326 372 350 398 352 430C352 460 326 478 298 474C274 472 256 456 244 436C222 426 206 414 194 392C186 470 220 600 300 900H-160C-160 560 -80 300 40 210C80 184 120 176 156 176Z" fill="var(--pelo)"/>
<path d="M290 402C318 384 340 392 350 414C358 450 330 478 298 474C276 472 262 460 252 446C270 444 284 428 290 402Z" fill="var(--muso)"/><path d="M174 160C176 140 182 124 190 110C198 126 202 144 202 160Z" fill="var(--orec)"/>
<path d="M318 412C330 404 342 414 338 428C326 432 316 424 318 412Z" fill="#1c1418"/>${pelo('M262 456C282 462 304 458 322 448','#1c1418',5)}${pelo('M194 392C206 366 212 340 206 314','var(--orec)',7)}
<g class="oc"><path d="M226 262C236 246 258 246 268 264C258 280 238 282 226 262Z" fill="#1c1418"/><circle cx="250" cy="260" r="4.6" fill="#fff"/></g>
<g class="crini"><path d="M170 128C120 118 60 146 20 206C-60 300 -130 420 -160 640C-120 580 -110 560 -90 520C-96 600 -90 640 -80 690C-50 600 -40 560 -14 510C-14 580 0 620 20 660C24 570 34 520 54 470C64 520 80 550 104 574C92 500 100 440 124 392C130 420 142 436 160 446C146 380 160 320 184 280C186 230 184 170 170 128Z" fill="var(--crine)"/>
<path d="M170 128C214 132 250 176 262 226C272 260 290 286 300 330C274 316 262 300 252 280C254 310 262 326 264 350C234 324 222 290 216 260C212 280 214 296 212 316C188 280 170 210 170 128Z" fill="var(--crine)"/>
${pelo('M150 160C96 200 40 290 10 400M164 190C130 240 100 310 90 400M110 160C40 210 -40 320 -80 440M196 158C214 190 226 226 236 262M214 160C240 190 250 226 268 272','var(--crine2)',7)}</g>`;
const SQU=`<g class="nuota"><g class="tr" style="transform:scale(calc(var(--z)*var(--w,1)));transform-origin:334px 330px"><path d="M-470 330C-520 280 -560 230 -600 200C-570 280 -560 330 -540 360C-570 400 -584 440 -590 480C-540 450 -500 410 -462 384Z" fill="var(--pelle)"/>
<path d="M-480 330C-320 270 -120 204 80 210C230 212 340 246 386 306C392 322 380 336 356 342C260 430 60 470 -130 452C-280 440 -400 404 -480 384Z" fill="var(--pelle)"/>
<path d="M356 342C260 430 60 470 -130 452C-280 440 -400 404 -480 384C-300 410 -100 420 60 404C180 392 280 364 356 342Z" fill="var(--sotto)"/>
<path d="M-180 236C-170 206 -150 190 -124 182C-130 204 -122 218 -112 220ZM-380 292C-374 272 -360 262 -344 258C-346 272 -340 278 -334 278Z" fill="var(--scuro)"/><path d="M60 400C40 450 0 500 -60 520C-50 470 -30 430 0 400Z" fill="var(--scuro)"/>
${pelo('M96 300C88 326 90 350 100 374M124 296C116 324 118 350 128 372M152 294C144 322 146 346 156 366M180 292C172 318 174 342 184 360','var(--scuro)',7)}${pelo('M352 342C322 346 290 344 262 330','#10141f',6)}
<g fill="var(--scuro)" opacity=".55">${Array.from({length:40},(_,i)=>`<circle cx="${(i*83)%760-420}" cy="${270+(i*37)%90}" r="${3+(i*5)%6}"/>`).join('')}</g>
<circle cx="288" cy="286" r="15" fill="#10141f"/><circle cx="288" cy="286" r="10" fill="var(--occhio)"/><circle cx="292" cy="282" r="3" fill="#fff"/>${pelo('M350 288q8-2 14 4','#10141f',5)}</g></g>
<g fill="#cfe6f2" opacity=".5" class="sf">${Array.from({length:28},(_,i)=>`<circle cx="${(i*71)%400}" cy="${90+(i*53)%460}" r="${1.5+(i%3)}"/>`).join('')}</g>`;
const capo=`<path d="M146 136C150 96 250 90 262 132C276 200 276 300 256 380C246 426 232 470 218 516C246 524 278 546 290 578C256 572 226 568 204 554C182 568 152 572 118 578C130 546 160 524 188 516C174 470 158 426 150 380C136 300 138 200 146 136Z" fill="var(--pelle)"/>
<path d="M240 176C252 236 254 300 240 352C232 330 224 300 222 262C222 230 226 200 240 176Z" fill="var(--sotto)"/>${pelo('M239 178C232 220 230 290 238 350','#0b1326',5)}
<path d="M196 372C206 396 206 426 194 448C180 432 172 408 176 386Z" fill="var(--scuro)"/><path d="M152 396C138 410 138 424 146 434L158 420Z" fill="var(--pelle)"/>
${pelo('M166 150C162 200 162 260 168 320M190 130C186 160 186 190 188 214M162 420C168 440 174 458 180 476M196 480C198 494 200 504 202 514','var(--scuro)',6)}`;
const CAP=`<g style="opacity:var(--al);transition:opacity .7s"><g transform="translate(-58 150) scale(.62)" opacity=".5">${capo}</g><g transform="translate(262 214) scale(.55)" opacity=".4">${capo}</g></g>
<g class="tr" style="transform:rotate(var(--rot));transform-origin:200px 330px">${capo}<g style="opacity:var(--al)">${pelo('M204 356q10 8 20 0','#0b1326',6)}</g><g style="opacity:var(--ac)"><circle cx="214" cy="356" r="10" fill="#0b1326"/><circle cx="217" cy="353" r="3.4" fill="#fff"/></g></g>
<g style="opacity:var(--ac)"><g transform="translate(300 330) rotate(24)"><path d="M0 0C14 -30 30 -40 40 -70C54 -44 60 -30 66 0C56 14 12 14 0 0Z" fill="#ff8a6b"/>${pelo('M8 6C2 30 12 44 4 66M22 10C20 34 28 48 22 72M36 10C38 34 32 50 40 72M52 8C58 30 50 46 60 66','#ff8a6b',6)}<circle cx="24" cy="-6" r="5" fill="#0b1326"/><circle cx="44" cy="-6" r="5" fill="#0b1326"/></g></g>`;
const DAL=`${sp('<path d="M200 440C130 450 70 540 50 900H200Z" fill="var(--bianco)"/>')}
${sp('<path d="M118 180C84 150 40 166 26 220C10 290 20 380 58 420C96 410 118 350 128 280Z" fill="var(--orec)"/><path d="M70 196C52 240 50 310 66 370" stroke="var(--orec2)" stroke-width="8" fill="none" stroke-linecap="round"/>')}
<path d="M200 130C264 128 306 164 304 236C302 290 288 330 276 366C268 440 246 494 200 496C154 494 132 440 124 366C112 330 98 290 96 236C94 164 136 128 200 130Z" fill="var(--bianco)"/>
<path d="M124 366C132 440 154 494 200 496C246 494 268 440 276 366C262 420 240 452 200 454C160 452 138 420 124 366Z" fill="var(--ombra)"/>
<g fill="var(--mac)"><ellipse cx="150" cy="190" rx="20" ry="15" transform="rotate(-24 150 190)"/><circle cx="226" cy="172" r="12"/><ellipse cx="262" cy="206" rx="14" ry="18"/><circle cx="196" cy="222" r="9"/><circle cx="124" cy="244" r="10"/><circle cx="118" cy="318" r="10"/><ellipse cx="280" cy="320" rx="8" ry="13"/><circle cx="226" cy="262" r="7"/><circle cx="184" cy="160" r="7"/><circle cx="150" cy="400" r="5"/><circle cx="162" cy="418" r="5"/><circle cx="244" cy="396" r="5"/><circle cx="236" cy="416" r="5"/><circle cx="256" cy="376" r="6"/><ellipse cx="120" cy="580" rx="20" ry="15"/><circle cx="170" cy="600" r="12"/><ellipse cx="270" cy="590" rx="20" ry="16"/><circle cx="230" cy="556" r="10"/><circle cx="90" cy="650" r="17"/><circle cx="310" cy="660" r="16"/><circle cx="200" cy="660" r="18"/></g>
${sp('<g class="oc"><path d="M126 282C140 258 172 262 180 288C164 306 138 304 126 282Z" fill="#1c1418"/><circle cx="153" cy="283" r="12" fill="#8a5a2c"/><circle cx="153" cy="283" r="7" fill="#1c1418"/><circle cx="158" cy="278" r="3.6" fill="#fff"/></g>')}
<path d="M162 366C176 350 224 350 238 366C236 392 216 406 200 408C184 406 164 392 162 366Z" fill="var(--naso)"/><path d="M178 366q22-10 44 0" stroke="#fff" stroke-width="5" opacity=".35" fill="none" stroke-linecap="round"/>
<path d="M182 446C184 484 190 508 202 508C216 508 220 484 220 446Z" fill="#ef6f7a"/>${pelo('M200 408V436M200 436C184 456 162 452 150 436M200 436C216 456 238 452 250 436','#1c1418',6)}
<path d="M118 492C150 530 250 530 282 492L290 520C250 562 150 562 110 520Z" fill="#d43d2f"/><circle cx="200" cy="560" r="17" fill="#ffc53a"/>`;
const PRO=`<path d="M-200 -200H600V60C560 60 556 120 540 120S520 70 490 70S470 170 452 170S430 70 392 66C370 66 366 130 352 130S332 70 300 66S250 90 220 74S190 60 160 70S130 116 116 116S96 66 60 68S30 150 14 150S-10 70 -40 70S-160 90 -200 60Z" fill="var(--roccia)" class="sf"/><path d="M-1600 -300H-199V60H-1600ZM599 -300H2000V60H599Z" fill="var(--roccia)" class="sf"/>
<path d="M20 720C-20 600 60 500 170 480C290 460 352 402 314 322C290 276 232 268 186 246" stroke="var(--corpo)" stroke-width="62" fill="none" stroke-linecap="round"/><path d="M20 740C-16 620 66 520 176 500C300 480 370 410 330 330" stroke="var(--ombra)" stroke-width="16" fill="none" stroke-linecap="round" opacity=".8"/>
${pelo('M250 306C246 336 226 346 220 368M220 368l-14 8M220 368l-4 16M220 368l10 12M110 520C94 548 100 560 88 578M88 578l-14 4M88 578l2 16M88 578l12 10','var(--corpo)',13)}
<g class="bran">${pelo('M212 240C226 206 250 196 268 200M216 232C222 196 238 178 256 172M206 262C214 290 206 306 196 316M196 262C196 286 184 300 172 306','var(--branchie)',9)}${pelo('M236 206l2-18M250 200l8-14M232 192l-8-14M244 180l0-16M210 290l14 4M190 286l12 10','var(--branchie)',6)}</g>
<path d="M224 220C196 196 130 188 84 214C66 224 66 238 82 246C126 270 190 284 222 268C236 258 238 232 224 220Z" fill="var(--corpo)"/>${pelo('M80 240C104 250 134 252 158 246','var(--ombra)',5)}<circle cx="136" cy="220" r="3.6" fill="var(--ombra)"/><circle cx="84" cy="224" r="2.6" fill="var(--ombra)"/>
<g style="opacity:var(--ac)" fill="none" stroke="#ffb3c6" stroke-width="4"><path class="eco" d="M62 190a56 56 0 0 0 0 84M36 172a84 84 0 0 0 0 120M10 154a112 112 0 0 0 0 156" stroke-linecap="round"/></g>`;
const tr=(a,s,x=0,y=0)=>`<g transform="translate(${200-200*s+x} ${y}) scale(${s})">${a}</g>`;
const NUOVI=[
{k:'alce',n:'Alce',v:['--ac:0;--bg:#7fb069;--ink:#1d2a17;--pelo:#6b4530;--scuro:#4e3021;--collo:#59382a;--chiaro:#c9a78b;--palco:#f0d9ae;--palco2:#cfae78','--ac:1;--bg:#0f6f80;--ink:#e6fbff;--pelo:#4f5a55;--scuro:#37443f;--collo:#3f4d49;--chiaro:#93aaa2;--palco:#c5dcc4;--palco2:#8fb59b'],
 art:tr(`<g class="resp">${ALC}</g>`,.88,0,82)},
{k:'bue',n:'Bue muschiato',v:['--ac:0;--bg:#e8703a;--ink:#2a1410;--pelo:#4a2c22;--luce:#6b4231;--viso:#2f1b17;--muso:#d9b99a;--corno:#f3e3c3;--punta:#8a6a4a','--ac:1;--bg:#a9c4d9;--ink:#14263a;--pelo:#3b2c2c;--luce:#5c4a48;--viso:#251a1c;--muso:#cdbcb0;--corno:#eef0ea;--punta:#6d6a70'],
 art:tr(`<g class="resp">${BUE}</g>`,.94,0,44)},
{k:'pecora',n:'Pecora islandese',v:['--ac:0;--bg:#4c9a7a;--ink:#0f2a20;--lana:#fff8ea;--riccio:#dccfb4;--viso:#f3e6cf;--lista:#fff8ea;--orec:#e0b8a0;--corno:#c9a56e;--corno2:#94713f','--ac:1;--bg:#46536b;--ink:#f0f4fb;--lana:#5a3b2c;--riccio:#82594a;--viso:#33211b;--lista:#f5ecdc;--orec:#7b5546;--corno:#d8c095;--corno2:#9c8253'],
 art:tr(`<g class="resp">${PEC}</g>`,.9,0,72)},
{k:'foca',n:'Foca comune',v:['--ac:0;--bg:#5cc3cf;--ink:#0d2c3a;--pelo:#9fb1bd;--pancia:#dfe8ec;--mac:#6a7f8e;--baffi:#fff;--pesce:#ff8a4c','--ac:1;--bg:#07182b;--ink:#c8fbf4;--pelo:#22384d;--pancia:#31506a;--mac:#162a3d;--baffi:#7ff2e4;--pesce:#2f5f78'],
 art:tr(`<g class="gall">${FOC}</g>`,.92,0,46)},
{k:'cavallo',n:'Cavallo islandese',v:['--bg:#f2c14e;--ink:#33180c;--pelo:#a8512b;--crine:#fbe6bd;--crine2:#dcb878;--muso:#d8906a;--orec:#7c3719','--bg:#ae4536;--ink:#fff3ea;--pelo:#33262b;--crine:#17121a;--crine2:#4d3d49;--muso:#5e474c;--orec:#1c1418','--bg:#5b8fb9;--ink:#0f2233;--pelo:#e9e2d6;--crine:#8d97a5;--crine2:#6c7685;--muso:#c2aca6;--orec:#a99a92'],
 art:tr(`<g class="resp">${CAV}</g>`,.86,-14,62)},
{k:'squalo',n:'Squalo della Groenlandia',v:['--z:.92;--bg:#143a4f;--ink:#e2f4fb;--pelle:#7a8794;--sotto:#9aa6b0;--scuro:#56626f;--occhio:#b9d8c4','--z:.36;--bg:#62b9c6;--ink:#04222c;--pelle:#8d98a3;--sotto:#b5c0c8;--scuro:#5f6b78;--occhio:#b9d8c4'],
 art:`<g transform="translate(0 40)">${SQU}</g>`},
{k:'capodoglio',n:'Capodoglio',v:['--ac:0;--al:1;--rot:0deg;--bg:#3f7fc4;--ink:#071a3a;--pelle:#4b5872;--sotto:#c9d2df;--scuro:#38445c','--ac:1;--al:0;--rot:148deg;--bg:#060d24;--ink:#d8e6ff;--pelle:#5d6c8c;--sotto:#aebbd2;--scuro:#414e6b'],
 art:tr(`<g class="gall">${CAP}</g>`,.9,0,40)},
{k:'dalmata',n:'Dalmata',v:['--bg:#2aa3b8;--ink:#06262e;--bianco:#fff;--ombra:#d5e4ea;--mac:#1c1418;--orec:#1c1418;--orec2:#40343a;--naso:#1c1418','--bg:#f4a78f;--ink:#3a1410;--bianco:#fff;--ombra:#f6ddd4;--mac:#ffffff00;--orec:#fff0ea;--orec2:#f3cfc3;--naso:#e08a8a'],
 art:tr(`<g class="resp">${DAL}</g>`,.88,0,60)},
{k:'proteo',n:'Proteo',v:['--ac:0;--bg:#5a4a78;--ink:#ffe9ef;--roccia:#41345a;--corpo:#ffd2d6;--ombra:#e79aa8;--branchie:#e8344e','--ac:1;--bg:#0d0a18;--ink:#ffb3c6;--roccia:#050409;--corpo:#4a3946;--ombra:#2e222c;--branchie:#8c2638'],
 art:tr(`<g class="gall">${PRO}</g>`,.94,0,50)}];

const ORS=`<g class="resp"><path d="M200 430C70 440 -30 560 -60 900H460C430 560 330 440 200 430Z" fill="var(--scuro)"/>
${sp('<circle cx="86" cy="190" r="50" fill="var(--pelo)"/><circle cx="90" cy="196" r="28" fill="var(--scuro)"/>')}
<path d="M200 146C290 146 346 210 346 300C346 400 284 486 200 486C116 486 54 400 54 300C54 210 110 146 200 146Z" fill="var(--pelo)"/>
${sp('<path d="M54 300C54 400 116 486 200 486V462C130 456 84 390 54 300Z" fill="var(--scuro)"/>')}
<path d="M200 300C256 300 284 344 278 392C270 440 236 466 200 466C164 466 130 440 122 392C116 344 144 300 200 300Z" fill="var(--muso)"/>
<path d="M200 176C222 176 226 240 220 300H180C174 240 178 176 200 176Z" fill="var(--scuro)" opacity=".55"/>
<path d="M162 338C172 316 228 316 238 338C238 366 214 380 200 382C186 380 162 366 162 338Z" fill="#1c1418"/><path d="M178 332q22-10 44 0" stroke="#fff" stroke-width="5" opacity=".35" fill="none" stroke-linecap="round"/>
${pelo('M200 382V412M200 412C186 432 164 430 154 416M200 412C214 432 236 430 246 416','#1c1418',6)}
<g style="opacity:var(--al)">${sp('<g class="oc"><circle cx="140" cy="274" r="15" fill="#1c1418"/><circle cx="145" cy="268" r="5" fill="#fff"/></g>')}</g>
<g style="opacity:var(--ac)">${sp(pelo('M118 276C128 290 152 290 162 276','#1c1418',7))}</g>
</g><g class="nv" style="opacity:var(--ac)"><path d="M-1600 520C-900 470 -300 540 0 510S260 450 420 500S1200 540 2000 500V1100H-1600Z" fill="#fff"/><path d="M-1600 -300H2000V60C1700 90 1500 60 1200 90S800 60 560 96S330 150 200 104S0 120 -160 84S-700 100 -1600 60Z" fill="#fff"/><path d="M106 160C80 150 60 160 50 176C70 170 86 176 98 184ZM294 160C320 150 340 160 350 176C330 170 314 176 302 184ZM200 138C160 138 130 150 112 172C150 160 170 168 200 162S260 164 288 172C270 150 240 138 200 138Z" fill="#fff"/></g>
<g style="opacity:var(--ac)" fill="var(--ink)" font-family="Dela"><g class="zz"><text x="344" y="128" font-size="28">z</text><text x="362" y="100" font-size="40">z</text></g></g>`;
const LIN=`<g fill="none" stroke="var(--ink)" stroke-width="4" stroke-dasharray="3 13" stroke-linecap="round" style="opacity:var(--ac)"><path d="M200 196C240 192 262 200 276 214L322 116L336 226C358 262 352 300 344 330L372 392L322 408L316 456C286 474 244 500 200 506C156 500 114 474 84 456L78 408L28 392L56 330C48 300 42 262 64 226L78 116L124 214C138 200 160 192 200 196Z"/><path d="M130 486C90 560 70 660 60 900M270 486C310 560 330 660 340 900"/></g>
<g style="opacity:var(--al)">${sp('<path d="M200 470C120 480 70 580 50 900H200Z" fill="var(--pelo)"/>')}<path d="M200 500C160 520 150 640 150 900H250C250 640 240 520 200 500Z" fill="var(--chiaro)"/>
${sp('<path d="M60 240C44 190 52 140 78 112C110 134 136 172 146 220Z" fill="var(--pelo)"/><path d="M80 226C68 190 72 160 84 144C104 162 118 188 124 214Z" fill="var(--scuro)"/><path d="M70 128C64 96 66 66 82 34C88 66 92 96 90 124Z" fill="var(--scuro)"/>')}
${sp('<path d="M66 300C40 320 30 350 32 396L62 388L52 440L92 424L96 470C130 490 170 500 200 502V420Z" fill="var(--chiaro)"/><path d="M66 300C40 320 30 350 32 396L62 388L66 340ZM96 470C130 490 170 500 200 502L196 484C160 480 124 466 110 446Z" fill="var(--scuro)"/>')}
<path d="M200 190C280 188 338 230 338 304C338 380 272 452 200 456C128 452 62 380 62 304C62 230 120 188 200 190Z" fill="var(--pelo)"/>
${sp('<path d="M200 456C170 450 140 430 134 396C148 372 176 360 200 360Z" fill="var(--chiaro)"/><path d="M96 312C108 278 150 276 176 312C160 346 120 348 96 312Z" fill="var(--chiaro)"/><g class="oc"><path d="M106 312C120 288 152 290 168 316C152 338 124 336 106 312Z" fill="#1c1418"/><circle cx="138" cy="313" r="16" fill="var(--occhio)"/><ellipse cx="138" cy="313" rx="5.5" ry="13" fill="#1c1418"/><circle cx="143" cy="306" r="4" fill="#fff"/></g>')}
${sp(pelo('M180 210C182 236 180 254 174 272M158 218C158 238 154 252 146 264M132 232C130 246 124 256 116 264M72 344L104 356M78 372L110 376','var(--scuro)',8))}
<path d="M174 370C184 360 216 360 226 370C224 390 208 398 200 398C192 398 176 390 174 370Z" fill="#a0523f"/>${pelo('M200 398V416M200 416C190 430 172 430 162 420M200 416C210 430 228 430 238 420','#1c1418',5)}
${sp('<g fill="var(--scuro)"><circle cx="160" cy="396" r="3.6"/><circle cx="150" cy="406" r="3.6"/><circle cx="164" cy="410" r="3.6"/><circle cx="100" cy="560" r="11"/><circle cx="128" cy="610" r="12"/><circle cx="86" cy="640" r="12"/><circle cx="116" cy="680" r="11"/></g>')+sp(pelo('M150 400C110 392 60 394 14 410M154 410C116 412 70 426 30 450','#fff',3.5))}</g>`;
const LUP=`<circle cx="292" cy="196" r="78" fill="#fff3cf" style="opacity:var(--ac)"/><circle cx="270" cy="176" r="12" fill="#e9d9a8" style="opacity:var(--ac)"/><circle cx="314" cy="222" r="17" fill="#e9d9a8" style="opacity:var(--ac)"/>
<g style="opacity:var(--al)">${sp('<path d="M200 450C110 460 50 560 20 900H200Z" fill="var(--pelo)"/>')}<path d="M200 480L158 540L176 536L160 640L186 616L200 760L214 616L240 640L224 536L242 540Z" fill="var(--chiaro)"/>
${sp('<path d="M88 262C66 206 74 150 100 118C132 140 156 182 166 226Z" fill="var(--pelo)"/><path d="M104 236C92 200 96 170 106 152C124 170 138 196 144 222Z" fill="var(--scuro)"/>')}
<path d="M200 196C262 194 312 234 322 304L366 364L330 362L346 408L306 402L304 442C270 462 236 508 200 512C164 508 130 462 96 442L94 402L54 408L70 362L34 364L78 304C88 234 138 194 200 196Z" fill="var(--pelo)"/>
${sp('<path d="M34 364L70 362L54 408L94 402L96 442C130 462 164 508 200 512V420C160 420 128 392 116 348C96 340 66 340 34 364Z" fill="var(--chiaro)"/>')}
<path d="M200 206C224 226 236 270 232 320C240 360 246 400 240 430H160C154 400 160 360 168 320C164 270 176 226 200 206Z" fill="var(--scuro)"/>
<path d="M200 380C228 380 246 410 244 448C240 484 220 500 200 502C180 500 160 484 156 448C154 410 172 380 200 380Z" fill="var(--chiaro)"/>
${sp('<g class="oc"><path d="M112 330C122 304 154 304 170 330C156 350 128 352 112 330Z" fill="#1c1418"/><circle cx="142" cy="329" r="12" fill="#f2b632"/><circle cx="142" cy="329" r="6" fill="#1c1418"/><circle cx="147" cy="324" r="3" fill="#fff"/></g><path d="M104 304C120 288 148 288 166 302" stroke="var(--chiaro)" stroke-width="8" fill="none" stroke-linecap="round"/>')}
<path d="M168 410C178 396 222 396 232 410C230 432 212 442 200 442C188 442 170 432 168 410Z" fill="#1c1418"/>${pelo('M200 442V462M200 462C190 478 172 476 164 468M200 462C210 478 228 476 236 468','#1c1418',5)}</g>
<g style="opacity:var(--ac)"><path d="M-120 900C-110 700 -50 560 20 490C34 460 40 430 60 400L38 352L88 366C104 330 140 300 176 262C196 232 212 200 222 172C232 168 242 174 244 184C252 184 256 194 250 202C248 236 246 262 236 292C250 290 262 292 262 302C252 326 232 344 214 356C216 392 206 430 196 460C216 480 214 500 200 520C220 560 226 600 220 640C236 720 240 800 240 900Z" fill="#121a33"/><path d="M196 460C216 480 214 500 200 520C220 560 226 600 220 640C236 720 240 800 240 900H190C196 760 190 640 170 560C180 520 186 490 196 460Z" fill="#33426b"/>${pelo('M150 330q12-10 24-6','#fff3cf',6)}<g class="eco">${pelo('M282 128q24-10 26-36M306 142q36-14 40-52','#c9d6ff',6)}</g></g>`;

const CRO=[
{k:'orso',n:'Orso bruno',v:['--ac:0;--al:1;--bg:#d9a441;--ink:#2c1a10;--pelo:#7a4a2c;--scuro:#59331d;--muso:#d9b48c','--ac:1;--al:0;--bg:#86a9cc;--ink:#0d1b2e;--pelo:#6b4a3a;--scuro:#4b3228;--muso:#c2a48c'],art:tr(ORS,.9,0,70)},
{k:'lince',n:'Lince',v:['--ac:0;--al:1;--bg:#3f7d5c;--ink:#fff6e3;--pelo:#d08f52;--scuro:#4b2c1c;--chiaro:#fff1dc;--occhio:#e8c24a','--ac:1;--al:0;--bg:#cfd8d2;--ink:#2b4236;--pelo:#d08f52;--scuro:#4b2c1c;--chiaro:#fff1dc;--occhio:#e8c24a'],art:tr(`<g class="resp">${LIN}</g>`,.9,0,72)},
{k:'lupo',n:'Lupo',v:['--ac:0;--al:1;--bg:#a54622;--ink:#fff1e2;--pelo:#77808c;--scuro:#4a525e;--chiaro:#ece8e0','--ac:1;--al:0;--bg:#2d3f78;--ink:#fff3cf;--pelo:#77808c;--scuro:#4a525e;--chiaro:#ece8e0'],art:tr(`<g class="resp">${LUP}</g>`,.9,0,62)}];
/* Tutti i testi, rivisti uno per uno. h=frasi sul poster, b=pulsanti, s=storia, f=fatti, l=[titolo, testo] leggenda, o=fonti */
const TESTI={
pulcinella:{h:['Quel becco nasconde una luce che noi non vediamo.','Sotto una lampada UV il becco brilla di verde acqua.'],b:['Accendi la luce UV','Torna al sole'],
 s:'Gli uccelli vedono colori che per noi non esistono, e il becco del pulcinella ne porta uno segreto. Lo ha scoperto un ricercatore inglese puntando una lampada UV su un becco. A cosa serva di preciso non si sa: forse a farsi notare dal compagno.',
 f:[['Un becco a stagioni','Finita l\'estate le placche colorate cadono. D\'inverno il becco è più piccolo e spento, poi in primavera torna.'],['60 metri','La profondità a cui può arrivare. Sott\'acqua usa le ali come pinne: in pratica, vola nel mare.',1],['Quando vederlo','In Islanda e in Norvegia da fine aprile a metà agosto circa. Il resto dell\'anno lo passa in mare aperto.']],
 l:['L\'uccello che era un pesce','Vive in mare, sa di pesce: allora è un pesce. Con questo ragionamento, per secoli, c\'è chi lo ha mangiato anche in Quaresima, quando la carne era vietata. Il suo nome latino, Fratercula, vuol dire "piccolo frate": colpa dell\'abito bianco e nero.'],o:'Audubon; Harris, Seabird, 2014; Atlas Obscura'},
volpe:{h:['In Islanda è arrivata da sola. A piedi, sul mare ghiacciato.','In Islanda due su tre restano scure anche d\'inverno.'],b:['Vedi quella scura','Vedi la bianca'],
 s:'Alla fine dell\'ultima era glaciale il mare intorno all\'Islanda gelava. Qualche volpe lo attraversò, poi il ghiaccio si sciolse e loro rimasero lì. Quasi tutti gli altri mammiferi di terra che vivono sull\'isola li ha portati l\'uomo.',
 f:[['10.000 anni','Più o meno da quanto tempo vive in Islanda. I vichinghi sono arrivati circa novemila anni dopo.',1],['Scarponi inclusi','Ha il pelo anche sotto le zampe. Il nome latino, lagopus, vuol dire "piede di lepre".'],['Bianca o blu','Ne esistono due tipi. Quella bianca cambia colore con le stagioni, quella detta "blu" resta scura.'],['Dove vederla','Nei Fiordi Occidentali islandesi è più facile. In Norvegia è rarissima.']],
 l:['I fuochi della volpe','In Finlandia l\'aurora boreale si chiama revontulet, "fuochi della volpe". Si racconta che una volpe corra sulle montagne del nord e che la sua coda, sfiorando la neve, lanci scintille nel cielo.'],o:'Guide to Iceland; Discover Wildlife; Visit Lapland'},
renna:{h:['D\'estate, in fondo agli occhi, ha uno specchio d\'oro.','D\'inverno lo specchio diventa blu, e vede meglio al buio.'],b:['Passa all\'inverno','Torna all\'estate'],
 s:'Dietro la retina c\'è uno strato che riflette la luce, lo stesso che fa brillare gli occhi dei gatti. Nella renna cambia colore con le stagioni. Il blu trattiene più luce dentro l\'occhio: l\'immagine è meno nitida, ma nel buio artico nota molto di più.',
 f:[['Anche lei','È l\'unico cervo in cui di solito anche le femmine portano i palchi.'],['Vede gli UV','La neve li riflette, i licheni e il pelo dei lupi li assorbono. Per lei spiccano scuri sul bianco.'],['Dove cercarla','Sugli altopiani della Norvegia. In Islanda vive solo nell\'est: ce la portarono dalla Norvegia nel Settecento.']],
 l:['Meandash, l\'uomo renna','I Sami della penisola di Kola raccontano di Meandash: dentro la sua capanna è un uomo, appena esce torna renna. Sposò una ragazza umana e visse con lei, finché un giorno riprese la via della tundra e non tornò più.'],o:'Stokkan e altri, 2013; Hogg e altri, 2011; Ernits, Folklore, 2000'},
alce:{h:['È il cervo più grande del mondo. E per mangiare si tuffa.','Chiude le narici e bruca le piante sul fondo del lago.'],b:['Mandalo sott\'acqua','Torna nel bosco'],
 s:'D\'estate le piante acquatiche sono ricche di sali che nel bosco scarseggiano. Così l\'alce entra nel lago, infila la testa sotto e, se non ci arriva, si immerge. Il suo naso enorme ha una specie di valvola che si chiude in acqua: nessun altro cervo ce l\'ha.',
 f:[['450 kg','Quanto pesa più o meno un maschio in Scandinavia: come sei persone. Al garrese può superare i due metri.',1],['Fino a un minuto','Il tempo che riesce a restare con la testa sotto. C\'è chi racconta di averlo visto scendere a 5 o 6 metri.'],['Palchi nuovi ogni anno','Li porta solo il maschio. Li perde in inverno e poi li fa ricrescere da capo.'],['Quando vederlo','All\'alba e al tramonto, ai margini del bosco. Al buio attenzione alla strada.']],
 l:['L\'animale senza ginocchia','Giulio Cesare scrisse che le alci non hanno articolazioni: se cadono non si rialzano, quindi dormono appoggiate agli alberi. Per catturarle, diceva, basta segare un tronco a metà e aspettare. Ovviamente le ginocchia le hanno.'],o:'University of Alaska Fairbanks; Skansen; Cesare, De bello Gallico VI, 27'},
megattera:{h:['La sua coda è una firma: non ne esistono due uguali.','Un\'altra coda, un\'altra balena. La riconosci?','E un\'altra ancora. I ricercatori le catalogano dalle foto.'],b:['Un\'altra coda'],
 s:'Quando si immerge alza la coda e mostra il disegno bianco e nero che ha sotto. I ricercatori fotografano le code e confrontano le immagini: così una balena vista alle Shetland è stata riconosciuta anche ai Caraibi. A volte aiutano pure le foto dei turisti.',
 f:[['40 tonnellate','Quanto può pesare un adulto. Di solito è lungo 14 o 15 metri.',1],['Ha i peli','Ogni bernoccolo sulla testa ne contiene uno. Probabilmente le serve per sentire i movimenti dell\'acqua.'],['Quando vederla','A Húsavík, in Islanda, si vede spesso anche a settembre.']],
 l:['Hafgufa, l\'isola che mangia','Un libro norvegese del Duecento descrive un mostro grande come un\'isola, che sta fermo a bocca aperta finché i pesci non ci nuotano dentro. Nel 2011 i biologi hanno visto delle balene fare proprio così. Forse non era un mostro.'],o:'PBS Nature; Kent Wildlife Trust; McCarthy e altri, Marine Mammal Science, 2023'},
cavallo:{h:['Se lascia l\'Islanda, non può più tornare.','Per i suoi colori l\'islandese ha più di cento nomi.','E nell\'isola nessun altro cavallo può entrare.'],b:['Cambia mantello'],
 s:'Discende dai cavalli portati dai coloni vichinghi. Oggi nessun cavallo può entrare in Islanda e chi parte non rientra, nemmeno i campioni che vanno a gareggiare all\'estero. È una difesa: sull\'isola le malattie dei cavalli sono poche, e deve restare così.',
 f:[['5 andature','Quasi tutti gli altri cavalli ne hanno tre. La più famosa è il tölt: veloce, ma così liscia che chi cavalca quasi non si muove.',1],['La legge del 982?','Si legge ovunque che il divieto abbia mille anni. Gli storici non ne trovano traccia: la prima legge conosciuta è del 1882.'],['Non chiamarlo pony','È piccolo, ma per gli islandesi è un cavallo e basta.'],['Dove vederlo','Quasi ovunque, nei campi lungo la strada. Non dargli da mangiare.']],
 l:['Il nykur, il cavallo del lago','Se in riva a un lago trovi un cavallo grigio tutto solo, guardagli gli zoccoli. Se sono girati all\'indietro è un nykur: chi gli sale in groppa resta incollato e finisce sott\'acqua. C\'è un modo per salvarsi: dire il suo nome. Non lo sopporta.'],o:'Perlan; Horses of Iceland; A Book of Creatures'},
bue:{h:['Sembra un bue, ma è parente di pecore e capre.','La bufera non gli importa: ha un sottopelo caldissimo.'],b:['Arriva la bufera','Falla passare'],
 s:'Sotto il pelo lungo, che quasi tocca terra, nasconde un secondo strato morbidissimo: il qiviut. Si dice che tenga caldo otto volte più della lana di pecora. In primavera lo perde a ciuffi, e nell\'Artico se ne fanno sciarpe leggere come niente.',
 f:[['200 metri','La distanza da tenere, almeno. Sembra lento, ma se si sente minacciato carica.',1],['Arrivato in nave','Dalla Norvegia era sparito migliaia di anni fa. Quelli di oggi discendono da cuccioli portati dalla Groenlandia tra il 1947 e il 1953.'],['Dove vederlo','Sul Dovrefjell, con un\'escursione guidata. Ne vivono tra 200 e 250.']],
 l:['I due che si tolsero la pelle','Sulla Baia di Hudson gli Inuit raccontano di due buoi muschiati che si erano sfilati la pelliccia. La strofinavano per ammorbidirla e intanto cantavano quanto è bella la loro terra. I cacciatori che li sentirono portarono a casa la canzone.'],o:'Life in Norway; Polar Research; Canadian Wildlife Federation'},
foca:{h:['Quegli occhi enormi non sono il suo trucco migliore.','Al buio usa i baffi: seguono la scia lasciata dai pesci.'],b:['Spegni la luce','Riaccendi'],
 s:'Gli scienziati hanno bendato una foca di nome Henry, le hanno coperto le orecchie e hanno fatto partire un piccolo sottomarino. Henry lo ha seguito lo stesso, quasi otto volte su dieci. Quando le hanno coperto i baffi, non lo ha più trovato.',
 f:[['40 metri','La lunghezza della scia che una foca bendata è riuscita a seguire.',1],['Dorme galleggiando','Può riposare anche in acqua, in verticale, con il naso fuori.'],['Quando vederla','Con la bassa marea, distesa sugli scogli. Resta a distanza: se alza la testa, sei troppo vicino.']],
 l:['La pelle di foca','A Mýrdalur, nel sud dell\'Islanda, un uomo trovò una pelle di foca e la chiuse in un baule. Sulla riva c\'era una ragazza che piangeva: la sposò. Anni dopo lei trovò la chiave, indossò la pelle e tornò in mare. Disse che aveva sette figli in acqua e sette sulla terra.'],o:'Scientific American; Natural History Museum; fiaba islandese Selshamurinn'},
pecora:{h:['Qualcuna nasce con un dono: sente arrivare la tempesta.','È la capobranco: davanti a tutte, riporta il gregge a casa.'],b:['Vedi la capobranco','Vedi le altre'],
 s:'In Islanda si chiamano forystufé, pecore guida. I pastori raccontano di capobranco che si rifiutavano di uscire dall\'ovile con il cielo sereno, ore prima della bufera. Quasi tutte hanno le corna e il mantello scuro o pezzato.',
 f:[['Il réttir','D\'estate le pecore girano libere sugli altopiani. A settembre tutto il paese va a riprenderle, a piedi e a cavallo. Poi si festeggia.'],['Un museo tutto loro','Nel nord-est dell\'isola c\'è un centro dedicato solo alle pecore guida.'],['Sulla strada','Se ce n\'è una da un lato e una dall\'altro, rallenta: una delle due attraverserà.']],
 l:['Il Gatto di Natale','Jólakötturinn è un gatto nero grande come una casa. La notte di Natale gira per l\'Islanda e si mangia chi non ha ricevuto neanche un vestito nuovo. Serviva a far lavorare tutti: la lana andava filata prima delle feste, e chi aiutava riceveva almeno un paio di calze.'],o:'Dýrmundsson, Cambridge University Press; Guide to Iceland; Atlas Obscura'},
capodoglio:{h:['Dorme in piedi.','Poi si sveglia e scende al buio a cercare calamari.'],b:['Sveglialo','Lascialo dormire'],
 s:'Per 10 o 15 minuti resta sospeso in verticale poco sotto la superficie, fermo, senza respirare. Spesso in gruppo, come colonne in una piazza sommersa. È stato descritto per la prima volta solo nel 2008.',
 f:[['7%','La parte del suo tempo che passa così. Forse nessun mammifero dorme meno di lui.',1],['Oltre 1.000 metri','Ci arriva spesso, e può scendere molto di più. Un\'immersione può durare più di un\'ora.'],['Dove vederlo','In barca da Andenes, nel nord della Norvegia. In Islanda capita più di rado.']],
 l:['La bava del drago','Ogni tanto il mare porta a riva un sasso grigio e profumato: l\'ambra grigia, che in passato valeva quanto l\'oro. In Cina la chiamavano "bava di drago". In realtà si forma nell\'intestino del capodoglio.'],o:'Miller e altri, Current Biology, 2008; National Geographic; Natural History Museum'},
squalo:{h:['Qualcuno vivo oggi potrebbe essere nato nel Settecento.','Cresce circa un centimetro all\'anno. Ha tempo.'],b:['Rivedilo da giovane','Passano i secoli'],
 s:'È il vertebrato più longevo che conosciamo. L\'età si legge negli occhi: il centro del cristallino si forma prima della nascita e non cambia più, quindi si può datare. La femmina più grande studiata aveva circa 392 anni, con un margine di 120 in più o in meno.',
 f:[['150 anni','L\'età in cui, più o meno, una femmina diventa adulta.',1],['Lentissimo','Vive in acque gelide, spesso in profondità, e fa tutto con calma.'],['Nel piatto','Fresca, la sua carne è tossica. In Islanda la fanno fermentare per mesi: è l\'hákarl, e l\'odore non si dimentica.']],
 l:['Skalugsuak, lo straccio nel mare','Gli Inuit raccontano di una vecchia che si lavava i capelli con l\'urina, come si usava contro i pidocchi. Il vento le strappò lo straccio e lo portò in mare, dove diventò il primo squalo. Per questo, dicono, la sua carne puzza di urina.'],o:'Nielsen e altri, Science, 2016; National Geographic; Discover Magazine'},
orso:{h:['È il simbolo del parco di Plitvice.','I suoi cuccioli nascono d\'inverno, nella tana.'],b:['Fai arrivare l\'inverno','Sveglialo'],
 s:'L\'orsa pesa anche 150 chili, i suoi piccoli appena nati 350 grammi: come un vasetto di marmellata. Nascono ciechi e senza pelo mentre fuori c\'è la neve, bevono un latte ricchissimo e in primavera sono già pronti a seguirla.',
 f:[['300 kg','Quanto può arrivare a pesare un maschio.',1],['Non è un vero letargo','La temperatura scende solo di qualche grado e il cuore rallenta. Se lo disturbi, si sveglia.'],['Dove vederlo','Tra Plitvice, la Lika e il Velebit ce ne sono parecchi, ma si fanno vedere poco. A Kuterevo c\'è un rifugio per orsi orfani. In Norvegia sono pochissimi.']],
 l:['Quello che non si nomina','In croato si dice medvjed, "mangiatore di miele". Molti studiosi pensano che sia un soprannome: il vero nome faceva paura, perché a pronunciarlo l\'orso poteva arrivare. Così anche al nord: bjørn, in norvegese, voleva dire "quello marrone".'],o:'Parco nazionale dei laghi di Plitvice; Animals, 2024; Oxford University Press'},
lince:{h:['Guardala bene: per settant\'anni qui non c\'è stata.','Sparita nel 1903. Nel 1973 ne portarono sei.'],b:['Falla sparire','Falla tornare'],
 s:'La caccia l\'aveva cancellata da queste montagne. Nel 1973 sei linci arrivarono dalla Slovacchia e furono liberate in Slovenia. Da lì si sono allargate fino alla Croazia. Essendo tutte parenti rischiavano di sparire di nuovo, così dal 2019 ne sono arrivate altre.',
 f:[['6','Le linci da cui è ripartito tutto.',1],['Il gatto più grande d\'Europa','Caccia soprattutto caprioli, da sola e in silenzio.'],['Dove vederla','Quasi impossibile. Vive nei boschi tra Gorski Kotar, Lika e Velebit, e anche in Norvegia. Se la incontri, racconta a tutti: ti crederanno in pochi.']],
 l:['La pietra di lince','I Greci dicevano che la pipì della lince, seccandosi, diventa una pietra preziosa color fuoco. La lince lo sa, e per dispetto la nasconde sotto terra. Plinio il Vecchio non ci credeva, ma la storia rimase nei libri per quasi duemila anni.'],o:'LIFE Lynx; Commissione europea; Teofrasto e Plinio il Vecchio'},
lupo:{h:['Lo sentirai prima di vederlo. Se lo vedrai.','I cuccioli imparano a ululare a fine estate.'],b:['Fallo ululare','Fallo smettere'],
 s:'Negli anni Novanta in Croazia era quasi scomparso. È protetto dal 1995 e piano piano è tornato sulle montagne, dalla Lika alla Dalmazia. Con i pastori la convivenza non è facile, e nel 2025 la sua protezione è stata un po\' ridotta.',
 f:[['43 branchi','Quelli contati in Croazia nell\'ultimo rapporto.',1],['Una famiglia','Il branco di solito è fatto da mamma, papà e figli di età diverse.'],['Dove sentirlo','Nei boschi intorno a Plitvice e sul Velebit, soprattutto tra agosto e settembre. In Norvegia ne restano pochi, vicino al confine con la Svezia.']],
 l:['Il pastore dei lupi','Un uomo si arrampica su un albero per la notte. Sotto arriva il pastore dei lupi, che dà a ognuno la sua preda. L\'ultimo è un lupo zoppo, e per lui non resta niente. "Mangia quello lassù", dice il pastore. Si racconta tra molti popoli slavi, Croazia compresa, e finisce quasi sempre male.'],o:'International Wolf Center; HRT; Mencej, Folklore, 2006'},
dalmata:{h:['Le sue macchie sono solo sue, come un\'impronta digitale.','Appena nato è tutto bianco. Le macchie arrivano dopo.'],b:['Rivedilo cucciolo','Fallo crescere'],
 s:'Le macchie cominciano a spuntare dopo dieci giorni o due settimane, e continuano ad arrivare per più di un anno. Le ha anche dentro la bocca. Porta il nome della Dalmazia, la costa della Croazia, che è riconosciuta come sua terra d\'origine.',
 f:[['Correva con le carrozze','Per secoli ha accompagnato i cavalli. Per questo in America diventò il cane dei pompieri.'],['20-32 kg','Quanto pesa da adulto. È nato per correre: ha bisogno di muoversi tanto.',1],['Dove vederlo','Al guinzaglio, sul lungomare.']],
 l:['Il cane dell\'Ultima Cena','Nel convento francescano di Zaostrog, vicino a Makarska, c\'è un\'Ultima Cena del Settecento con un ospite in più: un cane bianco a macchie nere. È uno degli indizi più citati da chi sostiene che il dalmata venga davvero da qui.'],o:'Federazione cinologica internazionale; American Kennel Club; Total Croatia News'},
proteo:{h:['Uno è rimasto nello stesso punto per sette anni.','È cieco, ma nel buio delle grotte non gli serve la vista.'],b:['Spegni la luce','Riaccendi'],
 s:'Vive nelle acque sotterranee del Carso, dalla Slovenia alla Croazia e oltre. Trova le prede con l\'olfatto e sente perfino i campi elettrici. Muoversi costa energia, e lì sotto il cibo è poco: tanto vale aspettare.',
 f:[['2.569 giorni','Dopo quanto tempo i ricercatori ne hanno ritrovato uno esattamente dov\'era.',1],['Cent\'anni, forse','Vive in media quasi 70 anni, e si stima che possa superare i 100. Resiste anni senza mangiare.'],['Dove vederlo','In natura quasi mai. Ma mentre cammini sul Carso, potrebbe essere sotto i tuoi piedi.']],
 l:['I cuccioli di drago','Dopo le grandi piogge, le sorgenti sputavano fuori strani animaletti rosa. La gente sapeva cos\'erano: cuccioli del drago che vive sotto la montagna. Lo scrisse nel 1689 lo studioso Valvasor, che senza saperlo stava descrivendo il proteo.'],o:'Voituron e altri, Biology Letters, 2010; Smithsonian; Museo di storia naturale di Lubiana'}};
/* disegni delle leggende: t=colore del testo, k=fondo */
const F=(d,x='')=>`<path d="${d}" fill="var(--bg)" ${x}/>`,K=(d,w=4)=>`<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,S=(d,w=4)=>`<path d="${d}" fill="none" stroke="var(--bg)" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,C=(x,y,r,k)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--${k?'ink':'bg'})"/>`;
const onde=y=>S(`M10 ${y}q12-10 24 0t24 0 24 0 24 0 24 0 24 0 24 0 12-4`,4);
const abete=(x,y,s=1)=>F(`M${x} ${y-44*s}l${15*s} ${20*s}h${-7*s}l${11*s} ${18*s}h${-15*s}v${8*s}h${-8*s}v${-8*s}h${-15*s}l${11*s} ${-18*s}h${-7*s}z`);
const stella=(x,y,r)=>F(`M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z`);
const EMB={
pulcinella:F('M34 82C50 50 84 40 112 46C120 26 152 24 164 44C168 52 168 62 164 70C152 104 108 122 66 108Z')+F('M44 82L6 48C14 70 14 92 6 118Z')+F('M160 38C180 40 192 52 196 64C184 72 170 74 160 72C166 60 166 50 160 38Z')+K('M158 36C166 48 166 62 158 74M174 44C178 52 178 62 174 71M114 48C124 60 126 78 116 92',4)+C(144,46,5,1)+K('M62 78q8 9 16 0M80 86q8 9 16 0M70 96q8 9 16 0M96 74q8 9 16 0M18 70L34 78M18 96L34 86')+onde(140),
volpe:F('M84 93C70 88 57 82 51 74C44 63 47 51 60 47C80 41 100 49 126 47C154 45 180 32 194 10L185 12L188 0C172 14 152 22 130 25C104 28 82 15 52 23C24 31 8 54 14 76C20 97 44 107 68 104Z')+K('M34 88C22 72 26 48 50 37C76 26 100 38 128 36C137 35.5 144 34.3 150 33.2',3)+F('M149 31.900C167 27.5 181 16 188 0L194 10C184 21.5 169 31 150 34.700Z','style="fill:var(--ink)"')+K('M52 90C36 78 34 60 48 48',2.6)+F('M64 103C70 91 88 88 103 90C114 91 122 88 128 82C131 79 132 76 132 73C130.5 66 131 60 133.5 56C135 54 137.5 54.5 139 56.500L146 66C149 65.5 152 65.5 154 66L157.5 58C159 56 161.5 56.5 162.5 59C164 64 164 69 163 73C166 77 170 80 174 82C177 84 177 87 174 88.500C169 91 163 92.5 157 93C155 100 150 106 143 110C151 112 159 113 167 112.500C171 112.5 173 114 173 116.500C173 119 171 120 168 120C157 121 146 119 137 115.500C143 119.5 149 123 156 125C159 126 160 128 159 130C158 132 156 132.5 153 131.500C143 129 133 123.5 125 116C115 116 106 114 98 113C92 118 84 122 76 124C68 127 60 130 53 132.500C50 133.5 47 132.5 46.5 130C46 128 47.5 126 50 125C57 122 64 119.5 69 116C61 119 53 120 45 121C42 121 39.5 120 39.5 117.500C39.5 115 41 114 44 113.500C52 112.5 58 111 63 108C63 106 63 105 64 103Z')+F('M149.5 76.500C152.5 74.5 156.5 76 158 79.500C154.5 80.5 151 79.5 149.5 76.500Z','style="fill:var(--ink)"')+stella(28,14,8)+stella(100,64,6)+C(70,8,2)+C(112,12,1.7)+C(8,40,1.7)+C(78,70,1.6)+C(186,48,2)+S('M6 142C50 132 118 150 194 138',5),
renna:F('M20 136L84 34L148 136Z')+K('M84 136V92L72 136M84 34V60')+S('M84 34L74 16M84 34L96 16')+C(134,74,9)+F('M124 136C122 108 124 88 134 86C144 88 146 108 144 136Z')+S('M128 66C118 54 112 40 118 24M121 48L108 40M140 66C150 54 156 40 150 24M147 48L160 40')+S('M6 138H194')+C(180,30,2.6)+C(24,40,2.6),
alce:F('M132 16C158 16 168 34 160 48C178 58 170 82 150 80L148 104L154 136H128L132 104V80C108 82 100 60 116 48C108 32 116 18 132 16Z')+K('M126 108L142 112L126 118',5)+`<g transform="rotate(12 70 90)">`+F('M28 74C44 64 78 66 92 62L88 40L98 52L108 36L106 58C116 62 122 72 124 80C116 88 108 86 104 82C102 92 96 98 90 100L94 134H86L80 104H50L46 134H38L36 100C24 94 20 82 28 74Z')+C(110,70,2.6,1)+`</g>`+S('M6 138H194'),
megattera:F('M12 112C30 62 78 44 118 48C160 52 186 78 192 112Z')+C(166,86,5,1)+K('M150 112C158 98 174 96 188 100M60 84q8-7 16 0M88 70q8-7 16 0M112 90q8-7 16 0')+abete(60,62,.7)+abete(82,54,.8)+S('M112 46V22M112 22L128 40H112M104 46H128',4)+onde(128),
cavallo:F('M36 116C38 86 52 66 84 64C96 48 108 32 126 26L128 14L138 24C152 34 164 54 170 66C168 76 156 78 148 72L132 66C126 84 120 100 118 116Z')+K('M126 26C110 38 100 54 96 70M118 32C106 44 98 56 92 68')+C(144,46,3,1)+onde(120)+onde(136)+S('M20 60C12 50 14 38 24 30M176 100l10-14',3),
bue:F('M18 40C30 30 66 30 78 40L84 120C66 128 30 128 12 120Z')+K('M30 48V108M44 46V114M58 46V114M70 50V106M24 62q24 10 48 0')+S('M48 34V14M36 14H60')+F('M108 60C118 44 160 44 172 60C182 80 180 104 176 126H166L160 104H122L116 126H106C102 100 100 78 108 60Z')+K('M122 62C116 74 122 82 128 78M158 62C164 74 158 82 152 78M132 92q8 8 16 0')+C(134,78,2.4,1)+C(146,78,2.4,1)+S('M176 38V16L192 12V32',4)+C(172,38,5)+C(188,32,5)+S('M100 32V14',4)+C(96,32,5),
foca:S('M8 30C60 40 140 40 192 30',4)+F('M84 34C78 60 80 84 88 104C86 118 76 128 66 134C80 142 94 136 100 124C106 136 120 142 134 134C124 128 114 118 112 104C122 84 124 60 116 34ZM82 48C66 54 54 68 50 86C64 84 76 78 82 72ZM118 48C134 54 146 68 150 86C136 84 124 78 118 72Z')+K('M92 52v2M106 64v2M94 80v2M104 92v2M108 46v2',7)+F('M92 38C82 30 84 14 100 12C116 14 118 30 108 38Z')+S('M20 140q10-8 20 0M160 140q10-8 20 0'),
pecora:F('M22 140V84L38 48L58 74C80 62 120 62 142 74L162 48L178 84V140Z')+C(72,102,15,1)+C(128,102,15,1)+F('M72 90L76 102L72 114L68 102ZM128 90L132 102L128 114L124 102Z')+K('M94 122h12l-6 7zM100 129v7M50 122L24 118M50 130L24 134M150 122L176 118M150 130L176 134',3)+C(18,24,2.6)+C(60,20,2.6)+C(100,34,2.6)+C(150,16,2.6)+C(184,30,2.6),
capodoglio:F('M14 124C16 102 36 92 54 96C68 84 94 90 98 106C110 110 112 120 106 128H26C18 128 14 128 14 124Z')+K('M36 110q8-6 14 0M64 104q8-6 14 0M52 120q8-6 14 0M82 118q6-5 11 0')+F('M196 6C176 10 160 16 150 26L132 14L136 32L118 26L126 44C106 50 92 60 88 72C100 80 116 80 128 74L122 88C140 90 152 82 160 70C176 66 190 54 196 40Z')+K('M96 71C110 72 124 68 134 62',4)+C(136,46,5,1)+S('M106 84V96M116 86V104',4)+onde(144),
squalo:F('M120 14C146 10 160 26 188 18C184 38 170 40 172 58C152 50 138 60 118 54C124 40 114 30 120 14Z')+K('M132 24q12 8 26 6M130 40q14 6 28 2',3)+S('M104 66C92 76 88 84 78 92M118 70C108 80 104 88 96 96',3)+F('M12 118C36 98 86 92 122 100L132 84L140 102C158 104 176 110 188 118C166 128 60 136 36 122L12 138C18 130 18 124 12 118Z')+C(168,112,3,1)+K('M146 108v12M138 107v14',3)+onde(142),
orso:F('M58 60H142C160 74 162 120 146 138H54C38 120 40 74 58 60Z')+F('M52 42H148V56H52Z')+K('M72 84H128V116H72Z')+K('M88 100a6 6 0 1 1 12 0a6 6 0 1 1 12 0M94 110c6 6 12 0 18-6',3)+F('M146 40C158 40 164 30 176 28C172 44 160 56 150 58Z')+S('M26 34c8-10 18-6 16 4M30 40c-10 2-12 12-2 14',4)+C(36,46,6)+S('M48 52c8 6 14 4 20-2',3),
lince:F('M66 46H134L168 78L100 140L32 78Z')+K('M32 78H168M66 46L82 78L100 140L118 78L134 46M82 78L100 46L118 78')+S('M100 30V10M56 32L44 16M144 32L156 16M24 56L8 50M176 56L192 50')+S('M8 140C30 128 50 136 62 130M192 140C170 128 150 136 138 130',5),
lupo:F('M150 8C176 6 192 26 180 44C196 60 178 84 158 78L154 140H138L142 78C120 82 108 60 124 46C116 26 130 8 150 8Z')+C(142,44,8,1)+K('M142 52V66M142 56L132 62M142 56L152 62',4)+F('M14 96C30 84 60 86 78 88C84 76 92 70 102 70L104 58L112 68L124 78L112 88C108 98 98 102 92 102L94 138H86L80 106H44L36 138H28L34 104C20 108 10 104 14 96Z')+C(108,76,2.4,1)+S('M58 106L64 124',7)+S('M6 140H194'),
dalmata:F('M10 48H190V60H10Z')+[34,67,100,133,166].map(x=>C(x,26,10)+F(`M${x-15} 48C${x-14} 36 ${x+14} 36 ${x+15} 48Z`)).join('')+S('M22 60V136M178 60V136',6)+F('M62 92C80 86 108 88 122 90L128 76L142 80L154 90L142 96C138 102 132 104 128 104L130 136H120L114 110H82L78 136H68L68 108L52 96Z')+C(86,98,4,1)+C(104,100,4,1)+C(118,96,3,1)+C(74,104,3,1)+C(140,86,2.4,1),
proteo:F('M10 140C20 84 60 60 100 60S180 84 190 140Z')+F('M62 118C70 96 92 90 104 96C120 104 134 96 138 86L128 76L146 80C156 72 168 78 166 88C160 98 150 98 146 98C140 114 116 118 100 110C88 106 78 112 76 122Z','style="fill:var(--ink)"')+K('M100 110L96 124M122 112L126 124',5)+`<circle cx="154" cy="84" r="2.6" fill="var(--bg)"/>`+S('M40 48L34 20M68 38L66 10M100 34V6M132 38L134 10M160 48L166 20',4)+K('M106 96L114 82L120 96',4)};

/* ——— pannello ——— */
const TUTTI = Object.fromEntries([...R, ...NUOVI, ...CRO].map(r => [r.k, { ...r, ...TESTI[r.k] }]));
const A = Object.keys(MIEI).filter(k => TUTTI[k]).map(k => TUTTI[k]);
if (!A.length) return;
const root = document.documentElement, calmo = matchMedia('(prefers-reduced-motion:reduce)');
const largo = matchMedia('(min-width:760px) and (min-aspect-ratio:1/1)');
let box = null, da = null, ro = null;
// Musica: un brano composto apposta (tools/musica-saga.py notte). Si accende e si spegne dal pulsante; se non hai mai scelto, segue quella del libro.
const MU = { a: null, ctx: null, g: null, t: 0 };
const muSi = () => { try { const v = localStorage.getItem('animali-musica'); if (v) return v === 'si'; } catch (e) {} return window.__esp ? !!window.__esp.musOn() : true; };
const muA = (v, s) => { if (MU.g) { const t = MU.ctx.currentTime, g = MU.g.gain; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(v, t + s); } else if (MU.a) try { MU.a.volume = v; } catch (e) {} };
function suona() {
  if (!box || !muSi() || document.hidden) return;
  if (typeof window.musStop === 'function') try { window.musStop(); } catch (e) {}   // la musica del trailer si ferma
  clearTimeout(MU.t);
  if (!MU.a) {
    const a = MU.a = new Audio(); a.src = 'audio/animali-notte.' + (a.canPlayType('audio/mp4; codecs="mp4a.40.2"') ? 'm4a' : 'webm'); a.loop = true; a.preload = 'auto';
    try { MU.ctx = new (window.AudioContext || window.webkitAudioContext)(); MU.g = MU.ctx.createGain(); MU.g.gain.value = 0; MU.ctx.createMediaElementSource(a).connect(MU.g).connect(MU.ctx.destination); } catch (e) { MU.g = null; a.volume = 0; }
  }
  if (MU.ctx && MU.ctx.state !== 'running') MU.ctx.resume().catch(() => {});
  const p = MU.a.play(); p && p.then ? p.then(() => box && muSi() && muA(.6, 1.6)).catch(() => {}) : muA(.6, 1.6);
}
function zitta(svelta) {
  if (!MU.a) return; muA(0, svelta ? .05 : .7); clearTimeout(MU.t);
  MU.t = setTimeout(() => { if (!box || !muSi() || document.hidden) MU.a.pause(); }, svelta ? 80 : 750);
}
document.addEventListener('visibilitychange', () => { if (box) document.hidden ? zitta(true) : suona(); });
const nota = () => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>${muSi() ? '' : '<path d="M3 3l18 18"/>'}</svg>`;
function tasto() { const b = $('.mus'); b.innerHTML = nota(); b.setAttribute('aria-pressed', muSi()); }
const $ = s => box.querySelector(s), $$ = s => [...box.querySelectorAll(s)];

const scheda = () => `<button type="button" class="ani-card" data-ani style="${A[0].v[0]}"><svg viewBox="0 226 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${A[0].art}</svg><span><b>Gli animali</b><small>${A.length} ritratti e leggende</small></span></button>`;
// La parete: una finestra colorata per animale, tutte in una schermata. CIMA = dove comincia ogni disegno, per lasciargli aria sopra la testa.
const CIMA = { pulcinella: 190, megattera: 236, foca: 134, cavallo: 136, pecora: 232, renna: 78, volpe: 180, squalo: 250, capodoglio: 128, alce: 112, bue: 148, dalmata: 170, proteo: 60, orso: 190, lince: 96, lupo: 160 };
const quadro = (r, i) => { const y = CIMA[r.k] || 100; return `<button type="button" data-k="${r.k}" style="${r.v[0]};--i:${i}"><i><svg viewBox="0 ${y} 400 ${552 - y}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${r.art}</svg></i><span>${r.n}</span></button>`; };
const ritratto = r => `<article data-k="${r.k}" style="${r.v[0]}"><div class="poster"><h2>${r.n}</h2><svg viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${r.art}</svg>
<div class="piede"><p aria-live="polite">${r.h[0]}</p><div class="riga"><button type="button" class="sw">${r.b[0]}</button><span><button type="button" class="leg">Leggenda</button><button type="button" class="giu">Storia</button></span></div></div>
<div class="lore" role="dialog" aria-label="Leggenda" inert><div><svg viewBox="0 0 200 150" aria-hidden="true">${EMB[r.k]}</svg><h3>${r.l[0]}</h3><p>${r.l[1]}</p><button type="button" class="ch">Chiudi</button></div></div></div>
<div class="storia">${typeof MIEI[r.k] === 'string' ? `<div class="qui"><h3>Nel nostro viaggio</h3><p>${MIEI[r.k]}</p></div>` : ''}<p>${r.s}</p>${r.f.map(f => `<div>${f[2] ? `<div class="n">${f[0]}</div>` : `<h3>${f[0]}</h3>`}<p>${f[1]}</p></div>`).join('')}<small>Fonti: ${r.o}</small><button type="button" class="sw fine">Tutti gli animali</button></div></article>`;

// Inquadra ogni disegno misurando lo spazio libero: non va mai sotto le scritte, su nessuno schermo.
const LIM = new Map();
function limiti(v) {
  if (LIM.has(v)) return LIM.get(v);
  let a = 1e9, b = -1e9, su = 1e9; const m0 = v.getScreenCTM().inverse();
  v.querySelectorAll('path,circle,ellipse').forEach(e => {
    const q = e.getBBox(); if (q.width > 900 || e.closest('.sf')) return;
    const m = m0.multiply(e.getScreenCTM()), s = e.hasAttribute('stroke') ? (+e.getAttribute('stroke-width') || 0) / 2 : 0;
    for (const [x, y] of [[q.x - s, q.y - s], [q.x + q.width + s, q.y - s], [q.x - s, q.y + q.height], [q.x + q.width + s, q.y + q.height]]) { const X = m.a * x + m.c * y + m.e, Y = m.b * x + m.d * y + m.f; a = Math.min(a, X); b = Math.max(b, X); su = Math.min(su, Y); }
  });
  if (v.closest('article').dataset.k === 'capodoglio') su = 78;   // quando si tuffa la coda sale
  LIM.set(v, [a, b, su]); return LIM.get(v);
}
function inquadra() {
  if (!box || !$('.rit').classList.contains('on')) return;
  $$('.poster').forEach(p => {
    const W = p.clientWidth, H = p.clientHeight, v = p.querySelector('svg'), t = p.querySelector('.piede'), h = p.querySelector('h2'); if (!W) return;
    const l = limiti(v); let s, x0 = 0, w = W, giu = 700, vx;
    if (largo.matches) { x0 = t.offsetLeft + t.offsetWidth + 20; w = W - x0; s = Math.min(H / 700, (w - 8) / (l[1] - l[0])); vx = (l[0] + l[1] - w / s) / 2; }
    else {   // il disegno poggia sul testo in basso e si ferma sotto il titolo
      const base = 552, alto = H - t.offsetHeight - (h.offsetTop + h.offsetHeight) - 4;
      s = Math.min(alto / (base - Math.max(l[2], 60)), Math.max(W / 384, .5)); giu = base + t.offsetHeight / s; vx = 200 - w / s / 2;
    }
    v.style.left = x0 + 'px'; v.style.width = w + 'px'; v.setAttribute('viewBox', `${vx} ${giu - H / s} ${w / s} ${H / s}`);
  });
}

const giro = () => $('.giro'), pos = () => Math.round(giro().scrollLeft / (giro().clientWidth || 1));
let vivo = -1, fermo = 0;
function sveglia() {   // si muove solo l'animale in vista
  const i = pos(), n = giro().children.length; $('.fr.p').disabled = i < 1; $('.fr.n').disabled = i >= n - 1;
  if (i === vivo) return; vivo = i; $('.rit').classList.toggle('legge', giro().children[i].scrollTop > 90);
  [...giro().children].forEach((a, j) => { a.classList.toggle('viva', j === i); if (j !== i) lore(a, false, true); });
}
const vai = d => giro().scrollTo({ left: (pos() + d) * giro().clientWidth, behavior: calmo.matches ? 'instant' : 'smooth' });
function lore(a, on, zitto) {
  const l = a.querySelector('.lore'); if (l.classList.contains('on') === on) return;
  if (on) a.scrollTop = 0;
  l.classList.toggle('on', on); l.inert = !on; a.querySelector('.piede').inert = on; a.style.overflowY = on ? 'hidden' : '';
  if (!zitto) (on ? l.querySelector('.ch') : a.querySelector('.leg')).focus({ preventScroll: true });
}
let moto = null;
function finestra(k, apre) {   // il ritratto cresce dalla sua finestra, e chiudendo ci rientra
  if (moto) { moto.cancel(); moto = null; }
  $('.mu').classList.remove('prima');   // le finestre entrano una alla volta solo all'apertura
  const ind = $('.ind'), rit = $('.rit'), q = $(`.mu [data-k="${k}"] i`);
  const fine = () => { moto = null; if (!box) return; ind.classList.toggle('on', !apre); rit.classList.remove('esce'); };
  ind.classList.add('on'); ind.inert = apre; rit.classList.toggle('esce', !apre);
  if (!q || calmo.matches || !rit.animate) return fine();
  if (!apre) q.scrollIntoView({ block: 'nearest' });
  const r = q.getBoundingClientRect(), W = box.clientWidth, H = box.clientHeight;
  const a = `inset(${Math.max(0, r.top)}px ${Math.max(0, W - r.right)}px ${Math.max(0, H - r.bottom)}px ${Math.max(0, r.left)}px round 16px)`, b = 'inset(0px 0px 0px 0px round 0px)';
  moto = rit.animate({ clipPath: apre ? [a, b] : [b, a] }, { duration: apre ? 480 : 400, easing: 'cubic-bezier(.6,0,.15,1)' });
  moto.onfinish = fine;
}
function mostra(k) {   // k = un animale, oppure niente = la parete con tutti
  const era = $('.rit').classList.contains('on');
  $('.rit').classList.toggle('on', !!k); $('.esci').hidden = !!k;
  if (!k) { [...giro().children].forEach(a => a.classList.remove('viva')); const x = A[vivo] && A[vivo].k, b = x && $(`.mu [data-k="${x}"]`); vivo = -1; if (era) finestra(x, false); else $('.ind').classList.add('on'); if (b) b.focus({ preventScroll: true }); return; }
  if (!era) finestra(k, true);
  const i = A.findIndex(r => r.k === k); inquadra(); giro().children[i].scrollTop = 0;
  giro().scrollTo({ left: i * giro().clientWidth, behavior: 'instant' }); vivo = -1; sveglia(); giro().focus({ preventScroll: true });
}
function indietro() {   // un passo alla volta: leggenda → ritratto → parete → app
  const o = $('.lore.on'); if (o) { lore(o.closest('article'), false); return true; }
  if ($('.rit').classList.contains('on')) { mostra(); return true; }
  return false;
}
// Come nel Libro delle saghe: il gesto «indietro» resta dentro finché c'è qualcosa da chiudere.
let guardia = false, salta = 0;
const proteggi = () => { if (guardia) return; try { history.pushState({ animali: 1 }, '', location.href); guardia = true; } catch (e) {} };
addEventListener('popstate', () => {
  if (salta) { salta--; return; }
  if (!guardia) return;
  guardia = false; if (!box) return;
  if (indietro()) proteggi(); else chiudi(true);
});
function tasti(e) {
  if (!box || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'Escape') { e.preventDefault(); if (!indietro()) chiudi(); return; }
  if (e.key === 'Tab') { const f = [...box.querySelectorAll('button')].filter(b => !b.disabled && b.offsetParent && !b.closest('[inert]')), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } return; }
  if (!$('.rit').classList.contains('on') || $('.lore.on')) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); vai(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); vai(-1); }
}
function apri() {
  if (box) return;
  da = document.activeElement; vivo = -1; LIM.clear();
  box = document.createElement('div'); box.className = 'ani'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Gli animali del viaggio');
  box.innerHTML = `<div class="vista ind on"><div class="testa"><h1>Gli animali</h1><p>${(window.TRIP && TRIP.titolo) || ''}</p></div><div class="mu prima${A.length > 6 ? ' tre' : A.length % 2 ? ' dis' : ''}">${A.map(quadro).join('')}</div></div><button type="button" class="tondo esci" aria-label="Torna all'app">×</button><button type="button" class="tondo mus" aria-label="Musica"></button>
  <div class="vista rit"><button type="button" class="tondo tut" aria-label="Tutti gli animali"><svg viewBox="0 0 20 20" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M1 1h7v7H1zM12 1h7v7h-7zM1 12h7v7H1zM12 12h7v7h-7z"/></svg></button><div class="giro" tabindex="-1">${A.map(ritratto).join('')}</div><button type="button" class="fr p" aria-label="Precedente">‹</button><button type="button" class="fr n" aria-label="Successivo">›</button></div>`;
  document.body.appendChild(box); document.body.style.overflow = 'hidden'; root.classList.add('esp-book');   // sotto, l'app smette di disegnarsi (come con il libro)
  tasto(); $('.mus').onclick = () => { const si = !muSi(); try { localStorage.setItem('animali-musica', si ? 'si' : 'no'); } catch (e) {} tasto(); si ? suona() : zitta(true); };
  $('.esci').onclick = () => chiudi(); $('.tut').onclick = () => mostra(); $('.fr.p').onclick = () => vai(-1); $('.fr.n').onclick = () => vai(1);
  $$('.mu button').forEach(b => b.onclick = () => mostra(b.dataset.k));
  [...giro().children].forEach((a, i) => {
    const r = A[i], q = s => a.querySelector(s); let c = 0;
    q('.sw').onclick = () => { c = (c + 1) % r.h.length; a.style.cssText = r.v[c] || r.v[0]; q('.piede p').textContent = r.h[c]; q('.sw').textContent = r.b[c] || r.b[0]; if (r.k === 'megattera') q('.cod').innerHTML = MEG(c); };
    q('.leg').onclick = () => lore(a, true); q('.ch').onclick = () => lore(a, false);
    q('.fine').onclick = () => mostra();
    a.addEventListener('scroll', () => $('.rit').classList.toggle('legge', a.scrollTop > 90), { passive: true });   // leggendo la storia il pulsante tondo si toglie di mezzo
    q('.giu').onclick = () => a.scrollTo({ top: q('.poster').clientHeight - 20, behavior: calmo.matches ? 'instant' : 'smooth' });
  });
  giro().addEventListener('scroll', () => { clearTimeout(fermo); fermo = setTimeout(() => box && $('.rit').classList.contains('on') && sveglia(), 90); }, { passive: true });
  let lw = innerWidth; ro = new ResizeObserver(() => { inquadra(); if (innerWidth !== lw) { lw = innerWidth; if (vivo >= 0) giro().scrollTo({ left: vivo * giro().clientWidth, behavior: 'instant' }); } }); ro.observe(box);
  document.fonts && document.fonts.load('20px Dela').then(inquadra, () => {});
  addEventListener('keydown', tasti); $('.esci').focus({ preventScroll: true }); proteggi(); suona();
}
function chiudi(daIndietro) {
  if (!box) return;
  if (guardia && daIndietro !== true) { guardia = false; salta++; history.back(); }
  ro.disconnect(); removeEventListener('keydown', tasti); box.remove(); box = null; zitta(); document.body.style.overflow = ''; root.classList.remove('esp-book'); inserisci();
  const c = da && da.isConnected ? da : document.querySelector('.ani-card'); if (c) c.focus({ preventScroll: true });
}

/* ——— ingresso: scheda in Oggi e in Scopri, sotto quella del libro ——— */
function inserisci() {
  [['v-oggi', '.hero'], ['v-scopri', '.schead']].forEach(([id, dopo]) => {
    const s = document.getElementById(id); if (!s || !s.children.length) return;
    const a = s.querySelector('[data-esp-book]') || s.querySelector(dopo) || (id === 'v-oggi' ? s.firstElementChild : null), c = s.querySelector('[data-ani]');
    if (!a) return; if (c) { if (a.matches('[data-esp-book]') && a.nextElementSibling !== c) a.after(c); return; }
    a.insertAdjacentHTML('afterend', scheda());
  });
}
document.addEventListener('click', e => { if (e.target.closest('[data-ani]')) apri(); });
const mo = new MutationObserver(() => { mo.disconnect(); try { inserisci(); } finally { osserva(); } });
const osserva = () => ['v-oggi', 'v-scopri'].forEach(id => { const s = document.getElementById(id); s && mo.observe(s, { childList: true }); });
inserisci(); osserva();
window.__ani = { apri, chiudi, mostra, A, MU };   // per le prove
})();
