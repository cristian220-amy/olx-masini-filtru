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

/* Două straturi, nu unul.

   Un motor apare în multe mașini: EA211 e în Golf, Octavia, Leon și A3,
   iar cutia DQ200 vine cu toate. Dacă am ține totul într-un singur fișier
   per mașină, am rescrie secțiunea DQ200 de patruzeci de ori și, când
   aflăm ceva nou despre ea, ar trebui corectată în patruzeci de locuri.

   Dar unele defecte chiar sunt ale mașinii, nu ale motorului: condensul
   din stopuri la Leon Mk3 n-are nicio legătură cu EA211.

   Deci: MOTOR (comun) + MODEL-GENERAȚIE (specific), combinate la afișare.
   Asta e diferența dintre 45 de fișiere și 150. */

var OLXMF_ENGINES = [];
var OLXMF_MODELS = [];

function olxmfRegisterEngine(def) {
  OLXMF_ENGINES.push(def);
}

function olxmfRegisterModel(def) {
  OLXMF_MODELS.push(def);
}

function olxmfNormBrand(s) {
  return String(s || "").toLowerCase().replace(/[^a-z]/g, "");
}

function olxmfNormFuel(s) {
  const t = String(s || "").toLowerCase();
  if (/diesel|motorin/.test(t)) return "diesel";
  // GPL-ul nu e un al treilea combustibil, ci un al doilea rezervor: blocul
  // e tot cel pe benzină. Un Duster ECO-G are exact motorul H4Dt de pe
  // varianta pe benzină, plus instalația. Deci îl normalizăm la "benzina"
  // și ținem GPL-ul separat, în olxmfIsGpl.
  // "Hibrid" la OLX inseamna aproape intotdeauna hibrid pe benzina - blocul
  // e tot unul pe benzina, cu un motor electric langa. Fara randul asta,
  // orice hibrid ramanea fara combustibil, deci fara niciun motor.
  if (/benzin|petrol|gasolin|gpl|lpg|eco-?g|hibrid|hybrid/.test(t)) return "benzina";
  return null;
}

/* Cutia vine din doua locuri cu formate diferite: din titlu ("DSG", "automat")
   sau din dropdown-ul OLX ("Automată", "Manuală"). Potrivirea se face pe
   valori scurte, deci le aducem pe amandoua la aceeasi forma. Fara asta,
   un anunt cu "Automată" de la OLX nu se potrivea cu nicio cutie. */
function olxmfNormCutie(s) {
  const t = String(s || "").toLowerCase();
  if (/dsg|s[- ]?tronic|dct|dublu ?ambreiaj|powershift/.test(t)) return "dsg";
  if (/automat/.test(t)) return "automata";
  if (/manual/.test(t)) return "manuala";
  return null;
}

/* Instalația de GPL aduce defecte proprii - vaporizator, injectoare de gaz,
   rezervor - pe care un motor pe benzină curat nu le are. Le ținem pe un
   motor separat, dar avem nevoie să știm care anunț e pe GPL. */
