/* =========================================================
   OLX Mașini - Filtru sub preț piață  (v1.2.0)
   ---------------------------------------------------------
   Ce face:
   - Citește fiecare anunț de pe pagina de căutare OLX
   - Extrage PREȚ + AN + KILOMETRI din fiecare anunț
   - Pentru fiecare mașină calculează un "preț corect" comparând-o
     DOAR cu mașini de an similar (±1) și km similari (±40%)
   - Marchează / filtrează / sortează chilipirurile (sub prețul corect)

   Estimarea pe an+km e mult mai relevantă decât media brută,
   dar tot e recomandat să cauți un model concret pe OLX.
   ========================================================= */

(function () {
  "use strict";

  const NOW_YEAR = new Date().getFullYear();

  const DEFAULTS = {
    threshold: 15,     // % sub prețul corect => chilipir
    euroRate: 5.0,     // curs € -> lei pentru normalizare
    mode: "highlight", // "highlight" | "filter"
    collapsed: false,
    notify: true,      // notificare când apare un chilipir nou
  };

  let settings = { ...DEFAULTS };
  let dominantCurrency = "eur"; // se recalculează la fiecare scanare

  /* ================= Parsare ================= */

  // Parsează un preț -> { lei, currency } sau null
  function parsePriceInfo(text) {
    if (!text) return null;
    const t = text.toLowerCase();
    const isEuro = t.includes("€") || t.includes("eur");
    const m = t.match(/(\d[\d.\s]*\d|\d)/);
    if (!m) return null;
    const val = parseInt(m[1].replace(/[.\s]/g, ""), 10);
    if (!isFinite(val) || val <= 0) return null;
    return { lei: isEuro ? Math.round(val * settings.euroRate) : val, currency: isEuro ? "eur" : "lei" };
  }

  // Extrage kilometrii dintr-un text ("97 751 km" / "97.751 km") -> int sau null
  function parseKm(text) {
    if (!text) return null;
    const m = text.toLowerCase().match(/([\d][\d.\s]*)\s*km\b/);
    if (!m) return null;
    const km = parseInt(m[1].replace(/[.\s]/g, ""), 10);
    return isFinite(km) && km > 0 ? km : null;
  }

  // Extrage anul (1980..anul curent+1). Caută în text după ce am scos km-ul.
  function parseYear(text) {
    if (!text) return null;
    const cleaned = text.replace(/[\d][\d.\s]*\s*km\b/gi, " ");
    const matches = cleaned.match(/\b(19[89]\d|20[0-5]\d)\b/g);
    if (!matches) return null;
    for (const y of matches) {
      const n = parseInt(y, 10);
      if (n >= 1980 && n <= NOW_YEAR + 1) return n;
    }
    return null;
  }

  /* ================= Selectare carduri ================= */

  function getCards(doc = document) {
    const selectors = [
      'div[data-cy="l-card"]',
      '[data-testid="l-card"]',
      'div[data-cy="ad-card"]',
    ];
    for (const sel of selectors) {
      const f = doc.querySelectorAll(sel);
      if (f.length) return Array.from(f);
    }
    return [];
  }

  // Link-ul spre anunț (pentru notificare / deschidere din notificare)
  function getCardLink(card) {
    const a = card.querySelector("a[href]") || card.closest("a[href]");
    if (!a) return null;
    try { return new URL(a.getAttribute("href"), "https://www.olx.ro").href; }
    catch (_) { return null; }
  }

  // Titlul anunțului (pentru textul notificării)
  function getCardTitle(card) {
    const el = card.querySelector('[data-cy="ad-card-title"] h4, h4, h6');
    if (el && el.textContent.trim()) return el.textContent.trim();
    return (card.textContent || "").trim().slice(0, 80);
  }

  // Identificator stabil al unui anunț, folosit pentru a nu notifica de 2 ori același chilipir
  function dealId(item) {
    return item.link || `x:${item.title.slice(0, 40)}:${item.price}`;
  }

  function getCardPrice(card) {
    const sels = ['[data-testid="ad-price"]', '[data-cy="ad-price"]'];
    for (const sel of sels) {
      const el = card.querySelector(sel);
      if (el) {
        const p = parsePriceInfo(el.textContent);
        if (p) return { info: p, node: el };
      }
    }
    // fallback: caută text cu lei/€
    for (const el of card.querySelectorAll("p, span, h6, strong")) {
      const txt = el.textContent || "";
      if (/lei|€|eur/i.test(txt) && /\d/.test(txt)) {
        const p = parsePriceInfo(txt);
        if (p) return { info: p, node: el };
      }
    }
    return null;
  }

  /* ================= Statistică ================= */

  function median(arr) {
    if (!arr.length) return 0;
    const s = [...arr].sort((a, b) => a - b);
    const mid = Math.floor(s.length / 2);
    return s.length % 2 ? s[mid] : Math.round((s[mid - 1] + s[mid]) / 2);
  }

  // Prețul corect pentru un anunț = median-ul mașinilor comparabile
  function fairPrice(item, all, globalMed) {
    const others = all.filter((o) => o !== item);

    // 1) an similar (±1) ȘI km similari (±40%)
    if (item.year && item.km) {
      const pool = others.filter(
        (o) =>
          o.year && Math.abs(o.year - item.year) <= 1 &&
          o.km && o.km >= item.km * 0.6 && o.km <= item.km * 1.4
      );
      if (pool.length >= 2) return median(pool.map((o) => o.price));
    }
    // 2) doar an similar (±1)
    if (item.year) {
      const pool = others.filter((o) => o.year && Math.abs(o.year - item.year) <= 1);
      if (pool.length >= 2) return median(pool.map((o) => o.price));
    }
    // 3) fallback: median global
    return globalMed;
  }

  /* ================= Format monedă ================= */

  function fromLei(lei) {
    if (dominantCurrency === "eur") {
      return Math.round(lei / settings.euroRate).toLocaleString("ro-RO") + " €";
    }
    return lei.toLocaleString("ro-RO") + " lei";
  }

  /* ================= Curățenie ================= */

  function clearMarks() {
    document.querySelectorAll(".olxmf-badge").forEach((e) => e.remove());
    document.querySelectorAll(".olxmf-deal").forEach((e) => e.classList.remove("olxmf-deal"));
    document.querySelectorAll(".olxmf-hidden").forEach((e) => e.classList.remove("olxmf-hidden"));
  }

  let lastItems = [];

  // Colectează datele din carduri (folosită atât pentru pagina live, cât și
  // pentru un document obținut prin fetch, la reverificarea din fundal)
  function collectItems(doc) {
    const cards = getCards(doc);
    const items = [];
    let eur = 0, lei = 0;
    for (const card of cards) {
      const pr = getCardPrice(card);
      if (!pr) continue;
      const price = pr.info.lei;
      if (price < 1000) continue; // ignoră "schimb"/piese/typo
      if (pr.info.currency === "eur") eur++; else lei++;
      const txt = card.textContent || "";
      items.push({
        card,
        price,
        currency: pr.info.currency,
        year: parseYear(txt),
        km: parseKm(txt),
        link: getCardLink(card),
        title: getCardTitle(card),
      });
    }
    return { items, cardCount: cards.length, eur, lei };
  }

  /* ================= Scanare principală ================= */

  function scan() {
    clearMarks();
    const { items, cardCount, eur, lei } = collectItems(document);
    if (!cardCount) return updateStats({ noCards: true });
    if (!items.length) return updateStats({ total: cardCount, noPrice: true });

    dominantCurrency = eur >= lei ? "eur" : "lei";
    const globalMed = median(items.map((i) => i.price));

    // 2. calculează prețul corect și marchează
    let deals = 0, withData = 0;
    const dealsForNotify = [];
    for (const item of items) {
      if (item.year && item.km) withData++;
      const fair = fairPrice(item, items, globalMed);
      item.fair = fair;
      item.deltaPct = Math.round(((item.price - fair) / fair) * 100);
      item.isDeal = item.price <= fair * (1 - settings.threshold / 100);

      const card = item.card;
      if (getComputedStyle(card).position === "static") card.style.position = "relative";

      if (item.isDeal) {
        deals++;
        card.classList.add("olxmf-deal");
        const save = fair - item.price;
        const badge = document.createElement("div");
        badge.className = "olxmf-badge";
        badge.textContent = `▼ ${item.deltaPct}% · -${fromLei(save)}`;
        card.appendChild(badge);
        if (settings.notify) {
          dealsForNotify.push({
            id: dealId(item),
            title: item.title,
            price: item.price,
            priceText: fromLei(item.price),
            deltaPct: item.deltaPct,
          });
        }
      } else if (settings.mode === "filter") {
        card.classList.add("olxmf-hidden");
      } else if (item.deltaPct > 5) {
        const badge = document.createElement("div");
        badge.className = "olxmf-badge olxmf-badge-over";
        badge.textContent = `+${item.deltaPct}%`;
        card.appendChild(badge);
      }
    }

    if (dealsForNotify.length) notifyNewDeals(dealsForNotify);

    lastItems = items;
    updateStats({
      total: items.length,
      med: globalMed,
      deals,
      withData,
    });
  }

  /* ================= Notificări (chrome.alarms + chrome.notifications) ================= */

  // Trimite lista de chilipiruri văzute acum spre background.js, care decide
  // singur care sunt chiar noi (nu s-au mai notificat) și afișează notificarea.
  function notifyNewDeals(deals) {
    try {
      chrome.runtime.sendMessage({ type: "OLXMF_NEW_DEALS", items: deals });
    } catch (_) { /* extensia s-a reîncărcat / context invalid - ignorăm */ }
  }

  // Reverificare "silențioasă": ia pagina curentă direct de pe server (fetch),
  // fără să reîncarce tab-ul și fără să atingă ce vede utilizatorul acum.
  // Așa prindem anunțuri noi apărute între timp, fără să stea omul să dea refresh.
  async function silentRecheck() {
    if (!settings.notify) return;
    try {
      const res = await fetch(location.href, { credentials: "include" });
      if (!res.ok) return;
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, "text/html");
      const { items } = collectItems(doc);
      if (!items.length) return;

      const globalMed = median(items.map((i) => i.price));
      const deals = [];
      for (const item of items) {
        const fair = fairPrice(item, items, globalMed);
        const deltaPct = Math.round(((item.price - fair) / fair) * 100);
        const isDeal = item.price <= fair * (1 - settings.threshold / 100);
        if (isDeal) {
          deals.push({
            id: dealId(item),
            title: item.title,
            price: item.price,
            priceText: fromLei(item.price),
            deltaPct,
          });
        }
      }
      if (deals.length) notifyNewDeals(deals);
    } catch (_) { /* offline sau eroare de rețea - ignorăm silențios */ }
  }

  if (typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.onMessage) {
    chrome.runtime.onMessage.addListener((msg) => {
      if (msg && msg.type === "OLXMF_RECHECK") silentRecheck();
    });
  }

  /* ================= Sortare după chilipir ================= */

  function sortByDeal() {
    if (!lastItems.length) return;
    // grupează cardurile după părinte (grila OLX)
    const groups = new Map();
    for (const it of lastItems) {
      const parent = it.card.parentElement;
      if (!parent) continue;
      if (!groups.has(parent)) groups.set(parent, []);
      groups.get(parent).push(it);
    }
    for (const [parent, list] of groups) {
      list.sort((a, b) => a.price / a.fair - b.price / b.fair);
      for (const it of list) parent.appendChild(it.card);
    }
  }

  /* ================= Panou ================= */

  function buildPanel() {
    if (document.getElementById("olxmf-panel")) return;
    const panel = document.createElement("div");
    panel.id = "olxmf-panel";
    panel.innerHTML = `
      <div id="olxmf-head">
        <b>🚗 Filtru sub piață</b>
        <button id="olxmf-toggle" title="Restrânge">–</button>
      </div>
      <div id="olxmf-body" class="${settings.collapsed ? "olxmf-collapsed" : ""}">
        <div class="olxmf-row">
          <label>Prag chilipir: <span class="olxmf-val" id="olxmf-thval">${settings.threshold}%</span> sub prețul corect</label>
          <input type="range" id="olxmf-threshold" min="5" max="40" step="1" value="${settings.threshold}">
        </div>
        <div class="olxmf-row">
          <label>Curs € → lei</label>
          <input type="number" id="olxmf-rate" min="1" max="10" step="0.1" value="${settings.euroRate}">
        </div>
        <div class="olxmf-row">
          <label>Mod</label>
          <div class="olxmf-modes">
            <button data-mode="highlight" class="${settings.mode === "highlight" ? "olxmf-active" : ""}">Evidențiază</button>
            <button data-mode="filter" class="${settings.mode === "filter" ? "olxmf-active" : ""}">Doar chilipiruri</button>
          </div>
        </div>
        <div class="olxmf-row">
          <label><input type="checkbox" id="olxmf-notify" ${settings.notify ? "checked" : ""}> 🔔 Notifică la chilipiruri noi</label>
        </div>
        <div id="olxmf-stats"></div>
        <button id="olxmf-sort">⬆ Sortează după chilipir</button>
        <button id="olxmf-rescan">↻ Rescanează</button>
      </div>
    `;
    document.body.appendChild(panel);

    const thumb = panel.querySelector("#olxmf-threshold");
    thumb.addEventListener("input", (e) => {
      settings.threshold = parseInt(e.target.value, 10);
      panel.querySelector("#olxmf-thval").textContent = settings.threshold + "%";
    });
    thumb.addEventListener("change", () => save(scan));

    panel.querySelector("#olxmf-rate").addEventListener("change", (e) => {
      const v = parseFloat(e.target.value);
      if (isFinite(v) && v > 0) settings.euroRate = v;
      save(scan);
    });

    panel.querySelectorAll(".olxmf-modes button").forEach((btn) => {
      btn.addEventListener("click", () => {
        settings.mode = btn.dataset.mode;
        panel.querySelectorAll(".olxmf-modes button").forEach((b) =>
          b.classList.toggle("olxmf-active", b === btn)
        );
        save(scan);
      });
    });

    panel.querySelector("#olxmf-notify").addEventListener("change", (e) => {
      settings.notify = e.target.checked;
      save();
    });

    panel.querySelector("#olxmf-sort").addEventListener("click", sortByDeal);
    panel.querySelector("#olxmf-rescan").addEventListener("click", scan);

    const body = panel.querySelector("#olxmf-body");
    panel.querySelector("#olxmf-toggle").addEventListener("click", (e) => {
      settings.collapsed = !settings.collapsed;
      body.classList.toggle("olxmf-collapsed", settings.collapsed);
      e.target.textContent = settings.collapsed ? "+" : "–";
      save();
    });

    makeDraggable(panel, panel.querySelector("#olxmf-head"));
  }

  function updateStats(s) {
    const box = document.getElementById("olxmf-stats");
    if (!box) return;
    if (s.noCards) {
      box.innerHTML = `⚠️ Nu am găsit anunțuri.<br>Deschide o pagină de <b>căutare OLX</b> cu rezultate.`;
      return;
    }
    if (s.noPrice) {
      box.innerHTML = `⚠️ ${s.total} anunțuri, dar fără preț citibil.`;
      return;
    }
    box.innerHTML = `
      Anunțuri analizate: <b>${s.total}</b><br>
      Preț median: <span class="olxmf-big">${fromLei(s.med)}</span><br>
      Cu an+km detectat: <b>${s.withData}</b><br>
      Chilipiruri: <span id="olxmf-deals">${s.deals}</span>
    `;
  }

  /* ================= Drag ================= */

  function makeDraggable(el, handle) {
    let ox = 0, oy = 0, dragging = false;
    handle.addEventListener("mousedown", (e) => {
      if (e.target.id === "olxmf-toggle") return;
      dragging = true;
      const r = el.getBoundingClientRect();
      ox = e.clientX - r.left;
      oy = e.clientY - r.top;
      e.preventDefault();
    });
    document.addEventListener("mousemove", (e) => {
      if (!dragging) return;
      el.style.left = e.clientX - ox + "px";
      el.style.top = e.clientY - oy + "px";
      el.style.right = "auto";
    });
    document.addEventListener("mouseup", () => (dragging = false));
  }

  /* ================= Persistență ================= */

  function save(cb) {
    try { chrome.storage.sync.set({ olxmf: settings }, () => cb && cb()); }
    catch (_) { cb && cb(); }
  }
  function load(cb) {
    try {
      chrome.storage.sync.get("olxmf", (res) => {
        if (res && res.olxmf) settings = { ...DEFAULTS, ...res.olxmf };
        cb();
      });
    } catch (_) { cb(); }
  }

  /* ================= Observă schimbările ================= */

  let debounce = null;
  function observe() {
    const target = document.querySelector("main") || document.body;
    new MutationObserver(() => {
      clearTimeout(debounce);
      debounce = setTimeout(scan, 700);
    }).observe(target, { childList: true, subtree: true });
  }

  /* ================= Pornire ================= */

  function init() {
    load(() => { buildPanel(); scan(); observe(); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
