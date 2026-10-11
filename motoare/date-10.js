/* =========================================================
   motoare/date-10.js - benzinele VAG de performanță + cutiile DSG ude
   ---------------------------------------------------------
   Lotul ăsta vine din paginile de Octavia RS, dar aproape nimic din el
   nu e despre Skoda. 1.8T e sub capota la Golf 4 GTI, A4 B6, Leon 1,
   TT, Passat B5. EA888 Gen 3 e în Golf 7 GTI, Leon Cupra, A3, Tiguan.
   Iar cutiile DQ250 și DQ381 vin cu jumătate din gama VAG.

   Aveam deja EA888 generațiile 1-2. Gen 3 lipsea complet, deși e fix
   motorul de pe mașinile de 2013-2020 - adică exact intervalul în care
   se cumpără acum.
   ========================================================= */

olxmfRegisterEngine({
  id: "vag-18t-ea113",
  nume: "VAG 1.8T 20V (EA113)",
  verificat: false,
  potrivire: {
    marci: VAG,
    combustibil: "benzina",
    cc: [1750, 1810],
    ani: [1996, 2007],
    titluDa: /\b1[.,]8\s?t\b|\b1[.,]8\s?turbo\b|\b20\s?v\s?t\b/i,
  },
  modele: ["Golf 4 GTI", "Octavia 1 RS", "Leon 1 Cupra", "A3 8L", "A4 B5/B6", "TT 8N", "Passat B5"],
  bun:
    "Motor dovedit, cu piese ieftine și o comunitate uriașă care îl " +
    "cunoaște - trece de 250.000 km dacă uleiul s-a schimbat cum trebuie. " +
    "La vârsta lui, riscul nu vine din construcție, ci din cum a fost " +
    "întreținut. Un exemplar cu acte e o mașină bună; unul fără e loterie.",
  probleme: [
    {
      ce: "nămol de ulei care înfundă sorbul și omoară turbina",
      cand: "oricând, dacă s-a folosit ulei greșit sau intervale prea lungi",
      cost_lei: [1200, 5000],
      gravitate: "mare",
      semne:
        "scoate bușonul de ulei și uită-te pe dedesubt: depunere maro, " +
        "groasă, ca un nămol. Aia înseamnă că tot circuitul e la fel",
      intreaba: [
        "cu ce ulei s-a făcut schimbul și la câți km?",
        "ai facturile de la revizii?",
      ],
      nota:
        "Cel mai important defect al motorului, și e complet prevenibil. " +
        "Nămolul blochează sorbul pompei, turbina rămâne fără ulei și se " +
        "duce. Verificarea durează 10 secunde și e cea mai bună de pe " +
        "mașina asta.",
    },
    {
      ce: "curea de distribuție, la 120.000 km sau 5 ani",
      cand: "la fiecare 120.000 km sau 5 ani, care vine prima",
      cost_lei: [1200, 2500],
      gravitate: "mare",
      semne: "niciunul dinainte",
      intreaba: [
        "când s-a schimbat cureaua de distribuție, cu pompa de apă? ai factura?",
        "ce cod de motor are?",
      ],
      nota:
        "Se face împreună cu pompa de apă - altfel plătești manopera de " +
        "două ori. ATENȚIE: intervalul NU e același la toate variantele - " +
        "pe unele coduri de motor producătorul îl dă la 120.000 km, pe " +
        "altele mult mai sus, spre 180.000. Deci nu te lua după ce ai " +
        "citit despre alt 1.8T: cere codul de motor și verifică " +
        "intervalul pentru el.",
    },
    {
      ce: "bobine de aprindere",
      cand: "între 60.000 și 120.000 km",
      cost_lei: [400, 1200],
      gravitate: "mica",
      semne: "rateuri, mers neregulat, martor de motor",
      intreaba: [],
      nota: "Slăbiciunea clasică a tuturor motoarelor 1.8T. Ieftine, dar se schimbă pe set, nu pe bucată.",
    },
    {
      ce: "turbina KKK K03",
      cand: "peste 150.000 km, sau mai devreme dacă a fost nămol",
      cost_lei: [2500, 5000],
      gravitate: "mare",
      semne: "fum albăstrui, fluierat, pierdere de presiune",
      intreaba: ["s-a schimbat turbina?"],
    },
    {
      ce: "furtunuri de vacuum crăpate de bătrânețe",
      cand: "la vârsta asta, garantat",
      cost_lei: [300, 1400],
      gravitate: "mica",
      semne: "ralanti instabil, presiune scăzută, mers neregulat",
      intreaba: [],
      nota:
        "Cauciucul are 20 de ani. Multă lume plătește diagnoze scumpe " +
        "pentru ce se rezolvă cu un set de furtunuri.",
    },
    {
      ce: "pompa de apă cu paletă de plastic se sfărâmă",
      cand: "peste 100.000 km",
      cost_lei: [1000, 2200],
      gravitate: "medie",
      semne: "supraîncălzire, pierdere de antigel",
      intreaba: ["s-a schimbat pompa de apă? are paletă de metal?"],
      nota: "Bucățile rupte pot ajunge în circuit. Varianta cu paletă metalică e înlocuirea corectă.",
    },
    {
      ce: "volantă bimasă și ambreiaj",
      cand: "peste 100.000-150.000 km",
      cost_lei: [2500, 5000],
      gravitate: "medie",
      semne: "zornăit metalic la ralanti care DISPARE când apeși ambreiajul",
      intreaba: [],
      nota: "Testul cu pedala e cel mai clar de pe mașină: dacă zgomotul dispare la apăsare, e volanta.",
    },
  ],
});

