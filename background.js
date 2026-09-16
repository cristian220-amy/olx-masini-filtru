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

// Baza de date locală cu anunțuri. Stă aici, în service worker, nu în
// pagină: IndexedDB dintr-un content script trăiește pe originea paginii,
// iar "www.olx.ro" și "olx.ro" sunt origini diferite - am avea două baze
// separate fără să ne dăm seama.
importScripts("db.js");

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
