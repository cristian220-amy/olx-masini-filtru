/* =========================================================
   OLX Mașini - Filtru sub preț piață — background service worker
   ---------------------------------------------------------
   Rol:
   - Ține un chrome.alarms care, periodic, cere tab-urilor OLX
     deschise să reverifice pagina (fără ca utilizatorul să dea refresh).
   - Primește de la content.js chilipirurile găsite și afișează
     chrome.notifications DOAR pentru cele apărute după ce userul e pe pagină
     (cele deja vizibile vin marcate "seed" și sunt doar înregistrate).
   - Deschide chilipirurile în tab-uri noi la cererea panoului.
   - Primește de la content.js scăderi de preț pe favorite și afișează o
     notificare separată (fără legătură cu dedup-ul de la chilipiruri noi).
   - Ține un al doilea chrome.alarms care deschide, una pe ciclu (rotund),
     în tab-uri de fundal, "căutările salvate" - monitorizare chiar și fără
     niciun tab OLX deschis manual de utilizator. Închiderea tab-ului e tot
     printr-o alarmă, nu prin setTimeout - un service worker MV3 poate fi
     oprit oricând de Chrome, iar un timer normal "în zbor" s-ar pierde.
   ========================================================= */

/* Baza de date locală cu anunțuri. Stă aici, în service worker, nu în
   pagină: IndexedDB dintr-un content script trăiește pe originea paginii,
   iar "www.olx.ro" și "olx.ro" sunt origini diferite - am avea două baze
   separate fără să ne dăm seama.

   Era într-un fișier separat, adus cu importScripts("db.js"). A picat, cu
   "failed to load", și a omorât tot service worker-ul: alarmele, alertele
   pe căutări salvate și istoricul de prețuri.

   Cauza n-a fost codul - fișierul era acolo, întreg. Extensia rulează
   dintr-un folder OneDrive, iar în timpul sincronizării un fișier poate
   deveni necitibil pentru o clipă. importScripts e sincron: dacă nimerește
   exact momentul ăla, nu reîncearcă, ci crapă.

   Acum nu mai are ce să pice: codul e aici, în același fișier. Nu e cea
   mai curată despărțire, dar un service worker mort înseamnă că omul
   pierde istoricul de prețuri fără să afle vreodată de ce.
   ========================================================= */

/* ===================== BAZA DE DATE (fost db.js) ===================== */

const OLXMF_DB_NAME = "olxmf";
const OLXMF_DB_VERSION = 1;

let olxmfDbPromise = null;

function olxmfOpenDb() {
  if (olxmfDbPromise) return olxmfDbPromise;
  olxmfDbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(OLXMF_DB_NAME, OLXMF_DB_VERSION);

    req.onupgradeneeded = (ev) => {
      const db = req.result;

      if (!db.objectStoreNames.contains("listings")) {
        const st = db.createObjectStore("listings", { keyPath: "id" });
        // gen = generatia, mostenita din cautarea salvata din care a venit
        st.createIndex("gen", "gen", { unique: false });
        st.createIndex("lastSeen", "lastSeen", { unique: false });
        // goneAt ramane null cat timp anuntul e activ; cand dispare,
        // punem data - e cel mai apropiat lucru de un semnal de vanzare
        st.createIndex("goneAt", "goneAt", { unique: false });
      }

      if (!db.objectStoreNames.contains("priceHistory")) {
        const st = db.createObjectStore("priceHistory", {
          keyPath: "key",
          autoIncrement: true,
        });
        st.createIndex("listingId", "listingId", { unique: false });
      }

      // loc pentru contoare si "ultima maturare" per cautare
      if (!db.objectStoreNames.contains("meta")) {
        db.createObjectStore("meta", { keyPath: "k" });
      }

      void ev;
    };

    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return olxmfDbPromise;
}

/* ---------- ajutoare mici peste API-ul de callback-uri al IndexedDB ---------- */

