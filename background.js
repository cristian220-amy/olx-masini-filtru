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
   ========================================================= */

const ALARM_NAME = "olxmf-recheck";
const ALARM_PERIOD_MIN = 3;
const MAX_NOTIF_PER_BATCH = 5;
const MAX_SEEN_IDS = 300;

function ensureAlarm() {
  chrome.alarms.get(ALARM_NAME, (existing) => {
    if (!existing) {
      chrome.alarms.create(ALARM_NAME, { delayInMinutes: 1, periodInMinutes: ALARM_PERIOD_MIN });
    }
  });
}

chrome.runtime.onInstalled.addListener(ensureAlarm);
chrome.runtime.onStartup.addListener(ensureAlarm);

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name !== ALARM_NAME) return;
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
});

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
