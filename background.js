/* =========================================================
   OLX Mașini - Filtru sub preț piață — background service worker
   ---------------------------------------------------------
   Rol:
   - Ține un chrome.alarms care, periodic, cere tab-urilor OLX
     deschise să reverifice pagina (fără ca utilizatorul să dea refresh).
   - Primește de la content.js chilipiruri găsite și afișează
     chrome.notifications DOAR pentru cele nemaivăzute până acum.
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

chrome.runtime.onMessage.addListener((msg) => {
  if (!msg || msg.type !== "OLXMF_NEW_DEALS") return;
  const items = Array.isArray(msg.items) ? msg.items : [];
  if (!items.length) return;

  chrome.storage.local.get({ olxmf_notified_ids: [] }, (res) => {
    const seen = new Set(res.olxmf_notified_ids);
    const fresh = items.filter((it) => it.id && !seen.has(it.id));
    if (!fresh.length) return;

    for (const it of fresh.slice(0, MAX_NOTIF_PER_BATCH)) {
      seen.add(it.id);
      chrome.notifications.create(it.id, {
        type: "basic",
        iconUrl: "icons/icon128.png",
        title: `🚗 Chilipir nou: -${it.deltaPct}%`,
        message: `${it.title}\n${it.priceText}`,
        priority: 1,
      });
    }

    const ids = Array.from(seen).slice(-MAX_SEEN_IDS);
    chrome.storage.local.set({ olxmf_notified_ids: ids });
  });
});

chrome.notifications.onClicked.addListener((notifId) => {
  if (/^https?:\/\//.test(notifId)) {
    chrome.tabs.create({ url: notifId });
  }
  chrome.notifications.clear(notifId);
});