function olxmfReq(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function olxmfTxDone(tx) {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

// Copiaza doar campurile care chiar au valoare. Altfel, o scanare in care
// OLX nu ne-a dat motorizarea ar sterge motorizarea pe care o stiam deja.
function olxmfPickKnown(obj) {
  const out = {};
  for (const k in obj) {
    const v = obj[k];
    if (v === null || v === undefined || v === "") continue;
    out[k] = v;
  }
  return out;
}

/* ---------- scrierea ---------- */

/**
 * Baga sau actualizeaza un pachet de anunturi.
 * @param {Array} items  anunturi parsate din pagina
 * @param {Object} ctx   { gen, genName } - din ce cautare salvata au venit
 * @returns {Object}     { added, updated, priceChanges, skipped }
 */
async function olxmfUpsertMany(items, ctx) {
  const db = await olxmfOpenDb();
  const now = Date.now();
  const gen = (ctx && ctx.gen) || null;
  const genName = (ctx && ctx.genName) || null;

  const clean = (items || []).filter((it) => it && it.id && it.price > 0);
  if (!clean.length) return { added: 0, updated: 0, priceChanges: 0, skipped: 0 };

  // Citim intai tot ce exista, apoi scriem. Nu amestecam citiri asteptate
  // cu scrieri in aceeasi tranzactie: IndexedDB inchide tranzactia cand
  // bucla de evenimente se goleste, si s-ar rupe la pachete mari.
  const existing = new Map();
  {
    const tx = db.transaction("listings", "readonly");
    const store = tx.objectStore("listings");
    const found = await Promise.all(clean.map((it) => olxmfReq(store.get(it.id))));
    found.forEach((rec, i) => {
      if (rec) existing.set(clean[i].id, rec);
    });
    await olxmfTxDone(tx);
  }

  let added = 0, updated = 0, priceChanges = 0;

  {
    const tx = db.transaction(["listings", "priceHistory"], "readwrite");
    const listings = tx.objectStore("listings");
    const history = tx.objectStore("priceHistory");

    for (const it of clean) {
      const prev = existing.get(it.id);

      if (!prev) {
        listings.put({
          ...it,
          gen,
          genName,
          firstSeen: now,
          lastSeen: now,
          seenCount: 1,
          priceFirst: it.price,
          priceMin: it.price,
          goneAt: null,
        });
        history.put({ listingId: it.id, at: now, price: it.price });
        added++;
        continue;
      }

      const rec = { ...prev, ...olxmfPickKnown(it) };
      rec.lastSeen = now;
      rec.seenCount = (prev.seenCount || 0) + 1;
      rec.goneAt = null; // l-am vazut iar: daca il marcasem disparut, revine
      // generatia nu se pierde daca anuntul apare si intr-o scanare manuala
      rec.gen = gen || prev.gen || null;
      rec.genName = genName || prev.genName || null;
      rec.firstSeen = prev.firstSeen || now;
      rec.priceFirst = prev.priceFirst != null ? prev.priceFirst : it.price;

      if (prev.price !== it.price) {
        history.put({ listingId: it.id, at: now, price: it.price });
        rec.priceMin = Math.min(
          prev.priceMin != null ? prev.priceMin : it.price,
          it.price
        );
        priceChanges++;
      }

      listings.put(rec);
      updated++;
    }

    await olxmfTxDone(tx);
  }

  return { added, updated, priceChanges, skipped: (items || []).length - clean.length };
}

/* ---------- disparitia anunturilor ---------- */

/**
 * Marcheaza drept disparute anunturile unei generatii pe care nu le-am mai
 * vazut de mult. Pragul e intentionat mare (zile, nu ore): o scanare
 * partiala - doar prima pagina, sau o pagina care n-a apucat sa se incarce -
 * nu trebuie sa "omoare" anunturi care sunt de fapt acolo.
 */
async function olxmfMarkGone(gen, maxAgeMs) {
  const db = await olxmfOpenDb();
  const cutoff = Date.now() - (maxAgeMs || 3 * 24 * 60 * 60 * 1000);
  const tx = db.transaction("listings", "readwrite");
  const store = tx.objectStore("listings");
  const idx = store.index("gen");
  let marked = 0;

  await new Promise((resolve, reject) => {
    const cur = gen ? idx.openCursor(IDBKeyRange.only(gen)) : store.openCursor();
    cur.onsuccess = () => {
      const c = cur.result;
      if (!c) return resolve();
      const rec = c.value;
      if (!rec.goneAt && rec.lastSeen < cutoff) {
        rec.goneAt = rec.lastSeen; // a disparut undeva dupa ultima vedere
        c.update(rec);
        marked++;
      }
      c.continue();
    };
    cur.onerror = () => reject(cur.error);
  });

  await olxmfTxDone(tx);
  return { marked };
}

/* ---------- citirea ---------- */

async function olxmfStats() {
  const db = await olxmfOpenDb();
  const tx = db.transaction(["listings", "priceHistory"], "readonly");
  const listings = tx.objectStore("listings");
  const history = tx.objectStore("priceHistory");

  const total = await olxmfReq(listings.count());
  const historyRows = await olxmfReq(history.count());

  // numaram pe generatii si cate sunt disparute
  const perGen = {};
  let gone = 0;
  let newest = 0;

  await new Promise((resolve, reject) => {
    const cur = listings.openCursor();
    cur.onsuccess = () => {
      const c = cur.result;
      if (!c) return resolve();
      const rec = c.value;
      const key = rec.genName || rec.gen || "(fara generatie)";
      perGen[key] = (perGen[key] || 0) + 1;
      if (rec.goneAt) gone++;
      if (rec.lastSeen > newest) newest = rec.lastSeen;
      c.continue();
    };
    cur.onerror = () => reject(cur.error);
  });

  await olxmfTxDone(tx);
  return { total, gone, active: total - gone, historyRows, perGen, newest };
}

/**
 * Anunturile comparabile pentru o generatie. Astea vor inlocui, mai tarziu,
 * median-ul calculat doar din ce e pe ecran. Deocamdata doar le putem citi.
 */
async function olxmfListByGen(gen, opts) {
  const db = await olxmfOpenDb();
  const includeGone = !!(opts && opts.includeGone);
  const tx = db.transaction("listings", "readonly");
  const idx = tx.objectStore("listings").index("gen");
  const rows = await olxmfReq(idx.getAll(IDBKeyRange.only(gen)));
  await olxmfTxDone(tx);
  return includeGone ? rows : rows.filter((r) => !r.goneAt);
}

async function olxmfPriceHistory(listingId) {
  const db = await olxmfOpenDb();
  const tx = db.transaction("priceHistory", "readonly");
  const idx = tx.objectStore("priceHistory").index("listingId");
  const rows = await olxmfReq(idx.getAll(IDBKeyRange.only(listingId)));
  await olxmfTxDone(tx);
  return rows.sort((a, b) => a.at - b.at);
}

/**
 * Export brut, pentru cand vom vrea sa scoatem datele afara (etichetare,
 * antrenare, analiza in afara browserului).
 */
async function olxmfExportAll() {
  const db = await olxmfOpenDb();
  const tx = db.transaction(["listings", "priceHistory"], "readonly");
  const listings = await olxmfReq(tx.objectStore("listings").getAll());
  const priceHistory = await olxmfReq(tx.objectStore("priceHistory").getAll());
  await olxmfTxDone(tx);
  return { exportedAt: Date.now(), listings, priceHistory };
}

/* =================== SFÂRȘIT BAZĂ DE DATE =================== */


const ALARM_NAME = "olxmf-recheck";
const ALARM_PERIOD_MIN = 3;
const MAX_NOTIF_PER_BATCH = 5;
const MAX_SEEN_IDS = 300;

const SAVED_SEARCH_ALARM = "olxmf-saved-search-check";
const SAVED_SEARCH_PERIOD_MIN = 15;
const CLOSE_ALARM_PREFIX = "olxmf-close-tab:";
const SAVED_SEARCH_CLOSE_DELAY_MIN = 0.5; // 30s - tab-ul se închide indiferent ce se întâmplă cu restul

function ensureAlarms() {
  chrome.alarms.get(ALARM_NAME, (existing) => {
    if (!existing) {
      chrome.alarms.create(ALARM_NAME, { delayInMinutes: 1, periodInMinutes: ALARM_PERIOD_MIN });
    }
  });
  chrome.alarms.get(SAVED_SEARCH_ALARM, (existing) => {
    if (!existing) {
      chrome.alarms.create(SAVED_SEARCH_ALARM, { delayInMinutes: 2, periodInMinutes: SAVED_SEARCH_PERIOD_MIN });
    }
  });
}

chrome.runtime.onInstalled.addListener(ensureAlarms);
chrome.runtime.onStartup.addListener(ensureAlarms);

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === ALARM_NAME) return recheckOpenTabs();
  if (alarm.name === SAVED_SEARCH_ALARM) return runSavedSearchChecks();
  if (alarm.name.startsWith(CLOSE_ALARM_PREFIX)) return closeTrackedTab(alarm.name);
});

