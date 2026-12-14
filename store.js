// Livello dati dell'app. Stessa interfaccia per tre modalità:
//  - 'local':    dati solo su questo dispositivo (demo, o prima di entrare nel viaggio)
//  - 'db':       dati condivisi tramite il database dell'artifact su claude.ai
//  - 'firebase': versione pubblicata (GitHub Pages + Firebase): dati, foto e accessi condivisi
// Ogni raccolta è una mappa id -> documento. Le foto vanno in un archivio a parte.
(function () {
  const T = window.TRIP;
  const COLS = ['avvisi', 'ritrovi', 'adesioni', 'spese', 'quote', 'pagamenti', 'foto', 'reazioni', 'feedback', 'consensi', 'viaggiatori', 'alloggi', 'timbri', 'diario', 'attese', 'giochi'];
  const cache = {}, subs = {}, unsub = [];
  let mode = 'local', status = 'local', db = null, assets = null, readonly = false;
  const base = 'trips/' + T.id;
  const lsKey = c => 'trip:' + T.id + ':' + c;

  // ——— Firebase ———
  // L'organizzatore non è scritto nel codice (che è pubblico): lo riconoscono le regole di sicurezza.
  // Se un account Google riesce a leggere il codice d'invito, è l'organizzatore.
  let org = false;
  const useFB = !!window.FB && !!window.FIREBASE_CONFIG && location.protocol !== 'file:' && !/[?&]demo\b/.test(location.search) && !(window.claude && typeof window.claude.use === 'function');
  let F = null;           // { auth, fs, st }
  let user = null;        // utente Firebase (anonimo o Google)
  let member = false;     // ha accesso a questo viaggio
  let joinError = '';

  function loadLocal() {
    for (const c of COLS) {
      try { cache[c] = JSON.parse(localStorage.getItem(lsKey(c)) || '{}') || {}; } catch (e) { cache[c] = {}; }
    }
  }
  function saveLocal(c) {
    try { localStorage.setItem(lsKey(c), JSON.stringify(cache[c])); } catch (e) { toastErr('Spazio sul dispositivo esaurito: il dato non è stato salvato.'); }
  }
  function emit(c) {
    for (const f of (subs[c] || [])) { try { f(c); } catch (e) { console.error(e); } }
    for (const f of (subs['*'] || [])) { try { f(c); } catch (e) { console.error(e); } }
  }
  function toastErr(m) { window.dispatchEvent(new CustomEvent('store-error', { detail: m })); }
  function setStatus(s) { status = s; emit('_status'); }

  // In modalità Firebase i dati locali di prova non si mescolano a quelli veri
  if (!useFB) loadLocal(); else for (const c of COLS) cache[c] = {};
  addEventListener('storage', e => {
    if (mode !== 'local' || useFB || !e.key || !e.key.startsWith('trip:' + T.id + ':')) return;
    const c = e.key.split(':')[2];
    if (COLS.includes(c)) { try { cache[c] = JSON.parse(e.newValue || '{}'); } catch (_) {} emit(c); }
  });

  // ——— archivio foto locale (IndexedDB) ———
  const idb = (() => {
    let p;
    const open = () => p || (p = new Promise((res, rej) => {
      const r = indexedDB.open('trip-' + T.id, 1);
      r.onupgradeneeded = () => r.result.createObjectStore('b');
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    }));
    const tx = async (m, f) => { const d = await open(); return new Promise((res, rej) => { const t = d.transaction('b', m); const r = f(t.objectStore('b')); t.oncomplete = () => res(r && r.result); t.onerror = () => rej(t.error); }); };
    return { put: (k, v) => tx('readwrite', s => s.put(v, k)), get: k => tx('readonly', s => s.get(k)), del: k => tx('readwrite', s => s.delete(k)) };
  })();
  const urlCache = {};
  const clean = d => JSON.parse(JSON.stringify(d));

  const S = {
    COLS,
    get mode() { return mode; },
    get status() { return status; },
    get readonly() { return readonly; },
    // Firebase
    get firebase() { return useFB; },
    get member() { return member; },
    get joinError() { return joinError; },
    get orgAuth() { return org; },
    get userEmail() { return user && !user.isAnonymous ? user.email : ''; },

    all(c) { return Object.values(cache[c] || {}); },
    get(c, id) { return (cache[c] || {})[id]; },
    on(c, f) { (subs[c] = subs[c] || []).push(f); },

    async put(c, id, doc) {
      const d = { ...doc, id };
      const prev = cache[c][id];
      cache[c] = { ...cache[c], [id]: d };
      emit(c);
      if (mode === 'local') { saveLocal(c); return true; }
      if (mode === 'firebase') {
        // Non si aspetta il server: senza rete (nei fiordi) la scrittura parte appena torna il segnale
        F.setDoc(F.doc(F.fs, base + '/' + c + '/' + id), clean(d)).catch(e => fail(c, id, prev, e));
        return true;
      }
      try { await db.doc(base + '/' + c + '/' + id).set(clean(d)); return true; }
      catch (e) { return fail(c, id, prev, e); }
    },
    async del(c, id) {
      const prev = cache[c][id];
      const n = { ...cache[c] }; delete n[id]; cache[c] = n;
      emit(c);
      if (mode === 'local') { saveLocal(c); return true; }
      if (mode === 'firebase') { F.deleteDoc(F.doc(F.fs, base + '/' + c + '/' + id)).catch(e => fail(c, id, prev, e)); return true; }
      try { await db.doc(base + '/' + c + '/' + id).delete(); return true; }
      catch (e) { return fail(c, id, prev, e); }
    },
    newId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); },

    // ——— foto ———
    async savePhoto(blob) {
      if (mode === 'firebase') {
        if (!navigator.onLine) throw new Error('offline');
        const path = base + '/foto/' + S.newId() + '.jpg';
        const r = FB.ref(F.st, path);
        await FB.uploadBytes(r, blob, { contentType: blob.type || 'image/jpeg', cacheControl: 'public,max-age=31536000' });
        return { fb: path, url: await FB.getDownloadURL(r) };
      }
      if (mode === 'db' && assets) {
        const a = await assets.upload(blob);
        return { asset: a.id };
      }
      const k = S.newId();
      await idb.put(k, blob);
      return { local: k };
    },
    async photoURL(ref) {
      if (!ref) return '';
      if (ref.url) return ref.url;
      if (ref.asset) return '/_blob/' + ref.asset;
      if (ref.local) {
        if (urlCache[ref.local]) return urlCache[ref.local];
        try { const b = await idb.get(ref.local); if (b) return (urlCache[ref.local] = URL.createObjectURL(b)); } catch (e) {}
      }
      return '';
    },
    async dropPhoto(ref) {
      try {
        if (!ref) return;
        if (ref.fb && F) await FB.deleteObject(FB.ref(F.st, ref.fb));
        else if (ref.local) { await idb.del(ref.local); delete urlCache[ref.local]; }
        else if (ref.asset && assets) await assets.delete(ref.asset);
      } catch (e) {}
    },
    get canUpload() { return mode === 'local' || mode === 'firebase' || !!assets; },

    // ——— accesso (solo Firebase) ———
    async join(code) {
      if (!F || !user) return false;
      code = String(code || '').trim().toUpperCase();
      if (!code) return false;
      joinError = '';
      try {
        await F.setDoc(F.doc(F.fs, base + '/membri/' + user.uid), { k: code, t: Date.now() });
        try { localStorage.setItem('invito:' + T.id, code); } catch (e) {}
        member = true; startListeners(); return true;
      } catch (e) {
        console.warn('join', e);
        joinError = navigator.onLine ? 'Il codice d\'invito non è valido. Controlla il link che ti ha mandato l\'organizzatore.' : 'Serve la connessione per entrare la prima volta.';
        emit('_status'); return false;
      }
    },
    async orgLogin() {
      if (!F) return;
      try { await FB.signInWithPopup(F.auth, new FB.GoogleAuthProvider()); }
      catch (e) { console.warn(e); toastErr(e && e.code === 'auth/popup-blocked' ? 'Il browser ha bloccato la finestra di accesso: consentila e riprova.' : 'Accesso non riuscito.'); }
    },
    async logout() { if (F) { await FB.signOut(F.auth); location.reload(); } },
    async inviteCode() {        // solo organizzatore: legge o crea il codice d'invito
      const r = F.doc(F.fs, base + '/segreti/invito');
      const s = await FB.getDoc(r);
      if (s.exists() && s.data().k) return s.data().k;
      return S.newInvite();
    },
    async newInvite() {
      const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', b = crypto.getRandomValues(new Uint8Array(8));
      const k = Array.from(b, x => A[x % A.length]).join('');
      await F.setDoc(F.doc(F.fs, base + '/segreti/invito'), { k, t: Date.now() });
      return k;
    },

    // ——— connessione ———
    async connect() {
      if (useFB) return connectFirebase();
      if (!window.claude || typeof window.claude.use !== 'function') return;
      setStatus('connecting');
      let d = null;
      try { d = await window.claude.use('db'); } catch (e) {}
      if (!d) { setStatus('local'); return; }
      try { assets = await window.claude.use('assets'); } catch (e) { assets = null; }
      db = d; mode = 'db';
      for (const c of COLS) cache[c] = {};
      emit('*');
      let pending = COLS.length;
      const timer = setTimeout(() => { if (status === 'connecting') setStatus('slow'); }, 10000);
      for (const c of COLS) {
        let first = true;
        const u = db.collection(base + '/' + c).onSnapshot(snap => {
          const m = {};
          for (const s of snap.docs) m[s.id] = s.data();
          cache[c] = m;
          if (first && !snap.metadata.fromCache) { first = false; if (--pending === 0) { clearTimeout(timer); setStatus('db'); } }
          emit(c);
        }, err => {
          console.warn('db', c, err);
          clearTimeout(timer);
          setStatus(err && err.code === 'revoked' ? 'local' : 'error');
        });
        unsub.push(u);
      }
    }
  };

  // ——— Firebase: accesso, iscrizione al viaggio, ascolto dei dati ———
  function connectFirebase() {
    setStatus('connecting');
    const app = FB.initializeApp(window.FIREBASE_CONFIG);
    let fs;
    try { fs = FB.initializeFirestore(app, { localCache: FB.persistentLocalCache({ tabManager: FB.persistentMultipleTabManager() }) }); }
    catch (e) { fs = FB.initializeFirestore(app, {}); }
    const auth = FB.initializeAuth(app, { persistence: [FB.indexedDBLocalPersistence, FB.browserLocalPersistence], popupRedirectResolver: FB.browserPopupRedirectResolver });
    F = { auth, fs, st: FB.getStorage(app), doc: FB.doc, setDoc: FB.setDoc, deleteDoc: FB.deleteDoc };
    // Solo per le prove in locale con gli emulatori di Firebase (mai sul sito vero)
    if (location.hostname === '127.0.0.1' && /[?&]emu\b/.test(location.search)) {
      FB.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
      FB.connectFirestoreEmulator(fs, '127.0.0.1', 8080);
      FB.connectStorageEmulator(F.st, '127.0.0.1', 9199);
    }
    mode = 'firebase';
    return new Promise(resolve => {
      let done = false;
      const finish = () => { if (!done) { done = true; resolve(); } };
      FB.onAuthStateChanged(auth, async u => {
        stopListeners();
        user = u; member = false; org = false;
        if (!u) {
          try { await FB.signInAnonymously(auth); } catch (e) { setStatus(navigator.onLine ? 'error' : 'offline'); finish(); }
          return;
        }
        if (!u.isAnonymous) {
          try { await FB.getDoc(FB.doc(fs, base + '/segreti/invito')); org = true; member = true; startListeners(); finish(); return; }
          catch (e) { toastErr('Questo account Google non è quello dell\'organizzatore.'); await FB.signOut(auth); return; }
        }
        // già iscritto?
        try {
          const s = await FB.getDoc(FB.doc(fs, base + '/membri/' + u.uid));
          if (s.exists()) { member = true; startListeners(); finish(); return; }
        } catch (e) { /* senza rete: si prova con i dati in cache */ if (!navigator.onLine && hasJoinedBefore()) { member = true; startListeners(); finish(); return; } }
        const k = inviteFromURL() || savedInvite();
        if (k) await S.join(k);
        if (!member) setStatus('join');
        finish();
      });
    });
  }
  const inviteFromURL = () => { try { return new URLSearchParams(location.search).get('k') || ''; } catch (e) { return ''; } };
  const savedInvite = () => { try { return localStorage.getItem('invito:' + T.id) || ''; } catch (e) { return ''; } };
  const hasJoinedBefore = () => !!savedInvite();

  function startListeners() {
    stopListeners();
    for (const c of COLS) cache[c] = {};
    emit('*');
    let pending = COLS.length;
    const timer = setTimeout(() => { if (status === 'connecting') setStatus(navigator.onLine ? 'slow' : 'offline'); }, 8000);
    for (const c of COLS) {
      let first = true;
      const u = FB.onSnapshot(FB.collection(F.fs, base + '/' + c), { includeMetadataChanges: true }, snap => {
        const m = {};
        for (const s of snap.docs) m[s.id] = s.data();
        cache[c] = m;
        if (first && !snap.metadata.fromCache) { first = false; if (--pending === 0) { clearTimeout(timer); setStatus('db'); } }
        emit(c);
      }, err => {
        console.warn('fs', c, err);
        clearTimeout(timer);
        if (err && err.code === 'permission-denied') { member = false; setStatus('join'); }
        else setStatus('error');
      });
      unsub.push(u);
    }
    addEventListener('online', () => { if (status === 'offline' || status === 'slow') setStatus('db'); });
    addEventListener('offline', () => setStatus('offline'));
  }
  function stopListeners() { while (unsub.length) { try { unsub.pop()(); } catch (e) {} } }

  function fail(c, id, prev, e) {
    console.warn('write failed', c, id, e);
    const n = { ...cache[c] };
    if (prev) n[id] = prev; else delete n[id];
    cache[c] = n; emit(c);
    if (e && (e.code === 'invalid_argument' || e.code === 'permission-denied')) { readonly = mode !== 'firebase'; emit('_status'); toastErr('Non hai i permessi per modificare questo dato.'); }
    else if (e && e.code === 'quota_exceeded') toastErr('Lo spazio dati del viaggio è pieno.');
    else toastErr('Salvataggio non riuscito, riprova.');
    return false;
  }

  window.Store = S;
})();
