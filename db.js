/* =========================================================
   db.js - baza de date locala cu anunturi (IndexedDB)
   ---------------------------------------------------------
   Se incarca in service worker (background.js), NU in pagina.

   De ce in service worker si nu in content script:
   - IndexedDB dintr-un content script traieste pe originea paginii,
     iar "https://www.olx.ro" si "https://olx.ro" sunt origini DIFERITE.
     Am avea doua baze separate, fara sa ne dam seama.
   - Aici e una singura, pe originea extensiei, si e accesibila si din
     fundal - de care avem nevoie mai tarziu pentru analiza automata.

   Ce tine:
   - listings      un rand per anunt, cheia = id-ul OLX din URL
   - priceHistory  un rand de fiecare data cand se schimba pretul

   Ce NU face: nu analizeaza nimic, nu da note. Doar aduna.
   ========================================================= */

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