function recheckOpenTabs() {
  chrome.tabs.query(
    { url: ["https://www.olx.ro/*", "https://olx.ro/*"] },
    (tabs) => {
      for (const tab of tabs) {
        if (!tab.id) continue;
        chrome.tabs.sendMessage(tab.id, { type: "OLXMF_RECHECK" }, () => {
          void chrome.runtime.lastError; // ignorăm tab-uri fără content script activ
        });
      }
    }
  );
}

// Verifică O SINGURĂ căutare salvată pe ciclu (rotund, pe rând), nu toate
// deodată. Simplu, robust: nu ținem un lanț lung de await-uri/setTimeout în
// service worker - un worker MV3 poate fi oprit oricând de Chrome, iar orice
// timer "în zbor" atunci se pierde definitiv (asta lăsa tab-uri deschise la
// nesfârșit înainte de acest fix).
async function runSavedSearchChecks() {
  let list;
  try {
    const res = await chrome.storage.sync.get({ olxmf_saved_searches: [] });
    list = Array.isArray(res.olxmf_saved_searches) ? res.olxmf_saved_searches : [];
  } catch (_) { return; }

  const valid = list.filter((s) => s && typeof s.url === "string" && OLX_URL_RE.test(s.url));
  if (!valid.length) return;

  let idx = 0;
  try {
    const res = await chrome.storage.session.get({ olxmf_saved_search_idx: 0 });
    idx = (res.olxmf_saved_search_idx || 0) % valid.length;
  } catch (_) {}
  try { await chrome.storage.session.set({ olxmf_saved_search_idx: idx + 1 }); } catch (_) {}

  openSavedSearchTab(valid[idx].url);
}

