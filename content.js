/* =========================================================
   OLX Mașini - Filtru sub preț piață  (v1.9.0)
   ---------------------------------------------------------
   Ce face:
   - Citește fiecare anunț de pe pagina de căutare OLX
   - Extrage PREȚ + AN + KILOMETRI din fiecare anunț
   - Pentru fiecare mașină calculează un "preț corect" comparând-o
     DOAR cu mașini de an similar (±1) și km similari (±40%)
   - Marchează / filtrează / sortează chilipirurile (sub prețul corect)
   - Etichetă dealer / persoană fizică, ascundere anunțuri gunoi
   - Favorite salvate în chrome.storage, deschidere chilipiruri în tab-uri
   - Notificări la chilipiruri noi (chrome.alarms + chrome.notifications)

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
    notify: true,       // notificare când apare un chilipir nou
    hideJunk: false,    // ascunde fără preț / schimb / avariate
    hideDealers: false, // ascunde anunțurile de la dealeri
    sellerBadge: true,  // etichetă dealer / persoană fizică pe card
    extraPages: 2,      // pagini suplimentare preluate în fundal pt. un eșantion mai mare
                        // (o pagină OLX are ~3,5 MB, deci ținem default-ul mic)
    citesteAnunturi: true, // intră în pagina anunțurilor la care lista nu dă
                           // motorizarea, ca să o citească de acolo
  };

  let settings = { ...DEFAULTS };
  let dominantCurrency = "eur"; // se recalculează la fiecare scanare
  let favorites = [];           // încărcate din chrome.storage.local
  let forceNotifyNextScan = false; // true doar când background.js deschide tab-ul pt. o căutare salvată

  /* ================= Dealer / privat & anunțuri gunoi ================= */

  const DEALER_HINTS = [
    /\bdealer\b/, /\bshowroom\b/, /\bauto\s?rulate\b/, /\bparc auto\b/,
    /\bleasing\b/, /\btva\s+(deductibil|inclus)\b/, /\bgaran[tț]ie\b/,
    /\bbuy\s?back\b/, /\bfinan[tț]are\b/, /\brate\s+fixe\b/, /\bstoc\b/,
  ];

  // "dealer" | "private" | null (când nu avem indicii clare)
  function detectSeller(card) {
    const txt = (card.textContent || "").toLowerCase();
    if (/\bfirm[aă]\b/.test(txt)) return "dealer";
    if (/\bprivat\b|persoan[aă] fizic[aă]/.test(txt)) return "private";
    let score = 0;
    for (const re of DEALER_HINTS) if (re.test(txt)) score++;
    if (score >= 2) return "dealer";
    if (/\bproprietar\b/.test(txt)) return "private";
    return null;
  }

  const JUNK_RE = /\b(schimb|avariat[aă]?|lovit[aă]?|accidentat[aă]?|defect[aă]?|dezmembr\w*|piese|epav[aă]|nefunc[tț]ional[aă]?|f[aă]r[aă] acte)\b/i;

  function isJunk(item) {
    return JUNK_RE.test(item.title);
  }

  /* ---- "Nu e o mașină" (piese, dezmembrări) ----
     Asta NU e același lucru cu "gunoi", și de aceea nu e o setare.
     O mașină avariată e tot o mașină: poate vrei s-o vezi. O banchetă
     nu e o mașină niciodată. Când cauți "ford fiesta" fără să intri în
     categoria Autoturisme, OLX îți dă și piese - iar o banchetă de 300 €
     trasă în aceeași medie cu mașini de 5.000 € strică estimarea pentru
     toată lumea și se cocoață în capul listei de chilipiruri.

     Semnalul cel mai sigur nu e cuvântul din titlu, ci ce afișează OLX pe
     card: mașinile au an și kilometri, piesele n-au. Cuvintele rămân doar
     ca plasă de siguranță, pentru piesele care pomenesc un an. */

  // Lista de cuvinte e o plasă de siguranță, nu regula principală - și e
  // deliberat scurtă. Am încercat una bogată (jante, faruri, volan, anvelope,
  // oglinzi) și marca drept piesă 3 din 47 de mașini reale de pe o pagină de
  // Seat: mașinile își trec dotările în titlu, așa că "Jante aliaj" e la fel
  // de des o dotare cât un produs. Aici rămân doar cuvinte care n-au cum să
  // apară ca dotare într-un anunț de mașină.
  const PART_RE = /\b(dezmembr|banchet|portier|electromotor|alternator|planetar|amortizoare|catalizator|chiulas|bloc motor)/i;

  // Peste ~5.000 € o piesă practic nu există, dar o mașină fără kilometraj
  // completat da. Deasupra pragului dăm prezumția de nevinovăție.
  const PART_PRICE_CEILING_LEI = 25000;

  // OLX și-a filtrat deja categoria: /autoturisme/ conține doar mașini.
  function inCarCategory() {
    try { return /\/autoturisme(\/|$)/.test(location.pathname); }
    catch (_) { return false; }
  }

  // Marchează item.notACar.
  function markNonCars(items) {
    // Kilometrajul desparte cel mai curat: pe cardurile OLX mașinile îl au,
    // piesele nu. Ne bazăm pe el DOAR când pagina chiar îl arată la
    // majoritatea - altfel o schimbare de structură la ei (cum a fost cea
    // care rupsese citirea kilometrilor) ar șterge toate anunțurile.
    const withKm = items.filter((i) => i.km).length;
    const pageHasKm = items.length >= 5 && withKm / items.length >= 0.3;

    // În categoria Autoturisme nu mai presupunem nimic din structură: acolo
    // un anunț fără kilometraj e o mașină cu anunțul prost completat, nu o
    // piesă, și n-avem voie s-o ascundem.
    const carCat = inCarCategory();

    for (const it of items) {
      const byWords = PART_RE.test(it.title || "");
      const byShape =
        pageHasKm && !it.km && it.price < PART_PRICE_CEILING_LEI;
      it.notACar = byWords || (!carCat && byShape);
    }
    return items.filter((i) => i.notACar).length;
  }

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

    // OLX pune anul și kilometrii în ACELAȘI element, lipiți: "2017  218 000 km".
    // Grupul [\d.\s] e permisiv ca să prindă "97 751" și "97.751", dar tocmai
    // de aceea înghite și anul de alături: din "2017  218 000 km" citea
    // 17.218.000 km. Plafonul de un milion respingea valoarea - corect - dar
    // rezultatul era că pierdeam kilometrii CU TOTUL, la absolut toate
    // anunțurile. De acolo venea "cu date complete: 0" în panou, iar fără an
    // și km fairPrice cădea pe mediana globală și marca jumătate din pagină
    // drept chilipir.
    // Soluția: scoatem întâi anul, apoi citim ce a rămas.
    const read = (s) => {
      const m = s.toLowerCase().match(/([\d][\d.\s]{0,10})\s*km\b/);
      if (!m) return null;
      const km = parseInt(m[1].replace(/[.\s]/g, ""), 10);
      return isFinite(km) && km > 0 && km <= 1000000 ? km : null;
    };

    const v = read(String(text).replace(/\b(19[89]\d|20[0-5]\d)\b/g, " "));
    if (v !== null) return v;

    // Mașină aproape nouă, unde kilometrajul chiar arată ca un an
    // ("2017 km"): atunci scoaterea anului a șters exact ce căutam.
    return read(String(text));
  }

  /* Anul și kilometrii citiți din ELEMENTUL lor, nu din tot cardul.

     De ce a fost nevoie: textContent pe un card lipește elementele fără
     niciun separator. Pe markup-ul real de azi, titlul "Seat Leon FR 2017"
     urmat de prețul "8 700 €" devine șirul "20178 700", iar anul dispare
     complet - nu mai există graniță de cuvânt în jurul lui 2017. La fel
     se strica și kilometrajul.

     Rezultatul, măsurat pe o pagină reală salvată de pe OLX: din 52 de
     anunțuri, UNUL singur dădea kilometri și NICIUNUL nu avea și an, și
     km. Adică estimarea de preț mergea pe mediana globală pentru toate,
     iar panoul marca 19 din 52 drept chilipiruri. Nu era o eroare de
     calcul, era lipsa completă a datelor de intrare.

     Aici ne uităm doar la elementele mici, care conțin exact parametrul
     ("2015  225 000 km"). Textul întregului card rămâne ca rezervă, pentru
     alte forme de pagină. */
  function paramsDinCard(card) {
    const out = { year: null, km: null };
    if (!card || !card.querySelectorAll) return out;
    const els = card.querySelectorAll("span, p, div, li");

    const curat = (el) => (el.textContent || "").replace(/\s+/g, " ").trim();
    const anValid = (n) => n >= 1980 && n <= NOW_YEAR + 1;
    const kmValid = (n) => isFinite(n) && n > 0 && n <= 1000000;
    const nr = (t) => parseInt(String(t).replace(/[.\s\u00a0]/g, ""), 10);

    // Forma obișnuită: an și km împreună, în același element
    for (const el of els) {
      const t = curat(el);
      if (!t || t.length > 40) continue;
      const m = t.match(/^(\d{4})\s+([\d.\s\u00a0]+)km$/i);
      if (!m) continue;
      const y = parseInt(m[1], 10);
      const k = nr(m[2]);
      if (anValid(y)) out.year = y;
      if (kmValid(k)) out.km = k;
      if (out.year != null || out.km != null) return out;
    }

    // Forma în care sunt separate, sau lipsește unul dintre ele
    for (const el of els) {
      const t = curat(el);
      if (!t || t.length > 40) continue;
      if (out.km == null) {
        const mk = t.match(/^([\d.\s\u00a0]+)km$/i);
        if (mk) {
          const k = nr(mk[1]);
          if (kmValid(k)) out.km = k;
        }
      }
      if (out.year == null) {
        const my = t.match(/^(19[89]\d|20[0-5]\d)$/);
        if (my) {
          const y = parseInt(my[1], 10);
          if (anValid(y)) out.year = y;
        }
      }
      if (out.year != null && out.km != null) break;
    }
    return out;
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

  /* ================= Detectare marcă + model ================= */
  // Listă compactă cu mărcile/modelele cele mai frecvente pe piața din
  // România. Euristică, neexhaustivă (ca detectSeller/isJunk) - suficientă
  // ca să grupăm corect mașinile la calculul prețului corect (nu comparăm
  // o Dacia cu un Audi doar pentru că au apărut pe aceeași pagină).
  const CAR_CATALOG = [
    { brand: "Dacia", aliases: [], models: ["Logan", "Sandero", "Duster", "Dokker", "Lodgy", "Spring", "Jogger"] },
    { brand: "Volkswagen", aliases: ["vw"], models: ["Golf", "Passat", "Polo", "Tiguan", "Touran", "Jetta", "Bora", "Sharan", "Caddy", "Arteon", "T-Roc", "Up"] },
    { brand: "Opel", aliases: [], models: ["Astra", "Corsa", "Insignia", "Vectra", "Zafira", "Meriva", "Mokka", "Combo", "Antara"] },
    { brand: "Skoda", aliases: ["škoda"], models: ["Octavia", "Fabia", "Superb", "Rapid", "Kodiaq", "Karoq", "Yeti", "Scala"] },
    { brand: "Ford", aliases: [], models: ["Focus", "Fiesta", "Mondeo", "Kuga", "Puma", "EcoSport", "Transit", "C-Max", "S-Max", "Galaxy"] },
    { brand: "Renault", aliases: [], models: ["Megane", "Clio", "Scenic", "Laguna", "Captur", "Kadjar", "Talisman", "Fluence"] },
    { brand: "Peugeot", aliases: [], models: ["208", "308", "3008", "5008", "508", "2008", "207", "407", "108"] },
    // Seria 6, Seria 8 si Z4 lipseau. Caroseria Z4 E89 era scrisa de mult
    // in date, dar catalogul nu producea niciodata modelul "Z4", deci nu se
    // potrivea cu nimic. X7 lipsea la fel, desi ii aveam caroseria.
    { brand: "BMW", aliases: [], models: ["Seria 1", "Seria 2", "Seria 3", "Seria 4", "Seria 5", "Seria 6", "Seria 7", "Seria 8", "X1", "X2", "X3", "X4", "X5", "X6", "X7", "Z4"] },
    { brand: "Audi", aliases: [], models: ["A1", "A3", "A4", "A5", "A6", "A7", "A8", "Q2", "Q3", "Q5", "Q7", "Q8"] },
    // Mercedes e singura marca unde numele din catalog nu apare aproape
    // niciodata in titlu: nimeni nu scrie "Clasa C", toata lumea scrie
    // "C 220 CDI". Fara tiparele de mai jos, orice anunt de Mercedes
    // ramanea fara model - deci fara nicio informatie despre caroserie.
    // Ordinea conteaza: CLA, CLS, GLA, GLC, GLE si ML trebuie incercate
    // INAINTEA claselor de o litera, altfel "CLA 200" ar fi citit "C".
    { brand: "Mercedes-Benz", aliases: ["mercedes", "mb"], models: [
      // V-Class e acelasi vehicul cu Vito, doar cu scaune si geamuri,
      // deci il trimitem pe aceeasi caroserie.
      { nume: "Vito", re: "\\bvito\\b|\\bviano\\b|\\bv[-\\s]?class\\b|\\bclasa\\s?v\\b|\\bv\\s?(200|220|250|300)\\s?d?\\b" },
      { nume: "Sprinter", re: "\\bsprinter\\b" },
      { nume: "ML", re: "\\bml\\b|\\bml\\s?\\d{3}\\b" },
      { nume: "GLA", re: "\\bgla\\b" },
      { nume: "GLC", re: "\\bglc\\b" },
      { nume: "GLE", re: "\\bgle\\b" },
      { nume: "CLA", re: "\\bcla\\b" },
      { nume: "CLS", re: "\\bcls\\b" },
      { nume: "CLK", re: "\\bclk\\b" },
      { nume: "SLK", re: "\\bslk\\b" },
      { nume: "Clasa A", re: "\\ba[-\\s]?class\\b|\\bclasa\\s?a\\b|\\ba\\s?(140|150|160|170|180|200|220|250)\\s?d?\\b" },
      { nume: "Clasa B", re: "\\bb[-\\s]?class\\b|\\bclasa\\s?b\\b|\\bb\\s?(150|160|170|180|200|220|250)\\s?d?\\b" },
      { nume: "Clasa C", re: "\\bc[-\\s]?class\\b|\\bclasa\\s?c\\b|\\bc\\s?(160|180|200|220|230|240|250|270|280|300|320|350|400|450)\\s?d?\\b" },
      { nume: "Clasa E", re: "\\be[-\\s]?class\\b|\\bclasa\\s?e\\b|\\be\\s?(200|220|230|240|250|260|270|280|290|300|320|350|400|420|430|450|500)\\s?d?\\b" },
      { nume: "Clasa S", re: "\\bs[-\\s]?class\\b|\\bclasa\\s?s\\b|\\bs\\s?(250|280|300|320|350|400|420|430|450|500)\\s?d?\\b" },
    ] },
    { brand: "Toyota", aliases: [], models: ["Corolla", "Yaris", "RAV4", "Auris", "Avensis", "C-HR", "Aygo"] },
    { brand: "Hyundai", aliases: [], models: ["i10", "i20", "i30", "Tucson", "Santa Fe", "ix35", "Elantra"] },
    { brand: "Kia", aliases: [], models: ["Sportage", "Ceed", "Rio", "Sorento", "Picanto"] },
    { brand: "Fiat", aliases: [], models: ["Punto", "Panda", "500", "Tipo", "Doblo", "Bravo"] },
    { brand: "Seat", aliases: [], models: ["Ibiza", "Leon", "Toledo", "Alhambra", "Arona", "Ateca"] },
    { brand: "Citroen", aliases: ["citroën"], models: ["C1", "C2", "C3", "C4", "C5", "Berlingo", "Picasso"] },
    { brand: "Honda", aliases: [], models: ["Civic", "Accord", "CR-V", "Jazz", "HR-V"] },
    { brand: "Nissan", aliases: [], models: ["Qashqai", "Micra", "Juke", "X-Trail", "Note"] },
    { brand: "Mazda", aliases: [], models: ["Mazda2", "Mazda3", "Mazda6", "CX-5", "CX-3", "CX-30"] },
    { brand: "Volvo", aliases: [], models: ["S40", "S60", "V40", "V60", "XC60", "XC90"] },
    { brand: "Suzuki", aliases: [], models: ["Swift", "Vitara", "SX4", "Jimny"] },
    { brand: "Mitsubishi", aliases: [], models: ["Lancer", "ASX", "Outlander", "Pajero"] },
    { brand: "Chevrolet", aliases: [], models: ["Aveo", "Cruze", "Spark", "Captiva"] },
  ];

  function escapeRe(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  // Detectează marca + modelul dintr-un titlu de anunț -> { brand, model }
  // (model poate fi null dacă marca e clară dar modelul nu e recunoscut)
  // sau null dacă nici marca nu se potrivește cu nimic din catalog.
  function detectBrandModel(title) {
    if (!title) return null;
    const t = title.toLowerCase();
    for (const entry of CAR_CATALOG) {
      const names = [entry.brand, ...entry.aliases];
      const brandHit = names.some((n) => new RegExp(`\\b${escapeRe(n.toLowerCase())}\\b`).test(t));
      if (!brandHit) continue;
      for (const model of entry.models) {
        // Un model poate fi un simplu nume ("Golf"), care se cauta ca
        // atare, sau { nume, re } cand numele din catalog nu e ce scrie
        // omul in titlu - cazul Mercedes, unde "Clasa C" se anunta "C 220".
        if (typeof model === "string") {
          if (new RegExp(`\\b${escapeRe(model.toLowerCase())}\\b`).test(t)) {
            return { brand: entry.brand, model };
          }
        } else if (new RegExp(model.re, "i").test(t)) {
          return { brand: entry.brand, model: model.nume };
        }
      }
      return { brand: entry.brand, model: null };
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
    const sameModel = (o) => o.brand === item.brand && o.model === item.model;

    // 0) ACELAȘI model (ex. Golf cu Golf, nu Golf cu Passat) ȘI an apropiat (±2)
    //    - prioritar când căutarea e generală (mai multe mărci amestecate pe
    //    aceeași pagină) și avem marca/modelul detectate din titlu.
    if (item.brand && item.model) {
      const pool = others.filter((o) => sameModel(o) && (!item.year || !o.year || Math.abs(o.year - item.year) <= 2));
      if (pool.length >= 2) return median(pool.map((o) => o.price));
    }
    // 1) an similar (±1) ȘI km similari (±40%) - indiferent de marcă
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
  /* Ce se strică la motorul din anunț.
     Partea asta nu vine din date, ci din cunoaștere - și e singura din
     extensie pe care n-o poate copia nimeni cu un scraper. Un BMW 320d din
     2010 la preț bun nu e chilipir dacă lanțul n-a fost făcut: filtrul de
     preț îi dă 9/10, aici scrie de ce nu e. */
  function lei(n) {
    return Number(n).toLocaleString("ro-RO");
  }

  /* Raportul pentru un anunț.

     Motorizarea vine, în ordinea asta:
       1. parametrii OLX (dropdown-uri) - completi și de încredere
       2. ce se poate citi din titlu - acoperă anunțurile la care
          parametrii lipsesc

     Comentariul de dinainte spunea că pagina de căutare nu dă
     combustibilul. Era adevărat despre HTML-ul AFIȘAT, dar nu și despre
     blobul de hidratare, unde parametrii există. Sunt două lucruri
     diferite, iar confuzia asta ne-a ținut pe ghicit din titlu mult
     mai mult decât trebuia. */
  function carReport(item) {
    if (typeof getCarReport !== "function") return null;
    const hint = olxmfEngineFromTitle(item.title);
    return getCarReport({
      brand: item.brand,
      model: item.model,
      year: item.year,
      fuel: item.fuel || hint.fuel,
      engineCc: item.engineCc || hint.engineCc,
      enginePower: item.enginePower || null,
      engineCcMax: hint.engineCcMax,
      engineCcMin: hint.engineCcMin,
      cutie: item.gearbox || hint.cutie,
      gpl: hint.gpl,
      titlu: item.title,
      sursaSpec: item.specsReale ? "olx" : "titlu",
    });
  }

  // Ce motor e afișat acum în secțiunea de motoare (se schimbă din săgeți).
  let engIndex = 0;

  /* Blocul negru "Întreabă vânzătorul".
     Se construiește din cea mai gravă problemă a motorului: întrebarea pe
     care i-o pui, plus cât valorează un răspuns prost. Suma e mijlocul
     intervalului de cost, rotunjit - nu ca să fie exactă, ci ca omul să
     aibă o cifră cu care să se târguiască. */
  function blocIntrebare(e) {
    const probleme = e.probleme || [];
    const pb = probleme.find((x) => x.gravitate === "mare") || probleme[0];
    if (!pb) return null;

    const intrebare =
      (pb.intreaba && pb.intreaba[0]) || "s-a umblat vreodată la " + pb.ce + "?";

    const box = document.createElement("div");
    box.className = "olxmf-ask";

    const et = document.createElement("div");
    et.className = "olxmf-ask-et";
    et.textContent = "Întreabă vânzătorul";
    box.appendChild(et);

    const q = document.createElement("div");
    q.className = "olxmf-ask-q";
    q.textContent = intrebare.charAt(0).toUpperCase() + intrebare.slice(1);
    box.appendChild(q);

    if (Array.isArray(pb.cost_lei) && pb.cost_lei[1]) {
      const mij = Math.round((pb.cost_lei[0] + pb.cost_lei[1]) / 2 / 100) * 100;
      if (mij > 0) {
        const imp = document.createElement("div");
        imp.className = "olxmf-ask-imp";
        imp.textContent = "Fără hârtie, ăsta e un motiv real să ceri " + lei(mij) + " lei mai puțin.";
        box.appendChild(imp);
      }
    }
    return box;
  }

  /* Secțiunea din panou: ce se strică la mașinile de pe pagina asta.
     Adunată o singură dată, nu împrăștiată pe fiecare card - pe un card
     sunt deja patru etichete, iar a cincea acoperea poza. */
  function renderEngineSection() {
    const list = document.getElementById("olxmf-engines-list");
    const count = document.getElementById("olxmf-enginecount");
    if (!list || !count) return;

    // Grupăm pe motor: dacă pe pagină sunt 8 TDI și 3 TSI, alea sunt două
    // discuții diferite, nu unsprezece anunțuri.
    const perEngine = new Map();
    let model = null;
    for (const it of lastItems) {
      const rep = it.raport;
      if (!rep) continue;
      if (!model && rep.modele.length) model = rep.modele[0];
      for (const e of rep.motoare) {
        if (!perEngine.has(e.id)) perEngine.set(e.id, { e, n: 0 });
        perEngine.get(e.id).n++;
      }
    }

    const motoare = [...perEngine.values()].sort((a, b) => b.n - a.n);
    count.textContent = motoare.length;
    list.textContent = "";
    if (engIndex >= motoare.length) engIndex = 0;

    if (!motoare.length && !model) {
      const d = document.createElement("div");
      d.className = "olxmf-fav-meta";
      d.textContent =
        "Niciun motor recunoscut pe pagina asta. Motorizarea se citește din titlu, " +
        "iar multe anunțuri n-o scriu.";
      list.appendChild(d);
      return;
    }

    const line = (txt, cls) => {
      const d = document.createElement("div");
      d.className = cls || "olxmf-fav-meta";
      d.textContent = txt;
      list.appendChild(d);
      return d;
    };

    if (model) {
      line(model.nume, "olxmf-eng-model");
      if (model.ce_conteaza) line("▸ " + model.ce_conteaza, "olxmf-eng-key");
    }

    /* UN motor pe ecran, cu săgeți, în loc de un teanc cu scrollbar.

       Înainte toate motoarele stăteau unul sub altul într-o cutie de
       158px cu derulare proprie, înăuntrul unui panou care avea și el
       derulare. Două bare una în alta, iar textul cel mai valoros din
       extensie în cel mai strâmt loc de pe ecran.

       Aici se schimbă conținutul pe loc. Panoul rămâne cu o singură bară. */
    if (motoare.length) {
      const { e, n } = motoare[engIndex];

      const head = document.createElement("div");
      head.className = "olxmf-eng-head";
      const nm = document.createElement("span");
      nm.className = "olxmf-eng-nume";
      nm.textContent = e.nume;
      head.appendChild(nm);

      const cnt = document.createElement("span");
      cnt.className = "olxmf-mono olxmf-eng-n";
      cnt.textContent = n + (n === 1 ? " anunț" : " anunțuri");
      head.appendChild(cnt);

      if (motoare.length > 1) {
        const pager = document.createElement("span");
        pager.className = "olxmf-eng-pager";
        const sageata = (txt, delta) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "olxmf-eng-arrow";
          b.textContent = txt;
          b.addEventListener("click", () => {
            engIndex = (engIndex + delta + motoare.length) % motoare.length;
            renderEngineSection();
          });
          return b;
        };
        const poz = document.createElement("span");
        poz.className = "olxmf-mono olxmf-eng-poz";
        poz.textContent = engIndex + 1 + "/" + motoare.length;
        pager.append(sageata("‹", -1), poz, sageata("›", 1));
        head.appendChild(pager);
      }
      list.appendChild(head);

      // Motoarele bune se spun la fel de tare ca cele proaste: dacă fiecare
      // rând e o avertizare, omul le ignoră pe toate după o săptămână.
      if (e.bun) {
        const g = document.createElement("div");
        g.className = "olxmf-eng-good";
        g.textContent = e.bun;
        list.appendChild(g);
      }

      for (const pb of (e.probleme || []).slice(0, 4)) {
        const row = document.createElement("div");
        row.className = "olxmf-eng-prob";

        const dot = document.createElement("span");
        const g =
          pb.gravitate === "mare" ? "hi" : pb.gravitate === "medie" ? "mid" : "lo";
        dot.className = "olxmf-eng-dot olxmf-eng-dot-" + g;
        row.appendChild(dot);

        const mij = document.createElement("span");
        mij.className = "olxmf-eng-mij";
        const what = document.createElement("span");
        what.className = "olxmf-eng-ce";
        what.textContent = pb.ce;
        mij.appendChild(what);
        if (pb.cand) {
          const cand = document.createElement("span");
          cand.className = "olxmf-eng-cand";
          cand.textContent = pb.cand;
          mij.appendChild(cand);
        }
        row.appendChild(mij);

        if (Array.isArray(pb.cost_lei) && pb.cost_lei[1]) {
          const cost = document.createElement("b");
          cost.className = "olxmf-mono olxmf-eng-cost";
          cost.textContent = lei(pb.cost_lei[0]) + "-" + lei(pb.cost_lei[1]);
          row.appendChild(cost);
        }
        if (pb.semne) row.title = "Semne: " + pb.semne;
        list.appendChild(row);
      }

      /* Blocul de negociere. E singurul lucru din tot panoul pe care nu-l
         poate scoate nimeni cu un scraper: nu spune ce se strică, ci ce
         ceri de la om și cât valorează răspunsul lui. */
      const bloc = blocIntrebare(e);
      if (bloc) list.appendChild(bloc);
    }

    if (model) {
      // Sursele publicate dau un PDF de printat. Dar nimeni n-are printer
      // lângă el când se duce să vadă o mașină - are telefonul. Deci:
      // copiezi textul, ți-l dai pe WhatsApp, îl deschizi acolo.
      const copy = document.createElement("button");
      copy.type = "button";
      copy.className = "olxmf-section-btn";
      copy.textContent = "📋 Copiază checklistul (pentru telefon)";
      copy.addEventListener("click", (e) => {
        const txt = checklistText(buildReportFor(model));
        navigator.clipboard.writeText(txt).then(
          () => flashButton(e.currentTarget, "✓ Copiat - dă-ți-l pe WhatsApp"),
          () => flashButton(e.currentTarget, "✕ n-a mers")
        );
      });
      list.appendChild(copy);

      const print = document.createElement("button");
      print.type = "button";
      print.className = "olxmf-section-btn";
      print.textContent = "🖨 Sau printează-l (A4)";
      print.addEventListener("click", () => printChecklist(null, buildReportFor(model)));
      list.appendChild(print);
    }

    /* Două avertismente diferite, care nu trebuie confundate:
       - de unde am luat motorizarea (parametri OLX vs ghicit din titlu)
       - dacă datele despre motor au fost verificate de un om
       Primul spune cât de sigur e CARE motor e. Al doilea, cât de sigure
       sunt informațiile despre el. */
    const ghicit = lastItems.some(
      (it) => it.raport && it.raport.sursaSpec === "titlu" && it.raport.motoare.length
    );
    if (ghicit) {
      line(
        "Pentru o parte din anunțuri, motorizarea e dedusă din titlu - " +
        "acolo motorul poate fi greșit. Unde anunțul are specificațiile " +
        "completate, le folosim pe alea.",
        "olxmf-eng-warn"
      );
    }
    if (motoare.some((m) => !m.e.verificat)) {
      line(
        "Datele despre motoare n-au fost verificate de un om. Costurile " +
        "sunt estimări convertite din prețuri din vest - vezi COSTURI.md.",
        "olxmf-eng-warn"
      );
    }
  }

  // Raportul unui model, fără un anunț anume - pentru checklistul printat,
  // care e per model, nu per mașină.
  function buildReportFor(model) {
    const motoare = [];
    for (const it of lastItems) {
      if (!it.raport) continue;
      for (const e of it.raport.motoare) {
        if (!motoare.some((x) => x.id === e.id)) motoare.push(e);
      }
    }
    const probleme = [];
    for (const e of motoare) {
      for (const p of e.probleme || []) probleme.push({ ...p, sursa: e.nume });
    }
    for (const p of model.probleme || []) probleme.push({ ...p, sursa: model.nume });
    const gr = { mare: 3, medie: 2, mica: 1 };
    probleme.sort((a, b) => (gr[b.gravitate] || 0) - (gr[a.gravitate] || 0));

    return {
      motoare,
      modele: [model],
      probleme,
      verdict: model.verdict || null,
      ce_conteaza: model.ce_conteaza || null,
      checklist: model.checklist || [],
      rechemari: model.rechemari || [],
      rezumat: model.rezumat || null,
      intretinere: model.intretinere || null,
      verificat: model.verificat === true && motoare.every((e) => e.verificat === true),
    };
  }

  /* Checklistul ca text simplu. Se citește la fel de bine în WhatsApp, în
     Notițe sau într-un SMS - adică fix acolo unde o să fie când ești lângă
     mașină. Fără formatare care se strică la copiat. */
  function checklistText(rep) {
    const L = [];
    const model = rep.modele.length ? rep.modele[0] : null;

    L.push(model ? model.nume.toUpperCase() : "CHECKLIST VIZIONARE");
    if (rep.motoare.length) L.push(rep.motoare.map((e) => e.nume).join(" / "));
    L.push("");

    if (rep.ce_conteaza) L.push("CE CONTEAZA: " + rep.ce_conteaza, "");

    if (rep.probleme.length) {
      L.push("PUNCTE SLABE");
      for (const p of rep.probleme.slice(0, 6)) {
        const c = p.cost_lei ? `  ${lei(p.cost_lei[0])}-${lei(p.cost_lei[1])} lei` : "";
        L.push(`- ${p.ce}${c}`);
        if (p.cand) L.push(`  cand: ${p.cand}`);
      }
      L.push("");
    }

    const intrebari = olxmfQuestions(rep.motoare.concat(rep.modele));
    if (intrebari.length) {
      L.push("LA TELEFON");
      for (const q of intrebari) L.push("- " + q);
      L.push("");
    }

    let faza = null;
    for (const c of rep.checklist) {
      if (c.faza !== faza) {
        faza = c.faza;
        L.push((faza || "DE VERIFICAT").toUpperCase());
      }
      L.push("[ ] " + c.ce);
      if (c.cum) L.push("    " + c.cum);
    }

    const critice = rep.rechemari.filter((r) => r.gravitate === "critica");
    if (critice.length) {
      L.push("", "RECHEMARI (cere seria de sasiu)");
      for (const r of critice) L.push("- " + r.ce);
    }

    L.push("", "De completat la fata locului:");
    L.push("Pret cerut: ........  Km: ........  An: ........");
    L.push("Vanzator: ........  Telefon: ........");
    L.push("VIN: ........................");

    if (!rep.verificat) {
      L.push("", "(date neverificate - punct de pornire, nu adevar absolut)");
      if (rep.sursaSpec === "titlu") {
        L.push("(motorizarea e dedusa din titlu, nu din specificatiile anuntului)");
      }
    }
    return L.join("\n");
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Pagina de printat. Se completează singură cu datele anunțului - asta e
     diferența față de un checklist generic: nu mai scrii de mână prețul,
     kilometrii și linkul, ci doar ce constați la fața locului. */
  function printChecklist(item, rep) {
    const faze = [];
    let cur = null;
    for (const c of rep.checklist) {
      if (!cur || cur.nume !== c.faza) {
        cur = { nume: c.faza || "De verificat", pasi: [] };
        faze.push(cur);
      }
      cur.pasi.push(c);
    }

    const intrebari = olxmfQuestions(rep.motoare.concat(rep.modele));
    // Fără un anunț anume (buton din panou), checklistul e per model și
    // câmpurile rămân goale, de completat cu pixul la fața locului.
    const it = item || {};
    const titlu =
      [it.brand, it.model].filter(Boolean).join(" ") ||
      it.title ||
      (rep.modele.length ? rep.modele[0].nume : "Checklist vizionare");
    const numeMotor = rep.motoare.length ? rep.motoare.map((e) => e.nume).join(" / ") : "";

    const camp = (et, val) =>
      `<div class="f"><span class="fl">${esc(et)}</span><span class="fv">${esc(val) || "&nbsp;"}</span></div>`;

    const html = `<!doctype html><html lang="ro"><head><meta charset="utf-8">
<title>Checklist ${esc(titlu)}</title>
<style>
  @page { size: A4; margin: 14mm; }
  * { box-sizing: border-box; }
  body { font: 11px/1.45 "Nunito", system-ui, sans-serif; color: #1b2b29; margin: 0; }
  h1 { font-size: 17px; margin: 0 0 2px; letter-spacing: -0.02em; }
  .sub { color: #4a5f5c; font-size: 10.5px; margin-bottom: 10px; }
  .fields { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px 10px; margin-bottom: 12px; }
  .f { border-bottom: 1px solid #c9bfb2; padding-bottom: 2px; }
  .fl { display: block; font-size: 8.5px; text-transform: uppercase; letter-spacing: .06em; color: #7b8e8b; }
  .fv { font-weight: 700; }
  .key { background: #f4efe8; border-left: 3px solid #0a6f65; padding: 7px 10px; margin-bottom: 12px; }
  h2 { font-size: 10px; text-transform: uppercase; letter-spacing: .09em; color: #0a6f65;
       margin: 13px 0 5px; border-bottom: 1px solid #e3dbd1; padding-bottom: 3px; }
  .step { display: flex; gap: 7px; margin-bottom: 6px; break-inside: avoid; }
  .box { flex: 0 0 11px; height: 11px; border: 1.2px solid #4a5f5c; border-radius: 2px; margin-top: 2px; }
  .step b { display: block; }
  .step span { color: #4a5f5c; }
  ul { margin: 0; padding-left: 16px; }
  li { margin-bottom: 3px; break-inside: avoid; }
  .wp { display: flex; justify-content: space-between; border-bottom: 1px dotted #c9bfb2; padding: 2px 0; }
  .wp b { font-variant-numeric: tabular-nums; white-space: nowrap; padding-left: 10px; }
  .note { margin-top: 12px; font-size: 9px; color: #7b8e8b; border-top: 1px solid #e3dbd1; padding-top: 6px; }
  .cols { columns: 2; column-gap: 16px; }
  @media print { .noprint { display: none; } }
  .noprint { position: fixed; top: 10px; right: 10px; }
  .noprint button { font: inherit; padding: 7px 13px; border-radius: 7px; border: 0;
                    background: #0a6f65; color: #fff; font-weight: 700; cursor: pointer; }
</style></head><body>
<div class="noprint"><button onclick="window.print()">Printează</button></div>

<h1>${esc(titlu)}${it.year ? " · " + it.year : ""}</h1>
<div class="sub">${esc(numeMotor)}${rep.modele.length ? " · " + esc(rep.modele[0].nume) : ""}</div>

<div class="fields">
  ${camp("Preț cerut", it.price ? fromLei(it.price) : "")}
  ${camp("Kilometri", it.km ? it.km.toLocaleString("ro-RO") + " km" : "")}
  ${camp("An", it.year || "")}
  ${camp("Data vizionării", "")}
  ${camp("Vânzător / telefon", "")}
  ${camp("Serie șasiu (VIN)", "")}
</div>

${rep.ce_conteaza ? `<div class="key"><b>Ce contează cel mai mult:</b> ${esc(rep.ce_conteaza)}</div>` : ""}

${rep.probleme.length ? `<h2>Puncte slabe cunoscute</h2>${rep.probleme
      .slice(0, 6)
      .map((p) => `<div class="wp"><span>${esc(p.ce)}${p.cand ? " — " + esc(p.cand) : ""}</span>${
        p.cost_lei ? `<b>${lei(p.cost_lei[0])}-${lei(p.cost_lei[1])} lei</b>` : ""
      }</div>`)
      .join("")}` : ""}

${faze.map((f) => `<h2>${esc(f.nume)}</h2>${f.pasi
      .map((p) => `<div class="step"><div class="box"></div><div><b>${esc(p.ce)}</b>${
        p.cum ? `<span>${esc(p.cum)}</span>` : ""
      }</div></div>`)
      .join("")}`).join("")}

${intrebari.length ? `<h2>De întrebat la telefon</h2><div class="cols"><ul>${intrebari
      .map((q) => `<li>${esc(q)}</li>`).join("")}</ul></div>` : ""}

${rep.rechemari.length ? `<h2>Rechemări de verificat cu VIN-ul</h2><ul>${rep.rechemari
      .map((r) => `<li>${esc(r.ce)}${r.ani ? " (" + esc(r.ani) + ")" : ""}${
        r.gravitate === "critica" ? " — <b>critică</b>" : ""
      }</li>`).join("")}</ul>` : ""}

<div class="note">
  ${it.link ? esc(it.link) + "<br>" : ""}
  Costurile sunt estimări pentru România, manoperă inclusă; variază mult între service-uri.
  ${rep.sursaSpec === "titlu" ? "Motorizarea e dedusă din titlul anunțului, nu din specificațiile lui — verific-o înainte să te bazezi pe ea. " : ""}${rep.verificat ? "" : "Datele n-au fost verificate de un om — tratează-le ca punct de pornire, nu ca adevăr. Costurile sunt estimări."}
</div>
</body></html>`;

    const w = window.open("", "_blank");
    if (!w) return;
    w.document.write(html);
    w.document.close();
  }

  function addBadge(card, text, cls) {
    const b = document.createElement("div");
    b.className = cls;
    b.textContent = text;
    badgeBox(card).appendChild(b);
  }

  /* ================= Graficul de prețuri =================

     Înainte erau opt bare colorate, fără axă, fără scală și fără niciun
     reper. Arătau ca o decorație și nu se putea citi nimic din ele: nici
     unde stă un anunț față de restul, nici de unde începe să fie ieftin.

     Acum are tot ce trebuie ca să însemne ceva:
       - axa Y, cu numărul de anunțuri din cea mai înaltă bară
       - axa X, cu prețurile în mii, ca să încapă
       - linia de median, etichetată
       - zona verde: sub ce preț un anunț intră în pragul tău
       - o propoziție dedesubt care spune în cuvinte ce arată desenul

     Ultima parte e cea care contează. Un grafic pe care trebuie să-l
     descifrezi nu ajută pe nimeni care se uită la mașini seara, obosit. */

  function miiScurt(n) {
    if (!isFinite(n)) return "";
    if (n >= 1000) {
      const k = n / 1000;
      return (k >= 10 ? Math.round(k) : Math.round(k * 10) / 10) + "k";
    }
    return String(Math.round(n));
  }

  function histogramHTML(prices) {
    if (!prices || prices.length < 4) return "";
    const vals = prices.map((p) => p.price).sort((a, b) => a - b);
    const min = vals[0], max = vals[vals.length - 1];
    if (max <= min) return "";

    const med = vals[Math.floor(vals.length / 2)];
    // Pragul, tradus într-un preț: "sub atât e chilipir pe pagina asta".
    const taiere = Math.round(med * (1 - settings.threshold / 100));
    const subTaiere = vals.filter((v) => v <= taiere).length;

    const BINS = 14;
    const counts = new Array(BINS).fill(0);
    for (const v of vals) {
      let i = Math.floor(((v - min) / (max - min)) * BINS);
      if (i >= BINS) i = BINS - 1;
      counts[i]++;
    }
    const maxC = Math.max(...counts) || 1;
    const poz = (v) => Math.max(0, Math.min(100, ((v - min) / (max - min)) * 100));

    let bare = "";
    for (let i = 0; i < BINS; i++) {
      const h = counts[i] ? Math.max(3, Math.round((counts[i] / maxC) * 100)) : 2;
      const capat = min + ((i + 1) / BINS) * (max - min);
      const cls = capat <= taiere ? "olxmf-bar olxmf-bar-deal" : "olxmf-bar";
      const de = min + (i / BINS) * (max - min);
      bare +=
        `<div class="${cls}" style="height:${h}%" title="${counts[i]} anunțuri · ` +
        `${fromLei(Math.round(de))} - ${fromLei(Math.round(capat))}"></div>`;
    }

    let repere = "";
    for (let i = 0; i < 5; i++) {
      repere += `<span>${miiScurt(min + (i / 4) * (max - min))}</span>`;
    }

    return `<div class="olxmf-hist-wrap">
      <div class="olxmf-hist-title">Prețuri · ${prices.length} anunțuri</div>
      <div class="olxmf-hist-row">
        <div class="olxmf-hist-y"><span>${maxC}</span><span>0</span></div>
        <div class="olxmf-hist-main">
          <div class="olxmf-hist">
            <div class="olxmf-hist-grid"></div>
            <div class="olxmf-hist-zone" style="width:${poz(taiere)}%"></div>
            <div class="olxmf-hist-bars">${bare}</div>
            <div class="olxmf-hist-med" style="left:${poz(med)}%"></div>
            <div class="olxmf-hist-medlab" style="left:${poz(med)}%">median</div>
          </div>
          <div class="olxmf-hist-x">${repere}</div>
        </div>
      </div>
      <div class="olxmf-hist-note">Sub <b>${fromLei(taiere)}</b> intră
        <b>${subTaiere}</b> ${subTaiere === 1 ? "anunț" : "anunțuri"} — zona verde.</div>
    </div>`;
  }

  /* ================= Curățenie ================= */

  function clearMarks() {
    document.querySelectorAll(".olxmf-badges, .olxmf-right, .olxmf-perunit, .olxmf-engline, .olxmf-fav").forEach((e) => e.remove());
    document.querySelectorAll(".olxmf-deal").forEach((e) => e.classList.remove("olxmf-deal"));
    document.querySelectorAll(".olxmf-hidden").forEach((e) => e.classList.remove("olxmf-hidden"));
  }

  let lastItems = [];

  // Colectează datele din carduri (folosită atât pentru pagina live, cât și
  // pentru un document obținut prin fetch, la reverificarea din fundal)
  function collectItems(doc) {
    const cards = getCards(doc);

    /* Specificațiile REALE ale anunțului - combustibil, capacitate, cutie -
       nu sunt în HTML-ul afișat, dar sunt în blobul de hidratare al paginii.
       Diferența e mare: titlul îl scrie vânzătorul cum vrea el, pe când
       parametrii ăștia vin din dropdown-uri, deci sunt completi și
       comparabili.

       Până acum le citeam, dar le foloseam DOAR pentru baza de date de
       prețuri. Raportul de motor ghicea mai departe din titlu, așa că un
       anunț scris "VW Golf 2015 impecabil" nu primea nimic - nu fiindcă
       n-am fi avut datele, ci fiindcă nu ajungeau unde trebuie. */
    const specs = new Map();
    try {
      const state = readPrerenderedState(doc);
      for (const ad of adsFromState(state)) {
        const rec = adFromState(ad);
        if (rec) specs.set(rec.id, rec);
      }
    } catch (_) {
      /* structură schimbată la OLX: mergem mai departe doar pe titlu */
    }

    const items = [];
    const noPrice = []; // carduri fără preț utilizabil (candidate la "gunoi")
    let eur = 0, lei = 0;
    for (const card of cards) {
      const pr = getCardPrice(card);
      if (!pr || pr.info.lei < 1000) { noPrice.push(card); continue; } // "schimb"/piese/typo
      const price = pr.info.lei;
      if (pr.info.currency === "eur") eur++; else lei++;
      const txt = card.textContent || "";
      const title = getCardTitle(card);
      const link = getCardLink(card);
      const adId = olxIdFromUrl(link);
      let sp = specs.get(adId) || {};
      /* Dacă lista nu ne-a dat motorizarea, poate am citit-o deja din
         pagina anunțului la o vizită anterioară. */
      if (!sp.fuel && !sp.engineCc) {
        const dinCache = specDinCache(adId);
        if (dinCache && (dinCache.fuel || dinCache.engineCc || dinCache.gearbox)) {
          sp = Object.assign({}, sp, dinCache);
        }
      }

      let bm = detectBrandModel(title);
      /* Modelul din dropdown e ales dintr-o listă, deci e scris corect.
         Titlul nu. Dacă titlul n-a dat modelul, încercăm cu el - așa
         prindem anunțurile scrise prost, care sunt fix cele pe care
         cumpărătorul le înțelege cel mai greu singur. */
      if ((!bm || !bm.model) && sp.modelParam) {
        const alt = detectBrandModel(
          (bm && bm.brand ? bm.brand + " " : "") + sp.modelParam
        );
        if (alt && alt.model) bm = alt;
      }

      /* Întâi din elementul de parametri, apoi din textul cardului.
         Ordinea contează: pe markup-ul de azi, a doua variantă aproape
         nu mai găsește nimic. */
      const par = paramsDinCard(card);
      const yearTxt = par.year != null ? par.year : parseYear(txt);
      const kmTxt = par.km != null ? par.km : parseKm(txt);
      items.push({
        card,
        price,
        currency: pr.info.currency,
        year: yearTxt != null ? yearTxt : sp.year != null ? sp.year : null,
        km: kmTxt != null ? kmTxt : sp.km != null ? sp.km : null,
        link,
        title,
        brand: bm ? bm.brand : null,
        model: bm ? bm.model : null,
        // de aici încolo: date de la OLX, nu ghicite din titlu
        fuel: sp.fuel || null,
        engineCc: sp.engineCc || null,
        enginePower: sp.enginePower || null,
        gearbox: sp.gearbox || null,
        specsReale: !!(sp.fuel || sp.engineCc || sp.gearbox),
      });
    }
    return { items, noPrice, cardCount: cards.length, eur, lei };
  }

  /* ================= Colector (bază de date locală) =================
     Scopul: fiecare anunț văzut ajunge într-o bază locală, o singură dată,
     ca să avem istoric - cine scade prețul, cine stă, cine dispare. Ce e
     pe ecran spune doar cât CER oamenii azi; istoricul spune piața.

     Sursa datelor e un JSON pe care OLX îl lasă în pagină pentru propria
     lor aplicație. Nu e API public: poate dispărea sau să-și schimbe forma
     la orice actualizare de-a lor, fără anunț. De aceea:
     - tot ce citim de acolo e opțional, nimic nu e obligatoriu;
     - dacă blob-ul lipsește, cădem pe ce știam din DOM (mai puțin, dar
       corect) - NU pe ghicit din titlu, care ar umple baza cu valori
       greșite fără să ne dăm seama. */

  // Id-ul stabil al anunțului. Fără el am re-adăuga aceleași anunțuri
  // la fiecare scanare, iar baza n-ar valora nimic.
  function olxIdFromUrl(url) {
    if (!url) return null;
    try {
      const u = new URL(url, "https://www.olx.ro");
      const m = u.pathname.match(/-(ID[0-9A-Za-z]+)\.html/i);
      if (m) return m[1].toUpperCase();
      // fără id în URL: folosim calea normalizată, tot stabilă
      return "P:" + u.pathname.replace(/\/+$/, "");
    } catch (_) {
      return null;
    }
  }

  // Blob-ul de hidratare al paginii OLX, dacă există.
  function readPrerenderedState(doc) {
    const MARK = "__PRERENDERED_STATE__";
    for (const s of doc.querySelectorAll("script")) {
      const txt = s.textContent || "";
      const at = txt.indexOf(MARK);
      if (at === -1) continue;
      const eq = txt.indexOf("=", at + MARK.length);
      if (eq === -1) continue;
      let raw = txt.slice(eq + 1).trim().replace(/;\s*$/, "");
      try {
        let parsed = JSON.parse(raw);
        // OLX îl pune uneori ca șir JSON, deci ieșirea primului parse
        // e tot text. Mai dăm o tură.
        if (typeof parsed === "string") parsed = JSON.parse(parsed);
        return parsed;
      } catch (_) {
        /* structură schimbată: mergem mai departe pe DOM */
      }
    }
    return null;
  }

  // Nu ne legăm de o cale fixă în JSON (se schimbă la orice refactor de-al
  // lor). Căutăm obiecte care ARATĂ ca un anunț - e mult mai rezistent.
  function looksLikeAd(o) {
    return (
      o &&
      typeof o === "object" &&
      !Array.isArray(o) &&
      (typeof o.id === "number" || typeof o.id === "string") &&
      typeof o.title === "string" &&
      Array.isArray(o.params)
    );
  }

  function adsFromState(root) {
    const out = [];
    if (!root) return out;
    const seen = new Set();
    const stack = [root];
    let guard = 0;
    while (stack.length && guard++ < 300000) {
      const node = stack.pop();
      if (!node || typeof node !== "object") continue;
      if (seen.has(node)) continue;
      seen.add(node);
      if (Array.isArray(node)) {
        for (const v of node) stack.push(v);
        continue;
      }
      if (looksLikeAd(node)) {
        out.push(node);
        continue; // un anunț nu conține alte anunțuri
      }
      for (const k in node) stack.push(node[k]);
    }
    return out;
  }

  // Parametrii OLX vin din dropdown-uri, deci sunt comparabili între anunțuri
  // - spre deosebire de titlu, unde jumătate din oameni nu scriu motorizarea.
  function paramValue(ad, keys) {
    if (!Array.isArray(ad.params)) return null;
    for (const p of ad.params) {
      if (!p) continue;
      const k = String(p.key || p.name || "").toLowerCase();
      if (keys.indexOf(k) === -1) continue;
      const v = p.value;
      if (v === null || v === undefined) continue;
      if (typeof v === "string" || typeof v === "number") return String(v);
      if (typeof v === "object") {
        const got = v.label != null ? v.label : v.key != null ? v.key : v.value;
        if (got != null) return String(got);
      }
    }
    return null;
  }

  function firstInt(str) {
    if (str == null) return null;
    const m = String(str).replace(/[.\s]/g, "").match(/\d+/);
    if (!m) return null;
    const n = parseInt(m[0], 10);
    return isFinite(n) ? n : null;
  }

  function adFromState(ad) {
    const url = ad.url || (ad.offer && ad.offer.url) || null;
    const id = olxIdFromUrl(url) || (ad.id != null ? "OLX:" + ad.id : null);
    if (!id) return null;

    const km = firstInt(paramValue(ad, ["rulaj_pana", "mileage", "rulaj"]));
    const year = firstInt(paramValue(ad, ["year", "an", "an_fabricatie"]));

    return {
      id,
      url: url || null,
      title: ad.title || null,
      price: null, // prețul îl luăm din card: acolo e deja normalizat în lei
      year: year && year > 1950 && year <= NOW_YEAR + 1 ? year : null,
      km: km && km > 0 && km <= 1000000 ? km : null,
      fuel: paramValue(ad, ["petrol", "fuel", "combustibil"]),
      engineCc: firstInt(paramValue(ad, ["enginesize", "engine_size", "capacitate"])),
      enginePower: firstInt(paramValue(ad, ["engine_power", "power", "putere"])),
      gearbox: paramValue(ad, ["gearbox", "cutie", "transmission"]),
      body: paramValue(ad, ["car_body", "body", "caroserie"]),
      color: paramValue(ad, ["color", "culoare"]),
      doors: firstInt(paramValue(ad, ["door_count", "doors", "usi"])),
      modelParam: paramValue(ad, ["model"]),
      city: (ad.location && (ad.location.cityName || ad.location.city)) || null,
      photos: Array.isArray(ad.photos) ? ad.photos.length : null,
      descLen: typeof ad.description === "string" ? ad.description.length : null,
    };
  }

  // Generația NU se ghicește: vine din căutarea salvată în care ne aflăm.
  // Dacă tu ai definit "Leon 2013-2019", orice anunț de acolo E generația 3,
  // prin construcție. Fără algoritm, fără ambiguitate.
  function currentGeneration() {
    let here;
    try { here = baseSearchUrl(); } catch (_) { return null; }
    for (const s of savedSearches) {
      if (s && s.url === here) return { gen: s.id, genName: s.name || null };
    }
    return null;
  }

  // Ultimul rezultat, doar ca să-l putem arăta în panou.
  let lastCollect = null;

  function collectToDb(items) {
    const state = readPrerenderedState(document);
    const fromState = new Map();
    for (const ad of adsFromState(state)) {
      const rec = adFromState(ad);
      if (rec) fromState.set(rec.id, rec);
    }

    const records = [];
    for (const it of items) {
      const id = olxIdFromUrl(it.link);
      if (!id) continue;
      const extra = fromState.get(id) || {};
      records.push({
        ...extra,
        id,
        url: it.link || extra.url || null,
        title: it.title || extra.title || null,
        price: it.price,
        currency: it.currency || null,
        year: it.year != null ? it.year : extra.year != null ? extra.year : null,
        km: it.km != null ? it.km : extra.km != null ? extra.km : null,
        brand: it.brand || null,
        model: it.model || extra.modelParam || null,
        seller: it.seller || null,
      });
    }

    const ctx = currentGeneration() || {};
    lastCollect = {
      sent: records.length,
      withSpecs: records.filter((r) => r.fuel || r.engineCc).length,
      blob: !!state,
      gen: ctx.genName || null,
    };

    if (!records.length) return;
    try {
      chrome.runtime.sendMessage(
        { type: "olxmf_collect", items: records, ctx },
        (res) => {
          void chrome.runtime.lastError; // fără destinatar: nu e o problemă
          if (res && res.ok) {
            lastCollect = { ...lastCollect, ...res.result };
            renderDbStats();
          }
        }
      );
    } catch (_) {}
  }

  // Ce arată panoul despre bază. Cifra care contează pe termen lung nu e
  // "câte anunțuri", ci "de când" - un istoric de trei luni valorează mult
  // mai mult decât unul de trei zile, și nu se poate recupera retroactiv.
  function renderDbStats() {
    const list = document.getElementById("olxmf-db-list");
    const count = document.getElementById("olxmf-dbcount");
    if (!list || !count) return;

    try {
      chrome.runtime.sendMessage({ type: "olxmf_db_stats" }, (res) => {
        void chrome.runtime.lastError;
        if (!res || !res.ok || !list.isConnected) return;
        const s = res.stats;
        count.textContent = s.total;
        list.textContent = "";

        const line = (txt, cls) => {
          const d = document.createElement("div");
          d.className = cls || "olxmf-fav-meta";
          d.textContent = txt;
          list.appendChild(d);
        };

        if (!s.total) {
          line(
            "Goală deocamdată. Se umple singură la fiecare scanare. Salvează căutări ca anunțurile să fie legate de generația corectă."
          );
          return;
        }

        // historyRows include și înregistrarea de la prima vedere a fiecărui
        // anunț, care nu e o schimbare. Fără scăderea asta scria "58 schimbări
        // de preț" pentru 58 de anunțuri văzute o singură dată.
        const changes = Math.max(0, s.historyRows - s.total);
        line(`${s.active} active · ${s.gone} dispărute · ${changes} scăderi/creșteri de preț`);

        const gens = Object.entries(s.perGen).sort((a, b) => b[1] - a[1]);
        for (const [name, n] of gens.slice(0, 8)) {
          const row = document.createElement("div");
          row.className = "olxmf-fav-row";
          const t = document.createElement("span");
          t.className = "olxmf-fav-title";
          t.textContent = name;
          const m = document.createElement("span");
          m.className = "olxmf-fav-meta olxmf-mono";
          m.textContent = n;
          row.append(t, m);
          list.appendChild(row);
        }

        if (lastCollect) {
          const c = lastCollect;
          const bits = [];
          if (c.added != null) bits.push(`+${c.added} noi`);
          if (c.priceChanges) bits.push(`${c.priceChanges} preț schimbat`);
          bits.push(c.blob ? `${c.withSpecs}/${c.sent} cu motorizare` : "fără specificații (structura OLX s-a schimbat)");
          line("Ultima scanare: " + bits.join(" · "));
        }
      });
    } catch (_) {}
  }

  function exportDb(btn) {
    try {
      chrome.runtime.sendMessage({ type: "olxmf_db_export" }, (res) => {
        void chrome.runtime.lastError;
        if (!res || !res.ok) return flashButton(btn, "✕ eroare");
        const blob = new Blob([JSON.stringify(res.data, null, 2)], {
          type: "application/json",
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `olxmf-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 10000);
        flashButton(btn, `✓ ${res.data.listings.length} anunțuri`);
      });
    } catch (_) {}
  }

  // Marchează seller/gunoi și scoate din listă ce trebuie ascuns.
  // Returnează itemii rămași; cele ascunse primesc clasa olxmf-hidden.
  function applyJunkFilter(all, noPrice, markDom) {
    const kept = [];
    let hidden = 0;
    for (const it of all) {
      it.seller = detectSeller(it.card);
      it.junk = isJunk(it);
      const hide = (settings.hideJunk && it.junk) || (settings.hideDealers && it.seller === "dealer");
      if (hide) {
        hidden++;
        if (markDom) it.card.classList.add("olxmf-hidden");
        continue;
      }
      kept.push(it);
    }
    if (settings.hideJunk) {
      hidden += noPrice.length;
      if (markDom) noPrice.forEach((c) => c.classList.add("olxmf-hidden"));
    }
    return { kept, hidden };
  }

  /* ================= Eșantion extins (pagini suplimentare) =================
     Pe o pagină de căutare OLX sunt de obicei doar ~25-50 anunțuri, ceea ce
     face median-ul zgomotos. În loc să apelăm un API extern plătit, luăm
     în fundal (fetch, gratuit) încă N pagini din ACEEAȘI căutare și le
     folosim doar ca material de comparație pentru "prețul corect" —
     eșantionul ajunge la 150-250+ anunțuri fără să afecteze ce se vede
     pe ecran (badge-urile rămân pe cele 25-50 de pe pagina curentă). */

  const EXTRA_POOL_TTL_MS = 5 * 60 * 1000; // recache la 5 minute
  let extraPoolCache = { baseUrl: null, pool: [], fetchedAt: 0 };
  let extraFetchInFlight = null;

  // URL-ul căutării curente, fără parametrul de paginare
  function baseSearchUrl() {
    const u = new URL(location.href);
    u.searchParams.delete("page");
    return u.toString();
  }

  function extraPoolIsFresh(base) {
    return (
      extraPoolCache.baseUrl === base &&
      Date.now() - extraPoolCache.fetchedAt < EXTRA_POOL_TTL_MS
    );
  }

  // Ia paginile 2..N+1 ale căutării curente și adună { price, year, km }
  // din anunțurile lor (fără elemente "gunoi"). Se oprește dacă o pagină
  // e goală (am ajuns la ultima) sau dă eroare de rețea.
  async function fetchExtraPages(base, maxPages) {
    const pool = [];
    for (let p = 2; p <= maxPages + 1; p++) {
      try {
        const url = new URL(base);
        url.searchParams.set("page", String(p));
        const res = await fetch(url.toString(), { credentials: "include" });
        if (!res.ok) break;
        const html = await res.text();
        const doc = new DOMParser().parseFromString(html, "text/html");
        const { items } = collectItems(doc);
        if (!items.length) break; // pagină goală = am ajuns la capăt
        for (const it of items) {
          if (isJunk(it)) continue;
          pool.push({ price: it.price, year: it.year, km: it.km, brand: it.brand, model: it.model });
        }
      } catch (_) {
        break; // offline / eroare de rețea - ne oprim, folosim ce am adunat
      }
    }
    return pool;
  }

  // Returnează eșantionul extins din cache dacă e proaspăt; altfel pornește
  // (o singură dată, fără suprapuneri) preluarea în fundal și, când
  // termină, cere o nouă scanare ca să se folosească datele îmbunătățite.
  function ensureExtraPool() {
    const base = baseSearchUrl();
    if (settings.extraPages <= 0) return;
    if (extraPoolIsFresh(base)) return;
    if (extraFetchInFlight === base) return;

    extraFetchInFlight = base;
    fetchExtraPages(base, settings.extraPages)
      .then((pool) => {
        extraPoolCache = { baseUrl: base, pool, fetchedAt: Date.now() };
      })
      .finally(() => {
        if (extraFetchInFlight === base) extraFetchInFlight = null;
        // dacă suntem tot pe aceeași căutare, redesenăm cu eșantionul nou
        if (baseSearchUrl() === base) scan();
      });
  }

  /* ============ Motorizarea din pagina anunțului ============

     Lista de căutare OLX dă parametrii doar la o parte din anunțuri. La
     restul, singurul loc unde există combustibilul și capacitatea e
     pagina anunțului în sine.

     Intrăm acolo, dar cu măsură. Nu fiindcă ne-ar opri cineva, ci fiindcă
     o extensie care trage zeci de pagini pe secundă e o extensie care
     ajunge blocată, și atunci nu mai ajută pe nimeni:

       - una pe rând, niciodată în paralel
       - pauză între cereri
       - cel mult câteva pe scanare
       - un anunț se citește O SINGURĂ DATĂ, pentru totdeauna

     Ultima regulă e cea care face toată treaba suportabilă: specificațiile
     unei mașini nu se schimbă niciodată. Deci al doilea om care se uită
     la același anunț primește răspunsul din memorie, fără nicio cerere.
     Un eșec se reîncearcă după câteva ore - poate a fost doar rețeaua. */

  const SPEC_KEY = "olxmf_spec_cache";
  const SPEC_PAUZA_MS = 1500;
  const SPEC_PE_SCANARE = 10;
  const SPEC_MAX_TINUTE = 4000;
  const SPEC_ESEC_TTL = 6 * 3600 * 1000;

  let specCache = null; // null = încă neîncărcat din storage
  let specQueue = [];
  let specBusy = false;
  let specSaveTimer = null;

  function specCacheLoad(cb) {
    if (specCache) return void (cb && cb());
    try {
      chrome.storage.local.get({ [SPEC_KEY]: {} }, (res) => {
        /* Atenție la momentul verificării: paza de mai sus se uită dacă
           memoria e încărcată ACUM, dar callback-ul ăsta vine mai târziu.
           Dacă între timp au pornit două citiri, a doua ștergea tot ce
           apucase prima să marcheze - și anunțurile intrau iar și iar în
           coadă, la nesfârșit. */
        if (!specCache) specCache = (res && res[SPEC_KEY]) || {};
        cb && cb();
      });
    } catch (_) {
      specCache = {};
      cb && cb();
    }
  }

  function specCacheSave() {
    clearTimeout(specSaveTimer);
    specSaveTimer = setTimeout(() => {
      try {
        const chei = Object.keys(specCache || {});
        if (chei.length > SPEC_MAX_TINUTE) {
          chei.sort((a, b) => (specCache[a].t || 0) - (specCache[b].t || 0));
          for (const k of chei.slice(0, chei.length - SPEC_MAX_TINUTE)) delete specCache[k];
        }
        chrome.storage.local.set({ [SPEC_KEY]: specCache });
      } catch (_) {}
    }, 2000);
  }

  // {} = am încercat și n-a ieșit (nu reîncercăm încă)
  // null = nu știm nimic despre anunțul ăsta
  function specDinCache(id) {
    if (!specCache || !id) return null;
    const v = specCache[id];
    if (!v) return null;
    // "cerut" = e deja în coadă sau se citește acum. Contează ca știut,
    // ca să nu ajungă a doua oară acolo.
    if (v.cerut) return {};
    if (v.esec) return Date.now() - (v.t || 0) < SPEC_ESEC_TTL ? {} : null;
    return v;
  }

  /* Specificațiile scrise ca TEXT în pagina anunțului.

     Verificat pe o pagină reală de OLX, nu presupus: blobul de hidratare
     nu mai există nici pe lista de căutare, nici pe pagina anunțului.
     Ce există, pe pagina anunțului, sunt rândurile scrise omenește:

       Combustibil: Diesel
       Capacitate motor: 2 000 cm³
       Cutie de viteze: Automata
       Putere: 184 CP

     Deci le citim de acolo. E mai fragil decât un JSON - dacă își schimbă
     cuvintele, ne oprim - dar e singurul loc unde datele chiar sunt. */
  const SPEC_ETICHETE = [
    ["fuel", /^combustibil$/i],
    ["engineCc", /^capacitate\s+motor$/i],
    ["gearbox", /^cutie\s+de\s+viteze$/i],
    ["enginePower", /^putere$/i],
    ["modelParam", /^model$/i],
  ];

  function specDinPagina(doc) {
    const out = {};
    let gasite = 0;

    // Forma 1: eticheta și valoarea în ACELAȘI element ("Combustibil: Diesel")
    const noduri = doc.querySelectorAll("p, li, span, div");
    for (const el of noduri) {
      const t = (el.textContent || "").trim();
      if (!t || t.length > 60) continue; // un bloc lung nu e o etichetă
      const sep = t.indexOf(":");
      if (sep <= 0) continue;
      const eticheta = t.slice(0, sep).trim();
      const valoare = t.slice(sep + 1).trim();
      if (!valoare) continue;
      for (const [cheie, re] of SPEC_ETICHETE) {
        if (out[cheie] || !re.test(eticheta)) continue;
        out[cheie] = valoare;
        gasite++;
      }
    }

    // Forma 2: eticheta într-un element, valoarea în următorul.
    // OLX a folosit și varianta asta, deci o încercăm dacă prima n-a dat nimic.
    if (!gasite) {
      for (const el of noduri) {
        const t = (el.textContent || "").trim();
        if (!t || t.length > 30) continue;
        for (const [cheie, re] of SPEC_ETICHETE) {
          if (out[cheie] || !re.test(t)) continue;
          const urm = el.nextElementSibling;
          const v = urm ? (urm.textContent || "").trim() : "";
          if (v && v.length < 40) {
            out[cheie] = v;
            gasite++;
          }
        }
      }
    }

    if (!gasite) return null;
    if (out.engineCc) out.engineCc = firstInt(out.engineCc);
    if (out.enginePower) out.enginePower = firstInt(out.enginePower);
    return out;
  }

  async function citesteSpecDinAnunt(url, id) {
    const res = await fetch(url, { credentials: "include" });
    if (!res.ok) return null;
    const html = await res.text();
    const doc = new DOMParser().parseFromString(html, "text/html");

    /* Întâi blobul de hidratare: nu mai apare pe OLX azi, dar dacă revine
       e sursa mai sigură, fiindcă valorile vin din dropdown-uri. */
    const ads = adsFromState(readPrerenderedState(doc));
    let fallback = null;
    for (const ad of ads) {
      const rec = adFromState(ad);
      if (!rec) continue;
      if (id && rec.id === id) return rec;
      if (!fallback) fallback = rec;
    }
    if (ads.length === 1 && fallback) return fallback;

    // Apoi textul din pagină, care e ce există de fapt acum.
    return specDinPagina(doc);
  }

  async function ruleazaCoadaSpec() {
    if (specBusy) return;
    specBusy = true;
    let citite = 0;
    try {
      while (specQueue.length && citite < SPEC_PE_SCANARE) {
        const { id, url } = specQueue.shift();
        try {
          const rec = await citesteSpecDinAnunt(url, id);
          specCache[id] =
            rec && (rec.fuel || rec.engineCc || rec.gearbox)
              ? {
                  fuel: rec.fuel,
                  engineCc: rec.engineCc,
                  enginePower: rec.enginePower,
                  gearbox: rec.gearbox,
                  modelParam: rec.modelParam,
                  t: Date.now(),
                }
              : { esec: true, t: Date.now() };
          citite++;
        } catch (_) {
          specCache[id] = { esec: true, t: Date.now() };
          break; // eroare de rețea: ne oprim, reluăm la scanarea următoare
        }
        await new Promise((r) => setTimeout(r, SPEC_PAUZA_MS));
      }
    } finally {
      specBusy = false;
      specCacheSave();
      // redesenăm o singură dată la final, nu după fiecare anunț
      if (citite) scan();
    }
  }

  function cereSpecPentru(items) {
    if (!settings.citesteAnunturi) return;
    specCacheLoad(() => {
      const noi = [];
      for (const it of items) {
        if (it.specsReale || !it.link || it.notACar) continue;
        const id = olxIdFromUrl(it.link);
        if (!id || specDinCache(id)) continue;
        /* Îl marcăm ca cerut ÎN CLIPA în care intră în coadă, nu când
           începem să-l citim. Între cele două momente pot trece secunde,
           iar o scanare pornită între timp îl găsea necunoscut și îl
           cerea a doua oară. Marcajul se șterge când vine răspunsul. */
        specCache[id] = { cerut: true, t: Date.now() };
        noi.push({ id, url: it.link });
      }
      if (!noi.length) return;
      specQueue = specQueue.concat(noi).slice(0, 60);
      ruleazaCoadaSpec();
    });
  }

  /* O singură bandă, jos pe card, cu ce se strică la motorul din anunț.

     Până acum nu era deloc. Fusese scoasă fiindcă pe card se adunaseră
     procentul, scorul, "preț suspect", prețul pe an și eticheta de
     vânzător - iar toate împreună acopereau poza.

     Dar s-a scos fix ce trebuia păstrat. Ce se strică la motor e
     singurul lucru din extensie pe care nu-l are nimeni altcineva;
     procentul de sub piață îl poate calcula oricine. Așa că am tăiat
     zgomotul din jur și am lăsat locul liber pentru el.

     Banda stă JOS, pe toată lățimea, nu ca autocolant peste poză. Ia o
     singură problemă - cea mai gravă - fiindcă un card nu e un raport.
     Restul rămâne în panou. */
  function addEngineLine(card, raport, perText) {
    const prob = raport && raport.probleme && raport.probleme[0];
    if (!prob && !perText) return;

    const strip = document.createElement("div");
    strip.className = "olxmf-engline";

    if (prob) {
      const g =
        prob.gravitate === "mare" ? "hi" : prob.gravitate === "medie" ? "mid" : "lo";
      strip.classList.add("olxmf-engline-" + g);
      const c = prob.cost_lei;
      const cost =
        Array.isArray(c) && c[1] ? " · " + lei(c[0]) + "-" + lei(c[1]) + " lei" : "";
      const txt = document.createElement("span");
      txt.className = "olxmf-engline-txt";
      txt.textContent = "🔧 " + prob.ce + cost;
      txt.title = prob.ce + cost + (prob.nota ? "\n\n" + prob.nota : "");
      strip.appendChild(txt);
    }
    if (perText) {
      const per = document.createElement("span");
      per.className = "olxmf-engline-per olxmf-mono";
      per.textContent = perText;
      strip.appendChild(per);
    }
    card.appendChild(strip);
  }

  /* ================= Scanare principală ================= */

  function scan() {
    clearMarks();
    const { items: all, noPrice, cardCount, eur, lei } = collectItems(document);
    if (!cardCount) return updateStats({ noCards: true });
    if (!all.length) return updateStats({ total: cardCount, noPrice: true });

    // Piesele ies din calcul ÎNAINTE de orice altceva. Nu sunt "ascunse
    // după preferință" - pur și simplu nu sunt mașini, deci n-au ce căuta
    // nici în mediană, nici în lista de chilipiruri.
    const parts = markNonCars(all);
    for (const it of all) if (it.notACar) it.card.classList.add("olxmf-hidden");
    const cars = all.filter((i) => !i.notACar);
    if (!cars.length) return updateStats({ total: cardCount, allHidden: true, hidden: parts });

    const { kept: items, hidden } = applyJunkFilter(cars, noPrice, true);
    if (!items.length) return updateStats({ total: cardCount, allHidden: true, hidden: hidden + parts });

    dominantCurrency = eur >= lei ? "eur" : "lei";

    /* Cerem motorizarea pentru anunțurile la care lista n-a dat-o. Se
       întâmplă în fundal; când vin datele, se redesenează singur. */
    cereSpecPentru(items);

    const base = baseSearchUrl();
    const extraPool = extraPoolIsFresh(base) ? extraPoolCache.pool : [];
    const comparisonPool = items.concat(extraPool); // folosit DOAR pt. estimarea prețului corect
    const globalMed = median(comparisonPool.map((i) => i.price));
    const medKm = median(items.filter((i) => i.km).map((i) => i.km));
    const medYear = median(items.filter((i) => i.year).map((i) => i.year));

    // 2. calculează prețul corect, scorul și marchează
    let deals = 0, withData = 0, suspects = 0, engineWarnings = 0;
    const dealsOnScreen = [];
    for (const item of items) {
      if (item.year && item.km) withData++;
      const fair = fairPrice(item, comparisonPool, globalMed);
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
        addBadge(card, `▼ ${item.deltaPct}% · -${fromLei(fair - item.price)}`, "olxmf-badge olxmf-mono");
        dealsOnScreen.push({
          id: dealId(item),
          title: item.title,
          price: item.price,
          priceText: fromLei(item.price),
          deltaPct: item.deltaPct,
        });
      } else if (settings.mode === "filter") {
        card.classList.add("olxmf-hidden");
        continue; // ascuns => nu mai adăugăm restul
      } else if (item.deltaPct > 15) {
        /* Era de la 5%. La pragul ăla primeau badge aproape toate
           anunțurile care nu erau chilipir, deci nu mai spunea nimic -
           doar umplea cardurile. Peste 15% chiar e o abatere. */
        addBadge(card, `+${item.deltaPct}%`, "olxmf-badge olxmf-badge-over olxmf-mono");
      }

      // --- #4: avertisment preț suspect ---
      if (item.suspect) {
        suspects++;
        addBadge(card, "⚠ preț suspect", "olxmf-badge olxmf-badge-warn");
      }

      /* Scorul, DOAR la capete. Înainte apărea pe absolut fiecare card,
         iar o etichetă pe care o are tot nu mai separă nimic - doar ocupa
         locul de care avea nevoie banda cu motorul. Acum iese din tipar
         doar ce chiar iese din tipar: 8 în sus sau 2 în jos. */
      if (item.score >= 8 || item.score <= 2) {
        const sb = document.createElement("div");
        sb.className =
          "olxmf-score olxmf-mono " + (item.score >= 8 ? "olxmf-score-hi" : "olxmf-score-lo");
        sb.textContent = item.score + "/10";
        sb.title = "Scor deal (preț + km + an)";
        badgeBox(card).appendChild(sb);
      }

      // Ce se strică la motorul ăsta nu mai stă pe card: pe un card sunt
      // deja procentul, "preț suspect", scorul și eticheta OLX, iar un text
      // de genul "pompe-duze · 2.500-7.000 lei" acoperea toată poza. Se
      // adună și se arată o singură dată, în panou.
      item.raport = carReport(item);
      if (item.raport && item.raport.probleme.length) engineWarnings++;

      // --- #2: preț pe an de vechime / pe 1000 km ---
      /* Pe bandă încape o singură cifră, nu două. Prețul pe an spune mai
         mult decât cel pe 1000 km, fiindcă vechimea se vede mai greu
         decât kilometrajul. Cel pe 1000 km rămâne în panou. */
      const perParts = [];
      if (item.year) {
        const age = Math.max(1, NOW_YEAR - item.year);
        perParts.push(`${fromLei(Math.round(item.price / age))}/an`);
      }
      // Prețul pe an stătea ca autocolant peste poză, se tăia la
      // marginea ei și se bătea cap în cap cu restul. Acum merge în
      // aceeași bandă cu motorul, la dreapta.
      addEngineLine(card, item.raport, perParts.join(" · "));

      if (settings.sellerBadge && item.seller) addSellerBadge(card, item.seller);
      addFavButton(card, item);
    }

    // Ce e deja pe ecran nu merită notificare - doar îl înregistrăm, ca să nu
    // fie raportat ca "nou" de reverificarea din fundal. Înregistrăm și când
    // notificările sunt oprite, ca la repornirea lor să nu vină un val de alerte.
    // Excepție: tab-urile deschise automat pt. o căutare salvată (nimeni nu se
    // uită la ele) - acolo chiar vrem notificare pe ce găsim, nu doar "seed".
    if (dealsOnScreen.length) sendDeals(dealsOnScreen, !forceNotifyNextScan);
    forceNotifyNextScan = false;

    lastItems = items;

    renderEngineSection();

    // Colectăm DUPĂ ce s-a desenat tot: scrierea în bază e asincronă și nu
    // trebuie să întârzie nimic din ce vede omul pe ecran.
    collectToDb(items);

    updateStats({
      total: items.length,
      med: globalMed,
      deals,
      withData,
      hidden,
      parts,
      engineWarnings,
      suspects,
      poolSize: comparisonPool.length,
      extraPagesUsed: extraPool.length ? settings.extraPages : 0,
      // "se încarcă" = încă n-avem un eșantion proaspăt pentru căutarea asta.
      // Nu ne uităm la lungimea pool-ului: o căutare cu o singură pagină dă
      // legitim un pool gol, iar mesajul ar rămâne pe ecran la nesfârșit.
      extraPagesLoading: settings.extraPages > 0 && !extraPoolIsFresh(base),
      prices: items.map((i) => ({ price: i.price, deal: i.isDeal })),
      /* Chilipirurile, ca listă în panou. Pe pagină ele sunt împrăștiate
         printre zeci de anunțuri; aici stau una sub alta, cu riscul
         motorului sub fiecare - adică exact ce trebuie ca să alegi între
         ele fără să dai scroll înapoi. */
      gasite: items
        .filter((i) => i.isDeal)
        .sort((a, b) => a.price / a.fair - b.price / b.fair)
        .slice(0, 4)
        .map((i) => {
          const pb = i.raport && i.raport.probleme && i.raport.probleme[0];
          return {
            title: i.title || "(fără titlu)",
            link: i.link,
            price: fromLei(i.price),
            delta: i.deltaPct + "%",
            /* NU folosi lei() aici: în scan() există deja o variabilă
               numită "lei" - câte anunțuri sunt în lei, din collectItems -
               care umbrește funcția cu același nume. Apelul dădea
               "lei is not a function" și lăsa tot blocul de statistici gol,
               fără nicio eroare vizibilă în panou. */
            meta: [i.year, i.km ? Number(i.km).toLocaleString("ro-RO") + " km" : null]
              .filter(Boolean)
              .join(" · "),
            nota: pb ? pb.ce : null,
            grav: pb ? pb.gravitate : null,
          };
        }),
    });

    // Dacă nu avem încă (sau nu mai e proaspăt) eșantionul extins pentru
    // această căutare, îl pornim în fundal; la final se reface scanarea.
    ensureExtraPool();
  }

  function addSellerBadge(card, seller) {
    const el = document.createElement("div");
    el.className = `olxmf-seller olxmf-seller-${seller}`;
    el.textContent = seller === "dealer" ? "🏢 Dealer" : "👤 Privat";
    badgeBox(card).appendChild(el);
  }

  /* ================= Favorite (chrome.storage.local) ================= */

  function loadFavorites(cb) {
    try {
      chrome.storage.local.get({ olxmf_favs: [] }, (res) => {
        favorites = Array.isArray(res.olxmf_favs) ? res.olxmf_favs : [];
        // Migrare: favorite salvate înainte de fix-ul din parseKm puteau avea
        // km absurd de mare (an lipit de km, ex. 2.010.191.280). Le curățăm
        // o dată, la încărcare, ca să nu rămână afișate greșit la nesfârșit.
        let fixed = false;
        for (const f of favorites) {
          if (typeof f.km === "number" && f.km > 1000000) { f.km = null; fixed = true; }
        }
        if (fixed) saveFavorites();
        cb && cb();
      });
    } catch (_) { cb && cb(); }
  }

  function saveFavorites() {
    try { chrome.storage.local.set({ olxmf_favs: favorites }); } catch (_) {}
  }

  function isFav(id) {
    return favorites.some((f) => f.id === id);
  }

  function toggleFavorite(item) {
    const id = dealId(item);
    if (isFav(id)) {
      favorites = favorites.filter((f) => f.id !== id);
    } else {
      favorites.unshift({
        id,
        link: item.link,
        title: item.title,
        priceText: fromLei(item.price),
        lastPrice: item.price,      // pt. detectarea scăderilor de preț
        lastCheckedAt: Date.now(),  // nu-l reverificăm imediat, abia la următorul ciclu
        year: item.year,
        km: item.km,
        addedAt: Date.now(),
      });
    }
    saveFavorites();
    renderFavorites();
    refreshFavButtons();
  }

  function removeFavorite(id) {
    favorites = favorites.filter((f) => f.id !== id);
    saveFavorites();
    renderFavorites();
    refreshFavButtons();
  }

  // Butonul ☆ de pe card. Cardul OLX e de obicei un <a>, deci oprim navigarea.
  function addFavButton(card, item) {
    const id = dealId(item);
    const on = isFav(id);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "olxmf-fav" + (on ? " olxmf-fav-on" : "");
    btn.dataset.olxmfId = id;
    btn.textContent = on ? "★" : "☆";
    btn.title = on ? "Scoate de la favorite" : "Salvează la favorite";
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleFavorite(item);
    });
    card.appendChild(btn);
  }

  function refreshFavButtons() {
    document.querySelectorAll(".olxmf-fav").forEach((btn) => {
      const on = isFav(btn.dataset.olxmfId);
      btn.classList.toggle("olxmf-fav-on", on);
      btn.textContent = on ? "★" : "☆";
      btn.title = on ? "Scoate de la favorite" : "Salvează la favorite";
    });
  }

  function renderFavorites() {
    const list = document.getElementById("olxmf-favs-list");
    const count = document.getElementById("olxmf-favcount");
    if (!list || !count) return;
    count.textContent = favorites.length;
    list.textContent = "";
    if (!favorites.length) {
      const empty = document.createElement("div");
      empty.className = "olxmf-favs-empty";
      empty.textContent = "Apasă ☆ pe un anunț ca să-l salvezi.";
      list.appendChild(empty);
      return;
    }
    for (const f of favorites) {
      const row = document.createElement("div");
      row.className = "olxmf-fav-row";

      const a = document.createElement("a");
      a.className = "olxmf-fav-title";
      a.textContent = f.title || "(fără titlu)";
      a.title = f.title || "";
      if (f.link) { a.href = f.link; a.target = "_blank"; a.rel = "noopener"; }

      const meta = document.createElement("span");
      meta.className = "olxmf-fav-meta olxmf-mono";
      const parts = [f.priceText, f.year, f.km ? f.km.toLocaleString("ro-RO") + " km" : null].filter(Boolean);
      meta.textContent = parts.join(" · ");

      const del = document.createElement("button");
      del.type = "button";
      del.className = "olxmf-fav-del";
      del.textContent = "✕";
      del.title = "Scoate de la favorite";
      del.addEventListener("click", () => removeFavorite(f.id));

      row.append(a, meta, del);
      list.appendChild(row);
    }
  }

  // Sincronizează favoritele între tab-uri OLX deschise
  if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.onChanged) {
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== "local" || !changes.olxmf_favs) return;
      favorites = Array.isArray(changes.olxmf_favs.newValue) ? changes.olxmf_favs.newValue : [];
      renderFavorites();
      refreshFavButtons();
    });
  }

  /* ================= Căutări salvate (chrome.storage.sync) =================
     Spre deosebire de favorite (anunțuri individuale), o "căutare salvată"
     e o pagină de căutare OLX întreagă (marcă/preț/an/etc., orice ai filtrat
     tu manual pe olx.ro). background.js le deschide periodic pe rând, în
     tab-uri de fundal, ca să te anunțe de chilipiruri chiar și când n-ai
     niciun tab OLX deschis cu căutarea aia. */

  let savedSearches = [];
  const MAX_SAVED_SEARCHES = 15; // suficient pt. uz personal, nu bombardăm OLX cu zeci de tab-uri

  function loadSavedSearches(cb) {
    try {
      chrome.storage.sync.get({ olxmf_saved_searches: [] }, (res) => {
        savedSearches = Array.isArray(res.olxmf_saved_searches) ? res.olxmf_saved_searches : [];
        cb && cb();
      });
    } catch (_) { cb && cb(); }
  }

  function saveSavedSearchesList() {
    try { chrome.storage.sync.set({ olxmf_saved_searches: savedSearches }); } catch (_) {}
  }

  function addSavedSearch(name) {
    savedSearches = savedSearches.filter((s) => s.url !== baseSearchUrl()); // evită duplicate pe aceeași căutare
    savedSearches.unshift({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, name, url: baseSearchUrl(), createdAt: Date.now() });
    savedSearches = savedSearches.slice(0, MAX_SAVED_SEARCHES);
    saveSavedSearchesList();
    renderSavedSearches();
  }

  function removeSavedSearch(id) {
    savedSearches = savedSearches.filter((s) => s.id !== id);
    saveSavedSearchesList();
    renderSavedSearches();
  }

  function renderSavedSearches() {
    const list = document.getElementById("olxmf-searches-list");
    const count = document.getElementById("olxmf-searchcount");
    if (!list || !count) return;
    count.textContent = savedSearches.length;
    list.textContent = "";
    if (!savedSearches.length) {
      const empty = document.createElement("div");
      empty.className = "olxmf-favs-empty";
      empty.textContent = "Salvează căutarea curentă ca extensia s-o vegheze și când nu stai pe pagina asta.";
      list.appendChild(empty);
      return;
    }
    for (const s of savedSearches) {
      const row = document.createElement("div");
      row.className = "olxmf-fav-row";

      const a = document.createElement("a");
      a.className = "olxmf-fav-title";
      a.textContent = s.name || "(fără nume)";
      a.title = s.url || "";
      if (s.url) { a.href = s.url; a.target = "_blank"; a.rel = "noopener"; }

      const meta = document.createElement("span");
      meta.className = "olxmf-fav-meta";
      meta.textContent = "verificată automat, în fundal";

      const del = document.createElement("button");
      del.type = "button";
      del.className = "olxmf-fav-del";
      del.textContent = "✕";
      del.title = "Scoate din căutări salvate";
      del.addEventListener("click", () => removeSavedSearch(s.id));

      row.append(a, meta, del);
      list.appendChild(row);
    }
  }

  // Sincronizează căutările salvate între tab-uri OLX deschise
  if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.onChanged) {
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== "sync" || !changes.olxmf_saved_searches) return;
      savedSearches = Array.isArray(changes.olxmf_saved_searches.newValue) ? changes.olxmf_saved_searches.newValue : [];
      renderSavedSearches();
    });
  }

  /* ================= Deschide chilipirurile în tab-uri ================= */

  function openDeals(btn) {
    const urls = [...new Set(lastItems.filter((i) => i.isDeal && i.link).map((i) => i.link))];
    if (!urls.length) {
      flashButton(btn, "Niciun chilipir de deschis");
      return;
    }
    if (urls.length > 10 && !confirm(`Deschid ${urls.length} tab-uri noi. Continui?`)) return;
    try {
      chrome.runtime.sendMessage({ type: "OLXMF_OPEN_TABS", urls });
      flashButton(btn, `Deschise ${urls.length} tab-uri`);
    } catch (_) {
      // fallback dacă background-ul nu răspunde
      urls.forEach((u) => window.open(u, "_blank", "noopener"));
    }
  }

  function flashButton(btn, text) {
    if (!btn) return;
    const old = btn.textContent;
    btn.textContent = text;
    btn.disabled = true;
    setTimeout(() => { btn.textContent = old; btn.disabled = false; }, 1500);
  }

  /* ================= Notificări (chrome.alarms + chrome.notifications) ================= */

  // Trimite chilipirurile spre background.js, care ține minte ce a văzut deja.
  // seed = true  -> doar le înregistrează, fără notificare (sunt pe ecran, le vede omul)
  // seed = false -> notifică ce e nou față de ce s-a înregistrat până acum
  function sendDeals(deals, seed) {
    try {
      chrome.runtime.sendMessage({ type: "OLXMF_NEW_DEALS", items: deals, seed: !!seed });
    } catch (_) { /* extensia s-a reîncărcat / context invalid - ignorăm */ }
  }

  // Reverificare "silențioasă": ia pagina curentă direct de pe server (fetch),
  // fără să reîncarce tab-ul și fără să atingă ce vede utilizatorul acum.
  // Singurul loc care chiar declanșează notificări: doar ce apare aici, după
  // ce omul e deja pe pagină, e cu adevărat "nou".
  async function silentRecheck() {
    if (!settings.notify) return;
    try {
      const res = await fetch(location.href, { credentials: "include" });
      if (!res.ok) return;
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, "text/html");
      const { items: all, noPrice } = collectItems(doc);
      const { kept: items } = applyJunkFilter(all, noPrice, false);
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
      if (deals.length) sendDeals(deals, false);
    } catch (_) { /* offline sau eroare de rețea - ignorăm silențios */ }
  }

  /* ================= Scăderi de preț pe favorite ================= */

  const FAV_PRICE_CHECK_MIN_GAP_MS = 10 * 60 * 1000; // nu reverifica un favorit mai des de 10 min
  const FAV_PRICE_CHECK_MAX_PER_CYCLE = 8; // cât de multe verificăm pe ciclu - nu bombardăm

  // Reverifică prețul curent al anunțurilor favorite (fetch pe pagina
  // individuală, nu pe căutare) și anunță dacă vânzătorul a scăzut prețul
  // față de ultima verificare. Rulează pe același ciclu ca silentRecheck.
  async function checkFavoritePriceDrops() {
    if (!settings.notify || !favorites.length) return;
    const now = Date.now();
    const due = favorites
      .filter((f) => f.link && now - (f.lastCheckedAt || 0) >= FAV_PRICE_CHECK_MIN_GAP_MS)
      .slice(0, FAV_PRICE_CHECK_MAX_PER_CYCLE);
    if (!due.length) return;

    let changed = false;
    for (const f of due) {
      f.lastCheckedAt = now; // marcat imediat - nu reîncercăm la eșec chiar în ciclul următor
      changed = true;
      try {
        const res = await fetch(f.link, { credentials: "include" });
        if (!res.ok) continue;
        const html = await res.text();
        const doc = new DOMParser().parseFromString(html, "text/html");
        const pr = getCardPrice(doc); // funcționează și pe document întreg, nu doar pe un card
        if (!pr) continue;
        const newPrice = pr.info.lei;
        if (typeof f.lastPrice === "number" && newPrice < f.lastPrice) {
          try {
            chrome.runtime.sendMessage({
              type: "OLXMF_PRICE_DROP",
              item: {
                title: f.title,
                link: f.link,
                oldPriceText: fromLei(f.lastPrice),
                newPriceText: fromLei(newPrice),
              },
            });
          } catch (_) { /* context invalid - ignorăm */ }
        }
        f.lastPrice = newPrice;
        f.priceText = fromLei(newPrice);
      } catch (_) { /* offline / eroare de rețea - încercăm din nou la ciclul următor */ }
    }
    if (changed) { saveFavorites(); renderFavorites(); }
  }

  if (typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.onMessage) {
    chrome.runtime.onMessage.addListener((msg) => {
      if (msg && msg.type === "OLXMF_RECHECK") { silentRecheck(); checkFavoritePriceDrops(); }
      // Tab deschis de background.js special pt. o căutare salvată - nimeni
      // nu se uită la el, deci notificăm direct pe ce găsim (nu doar "seed").
      if (msg && msg.type === "OLXMF_SAVED_SEARCH_SCAN") { forceNotifyNextScan = true; scan(); }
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
      // Sortăm după scorul afișat pe card, nu doar după discount: altfel
      // butonul spune una și badge-ul arată alta. Scorul e întreg (1-10),
      // deci departajăm în interiorul aceleiași note după cât de mult e
      // sub prețul corect.
      list.sort(
        (a, b) => (b.score || 0) - (a.score || 0) || a.price / a.fair - b.price / b.fair
      );
      for (const it of list) parent.appendChild(it.card);
    }
  }

  /* ================= Panou ================= */

  /* Fonturile sunt in extensie, nu pe Google Fonts. Panoul traieste in
     pagina OLX, iar CSP-ul lor ar putea bloca o cerere externa fara sa
     dea vreo eroare vizibila. chrome.runtime.getURL da o adresa a
     extensiei, care nu trece prin CSP-ul paginii. */
  function injectFonts() {
    if (document.getElementById("olxmf-fonts")) return;
    var url;
    try { url = chrome.runtime.getURL(""); } catch (_) { return; } // context invalid
    var css = "";
    var faces = [
      ["OLXMF Nunito", "fonts/Nunito-latin.woff2", "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215"],
      ["OLXMF Nunito", "fonts/Nunito-latin-ext.woff2", "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1EFF,U+2020,U+20A0-20AB,U+2113,U+2C60-2C7F,U+A720-A7FF"],
      ["OLXMF Epilogue", "fonts/Epilogue-latin.woff2", "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215"],
      ["OLXMF Epilogue", "fonts/Epilogue-latin-ext.woff2", "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1EFF,U+2020,U+20A0-20AB,U+2113,U+2C60-2C7F,U+A720-A7FF"],
    ];
    for (const [family, file, range] of faces) {
      css += `@font-face{font-family:'${family}';font-style:normal;font-weight:400 800;font-display:swap;` +
             `src:url('${url}${file}') format('woff2');unicode-range:${range};}`;
    }
    const st = document.createElement("style");
    st.id = "olxmf-fonts";
    st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
  }

  function buildPanel() {
    injectFonts();
    if (document.getElementById("olxmf-panel")) return;
    const panel = document.createElement("div");
    panel.id = "olxmf-panel";
    panel.innerHTML = `
      <div id="olxmf-head">
        <b>🚗 Filtru sub piață</b>
        <button id="olxmf-toggle" title="Restrânge">–</button>
      </div>
      <div id="olxmf-body" class="${settings.collapsed ? "olxmf-collapsed" : ""}">

        <div id="olxmf-stats"></div>

        <div class="olxmf-row olxmf-row-tight">
          <div class="olxmf-row-top">
            <label>Prag chilipir</label>
            <span class="olxmf-val" id="olxmf-thval">${settings.threshold}%</span>
          </div>
          <input type="range" id="olxmf-threshold" min="5" max="40" step="1" value="${settings.threshold}">
          <!-- Praguri gata puse: cine nu stie ce inseamna 16% alege dintr-o
               lista, nu trage de un potentiometru pana nimereste. -->
          <div class="olxmf-presets">
            ${[10, 15, 25, 35]
              .map(
                (v) =>
                  `<button type="button" class="olxmf-preset${
                    settings.threshold === v ? " olxmf-active" : ""
                  }" data-prag="${v}">−${v}%</button>`
              )
              .join("")}
          </div>
        </div>

        <div class="olxmf-modes">
          <button data-mode="highlight" class="${settings.mode === "highlight" ? "olxmf-active" : ""}">Evidențiază</button>
          <button data-mode="filter" class="${settings.mode === "filter" ? "olxmf-active" : ""}">Doar chilipiruri</button>
        </div>

        <div class="olxmf-actions">
          <button id="olxmf-sort" class="olxmf-btn olxmf-btn-primary">⬆ Sortează după chilipir</button>
          <button id="olxmf-open" class="olxmf-btn olxmf-btn-secondary">🔗 Deschide chilipirurile în tab-uri</button>
          <button id="olxmf-rescan" class="olxmf-btn olxmf-btn-ghost">↻ Rescanează</button>
        </div>

        <div id="olxmf-engines" class="olxmf-panel-section">
          <div id="olxmf-engines-head" class="olxmf-section-head">
            <b>🔧 Motoare pe pagina asta (<span id="olxmf-enginecount">0</span>)</b>
            <button id="olxmf-engines-toggle" class="olxmf-section-toggle" title="Arată / ascunde">▾</button>
          </div>
          <div id="olxmf-engines-list" class="olxmf-section-list"></div>
        </div>

        <div id="olxmf-favs" class="olxmf-panel-section">
          <div id="olxmf-favs-head" class="olxmf-section-head">
            <b>⭐ Favorite (<span id="olxmf-favcount">0</span>)</b>
            <button id="olxmf-favs-toggle" class="olxmf-section-toggle" title="Arată / ascunde">▸</button>
          </div>
          <div id="olxmf-favs-list" class="olxmf-section-list olxmf-collapsed"></div>
        </div>

        <div id="olxmf-searches" class="olxmf-panel-section">
          <div id="olxmf-searches-head" class="olxmf-section-head">
            <b>🔍 Căutări salvate (<span id="olxmf-searchcount">0</span>)</b>
            <button id="olxmf-searches-toggle" class="olxmf-section-toggle" title="Arată / ascunde">▸</button>
          </div>
          <div id="olxmf-searches-list" class="olxmf-section-list olxmf-collapsed"></div>
          <button id="olxmf-save-search" class="olxmf-section-btn">💾 Salvează căutarea curentă</button>
        </div>

        <div id="olxmf-db" class="olxmf-panel-section">
          <div id="olxmf-db-head" class="olxmf-section-head">
            <b>🗃️ Bază de date (<span id="olxmf-dbcount">0</span>)</b>
            <button id="olxmf-db-toggle" class="olxmf-section-toggle" title="Arată / ascunde">▸</button>
          </div>
          <div id="olxmf-db-list" class="olxmf-section-list olxmf-collapsed"></div>
          <button id="olxmf-db-export" class="olxmf-section-btn">⬇ Exportă datele (JSON)</button>
        </div>

        <details id="olxmf-advanced">
          <summary>⚙ Setări avansate</summary>
          <div class="olxmf-adv-body">
            <div class="olxmf-row olxmf-row-inline">
              <label for="olxmf-rate">Curs € → lei</label>
              <input type="number" id="olxmf-rate" min="1" max="10" step="0.1" value="${settings.euroRate}">
            </div>
            <div class="olxmf-row olxmf-row-tight">
              <div class="olxmf-row-top">
                <label>Pagini extra estimare</label>
                <span class="olxmf-val" id="olxmf-epval">${settings.extraPages}</span>
              </div>
              <input type="range" id="olxmf-extrapages" min="0" max="8" step="1" value="${settings.extraPages}">
              <div class="olxmf-hint">eșantion mai mare = estimare mai stabilă, dar mai lent</div>
            </div>
            <div class="olxmf-toggles">
              <label class="olxmf-toggle-row"><input type="checkbox" id="olxmf-hidejunk" ${settings.hideJunk ? "checked" : ""}> <span>🗑 Ascunde anunțuri gunoi</span></label>
              <label class="olxmf-toggle-row olxmf-sub"><input type="checkbox" id="olxmf-hidedealers" ${settings.hideDealers ? "checked" : ""}> <span>Ascunde și dealerii</span></label>
              <label class="olxmf-toggle-row"><input type="checkbox" id="olxmf-sellerbadge" ${settings.sellerBadge ? "checked" : ""}> <span>🏷 Etichetă dealer / privat</span></label>
              <label class="olxmf-toggle-row"><input type="checkbox" id="olxmf-notify" ${settings.notify ? "checked" : ""}> <span>🔔 Notifică la chilipiruri noi</span></label>
            </div>
          </div>
        </details>
      </div>
    `;
    document.body.appendChild(panel);

    const thumb = panel.querySelector("#olxmf-threshold");
    thumb.addEventListener("input", (e) => {
      settings.threshold = parseInt(e.target.value, 10);
      panel.querySelector("#olxmf-thval").textContent = settings.threshold + "%";
    });
    thumb.addEventListener("change", () => save(scan));

    /* Butoanele de prag. Potențiometrul rămâne, pentru cine vrea exact;
       butoanele sunt pentru cine nu știe ce înseamnă 16% și vrea doar
       "mai strict" sau "mai larg". */
    const sincronPraguri = () => {
      panel.querySelectorAll(".olxmf-preset").forEach((b) => {
        b.classList.toggle("olxmf-active", parseInt(b.dataset.prag, 10) === settings.threshold);
      });
      thumb.value = settings.threshold;
      panel.querySelector("#olxmf-thval").textContent = settings.threshold + "%";
    };
    panel.querySelectorAll(".olxmf-preset").forEach((b) => {
      b.addEventListener("click", () => {
        settings.threshold = parseInt(b.dataset.prag, 10);
        sincronPraguri();
        save(scan);
      });
    });
    thumb.addEventListener("input", sincronPraguri);

    panel.querySelector("#olxmf-rate").addEventListener("change", (e) => {
      const v = parseFloat(e.target.value);
      if (isFinite(v) && v > 0) settings.euroRate = v;
      save(scan);
    });

    const epRange = panel.querySelector("#olxmf-extrapages");
    epRange.addEventListener("input", (e) => {
      panel.querySelector("#olxmf-epval").textContent = e.target.value;
    });
    epRange.addEventListener("change", (e) => {
      settings.extraPages = parseInt(e.target.value, 10);
      extraPoolCache = { baseUrl: null, pool: [], fetchedAt: 0 }; // invalidăm cache-ul vechi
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

    const bindCheck = (id, key) => {
      panel.querySelector(id).addEventListener("change", (e) => {
        settings[key] = e.target.checked;
        save(scan);
      });
    };
    bindCheck("#olxmf-hidejunk", "hideJunk");
    bindCheck("#olxmf-hidedealers", "hideDealers");
    bindCheck("#olxmf-sellerbadge", "sellerBadge");

    const favsList = panel.querySelector("#olxmf-favs-list");
    panel.querySelector("#olxmf-favs-toggle").addEventListener("click", (e) => {
      const hidden = favsList.classList.toggle("olxmf-collapsed");
      e.target.textContent = hidden ? "▸" : "▾";
    });

    const searchesList = panel.querySelector("#olxmf-searches-list");
    panel.querySelector("#olxmf-searches-toggle").addEventListener("click", (e) => {
      const hidden = searchesList.classList.toggle("olxmf-collapsed");
      e.target.textContent = hidden ? "▸" : "▾";
    });
    panel.querySelector("#olxmf-save-search").addEventListener("click", (e) => {
      const name = prompt("Nume pentru această căutare (ex. „Golf diesel sub 5000€”):", document.title.replace(/\s*[-–|]\s*OLX.*$/i, "").trim());
      if (name === null) return; // anulat
      addSavedSearch(name.trim() || "Căutare fără nume");
      flashButton(e.currentTarget, "✓ Salvat");
    });

    const engList = panel.querySelector("#olxmf-engines-list");
    panel.querySelector("#olxmf-engines-toggle").addEventListener("click", (e) => {
      const hidden = engList.classList.toggle("olxmf-collapsed");
      e.target.textContent = hidden ? "▸" : "▾";
    });

    const dbList = panel.querySelector("#olxmf-db-list");
    panel.querySelector("#olxmf-db-toggle").addEventListener("click", (e) => {
      const hidden = dbList.classList.toggle("olxmf-collapsed");
      e.target.textContent = hidden ? "▸" : "▾";
    });
    panel.querySelector("#olxmf-db-export").addEventListener("click", (e) =>
      exportDb(e.currentTarget)
    );

    panel.querySelector("#olxmf-sort").addEventListener("click", sortByDeal);
    panel.querySelector("#olxmf-open").addEventListener("click", (e) => openDeals(e.currentTarget));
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
    if (s.allHidden) {
      box.innerHTML = `🗑 Toate cele ${s.total} anunțuri au fost ascunse de filtre (${s.hidden}).<br>Relaxează opțiunile de mai sus.`;
      return;
    }
    const sampleTag = s.extraPagesUsed
      ? `eșantion ${s.poolSize} anunțuri`
      : s.extraPagesLoading
      ? `<span class="olxmf-loading">se extinde eșantionul…</span>`
      : "";

    // Când aproape niciun anunț n-are și an, și km, fairPrice nu poate
    // compara pe mașini asemănătoare și cade pe mediana globală - aceeași
    // valoare pentru toată lumea. Atunci "sortează după chilipir" devine, în
    // tăcere, "sortează după preț", iar procentele afișate nu înseamnă nimic.
    // Degradarea asta trebuie să se VADĂ, nu să pară că merge.
    const weak = s.total >= 5 && s.withData / s.total < 0.3;
    const weakTag = weak
      ? `<span class="olxmf-tag olxmf-tag-warn">⚠ estimare slabă: doar ${s.withData}/${s.total} cu an și km</span>`
      : "";

    const tags = [
      weakTag,
      sampleTag,
      s.parts ? `🔧 ${s.parts} piese scoase` : "",
      s.engineWarnings ? `<span class="olxmf-tag olxmf-tag-warn">🔧 ${s.engineWarnings} cu motor de verificat</span>` : "",
      s.suspects ? `<span class="olxmf-tag olxmf-tag-warn">⚠ ${s.suspects} suspecte</span>` : "",
      s.hidden ? `${s.hidden} ascunse` : "",
    ].filter(Boolean).map((t) => (t.startsWith("<span") ? t : `<span class="olxmf-tag">${t}</span>`)).join("");

    box.innerHTML = `
      <div class="olxmf-hero">
        <span class="olxmf-hero-num" id="olxmf-deals">${s.deals}</span>
        <span class="olxmf-hero-label">chilipiruri<br>din ${s.total} anunțuri</span>
      </div>
      <div class="olxmf-substats">
        <span>Preț median <b>${fromLei(s.med)}</b></span>
        <span>Cu date complete <b>${s.withData}</b></span>
      </div>
      ${tags ? `<div class="olxmf-tags">${tags}</div>` : ""}
    ` + histogramHTML(s.prices) + gasiteHTML(s.gasite);
  }

  /* Lista de chilipiruri din panou. Fiecare rând spune trei lucruri:
     ce e, cât costă față de piață, și ce se strică la el. Fără al treilea,
     e doar încă o listă de prețuri. */
  function gasiteHTML(gasite) {
    if (!gasite || !gasite.length) return "";
    const randuri = gasite
      .map((g) => {
        const clsDot =
          g.grav === "mare" ? "hi" : g.grav === "medie" ? "mid" : "lo";
        const nota = g.nota
          ? `<div class="olxmf-gasit-nota">
               <span class="olxmf-eng-dot olxmf-eng-dot-${clsDot}"></span>
               <span>${esc(g.nota)}</span>
             </div>`
          : "";
        return `<a class="olxmf-gasit" href="${esc(g.link || "#")}" target="_blank" rel="noopener">
          <div class="olxmf-gasit-sus">
            <span class="olxmf-gasit-titlu">${esc(g.title)}</span>
            <span class="olxmf-gasit-pret olxmf-mono">${esc(g.price)}</span>
          </div>
          <div class="olxmf-gasit-mij">
            <span class="olxmf-gasit-delta olxmf-mono">${esc(g.delta)}</span>
            <span class="olxmf-gasit-meta">${esc(g.meta)}</span>
          </div>
          ${nota}
        </a>`;
      })
      .join("");
    return `<div class="olxmf-gasite-wrap">
      <div class="olxmf-hist-title">Găsite pe pagina asta</div>
      ${randuri}
    </div>`;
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

  // Nodurile adăugate de extensie (badge-uri, stele, panou) nu trebuie să
  // declanșeze o rescanare — altfel am intra într-o buclă scan -> mutație -> scan.
  function isOurNode(node) {
    const el = node.nodeType === 1 ? node : node.parentElement;
    if (!el) return false;
    if (el.id && el.id.startsWith("olxmf-")) return true;
    if (el.closest("#olxmf-panel")) return true;
    return Array.from(el.classList || []).some((c) => c.startsWith("olxmf-"));
  }

  let debounce = null;
  function observe() {
    const target = document.querySelector("main") || document.body;
    new MutationObserver((records) => {
      const relevant = records.some((r) =>
        [...r.addedNodes, ...r.removedNodes].some((n) => !isOurNode(n))
      );
      if (!relevant) return;
      clearTimeout(debounce);
      debounce = setTimeout(scan, 700);
    }).observe(target, { childList: true, subtree: true });
  }

  /* ================= Pornire ================= */

  function init() {
    load(() => loadFavorites(() => loadSavedSearches(() => {
      buildPanel(); renderFavorites(); renderSavedSearches(); renderDbStats(); scan(); observe();
    })));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