function olxmfIsGpl(s) {
  return /\b(gpl|lpg|eco-?g|ecog|bi-?fuel)\b/i.test(String(s || ""));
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
  // Uneori nu știm capacitatea, dar știm o limită de sus: "116d" poate fi
  // 1.5, 1.6 sau 2.0, însă sigur nu 3.0. Fără asta, un plafon necunoscut
  // lăsa să treacă motoare de altă clasă.
  const ccMax = car.engineCcMax != null ? Number(car.engineCcMax) : null;
  // Perechea lui: "35 TFSI" nu ne spune exact cât are, dar ne spune sigur
  // că NU e un 1.0 sau un 1.2. Fără o limită de jos, orice siglă Audi fără
  // litri în titlu lua motorul cel mai mic din gamă.
  const ccMin = car.engineCcMin != null ? Number(car.engineCcMin) : null;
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

    // GPL: instalația schimbă ce se strică, nu doar ce bagi în rezervor.
    // Pe un ECO-G turbina se uzează mai repede și apar injectoarele de gaz;
    // pe varianta curat pe benzină, nimic din toate astea. Deci separăm
    // strict în ambele sensuri - altfel omul care cumpără pe benzină
    // primește avertizări despre un vaporizator pe care nu-l are.
    if (m.gpl === true && !car.gpl) continue;
    if (m.gpl === false && car.gpl) continue;

    // Uneori singurul lucru care separă două motoare e sigla din titlu.
    // Dacia 1.0 SCe și 1.0 TCe au aceeași capacitate, același an și același
    // combustibil - dar unul e aspirat și celălalt turbo. Fără asta, omul
    // care se uită la un SCe primea avertizări despre o turbină pe care
    // mașina lui n-o are.
    const titlu = String(car.titlu || "");
    if (m.titluNu && m.titluNu.test(titlu)) continue;
    if (m.titluDa && !m.titluDa.test(titlu)) continue;

    // Ce știm și nu se potrivește => respinge. Ce nu știm => trecem mai
    // departe, dar cu încredere mai mică.
    let known = 0;
    // Criteriile de mai sus au respins deja ce nu se potrivea; aici doar
    // creștem încrederea pentru cele pe care le-am putut chiar verifica.
    if (m.gpl != null) known += 2;
    if (m.titluDa) known += 2;
    if (m.cc) {
      if (ccMax != null && m.cc[0] > ccMax) continue;
      if (ccMin != null && m.cc[1] < ccMin) continue;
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
    // Cutia: la fel ca motorul, dacă o cere și n-o știm, nu presupunem.
    // O avertizare despre DSG pe o mașină cu manuală e pur și simplu greșită.
    if (m.cutie) {
      if (olxmfNormCutie(car.cutie) !== m.cutie) continue;
      known += 2;
    }
    if (fuel) known += 1;

    hits.push({ ...e, incredere: known });
  }

  return hits.sort((a, b) => b.incredere - a.incredere);
}

/**
 * Ce știm despre MAȘINA din anunț (model + generație), separat de motor.
 * Aici stau defectele care țin de mașină, nu de motor: condens în stopuri,
 * rugină, electronică, rechemări.
 */
function getModelInfo(car) {
  if (!car) return [];
  const brand = olxmfNormBrand(car.brand);
  const model = String(car.model || "").toLowerCase();
  const year = car.year != null ? Number(car.year) : null;
  if (!brand || !model || year == null) return [];

  // Uneori două mașini complet diferite poartă același nume de model.
  // "Seria 2" e și coupé cu tracțiune spate, și monovolum cu tracțiune
  // față - n-au nimic în comun în afară de siglă. Aceleași reguli de
  // titlu ca la motoare rezolvă și asta.
  const titlu = String(car.titlu || "");
  return OLXMF_MODELS.filter((m) => {
    const p = m.potrivire || {};
    if (p.marca && olxmfNormBrand(p.marca) !== brand) return false;
    if (p.model && model.indexOf(String(p.model).toLowerCase()) === -1) return false;
    if (p.ani && (year < p.ani[0] || year > p.ani[1])) return false;
    if (p.titluNu && p.titluNu.test(titlu)) return false;
    if (p.titluDa && !p.titluDa.test(titlu)) return false;
    return true;
  });
}

/**
 * Raportul complet pentru un anunț: motorul plus mașina, la un loc.
 * Asta e funcția pe care o cheamă restul extensiei; dacă mutăm vreodată
 * baza pe server, se schimbă doar aici.
 */
