// Siti utili: i siti e le app consigliati ai partecipanti, per paese. La pagina (#siti) la disegna app.js (renderSiti).
// Il gruppo "Strade e meteo" non sta qui: arriva da STRADE in app.js, la stessa lista della scheda "Strade del giorno".
// Ogni voce: { u: indirizzo, n: nome, p: a cosa serve, app: true se esiste anche l'app, v: ['id viaggio'] se vale solo per quei viaggi }.
// Regole: solo siti che servono davvero in viaggio, ufficiali quando esistono, provati prima di pubblicarli. Un gruppo vuoto non si vede.
window.SITI = {
  Islanda: [
    { t: 'Cielo e aurora', l: [
      { u: 'https://en.vedur.is/weather/forecasts/aurora/', n: 'Previsione dell\'aurora', p: 'La previsione ufficiale islandese: attività da 0 a 9 e mappa delle nuvole. Le zone bianche sono cielo sereno, quelle verdi nuvole.' },
      { u: 'https://en.vedur.is/weather/forecasts/cloudcover/', n: 'Mappa delle nuvole', p: 'Le nuvole dei prossimi giorni sull\'isola: per capire da che parte spostarsi la sera, o quando si apre il cielo su una tappa.' }] },
    { t: 'Soste e parcheggi', l: [
      { u: 'https://park4night.com/en', n: 'park4night', app: true, p: 'Aree di sosta, bagni, docce e acqua potabile, con foto e recensioni. In Islanda però si dorme in auto o in camper solo nei campeggi.' },
      { u: 'https://parka.is/parking/landmannalaugar/', n: 'Parka · Landmannalaugar', app: true, v: ['is27a'], p: 'Il parcheggio di Landmannalaugar si prenota qui. Con la stessa app si pagano altri parcheggi in giro per l\'isola.' },
      { u: 'https://parka.is/pay/skaftafell/', n: 'Parka · Skaftafell', app: true, v: ['is27b'], p: 'Il parcheggio di Skaftafell si paga qui, dal telefono. Con la stessa app si pagano anche Jökulsárlón e altri luoghi naturali.' },
      { u: 'https://gasvaktin.is/', n: 'Gasvaktin', p: 'Benzina e diesel: il distributore più vicino e quello più economico.' }] },
    { t: 'Traghetto e bagni caldi', l: [
      { u: 'https://www.ferja.is/en/our-ferries/baldur/sailing-schedule', n: 'Traghetto Baldur', v: ['is27a'], p: 'Orari e avvisi della traversata Stykkishólmur – Brjánslækur. Da guardare la sera prima.' },
      { u: 'https://sundlaugar.is/en/', n: 'Sundlaugar', p: 'Piscine con vasche calde, lagune e pozze naturali in tutta l\'isola, con orari, prezzi e cosa è aperto adesso.' }] }
  ],
  Norvegia: [
    { t: 'Aurora', l: [
      { u: 'https://www.norway-lights.com/', n: 'NorwayLights', app: true, v: ['no27b'], p: 'Previsione dell\'aurora per i prossimi tre giorni, luogo per luogo. Nel sud si vede di rado: serve un\'attività forte e cielo pulito.' }] },
    { t: 'Traghetti e strade panoramiche', l: [
      { u: 'https://entur.no/', n: 'Entur', app: true, p: 'Gli orari di traghetti, treni e bus di tutta la Norvegia in un posto solo.' },
      { u: 'https://www.nasjonaleturistveger.no/en/routes/', n: 'Strade panoramiche', p: 'Belvedere, aree di sosta e architetture lungo le strade turistiche nazionali: noi ne percorriamo diverse, dal Ryfylke all\'Hardanger.' }] },
    { t: 'Sentieri e soste', l: [
      { u: 'https://ut.no/kart', n: 'UT.no', app: true, p: 'La mappa dei sentieri dell\'associazione escursionisti norvegese, con rifugi, dislivelli e tempi. In norvegese.' },
      { u: 'https://preikestolen365.com/', n: 'Preikestolen 365', p: 'Tutto sul Preikestolen: condizioni del sentiero, parcheggio, cosa portare.' },
      { u: 'https://park4night.com/en', n: 'park4night', app: true, p: 'Aree di sosta, bagni, docce e acqua potabile, con foto e recensioni di chi ci è passato.' }] }
  ],
  Croazia: [
    { t: 'Parchi e biglietti', l: [
      { u: 'https://np-plitvicka-jezera.hr/en/', n: 'Laghi di Plitvice', p: 'Il sito ufficiale del parco: percorsi, orari, avvisi e biglietti.' },
      { u: 'https://npkrka.hr/en_us/', n: 'Parco della Krka', p: 'Il sito ufficiale: orari, battelli da Skradin ed escursioni per Visovac.' }] },
    { t: 'Mare e sentieri', l: [
      { u: 'https://meteo.hr/podaci_e.php?section=podaci_vrijeme&param=more_e', n: 'Temperatura del mare', p: 'Quanto è calda l\'acqua oggi, località per località. Dal servizio meteo croato.' },
      { u: 'https://www.hps.hr/karta/index.html', n: 'Mappa dei sentieri', p: 'Più di mille sentieri segnati, con rifugi e cascate, dell\'associazione alpinisti croata. Utile nel Gorski kotar.' }] },
    { t: 'Soste e pedaggi', l: [
      { u: 'https://www.hac.hr/en', n: 'Autostrade croate', p: 'Pedaggi, aree di servizio, cantieri e chiusure in autostrada.' },
      { u: 'https://park4night.com/en', n: 'park4night', app: true, p: 'Parcheggi, bagni e acqua potabile, con foto e recensioni. In Croazia è vietato dormire in auto fuori dai campeggi, e le multe arrivano.' }] }
  ]
};