// Deschide UN tab de fundal pt. o căutare salvată. Programăm imediat o
// ALARMĂ (nu setTimeout) care garantează închiderea tab-ului - o alarmă
// supraviețuiește opririi service worker-ului, spre deosebire de un timer.
function openSavedSearchTab(url) {
  chrome.tabs.create({ url, active: false }, (tab) => {
    if (chrome.runtime.lastError || !tab || !tab.id) return;
    const tabId = tab.id;
    addPendingScanTab(tabId);
    chrome.alarms.create(CLOSE_ALARM_PREFIX + tabId, { delayInMinutes: SAVED_SEARCH_CLOSE_DELAY_MIN });
  });
}

function closeTrackedTab(alarmName) {
  const tabId = parseInt(alarmName.slice(CLOSE_ALARM_PREFIX.length), 10);
  if (!isFinite(tabId)) return;
  chrome.tabs.remove(tabId, () => { void chrome.runtime.lastError; });
  removePendingScanTab(tabId);
}

function addPendingScanTab(tabId) {
  chrome.storage.session.get({ olxmf_pending_scan_tabs: [] }, (res) => {
    const pending = Array.isArray(res.olxmf_pending_scan_tabs) ? res.olxmf_pending_scan_tabs : [];
    pending.push(tabId);
    chrome.storage.session.set({ olxmf_pending_scan_tabs: pending });
  });
}

function removePendingScanTab(tabId) {
  chrome.storage.session.get({ olxmf_pending_scan_tabs: [] }, (res) => {
    const pending = Array.isArray(res.olxmf_pending_scan_tabs) ? res.olxmf_pending_scan_tabs : [];
    chrome.storage.session.set({ olxmf_pending_scan_tabs: pending.filter((id) => id !== tabId) });
  });
}

// Ascultător înregistrat la nivel de top (nu într-un callback) - Chrome îl
// re-atașează automat de fiecare dată când service worker-ul pornește, deci
// supraviețuiește unei opriri la mijloc. Verifică, la orice tab care termină
// de încărcat, dacă e unul dintre tab-urile noastre "în așteptare de scanare".
chrome.tabs.onUpdated.addListener((tabId, info) => {
  if (info.status !== "complete") return;
  chrome.storage.session.get({ olxmf_pending_scan_tabs: [] }, (res) => {
    const pending = Array.isArray(res.olxmf_pending_scan_tabs) ? res.olxmf_pending_scan_tabs : [];
    if (!pending.includes(tabId)) return;
    chrome.tabs.sendMessage(tabId, { type: "OLXMF_SAVED_SEARCH_SCAN" }, () => {
      void chrome.runtime.lastError;
    });
    removePendingScanTab(tabId);
  });
});

const OLX_URL_RE = /^https:\/\/(www\.)?olx\.ro\//;

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (!msg) return;
  if (msg.type === "OLXMF_OPEN_TABS") return openTabs(msg.urls);
  if (msg.type === "OLXMF_NEW_DEALS") return handleDeals(msg.items, msg.seed);
  if (msg.type === "OLXMF_PRICE_DROP") return handlePriceDrop(msg.item);

  // Colectorul: content.js trimite ce a găsit, noi scriem în bază.
  // Răspundem asincron, de aceea întoarcem true.
  if (msg.type === "olxmf_collect") {
    collectIntoDb(msg.items, msg.ctx)
      .then((result) => sendResponse({ ok: true, result }))
      .catch((err) => sendResponse({ ok: false, error: String(err) }));
    return true;
  }

  if (msg.type === "olxmf_db_stats") {
    olxmfStats()
      .then((stats) => sendResponse({ ok: true, stats }))
      .catch((err) => sendResponse({ ok: false, error: String(err) }));
    return true;
  }

  if (msg.type === "olxmf_db_export") {
    olxmfExportAll()
      .then((data) => sendResponse({ ok: true, data }))
      .catch((err) => sendResponse({ ok: false, error: String(err) }));
    return true;
  }
});