function getCarReport(car) {
  const motoare = getEngineInfo(car);
  const modele = getModelInfo(car);
  const probleme = [];

  for (const e of motoare) {
    for (const p of e.probleme || []) probleme.push({ ...p, sursa: e.nume, tip: "motor" });
  }
  for (const m of modele) {
    for (const p of m.probleme || []) probleme.push({ ...p, sursa: m.nume, tip: "model" });
  }

  const gr = { mare: 3, medie: 2, mica: 1 };
  probleme.sort((a, b) => (gr[b.gravitate] || 0) - (gr[a.gravitate] || 0));

  const model = modele[0] || null;
  return {
    motoare,
    modele,
    probleme,
    // Verdictul și checklistul sunt ale mașinii, nu ale motorului.
    verdict: model ? model.verdict || null : null,
    ce_conteaza: model ? model.ce_conteaza || null : null,
    checklist: model ? model.checklist || [] : [],
    rechemari: model ? model.rechemari || [] : [],
    rezumat: model ? model.rezumat || null : null,
    intretinere: model ? model.intretinere || null : null,
    /* De unde știm motorizarea contează la fel de mult ca ce știm.
       "olx" = din parametrii anunțului, aleși de vânzător din dropdown.
       "titlu" = citită din cum a scris el titlul, deci o deducție.
       Omul are dreptul să vadă diferența, fiindcă în al doilea caz putem
       nimeri motorul greșit fără să greșim nimic altceva. */
    sursaSpec: car && car.sursaSpec === "olx" ? "olx" : "titlu",
    // "verificat" doar dacă TOT ce am folosit a fost verificat de un om
    verificat:
      motoare.concat(modele).length > 0 &&
      motoare.concat(modele).every((x) => x.verificat === true),
  };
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
  // TCe și SCe lipseau, și asta însemna că exact Dacia și Renault - cele mai
  // căutate mărci de pe OLX România - nu primeau niciun combustibil, deci nu
  // se potrivea niciun motor. Un "Dacia Duster 1.0 TCe" trecea complet pe
  // lângă noi. La fel EcoBoost la Ford și PureTech la Peugeot/Citroen.
  benzina:
    // "16V" și "8V" sunt singurul indiciu de pe multe anunțuri vechi: un
    // "Golf 4 1.4 16V" nu conține niciun alt cuvânt care să spună benzină.
    // Diesel-ul se testează primul, deci un "1.9 TDI 16V" rămâne diesel.
    //
    // La fel pentru "1.8T" și "2.0T": litera T singură, lipită de
    // capacitate, e notația clasică a turbo-benzinelor VAG de dinainte de
    // TFSI. Fără ea, un "Golf 4 GTI 1.8T" nu primea niciun motor. E sigur
    // tocmai fiindcă TDI, TDCi și dCi sunt prinse primele, ca diesel.
    // "VR6" și "R32" sunt siglele unor motoare care apar des pe OLX și nu
    // conțin niciun alt cuvânt care să spună benzină. V6 și V8 sunt sigure
    // fiindcă diesel-ul se testează primul: un "3.0 V6 TDI" rămâne diesel.
    /\b(tsi|tfsi|fsi|mpi|vti|thp|gdi|vvt|tce|sce|ecoboost|eco ?boost|puretech|pure ?tech|dig-?t|16 ?v|8 ?v|vr6|r32|v[68]|\d[.,]\d\s?t|benzina|benzin[ăa])\b/i,
};

