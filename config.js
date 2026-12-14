// Configurazione della versione pubblicata. La chiave qui sotto non è un segreto:
// identifica il progetto Firebase; l'accesso ai dati è protetto dalle regole di sicurezza.
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyDOjuBn4P9blMt3Hw1TQd1d2zQNixskZjI",
  authDomain: "viaggi-daniele.firebaseapp.com",
  projectId: "viaggi-daniele",
  storageBucket: "viaggi-daniele.firebasestorage.app",
  messagingSenderId: "856404180093",
  appId: "1:856404180093:web:1280100a05da4c0406c514"
};
// La copia di prova (cartella /anteprima/) usa dati separati, così le prove non toccano il viaggio vero.
window.ANTEPRIMA = /\/anteprima\//.test(location.pathname);
if (window.ANTEPRIMA && window.TRIP) window.TRIP.id += '-prova';