/* ================= Colector =================
   Scrie anunțurile primite și, din când în când, marchează drept dispărute
   pe cele pe care nu le-am mai văzut de mult. Dispariția e cel mai apropiat
   lucru de un semnal de vânzare pe care îl putem obține: prețurile cerute
   sunt păreri, faptul că anunțul a fost retras e un eveniment. */

const GONE_SWEEP_MIN_GAP_MS = 6 * 60 * 60 * 1000; // cel mult o maturare la 6h
const GONE_MAX_AGE_MS = 3 * 24 * 60 * 60 * 1000;  // prag generos, vezi db.js

async function collectIntoDb(items, ctx) {
  const result = await olxmfUpsertMany(items, ctx);

  // Maturarea are sens doar pe o generație: acolo știm că am parcurs
  // aceeași căutare și că lipsa unui anunț chiar înseamnă ceva.
  const gen = ctx && ctx.gen;
  if (gen) {
    const key = "olxmf_last_gone_sweep:" + gen;
    const store = await chrome.storage.session.get({ [key]: 0 });
    if (Date.now() - (store[key] || 0) > GONE_SWEEP_MIN_GAP_MS) {
      try {
        const swept = await olxmfMarkGone(gen, GONE_MAX_AGE_MS);
        result.gone = swept.marked;
        await chrome.storage.session.set({ [key]: Date.now() });
      } catch (_) { /* maturarea e optională, nu stricăm colectarea pentru ea */ }
    }
  }

  return result;
}

// Deschide chilipirurile în tab-uri de fundal. Din content script, window.open
// repetat e blocat de popup blocker; din extensie nu.
function openTabs(urls) {
  const list = Array.isArray(urls) ? urls : [];
  for (const url of list.slice(0, 30)) {
    if (typeof url === "string" && OLX_URL_RE.test(url)) {
      chrome.tabs.create({ url, active: false });
    }
  }
}

// seed = chilipirurile deja vizibile pe ecran: le ținem minte, dar nu deranjăm
// omul cu notificări pentru ce se uită oricum. Notificăm doar ce vine ulterior
// din reverificarea din fundal și nu era înregistrat.
function handleDeals(items, seed) {
  items = Array.isArray(items) ? items : [];
  if (!items.length) return;

  chrome.storage.local.get({ olxmf_notified_ids: [] }, (res) => {
    const seen = new Set(res.olxmf_notified_ids);
    const fresh = items.filter((it) => it.id && !seen.has(it.id));
    if (!fresh.length) return;

    if (!seed) {
      for (const it of fresh.slice(0, MAX_NOTIF_PER_BATCH)) {
        chrome.notifications.create(it.id, {
          type: "basic",
          iconUrl: "icons/icon128.png",
          title: `🚗 Chilipir nou: -${it.deltaPct}%`,
          message: `${it.title}\n${it.priceText}`,
          priority: 1,
        });
      }
    }

    // Le înregistrăm pe toate, nu doar pe cele notificate, ca să nu revină
    // aceleași anunțuri ca "noi" la fiecare reverificare.
    for (const it of fresh) seen.add(it.id);
    const ids = Array.from(seen).slice(-MAX_SEEN_IDS);
    chrome.storage.local.set({ olxmf_notified_ids: ids });
  });
}

// Scăderi de preț pe favorite: id-ul notificării nu e chiar link-ul (ca la
// chilipiruri), ca să nu se lovească de dedup-ul din handleDeals (un anunț
// favorit a fost aproape sigur deja "văzut" ca link acolo). Ținem link-ul
// separat, doar cât notificarea e pe ecran.
const priceDropLinks = new Map();

function handlePriceDrop(item) {
  if (!item || !item.link) return;
  const id = `pricedrop:${Date.now()}:${Math.random().toString(36).slice(2, 8)}`;
  priceDropLinks.set(id, item.link);
  chrome.notifications.create(id, {
    type: "basic",
    iconUrl: "icons/icon128.png",
    title: `📉 Preț redus: ${item.oldPriceText} → ${item.newPriceText}`,
    message: item.title || "",
    priority: 1,
  });
}

chrome.notifications.onClicked.addListener((notifId) => {
  const url = /^https?:\/\//.test(notifId) ? notifId : priceDropLinks.get(notifId);
  if (url) chrome.tabs.create({ url });
  priceDropLinks.delete(notifId);
  chrome.notifications.clear(notifId);
});