function olxmfEngineFromTitle(title) {
  const t = String(title || "");
  let cc = null;
  let ccMax = null;
  let ccMin = null;
  let fuel = null;

  if (FUEL_SUFFIX.diesel.test(t)) fuel = "diesel";
  else if (FUEL_SUFFIX.benzina.test(t)) fuel = "benzina";

  // GPL-ul e scris în titlu mult mai des decât combustibilul de bază, fiindcă
  // e argumentul de vânzare. "Dacia Duster GPL" ne spune, indirect, și că e
  // pe benzină - nu există Duster diesel cu instalație de gaz.
  const gpl = olxmfIsGpl(t);
  if (gpl && !fuel) fuel = "benzina";

  // "1.6", "2,0" - luăm prima capacitate plauzibilă (0.6 - 6.5 litri)
  // Fără \b la final, altfel "1.8T" nu se citea deloc: după "8" vine "T",
  // deci nu există graniță de cuvânt. Iar capacitatea necitită însemna că
  // un 1.8T se potrivea și cu motorul de 1.4, fiindcă nimic nu-l respingea.
  // Lookahead-ul ține la distanță prețurile scrise "1.800".
  const m = t.match(/\b([0-6])[.,]([0-9])(?![0-9])/);
  if (m) {
    const litri = parseFloat(m[1] + "." + m[2]);
    if (litri >= 0.6 && litri <= 6.5) cc = Math.round(litri * 1000);
  }

  // Nomenclatura germană: 320d, 520d, 118d, 220 CDI. Cifra nu mai indică
  // de mult capacitatea reală, așa că luăm doar combustibilul.
  // "m?" fiindcă M135i și M235i au litera lipită de cifre, iar granița de
  // cuvânt cădea exact acolo: fără ea, un M135i nu primea nimic.
  if (!fuel && /\bm?[1-8]\d{2}\s?d\b/i.test(t)) fuel = "diesel";
  if (!fuel && /\bcdi\b/i.test(t)) fuel = "diesel";
  // "E220d", "C250d", "GLC220d" - forma moderna Mercedes. Regula de mai
  // sus cere granita de cuvant inaintea cifrelor, dar acolo cifra vine
  // lipita de litera clasei, deci nu se aplica niciodata.
  if (!fuel && /\b[a-z]{1,3}\s?\d{3}\s?d\b/i.test(t)) fuel = "diesel";

  // SUV-urile BMW folosesc DOUĂ cifre, nu trei: xDrive20d, sDrive18d,
  // xDrive30d. Regula de mai sus cere trei cifre, deci absolut niciun X1,
  // X3 sau X5 nu primea combustibil - adică nici măcar un motor. Plus
  // forma veche, "X5 3.0d", care scrie capacitatea în litri.
  if (!fuel && /\b[sx]\s?drive\s?\d{2}\s?d\b/i.test(t)) fuel = "diesel";
  if (!fuel && /\b[0-6][.,][0-9]\s?d\b/i.test(t)) fuel = "diesel";
  // Perechea ei la benzina: "X5 3.0i", "Z4 2.5i", "X5 4.4i". BMW scria asa
  // pe masinile vechi, cu litrii in loc de trei cifre. Regula de mai jos
  // cere TREI cifre, deci forma asta nu intra pe ea si masinile ramaneau
  // fara combustibil - adica fara niciun motor.
  if (!fuel && /\b[0-6][.,][0-9]\s?i\b/i.test(t)) fuel = "benzina";
  if (!fuel && /\b[sx]\s?drive\s?\d{2}\s?i\b/i.test(t)) fuel = "benzina";
  // "M50i", "M60i" - siglele de V8 ale modelelor mari. Tot două cifre.
  if (!fuel && /\bm\d{2}\s?i\b/i.test(t)) fuel = "benzina";
  // Hibrizii plug-in - "45e", "30e", "40e" - au ÎNTOTDEAUNA și un motor
  // pe benzină. Litera e nu înseamnă electric pur la BMW, ci hibrid.
  if (!fuel && /drive\s?\d{2}\s?e\b|\b[1-8]?\d{2}\s?e\b/i.test(t)) fuel = "benzina";
  // Perechea lui: "i" de la benzină. Lipsea, deci un "BMW 120i" sau un
  // "318i" nu primea niciun combustibil și, prin urmare, niciun motor -
  // exact mașinile de început, cumpărate de cei care au nevoie cel mai
  // mult de avertizări. Diesel-ul se testează primul, deci "320d" e în
  // siguranță.
  if (!fuel && /\bm?[1-8]\d{2}\s?i\b/i.test(t)) fuel = "benzina";
  // M2 și M4 n-au nicio cifră de cilindree în nume, dar sunt amândouă
  // 3.0 pe benzină. Fără cazul ăsta, un M2 nu primea absolut nimic.
  const mCoupe = /\bm\s?[24]\b/i.test(t) && !/\bm\s?[24]\d/i.test(t);
  if (!fuel && mCoupe) fuel = "benzina";

  // Mercedes nu scrie NIMIC la benzina: C180, E200, A180, ML350. Diesel-ul
  // are intotdeauna "CDI", "d" sau "BlueTEC". Deci lipsa lor e ea insasi
  // informatia. Fara regula asta, toate Mercedes-urile pe benzina ramaneau
  // fara combustibil - adica fara niciun motor.
  // Tiparul cere o litera de clasa urmata de TREI cifre, forma pe care n-o
  // foloseste nicio alta marca din catalog: BMW scrie "320i", Audi "A4".
  if (
    !fuel &&
    /\b(a|b|c|e|s|g|v|r|cla|cls|clk|slk|slc|sl|gla|glb|glc|gle|glk|gls|ml)\s?\d{3}\b/i.test(t) &&
    !/\bcdi\b|\bbluetec\b|\d{3}\s?d\b/i.test(t)
  ) {
    fuel = "benzina";
  }

  // Cifra nu mai dă capacitatea exactă de mult, dar încă spune CLASA - și
  // asta e destul ca să separe patru cilindri de șase. Fără ea, un 530d
  // primea cinci motoare deodată, dintre care patru greșite: capacitatea
  // necunoscută nu respingea nimic.
  if (cc == null && mCoupe) cc = 3000;
  if (cc == null) {
    // Hibrizii plug-in au propria numerotare, care nu urmează nici regula
    // de la diesel, nici pe cea de la benzină: 45e e de 3.0, iar 330e și
    // 530e sunt de 2.0. Fără regula asta, un X5 45e primea trei motoare
    // deodată - de 1.5, de 2.0 și de 4.4 - toate greșite.
    const phev =
      t.match(/drive\s?(\d{2})\s?e\b/i) || t.match(/\b[1-8]?(\d{2})\s?e\b/i);
    if (phev) cc = parseInt(phev[1], 10) >= 45 ? 3000 : 2000;

    // Audi modern numerotează diesel-ul după putere, nu după litri, dar
    // regula e curată: 30, 35 și 40 TDI sunt de 2.0 cu patru cilindri,
    // iar 45, 50 și 55 TDI sunt V6 de 3.0. Fără asta, un Q7 50 TDI
    // primea și motorul de 2.0, care n-are nicio legătură cu el.
    // (La benzină NU merge: 45 TFSI e tot de 2.0, deci acolo tăcem.)
    const audiTdi = t.match(/\b(\d{2})\s?tdi\b/i);
    if (audiTdi) {
      const n = parseInt(audiTdi[1], 10);
      if (n >= 45) cc = 3000;
      else if (n >= 25) cc = 2000;
    }

    // Aceeași numerotare, la benzină. Aici e mai încurcată decât la diesel,
    // fiindcă 35 TFSI e 1.5 pe A3 și Q2, dar 2.0 pe A4 și A5 - deci acolo
    // nu ghicim capacitatea, ci doar o încadrăm între două limite. Fără
    // regula asta, orice "A6 45 TFSI" primea motorul de 1.0-1.4, adică
    // exact motorul de Polo pe o mașină de executiv.
    // "55 TFSI e" e hibridul plug-in, care e de 2.0, nu V6 - de aia îl
    // scoatem din calcul.
    // Hibridul plug-in are propria numerotare: 60 TFSI e e V6 de 3.0,
    // dar 50 si 55 TFSI e sunt de 2.0. Deci nu merge pe aceeasi regula
    // ca restul siglelor de benzina si se trateaza separat.
    // Mercedes numeroteaza diesel-ul dupa clasa de cilindree, si aici
    // chiar e destul de curat: 200-260 e motorul de 2.1-2.2, iar 280-350
    // e cel de 3.0-3.2. Vito foloseste trei cifre mici (109, 111, 115),
    // toate pe acelasi 2.2.
    // NU fixam o cilindree exacta, ci doar limitele: E320 CDI a fost si
    // 3.0 (OM642), si 3.2 (OM648), iar o valoare exacta ar fi taiat unul
    // dintre ele. Fara regula asta, un C 220 CDI primea si motorul de
    // 3.0 V6, iar un ML 320 CDI primea si pe cel de 2.1.
    // ATENTIE la cum e scris tiparul: prima versiune accepta orice trei
    // cifre urmate de "d", si atunci a prins si "320d", si "530d" - adica
    // BMW-uri. Un 320d primea limita de 2.9-3.3 litri si ramanea FARA
    // niciun motor, iar un 530d pierdea B57. Deci ne legam de ceva ce
    // BMW nu scrie niciodata: fie "CDI", fie o litera de clasa Mercedes
    // lipita de cifre. "BMW 320d" nu are nici una, nici alta.
    // Cele doua nomenclaturi diesel ale lui Mercedes NU inseamna acelasi
    // lucru, si asta e usor de ratat:
    //
    // "CDI" e cea veche si chiar urmareste litrii. 220 CDI = 2.2,
    // 320 CDI = 3.0 sau 3.2.
    //
    // "d" la final e cea noua si urmareste PUTEREA. Un C 300 d si un
    // E 300 d au motor de 2.0, nu de 3.0. Daca le-am trata la fel, un
    // C 300 d ar primi limita de 2.9-3.3 litri si ar ramane fara niciun
    // motor. Acolo singura concluzie sigura e numarul de cilindri: pana
    // la 300 sunt patru, de la 350 in sus sase.
    //
    // Tiparul de "CDI" n-are granita la inceput, fiindca in "E320 CDI"
    // cifrele sunt lipite de litera clasei. Cel cu "d" o are, si cere o
    // litera de clasa Mercedes, altfel ar prinde "320d" de la BMW.
    const mbCdi = t.match(/(?:^|[^0-9])(\d{3})\s?cdi\b/i);
    const mbD = t.match(
      /\b(?:a|b|c|e|s|g|v|r|cla|cls|clk|slk|slc|sl|gla|glb|glc|gle|glk|gls|ml|vito|viano)\s?(\d{3})\s?d\b/i
    );
    if (mbCdi) {
      const nD = parseInt(mbCdi[1], 10);
      if (nD <= 260) ccMax = 2300;
      else if (nD >= 280 && nD <= 350) { ccMin = 2900; ccMax = 3300; }
      else if (nD >= 400) ccMin = 3900;
    } else if (mbD) {
      const nD = parseInt(mbD[1], 10);
      if (nD <= 300) ccMax = 2300;
      else if (nD >= 350) ccMin = 2900;
    }

    const audiPhev = t.match(/\b(\d{2})\s?tfsi\s?e\b/i);
    if (audiPhev) cc = parseInt(audiPhev[1], 10) >= 60 ? 3000 : 2000;

    const audiTfsi = !audiPhev && t.match(/\b(\d{2})\s?tfsi\b/i);
    if (audiTfsi) {
      const n = parseInt(audiTfsi[1], 10);
      if (n >= 60) cc = 4000; // V8
      else if (n >= 50) cc = 3000; // V6
      else if (n >= 40) cc = 2000;
      else if (n >= 35) {
        ccMin = 1450; // 1.5 sau 2.0, dar niciodată 1.0-1.4
        ccMax = 2010;
      } else ccMax = 1440; // 25 și 30 TFSI: 1.0 sau 1.4, niciodată 1.5
    }

    // Regula BMW nu se aplica daca am recunoscut deja o sigla Mercedes.
    // Altfel "GLE 400 d" ajunge aici, iar tiparul BMW citeste ultimele
    // doua cifre ca fiind "00" - deci pune un plafon de 2 litri pe un
    // motor de 2.9, si masina ramane fara niciun motor. Acelasi lucru
    // se intampla la orice sigla Mercedes care se termina in doua zerouri.
    const bmw = mbCdi || mbD ? null :
      t.match(/\bm?[1-8](\d{2})\s?([di])\b/i) ||
      t.match(/\b[sx]\s?drive\s?(\d{2})\s?([di])\b/i) ||
      t.match(/\bm(\d{2})\s?([di])\b/i);
    if (bmw) {
      const n = parseInt(bmw[1], 10);
      const diesel = bmw[2].toLowerCase() === "d";
      if (diesel) {
        // 116d și 118d chiar pot fi 1.5, 1.6 sau 2.0 - acolo nu ghicim
        // capacitatea, dar știm sigur că NU sunt de 3.0. Fără plafonul
        // ăsta, un 116d primea motorul de șase cilindri din 330d.
        if (n >= 25) cc = 3000;
        else if (n >= 20) cc = 2000;
        else ccMax = 2010;
      } else {
        // La BENZINĂ, cifra a încetat complet să mai însemne capacitate:
        // 118i e 1.5, 125i e 3.0, iar 330i e 2.0 azi dar era 3.0 pe E90.
        // Deci nu ghicim nimic din ea - lăsăm anul și sigla din titlu să
        // facă treaba. Singurele excepții sigure sunt sus: 35i și 40i
        // sunt 3.0 cu șase cilindri, iar de la 45i în sus e V8 de 4.4.
        // ("45e" nu intră aici: se termină în e, nu în i - și e un
        // hibrid cu motorul de 3.0.)
        if (n >= 45) cc = 4400;
        else if (n >= 35) cc = 3000;
        // 16i, 18i, 20i nu au fost niciodată șase cilindri. Fără plafonul
        // ăsta, un Z4 sDrive20i primea și N52, și N53 - motoare de 3.0.
        else if (n <= 20) ccMax = 2010;
      }
    }
  }

  // Cutia nu e motor, dar se strică la fel de scump și oamenii o scriu în
  // titlu mai des decât motorizarea ("DSG", "DSG7", "S-tronic", "automat").
  let cutie = null;
  if (/\b(dsg|s[- ]?tronic)\b/i.test(t)) cutie = "dsg";
  else if (/\bautomat[ăa]?\b/i.test(t)) cutie = "automata";
  else if (/\bmanual[ăa]?\b/i.test(t)) cutie = "manuala";

  return { engineCc: cc, engineCcMax: ccMax, engineCcMin: ccMin, fuel, cutie, gpl };
}
