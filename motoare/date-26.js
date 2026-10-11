/* =========================================================
   motoare/date-26.js - BMW: cele vechi și cele două V8
   ---------------------------------------------------------
   M43 și M50/M52 acoperă mașinile de 2.000-6.000 de euro, care se
   caută mult la noi. N62 acoperă mașinile mari și ieftine - un 745i
   se ia cu 4.000 de euro, dar se repară ca unul de 100.000.

   Trei verificări concrete ies din lotul ăsta, și toate se fac fără
   să plătești nimic:

   1. Pe E46 318i, ce motor are se stabilește după LUNA de fabricație:
      înainte de septembrie 2001 e M43, după e N42. Sunt două mașini
      complet diferite ca risc.
   2. Pe M52 fabricat înainte de martie 1998 se cere o probă de
      compresie - stratul Nikasil din cilindri se poate coroda.
   3. Pe N62, fum albastru după ce a stat la ralanti câteva minute
      înseamnă semeringuri de supapă. E cea mai scumpă reparație a
      motorului și se vede în treizeci de secunde.
   ========================================================= */

olxmfRegisterEngine({
  id: "bmw-m43tu",
  nume: "BMW M43TU 1.6 / 1.9 benzină (4 cilindri)",
  verificat: false,
  potrivire: { marci: ["bmw"], combustibil: "benzina", cc: [1550, 1950], ani: [1998, 2002] },
  modele: ["Seria 3 E46 316i/318i (până în septembrie 2001)", "Seria 3 E36", "Seria 5 E39 520i"],
  bun:
    "Motor simplu, fără Valvetronic, fără injecție directă, cu lanț de " +
    "distribuție robust. E net mai liniștit decât N42-ul care i-a luat " +
    "locul: mai puțină putere, dar și mult mai puține lucruri care se " +
    "strică scump. Pe o mașină de 2.500 de euro, asta contează mai " +
    "mult decât cei 25 de cai în plus.",
  probleme: [
    {
      ce: "sistemul de răcire, tot din plastic, cedează de bătrânețe",
      cand: "inevitabil la vârsta asta",
      cost_lei: [700, 2500],
      gravitate: "mare",
      semne:
        "antigel care scade, crăpături fine pe vasul de expansiune, " +
        "temperatură care urcă în trafic",
      intreaba: ["s-au schimbat vasul de expansiune, termostatul și pompa de apă?"],
      nota:
        "Nu e defect, e uzură de vârstă - se întâmplă la TOATE. " +
        "VERIFICARE GRATUITĂ: te uiți cu lanterna de pe telefon la " +
        "vasul de expansiune, după crăpături fine, albicioase. Dacă " +
        "piesele par originale, pune banii deoparte din prima zi. O " +
        "supraîncălzire pe motorul ăsta costă mult mai mult decât " +
        "prevenirea.",
    },
    {
      ce: "ventilația carterului se înfundă",
      cand: "mai ales pe mașinile de oraș și pe frig",
      cost_lei: [400, 1200],
      gravitate: "medie",
      semne: "scurgeri de ulei pe la garnituri, ralanti neregulat",
      intreaba: [],
      nota:
        "Proba gratuită: cu motorul pornit, deșurubezi încet bușonul de " +
        "ulei. Trebuie TRAS spre interior. Dacă îl împinge afară, e " +
        "înfundată.",
    },
    {
      ce: "garniturile pierd ulei (capac culbutori, carcasă filtru)",
      cand: "de la vârstă",
      cost_lei: [400, 1300],
      gravitate: "mica",
      semne: "miros de ulei ars, urme umede pe motor",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "bmw-m50-m52",
  nume: "BMW M50 / M52 benzină aspirat (6 cilindri, generația veche)",
  verificat: false,
  potrivire: { marci: ["bmw"], combustibil: "benzina", cc: [1950, 2800], ani: [1990, 1999] },
  modele: ["Seria 3 E36 (320i/323i/325i/328i)", "Seria 5 E39 timpuriu", "Z3"],
  bun:
    "Printre cele mai durabile motoare făcute de BMW. Peste 300.000 km " +
    "e obișnuit, nu excepție. Sunt simple, se repară oriunde, iar " +
    "piesele sunt ieftine. Pe mașinile astea motorul aproape niciodată " +
    "nu e motivul pentru care ies din circulație - tabla e.",
  probleme: [
    {
      ce: "stratul Nikasil din cilindri se corodează (DOAR M52 fabricat înainte de martie 1998)",
      cand: "de la benzina cu sulf, folosită în anii '90",
      cost_lei: [9000, 18000],
      gravitate: "mare",
      semne:
        "pornire grea la cald, ralanti neregulat, putere pierdută - de " +
        "obicei fără fum și fără zgomote",
      intreaba: [
        "ce cod de motor are și din ce lună e fabricat?",
        "s-a făcut vreodată o probă de compresie?",
      ],
      nota:
        "Asta e verificarea care decide totul pe motorul ăsta. " +
        "M50 are bloc de FONTĂ și nu are problema deloc. M52 are bloc " +
        "de ALUMINIU, iar exemplarele dinainte de martie 1998 pot avea " +
        "cilindrii corodați de la benzina cu sulf din anii '90. " +
        "O probă de compresie la orice service costă puțin și " +
        "răspunde definitiv. Fără ea, pe un M52 din 1996-1997 cumperi " +
        "pe încredere.",
    },
    {
      ce: "sistemul de răcire din plastic se sfărâmă",
      cand: "inevitabil la vârsta asta",
      cost_lei: [700, 2500],
      gravitate: "mare",
      semne:
        "antigel care scade, gâtul radiatorului crăpat, vas de " +
        "expansiune casant, temperatură instabilă",
      intreaba: ["s-a refăcut sistemul de răcire? când?"],
      nota:
        "Pe mașini de peste 25 de ani se schimbă ca set, nu pe bucată. " +
        "Un exemplar la care s-a făcut deja e mult mai valoros decât " +
        "unul cu 30.000 km mai puțini.",
    },
    {
      ce: "garniturile VANOS se întăresc",
      cand: "peste 150.000 km",
      cost_lei: [500, 1800],
      gravitate: "medie",
      semne: "ralanti neregulat, putere pierdută sub 3.000 rpm, zgomot la accelerație",
      intreaba: [],
      nota:
        "Se repară cu un set de garnituri, nu cu un VANOS nou. Merită " +
        "știut înainte să accepți o ofertă de piesă întreagă.",
    },
    {
      ce: "ventilația carterului se înfundă",
      cand: "peste 150.000 km",
      cost_lei: [300, 1000],
      gravitate: "medie",
      semne: "consum de ulei, ralanti instabil, fum albăstrui",
      intreaba: [],
      nota: "Proba bușonului de ulei: trebuie tras spre interior, nu împins afară.",
    },
    {
      ce: "garniturile pierd ulei (capac culbutori, carcasă filtru, baie)",
      cand: "de la vârstă",
      cost_lei: [400, 1600],
      gravitate: "mica",
      semne: "miros de ulei ars de pe galeria de evacuare",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "bmw-n62",
  nume: "BMW N62 4.4 / 4.8 V8 aspirat",
  verificat: false,
  potrivire: { marci: ["bmw"], combustibil: "benzina", cc: [4300, 4850], ani: [2001, 2010] },
  modele: [
    "Seria 7 E65 (745i, 750i)", "Seria 6 E63 (645Ci, 650i)",
    "Seria 5 E60 (545i, 550i)", "X5 E53 4.4i / 4.8is",
  ],
  bun:
    "V8 aspirat, foarte liniștit, cu o livrare de putere pe care nicio " +
    "turbină n-o imită. Mecanic poate trece de 200.000 km. Se găsește " +
    "azi pe mașini mari care costă cât o Dacia nouă - și exact acolo e " +
    "capcana.",
  probleme: [
    {
      ce: "semeringurile de supapă se întăresc și motorul consumă ulei",
      cand: "de la vârstă, pe aproape toate exemplarele trecute de 150.000 km",
      cost_lei: [9000, 20000],
      gravitate: "mare",
      semne:
        "fum ALBASTRU la pornire și, mai ales, după ce mașina a stat la " +
        "ralanti câteva minute; ulei completat des",
      intreaba: ["cât ulei completează între schimburi?"],
      nota:
        "CEA MAI IMPORTANTĂ VERIFICARE, și e gratuită: după proba de " +
        "drum, lași mașina la ralanti 3-5 minute, apoi ambalezi ferm și " +
        "te uiți în spate. Fum albastru = semeringuri. E cea mai " +
        "scumpă reparație a motorului, fiindcă se lucrează la ambele " +
        "chiulase.",
    },
    {
      ce: "conducta de antigel dintre bănci pierde (defect de construcție)",
      cand: "de obicei între 80.000 și 130.000 km",
      cost_lei: [4000, 10000],
      gravitate: "mare",
      semne:
        "antigel care scade fără baltă vizibilă, miros dulceag, urme " +
        "de antigel în față, lângă capacul de distribuție",
      intreaba: ["s-a schimbat conducta de antigel dintre bănci?"],
      nota:
        "Nu e uzură, e o slăbiciune de construcție cunoscută. Conducta " +
        "trece PE SUB galeria de admisie, deci piesa e ieftină și " +
        "manopera e toată factura. Dacă e deja făcută, e un plus mare.",
    },
    {
      ce: "garnitura de sub suportul alternatorului pierde ulei",
      cand: "peste 100.000 km, aproape sigur",
      cost_lei: [2000, 5000],
      gravitate: "medie",
      semne: "ulei pe puntea față, sub motor, în spatele alternatorului",
      intreaba: [],
      nota:
        "Garnitura costă puțin, dar se ajunge la ea greu. Dacă uleiul " +
        "pică pe alternator, se adaugă și el la notă.",
    },
    {
      ce: "garnitura tăvii dintre bănci lasă antigel în V-ul motorului",
      cand: "peste 120.000 km",
      cost_lei: [3500, 8000],
      gravitate: "mare",
      semne: "antigel care scade, umezeală între cei doi chiulasi",
      intreaba: [],
      nota:
        "Verificare gratuită: te uiți ADÂNC între cele două bănci de " +
        "cilindri, nu pe deasupra motorului.",
    },
    {
      ce: "senzorul și motorașul de Valvetronic cedează",
      cand: "oricând peste 120.000 km",
      cost_lei: [1500, 6000],
      gravitate: "medie",
      semne: "ralanti neregulat, putere pierdută, intrare în avarie",
      intreaba: [],
    },
    {
      ce: "garniturile de capac de culbutori pierd ulei pe evacuare",
      cand: "de la vârstă",
      cost_lei: [2500, 5000],
      gravitate: "medie",
      semne: "miros de ulei ars, fum ușor de sub capotă după oprire",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "bmw-5l40e",
  nume: "Cutie automată GM 5L40-E (5 trepte, BMW)",
  verificat: false,
  potrivire: {
    marci: ["bmw"],
    ani: [1999, 2007],
    titluDa: /\bautomat[ăa]?\b|\bsteptronic\b|\btiptronic\b/i,
  },
  modele: ["Seria 3 E46", "Seria 5 E39", "X5 E53", "X3 E83"],
  bun:
    "Cutia automată cu cinci trepte de pe BMW-urile din perioada aia. " +
    "Nu e făcută de ZF, ci de GM, și e sensibil mai puțin robustă decât " +
    "ZF-ul cu care lumea o confundă.",
  probleme: [
    {
      ce: "se uzează dacă uleiul nu s-a schimbat niciodată",
      cand: "peste 150.000 km fără schimb de ulei",
      cost_lei: [4000, 11000],
      gravitate: "mare",
      semne:
        "schimburi dure, patinare între trepte, trepte care dispar, " +
        "ezitare la cuplare",
      intreaba: ["s-a schimbat vreodată uleiul de cutie? la câți km?"],
      nota:
        "S-a spus mult timp că uleiul e \"pe viață\". Nu e. Cutia ține " +
        "mult DACĂ i se schimbă, și se distruge dacă nu. Pe o mașină de " +
        "20 de ani, întrebarea asta valorează mai mult decât " +
        "kilometrajul.",
    },
  ],
});
