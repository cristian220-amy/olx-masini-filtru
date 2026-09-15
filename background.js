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
   - Ține un al doilea chrome.alarms care deschide, pe rând, în tab-uri de
     fundal, "căutările salvate" - monitorizare chiar și fără niciun tab
     OLX deschis manual de utilizator.
   ========================================================= */

const ALARM_NAME = "olxmf-recheck";
const ALARM_PERIOD_MIN = 3;
const MAX_NOTIF_PER_BATCH = 5;
const MAX_SEEN_IDS = 300;

const SAVED_SEARCH_ALARM = "olxmf-saved-search-check";
const SAVED_SEARCH_PERIOD_MIN = 15; // mai rar decât recheck-ul unei singure pagini - deschidem tab-uri noi
const MAX_SAVED_SEARCHES_PER_CYCLE = 5; // nu deschidem toate deodată, chiar dacă userul a salvat mai multe
const SAVED_SEARCH_STAGGER_MS = 4000; // pauză între tab-uri, ca să nu tragem toate simultan
const SAVED_SEARCH_SCAN_WAIT_MS = 6000; // timp acordat tab-ului să încarce + scaneze
const SAVED_SEARCH_SAFETY_TIMEOUT_MS = 25000; // plasă de siguranță dacă tab-ul nu ajunge la "complete"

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

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Deschide, pe rând (nu simultan), fiecare căutare salvată într-un tab de
// fundal, lasă content script-ul să scaneze și să notifice, apoi închide
// tab-ul. Staggered + limitat, ca să nu bombardăm OLX cu cereri simultane.
async function runSavedSearchChecks() {
  let list;
  try {
    const res = await chrome.storage.sync.get({ olxmf_saved_searches: [] });
    list = Array.isArray(res.olxmf_saved_searches) ? res.olxmf_saved_searches : [];
  } catch (_) { return; }

  const due = list.filter((s) => s && typeof s.url === "string" && OLX_URL_RE.test(s.url)).slice(0, MAX_SAVED_SEARCHES_PER_CYCLE);
  for (const s of due) {
    await visitSavedSearch(s.url);
    await sleep(SAVED_SEARCH_STAGGER_MS);
  }
}

function visitSavedSearch(url) {
  return new Promise((resolve) => {
    chrome.tabs.create({ url, active: false }, (tab) => {
      if (chrome.runtime.lastError || !tab || !tab.id) return resolve();
      const tabId = tab.id;
      let settled = false;

      const finish = () => {
        if (settled) return;
        settled = true;
        chrome.tabs.onUpdated.removeListener(onUpdated);
        chrome.tabs.remove(tabId, () => { void chrome.runtime.lastError; });
        resolve();
      };

      const onUpdated = (id, info) => {
        if (id !== tabId || info.status !== "complete") return;
        chrome.tabs.sendMessage(tabId, { type: "OLXMF_SAVED_SEARCH_SCAN" }, () => {
          void chrome.runtime.lastError;
        });
        setTimeout(finish, SAVED_SEARCH_SCAN_WAIT_MS);
      };
      chrome.tabs.onUpdated.addListener(onUpdated);

      // Dacă tab-ul nu ajunge niciodată la "complete" (pagină blocată, offline
      // etc.), tot îl închidem - nu rămân tab-uri fantomă deschise la nesfârșit.
      setTimeout(finish, SAVED_SEARCH_SAFETY_TIMEOUT_MS);
    });
  });
}

const OLX_URL_RE = /^https:\/\/(www\.)?olx\.ro\//;

chrome.runtime.onMessage.addListener((msg) => {
  if (!msg) return;
  if (msg.type === "OLXMF_OPEN_TABS") return openTabs(msg.urls);
  if (msg.type === "OLXMF_NEW_DEALS") return handleDeals(msg.items, msg.seed);
  if (msg.type === "OLXMF_PRICE_DROP") return handlePriceDrop(msg.item);
});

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
