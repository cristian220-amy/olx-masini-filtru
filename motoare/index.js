/* =========================================================
   motoare/index.js - ce se strică la motorul din anunț
   ---------------------------------------------------------
   Asta e partea care nu se copiază. Scorul de preț îl poate face
   oricine are date, iar Autovit îl are deja. Dar "motorul ăsta are
   lanțul de distribuție în spate, costă ~8.000 lei, întreabă-l de
   factură" e cunoaștere, nu date.

   Și e singurul lucru pentru care omul chiar scoate banii: nimeni nu
   plătește ca să afle că o mașină e ieftină. Plătește ca să nu piardă
   8.000 de lei.

   TOATĂ extensia cere datele prin getEngineInfo(). Azi funcția citește
   din motoare/date.js, care e împachetat cu extensia - deci oricine o
   dezarhivează îl poate copia. Când vom vrea baza pe server, se schimbă
   doar funcția asta.

   "verificat: false" = l-am scris din ce știu, dar nimeni nu s-a uitat
   peste. Detaliile care sună credibil și sunt greșite sunt cele
   periculoase, tocmai fiindcă par sigure.
   ========================================================= */

var OLXMF_ENGINES = [];

function olxmfRegisterEngine(def) {
  OLXMF_ENGINES.push(def);
}

function olxmfNormBrand(s) {
  return String(s || "").toLowerCase().replace(/[^a-z]/g, "");
}

function olxmfNormFuel(s) {
  const t = String(s || "").toLowerCase();
  if (/diesel|motorin/.test(t)) return "diesel";
  if (/benzin|petrol|gasolin/.test(t)) return "benzina";
  return null;
}

/**
 * Ce știm despre motorul unui anunț.
 *
 * @param {Object} car { brand, fuel, engineCc, enginePower, year }
 * @returns {Array} potriviri, cea mai sigură întâi
 *
 * Reguli:
 * - marca și combustibilul TREBUIE să se potrivească (dacă le știm)
 * - restul doar restrâng: o valoare pe care n-o știm nu respinge nimic,
 *   doar scade încrederea. Altfel n-am arăta niciodată nimic, fiindcă
 *   pagina de căutare OLX nu dă capacitatea motorului.
 *
 * Întoarce o listă, nu un singur rezultat: în anii de tranziție două
 * generații de motor chiar se suprapun. Mai bine arătăm ambele cu
 * "verifică" decât să alegem noi greșit și omul să creadă că e sigur.
 */
function getEngineInfo(car) {
  if (!car) return [];
  const brand = olxmfNormBrand(car.brand);
  const fuel = olxmfNormFuel(car.fuel);
  const cc = car.engineCc != null ? Number(car.engineCc) : null;
  const cp = car.enginePower != null ? Number(car.enginePower) : null;
  const year = car.year != null ? Number(car.year) : null;

  if (!brand) return []; // fără marcă nu ghicim nimic

  const hits = [];
  for (const e of OLXMF_ENGINES) {
    const m = e.potrivire || {};

    if (m.marci && m.marci.indexOf(brand) === -1) continue;

    // Combustibilul e OBLIGATORIU, nu opțional. Fără el, un "Seat Leon 2011"
    // se potrivea deodată cu motoarele pe benzină ȘI cu cele pe diesel, și
    // primea patru avertizări despre probleme care n-au nicio legătură între
    // ele. Mai bine tăcem decât să speriem omul cu problema altui motor.
    if (m.combustibil && (!fuel || m.combustibil !== fuel)) continue;

    // Ce știm și nu se potrivește => respinge. Ce nu știm => trecem mai
    // departe, dar cu încredere mai mică.
    let known = 0;
    if (m.cc) {
      if (cc != null) {
        if (cc < m.cc[0] || cc > m.cc[1]) continue;
        known += 2;
      }
    }
    if (m.ani) {
      if (year != null) {
        if (year < m.ani[0] || year > m.ani[1]) continue;
        known += 2;
      } else {
        continue; // anul e singurul criteriu care chiar separă generațiile
      }
    }
    if (m.cp && cp != null) {
      if (cp < m.cp[0] || cp > m.cp[1]) continue;
      known += 1;
    }
    if (fuel) known += 1;

    hits.push({ ...e, incredere: known });
  }

  return hits.sort((a, b) => b.incredere - a.incredere);
}

const OLXMF_GRAV = { mare: 3, medie: 2, mica: 1 };

/** Cea mai gravă problemă dintr-o listă de motoare, pentru badge-ul de pe card. */
function olxmfWorstProblem(engines) {
  let worst = null;
  for (const e of engines) {
    for (const p of e.probleme || []) {
      if (!worst || (OLXMF_GRAV[p.gravitate] || 0) > (OLXMF_GRAV[worst.gravitate] || 0)) {
        worst = p;
      }
    }
  }
  return worst;
}

/** Ce-l întrebi pe vânzător. Partea cea mai folositoare din tot fișierul. */
function olxmfQuestions(engines) {
  const out = [];
  for (const e of engines) {
    for (const p of e.probleme || []) {
      for (const q of p.intreaba || []) {
        if (out.indexOf(q) === -1) out.push(q);
      }
    }
  }
  return out;
}

/* ---------- Motorul din titlu ----------
   Pagina de căutare OLX nu dă capacitatea și combustibilul - le-am
   verificat pe HTML salvat, cuvântul "Diesel" apare de zero ori. Dar
   titlurile le conțin foarte des: "Seat Leon 1.6 TDI", "BMW 320d",
   "Golf 1.4 TSI".

   E o euristică, nu o certitudine, și asta e în regulă: dacă nu găsim
   nimic, pur și simplu nu arătăm nicio avertizare. Mai bine tăcem decât
   să speriem omul degeaba. */

const FUEL_SUFFIX = {
  diesel: /\b(tdi|tdci|hdi|dci|cdti|crdi|jtd|jtdm|d4d|bluehdi|blue ?hdi|dti|multijet|diesel|motorina)\b/i,
  benzina: /\b(tsi|tfsi|fsi|mpi|vti|thp|gdi|vvt|benzina|benzin[ăa])\b/i,
};

function olxmfEngineFromTitle(title) {
  const t = String(title || "");
  let cc = null;
  let fuel = null;

  if (FUEL_SUFFIX.diesel.test(t)) fuel = "diesel";
  else if (FUEL_SUFFIX.benzina.test(t)) fuel = "benzina";

  // "1.6", "2,0" - luăm prima capacitate plauzibilă (0.6 - 6.5 litri)
  const m = t.match(/\b([0-6])[.,]([0-9])\b/);
  if (m) {
    const litri = parseFloat(m[1] + "." + m[2]);
    if (litri >= 0.6 && litri <= 6.5) cc = Math.round(litri * 1000);
  }

  // Nomenclatura germană: 320d, 520d, 118d, 220 CDI. Cifra nu mai indică
  // de mult capacitatea reală, așa că luăm doar combustibilul.
  if (!fuel && /\b[1-8]\d{2}\s?d\b/i.test(t)) fuel = "diesel";
  if (!fuel && /\bcdi\b/i.test(t)) fuel = "diesel";

  return { engineCc: cc, fuel };
}