olxmfRegisterEngine({
  id: "vag-20-tfsi-ea113",
  nume: "VAG 2.0 TFSI (EA113, cod BWA / AXX / BPY)",
  verificat: false,
  potrivire: { marci: VAG, combustibil: "benzina", cc: [1950, 2010], ani: [2004, 2009] },
  modele: ["Golf 5 GTI", "Octavia 2 RS", "Leon 2 Cupra", "A3 8P", "Passat B6"],
  probleme: [
    {
      ce: "tachetul pompei de înaltă presiune se roade",
      cand: "de la 80.000 km, se verifică periodic",
      cost_lei: [300, 7000],
      gravitate: "mare",
      semne:
        "de obicei niciunul până e târziu. Când cedează, apar așchii de " +
        "metal în ulei și se distruge și axa cu came, și pompa",
      intreaba: [
        "s-a verificat sau schimbat tachetul pompei de înaltă presiune? când?",
      ],
      nota:
        "Defectul emblematic al motorului, și cel mai bun raport dintre " +
        "cât te costă verificarea și cât te costă dacă n-o faci: piesa e de " +
        "câteva zeci de lei, verificarea durează o jumătate de oră, iar " +
        "reparația dacă se roade prin acoperire trece de douăzeci de ori " +
        "prețul ăla. Se verifică la fiecare 30.000 km. " +
        "Pe un exemplar fără nicio dovadă că s-a uitat cineva la el, " +
        "presupune că nu s-a verificat niciodată și pune-o ca prima " +
        "cheltuială după cumpărare.",
    },
    {
      ce: "curea de distribuție",
      cand: "la interval",
      cost_lei: [1200, 2800],
      gravitate: "mare",
      semne: "niciunul dinainte",
      intreaba: ["când s-a schimbat cureaua de distribuție? ai factura?"],
      nota: "EA113 are CUREA. Succesorul lui, EA888, trece pe lanț - și schimbă complet lista de griji.",
    },
    {
      ce: "depuneri de calamină pe supapele de admisie",
      cand: "peste 100.000 km",
      cost_lei: [900, 1800],
      gravitate: "medie",
      semne: "ralanti neregulat, rateuri, pierdere de putere",
      intreaba: ["s-a făcut vreodată curățare la admisie?"],
    },
    {
      ce: "supapa de descărcare (diverter) cu membrană de cauciuc se rupe",
      cand: "oricând",
      cost_lei: [300, 900],
      gravitate: "mica",
      semne: "pierdere de presiune și de putere",
      intreaba: [],
      nota: "Piesă ieftină, cu variantă revizuită disponibilă. Se schimbă preventiv.",
    },
    {
      ce: "supapa de ventilație a carterului (PCV)",
      cand: "peste 100.000 km",
      cost_lei: [500, 1300],
      gravitate: "mica",
      semne: "ralanti instabil, scurgeri de ulei, presiune în carter",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "vag-tsi-ea888-g3",
  nume: "VAG 1.8 / 2.0 TSI (EA888 generația 3)",
  verificat: false,
  potrivire: { marci: VAG, combustibil: "benzina", cc: [1750, 2010], ani: [2013, 2021] },
  modele: ["Golf 7 GTI", "Octavia 3 RS", "Leon 3 Cupra", "A3 8V", "Passat B8", "Tiguan 2", "Superb 3"],
  bun:
    "Generația care a rezolvat problemele mari ale lui EA888 1-2: " +
    "consumul de ulei și întinzătorul de lanț. Are și injecție directă, " +
    "și injecție în poartă, deci calamina se formează mult mai încet. " +
    "Trece lejer de 200.000 km cu întreținere atentă.",
  probleme: [
    {
      ce: "carcasa de termostat și pompa de apă, din plastic, crapă",
      cand: "de obicei între 60.000 și 100.000 km",
      cost_lei: [1800, 3500],
      gravitate: "medie",
      semne: "antigel care scade fără baltă; urme sau depuneri sub mașină, în zona termostatului",
      intreaba: ["s-a schimbat pompa de apă sau carcasa de termostat? la ce km?"],
      nota:
        "Cel mai frecvent defect al motorului, identic cu cel de pe Golf " +
        "GTI. Dacă mașina are peste 100.000 km pe piesa originală, pune " +
        "costul în ofertă - e chestiune de când, nu de dacă. " +
        "ȘI UN MIT DE IGNORAT: acoperirea de opt ani pentru pompa de apă, " +
        "care se citează des pe internet, vine dintr-un proces colectiv " +
        "AMERICAN. Nu se aplică în Europa. Bugetează reparația ca și cum " +
        "ai plăti-o tu, fiindcă exact asta se va întâmpla.",
    },
    {
      ce: "turbina IS20 pe exemplarele de început",
      cand: "mașini fabricate 2013-2016",
      cost_lei: [4500, 8000],
      gravitate: "mare",
      semne: "pierdere de presiune, zgomot, intrare în avarie",
      intreaba: [
        "ce cod are turbina? cele care se termină în 702N sunt seria veche",
      ],
      nota:
        "Asta e o verificare rară, fiindcă e concretă: codul complet al " +
        "seriei problematice e 06K 145 702N, iar 722 sau mai nou e " +
        "varianta revizuită. Cedările sunt concentrate pe exemplarele " +
        "din 2015-2016; cele de după au deja versiunea bună. " +
        "(verificat pe surse independente, septembrie 2026) " +
        "Se citește direct de pe turbină.",
    },
    {
      ce: "actuatorul de wastegate capătă joc și zornăie",
      cand: "peste 80.000 km",
      cost_lei: [500, 1600],
      gravitate: "mica",
      semne: "zornăit metalic la ridicarea piciorului de pe accelerație",
      intreaba: [],
    },
    {
      ce: "depuneri de calamină pe supapele de admisie",
      cand: "peste 120.000 km",
      cost_lei: [900, 1800],
      gravitate: "mica",
      semne: "ralanti neregulat, pierdere ușoară de putere",
      intreaba: [],
      nota:
        "Se formează mult mai încet decât pe motoarele cu injecție directă " +
        "pură, fiindcă are și injecție în poartă care spală supapele. Dar " +
        "nu dispare complet.",
    },
    {
      ce: "pompa de combustibil se poate GRIPA și opri motorul - campanie",
      cand: "exemplare selectate, campanie din 2015",
      cost_lei: [0, 2500],
      gravitate: "mare",
      semne: "niciunul dinainte; motorul se poate opri pur și simplu în mers",
      intreaba: ["s-a făcut campania pentru pompa de combustibil? verifică pe VIN"],
      nota:
        "Acoperirea cu nichel a pompei era insuficientă, iar pompa se putea " +
        "bloca. E o campanie, deci reparația e gratuită - dar se aplică " +
        "doar anumitor serii. Merită întrebată explicit, fiindcă un motor " +
        "oprit în mers e altceva decât o pană obișnuită.",
    },
    {
      ce: "volantă bimasă, pe variantele cu manuală",
      cand: "peste 80.000-120.000 km",
      cost_lei: [2500, 5000],
      gravitate: "medie",
      semne: "vibrații și zornăit; zgomotul dispare când apeși ambreiajul",
      intreaba: [],
    },
    {
      ce: "filtrul de particule de benzină (GPF) se înfundă",
      cand: "pe exemplarele mai noi, dacă fac numai drumuri scurte",
      cost_lei: [700, 2500],
      gravitate: "medie",
      semne: "martor aprins, pierdere de putere",
      intreaba: ["mașina face drumuri scurte sau drum lung?"],
      nota: "Da, și benzina are filtru de particule pe mașinile noi. Se înfundă la fel ca la diesel.",
    },
  ],
});

/* ---------------- Cutiile DSG ude ---------------- */

olxmfRegisterEngine({
  id: "vag-dq250",
  nume: "Cutie DSG 6 trepte, ambreiaj umed (DQ250)",
  verificat: false,
  potrivire: { marci: VAG, ani: [2003, 2018], cutie: "dsg" },
  modele: ["Golf 5/6 GTI", "Octavia 2/3 RS", "Leon Cupra", "A3 8P/8V", "Passat", "Tiguan"],
  bun:
    "E cutia DSG cu ambreiaj în baie de ulei, net mai rezistentă decât " +
    "DQ200 cea uscată de 7 trepte. Dacă alegi între o mașină cu DQ200 și " +
    "una cu DQ250, a doua e varianta liniștită.",
  probleme: [
    {
      ce: "mecatronica și pachetele de ambreiaj",
      cand: "mai ales dacă uleiul n-a fost schimbat la interval",
      cost_lei: [2500, 7000],
      gravitate: "mare",
      semne: "schimbări bruște, ezitare la plecarea din loc, intrare în avarie",
      intreaba: [
        "s-a schimbat uleiul și filtrul de cutie? la ce kilometraj?",
        "a dat vreodată eroare de cutie?",
      ],
      nota:
        "Uleiul se schimbă la 60.000 km și e cea mai ieftină asigurare de " +
        "pe mașină. O cutie fără niciun schimb de ulei la 150.000 km e un " +
        "risc pe care îl plătești tu, nu vânzătorul. Cere factura explicit.",
    },
  ],
});

olxmfRegisterEngine({
  id: "vag-dq381",
  nume: "Cutie DSG 7 trepte, ambreiaj umed (DQ381)",
  verificat: false,
  potrivire: { marci: VAG, ani: [2017, 2025], cutie: "dsg" },
  modele: ["Golf 8", "Octavia 4", "Leon 4", "A3 8Y", "Passat B8", "Tiguan 2"],
  probleme: [
    {
      ce: "mecatronica: senzori de ambreiaj și corp de valve",
      cand: "oricând",
      cost_lei: [3500, 9000],
      gravitate: "mare",
      semne: "schimbări cu smucituri, ezitare, intrare în avarie",
      intreaba: [
        "s-a schimbat uleiul de cutie? la ce kilometraj?",
        "a dat vreodată eroare de cutie?",
      ],
      nota:
        "Producătorul prevede schimbul de ulei abia la 120.000 km, dar " +
        "multe service-uri specializate îl scurtează la 40.000-60.000 km " +
        "ca măsură preventivă. Pe o cutie care costă mii de lei să o " +
        "repari, schimbul mai des e ieftin.",
    },
  ],
});
