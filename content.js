/* =========================================================
   OLX Mașini - Filtru sub preț piață  (v1.1.0)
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

  function getCards() {
    const selectors = [
      'div[data-cy="l-card"]',
      '[data-testid="l-card"]',
      'div[data-cy="ad-card"]',
    ];
    for (const sel of selectors) {
      const f = document.querySelectorAll(sel);
      if (f.length) return Array.from(f);
    }
    return [];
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

  /* ================= Scor deal (#1) ================= */

  // Scor 1-10 combinând: preț față de corect (60%) + km (20%) + an (20%)
  function dealScore(item, medKm, medYear) {
    // discount față de prețul corect (deltaPct negativ = mai ieftin)
    let discount = 5 - item.deltaPct / 6; // -30% => 10, 0 => 5, +30% => 0
    discount = Math.max(1, Math.min(10, discount));

    // km față de mediana paginii (mai puțini = mai bine)
    let kmS = 5;
    if (item.km && medKm) kmS = 5 + ((medKm - item.km) / medKm) * 5;
    kmS = Math.max(1, Math.min(10, kmS));

    // an față de mediana paginii (mai nou = mai bine)
    let yrS = 5;
    if (item.year && medYear) yrS = 5 + (item.year - medYear) * 1.2;
    yrS = Math.max(1, Math.min(10, yrS));

    return Math.max(1, Math.min(10, Math.round(0.6 * discount + 0.2 * kmS + 0.2 * yrS)));
  }

  /* ================= Badge-uri ================= */

  // Container comun (colț stânga-sus) pentru badge-urile stivuite
  function badgeBox(card) {
    let box = card.querySelector(".olxmf-badges");
    if (!box) {
      box = document.createElement("div");
      box.className = "olxmf-badges";
      card.appendChild(box);
    }
    return box;
  }
  function addBadge(card, text, cls) {
    const b = document.createElement("div");
    b.className = cls;
    b.textContent = text;
    badgeBox(card).appendChild(b);
  }

  /* ================= Histogramă prețuri (#3) ================= */

  function histogramHTML(prices) {
    if (!prices || prices.length < 4) return "";
    const vals = prices.map((p) => p.price);
    const min = Math.min(...vals), max = Math.max(...vals);
    if (max <= min) return "";
    const BINS = 8;
    const counts = new Array(BINS).fill(0);
    const dealCounts = new Array(BINS).fill(0);
    for (const p of prices) {
      let idx = Math.floor(((p.price - min) / (max - min)) * BINS);
      if (idx >= BINS) idx = BINS - 1;
      counts[idx]++;
      if (p.deal) dealCounts[idx]++;
    }
    const maxC = Math.max(...counts) || 1;
    let bars = "";
    for (let i = 0; i < BINS; i++) {
      const h = Math.round((counts[i] / maxC) * 40) + 4;
      const cls = dealCounts[i] ? "olxmf-bar olxmf-bar-deal" : "olxmf-bar";
      bars += `<div class="${cls}" style="height:${h}px" title="${counts[i]} anunțuri"></div>`;
    }
    return `<div class="olxmf-hist-wrap">
      <div class="olxmf-hist-title">Distribuția prețurilor</div>
      <div class="olxmf-hist">${bars}</div>
      <div class="olxmf-hist-axis"><span>${fromLei(min)}</span><span>${fromLei(max)}</span></div>
    </div>`;
  }

  /* ================= Curățenie ================= */

  function clearMarks() {
    document.querySelectorAll(".olxmf-badges, .olxmf-score, .olxmf-perunit").forEach((e) => e.remove());
    document.querySelectorAll(".olxmf-deal").forEach((e) => e.classList.remove("olxmf-deal"));
    document.querySelectorAll(".olxmf-hidden").forEach((e) => e.classList.remove("olxmf-hidden"));
  }

  let lastItems = [];

  /* ================= Scanare principală ================= */

  function scan() {
    clearMarks();
    const cards = getCards();
    if (!cards.length) return updateStats({ noCards: true });

    // 1. colectează datele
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
      });
    }

    if (!items.length) return updateStats({ total: cards.length, noPrice: true });

    dominantCurrency = eur >= lei ? "eur" : "lei";
    const globalMed = median(items.map((i) => i.price));
    const medKm = median(items.filter((i) => i.km).map((i) => i.km));
    const medYear = median(items.filter((i) => i.year).map((i) => i.year));

    // 2. calculează prețul corect, scorul și marchează
    let deals = 0, withData = 0, suspects = 0;
    for (const item of items) {
      if (item.year && item.km) withData++;
      const fair = fairPrice(item, items, globalMed);
      item.fair = fair;
      item.deltaPct = Math.round(((item.price - fair) / fair) * 100);
      item.isDeal = item.price <= fair * (1 - settings.threshold / 100);
      item.suspect = item.price <= fair * 0.5;             // #4: prea ieftin
      item.score = dealScore(item, medKm, medYear);         // #1: scor 1-10

      const card = item.card;
      if (getComputedStyle(card).position === "static") card.style.position = "relative";

      // --- badge principal: chilipir / peste piață ---
      if (item.isDeal) {
        deals++;
        card.classList.add("olxmf-deal");
        addBadge(card, `▼ ${item.deltaPct}% · -${fromLei(fair - item.price)}`, "olxmf-badge");
      } else if (settings.mode === "filter") {
        card.classList.add("olxmf-hidden");
        continue; // ascuns => nu mai adăugăm restul
      } else if (item.deltaPct > 5) {
        addBadge(card, `+${item.deltaPct}%`, "olxmf-badge olxmf-badge-over");
      }

      // --- #4: avertisment preț suspect ---
      if (item.suspect) {
        suspects++;
        addBadge(card, "⚠ preț suspect", "olxmf-badge olxmf-badge-warn");
      }

      // --- #1: scor de deal (colț dreapta-sus) ---
      const scoreCls =
        item.score >= 8 ? "olxmf-score-hi" : item.score >= 5 ? "olxmf-score-mid" : "olxmf-score-lo";
      const sb = document.createElement("div");
      sb.className = "olxmf-score " + scoreCls;
      sb.textContent = item.score + "/10";
      sb.title = "Scor deal (preț + km + an)";
      card.appendChild(sb);

      // --- #2: preț pe an de vechime / pe 1000 km ---
      const perParts = [];
      if (item.year) {
        const age = Math.max(1, NOW_YEAR - item.year);
        perParts.push(`${fromLei(Math.round(item.price / age))}/an`);
      }
      if (item.km) {
        perParts.push(`${fromLei(Math.round(item.price / (item.km / 1000)))}/1000km`);
      }
      if (perParts.length) {
        const info = document.createElement("div");
        info.className = "olxmf-perunit";
        info.textContent = perParts.join(" · ");
        card.appendChild(info);
      }
    }

    lastItems = items;
    updateStats({
      total: items.length,
      med: globalMed,
      deals,
      withData,
      suspects,
      prices: items.map((i) => ({ price: i.price, deal: i.isDeal })),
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
      Chilipiruri: <span id="olxmf-deals">${s.deals}</span>${
        s.suspects ? ` &nbsp;·&nbsp; ⚠️ <b>${s.suspects}</b> suspecte` : ""
      }
    ` + histogramHTML(s.prices);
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
