/* =========================================================
   OLX Mașini - Filtru sub preț piață
   ---------------------------------------------------------
   Ce face:
   - Citește toate anunțurile de pe pagina de căutare OLX
   - Calculează prețul MEDIAN al anunțurilor vizibile (piața)
   - Marchează / filtrează anunțurile care sunt mai ieftine
     cu cel puțin X% față de median (chilipirurile)

   IMPORTANT: median-ul are sens doar dacă ai căutat deja un
   model concret (ex: "VW Golf 2015 diesel"). Dacă amesteci
   Dacia veche cu BMW nou, media n-are relevanță.
   ========================================================= */

(function () {
  "use strict";

  const DEFAULTS = {
    threshold: 15,     // % sub median ca să fie considerat chilipir
    euroRate: 5.0,     // curs € -> lei pentru a compara anunțuri mixte
    mode: "highlight", // "highlight" = doar evidențiază | "filter" = ascunde restul
    collapsed: false,
  };

  let settings = { ...DEFAULTS };

  /* ---------- Utilitare ---------- */

  // Parsează un text de preț -> valoare în LEI (numeric). null dacă nu găsește.
  function parsePrice(text) {
    if (!text) return null;
    const t = text.toLowerCase();
    if (t.includes("schimb") && !/\d/.test(t)) return null;

    // detectează moneda
    const isEuro = t.includes("€") || t.includes("eur");

    // ia primul grup de cifre (cu . sau spații ca separator de mii)
    const m = t.replace(/ /g, " ").match(/(\d[\d.\s]*\d|\d)/);
    if (!m) return null;
    const digits = m[1].replace(/[.\s]/g, "");
    let val = parseInt(digits, 10);
    if (!isFinite(val) || val <= 0) return null;

    if (isEuro) val = Math.round(val * settings.euroRate);
    return val;
  }

  // Găsește toate cardurile de anunț (cu mai multe selectoare de rezervă)
  function getCards() {
    const selectors = [
      'div[data-cy="l-card"]',
      '[data-testid="l-card"]',
      'div[data-cy="ad-card"]',
    ];
    for (const sel of selectors) {
      const found = document.querySelectorAll(sel);
      if (found.length) return Array.from(found);
    }
    return [];
  }

  // Extrage prețul dintr-un card
  function getCardPrice(card) {
    const priceSelectors = [
      '[data-testid="ad-price"]',
      '[data-cy="ad-price"]',
      'p[data-testid="ad-price"]',
    ];
    for (const sel of priceSelectors) {
      const el = card.querySelector(sel);
      if (el && el.textContent) {
        const p = parsePrice(el.textContent);
        if (p) return p;
      }
    }
    // fallback: caută orice text care conține "lei" sau "€"
    const all = card.querySelectorAll("p, span, h6, strong");
    for (const el of all) {
      const txt = el.textContent || "";
      if (/lei|€|eur/i.test(txt) && /\d/.test(txt)) {
        const p = parsePrice(txt);
        if (p) return p;
      }
    }
    return null;
  }

  function median(arr) {
    if (!arr.length) return 0;
    const s = [...arr].sort((a, b) => a - b);
    const mid = Math.floor(s.length / 2);
    return s.length % 2 ? s[mid] : Math.round((s[mid - 1] + s[mid]) / 2);
  }

  function fmt(n) {
    return n.toLocaleString("ro-RO") + " lei";
  }

  /* ---------- Curățenie ---------- */
  function clearMarks() {
    document.querySelectorAll(".olxmf-badge").forEach((e) => e.remove());
    document.querySelectorAll(".olxmf-deal").forEach((e) =>
      e.classList.remove("olxmf-deal")
    );
    document.querySelectorAll(".olxmf-hidden").forEach((e) =>
      e.classList.remove("olxmf-hidden")
    );
  }

  /* ---------- Scanarea principală ---------- */
  function scan() {
    clearMarks();
    const cards = getCards();
    if (!cards.length) {
      updateStats({ total: 0, med: 0, deals: 0, noCards: true });
      return;
    }

    // colectează prețurile
    const data = [];
    for (const card of cards) {
      const price = getCardPrice(card);
      if (price) data.push({ card, price });
    }

    if (!data.length) {
      updateStats({ total: cards.length, med: 0, deals: 0, noPrice: true });
      return;
    }

    const med = median(data.map((d) => d.price));
    const limit = med * (1 - settings.threshold / 100);
    let deals = 0;

    for (const { card, price } of data) {
      if (getComputedStyle(card).position === "static") {
        card.style.position = "relative";
      }
      const isDeal = price <= limit;
      const deltaPct = Math.round(((price - med) / med) * 100);

      if (isDeal) {
        deals++;
        card.classList.add("olxmf-deal");
        const badge = document.createElement("div");
        badge.className = "olxmf-badge";
        badge.textContent = "▼ " + deltaPct + "% sub piață";
        card.appendChild(badge);
      } else if (settings.mode === "filter") {
        card.classList.add("olxmf-hidden");
      } else if (settings.mode === "highlight" && deltaPct > 0) {
        // opțional: mic indicator că e peste medie
        const badge = document.createElement("div");
        badge.className = "olxmf-badge olxmf-badge-over";
        badge.textContent = "+" + deltaPct + "%";
        card.appendChild(badge);
      }
    }

    updateStats({ total: data.length, med, deals });
  }

  /* ---------- Panoul de control ---------- */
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
          <label>Prag chilipir: <span class="olxmf-val" id="olxmf-thval">${settings.threshold}%</span> sub median</label>
          <input type="range" id="olxmf-threshold" min="5" max="40" step="1" value="${settings.threshold}">
        </div>
        <div class="olxmf-row">
          <label>Curs € → lei (pt. anunțuri în euro)</label>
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
        <button id="olxmf-rescan">↻ Rescanează</button>
      </div>
    `;
    document.body.appendChild(panel);

    // Evenimente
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
      box.innerHTML = `⚠️ Nu am găsit anunțuri pe pagina asta.<br>Deschide o pagină de <b>căutare OLX</b> cu rezultate.`;
      return;
    }
    if (s.noPrice) {
      box.innerHTML = `⚠️ Am găsit ${s.total} anunțuri dar fără preț citibil.`;
      return;
    }
    box.innerHTML = `
      Anunțuri analizate: <b>${s.total}</b><br>
      Preț median (piața): <span class="olxmf-big">${fmt(s.med)}</span><br>
      Chilipiruri găsite: <span id="olxmf-deals">${s.deals}</span>
    `;
  }

  /* ---------- Drag & drop panou ---------- */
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

  /* ---------- Persistență ---------- */
  function save(cb) {
    try {
      chrome.storage.sync.set({ olxmf: settings }, () => cb && cb());
    } catch (_) {
      cb && cb();
    }
  }

  function load(cb) {
    try {
      chrome.storage.sync.get("olxmf", (res) => {
        if (res && res.olxmf) settings = { ...DEFAULTS, ...res.olxmf };
        cb();
      });
    } catch (_) {
      cb();
    }
  }

  /* ---------- Re-scanare la schimbări (paginare / lazy load) ---------- */
  let debounce = null;
  function observe() {
    const target = document.querySelector("main") || document.body;
    const mo = new MutationObserver(() => {
      clearTimeout(debounce);
      debounce = setTimeout(scan, 600);
    });
    mo.observe(target, { childList: true, subtree: true });
  }

  /* ---------- Pornire ---------- */
  function init() {
    load(() => {
      buildPanel();
      scan();
      observe();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
