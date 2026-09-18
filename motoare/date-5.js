/* =========================================================
   motoare/date-5.js - benzinele BMW mici + M47
   ---------------------------------------------------------
   Pe partea de benzină BMW aveam doar N42/N46 și N20. Lipsea N13, care
   e sub capota tuturor 116i/118i-urilor dinainte de 2015 - adică fix
   mașinile de început pe care le cumpără lumea tânără. Și lipsea B38,
   succesorul lui.

   Plus M47, predecesorul lui N47: important fiindcă e antidotul. Cine
   caută un BMW diesel vechi și se teme de lanț are o variantă - un
   exemplar dinainte de martie 2007.
   ========================================================= */

olxmfRegisterEngine({
  id: "bmw-n13",
  nume: "BMW N13 1.6 benzină turbo",
  verificat: false,
  potrivire: { marci: ["bmw"], combustibil: "benzina", cc: [1550, 1620], ani: [2011, 2016] },
  modele: ["Seria 1 F20 (116i/118i)", "Seria 3 F30 (316i)", "X1"],
  probleme: [
    {
      ce: "întinzător și lanț de distribuție",
      cand: "60.000-120.000 km",
      cost_lei: [2500, 6000],
      gravitate: "mare",
      semne:
        "zăngănit la pornirea la rece; întinzătorul pierde presiunea de ulei " +
        "peste noapte, de aia se aude dimineața și nu după",
      intreaba: [
        "s-a schimbat lanțul de distribuție și întinzătorul? ai factura?",
        "pot să vin dimineața, să-l pornesc eu cu motorul rece?",
      ],
      nota:
        "BMW n-a făcut niciodată o rechemare oficială în Europa pentru lanțul " +
        "de la N13, deși problema e larg cunoscută. Deci nu te aștepta să " +
        "găsești ceva la dealer - contează doar factura vânzătorului.",
    },
    {
      ce: "consum mare de ulei (semeringuri de supapă)",
      cand: "peste 80.000 km",
      cost_lei: [2000, 5000],
      gravitate: "mare",
      semne:
        "un litru la 1.000-1.800 km, FĂRĂ fum vizibil - de aia scapă " +
        "neobservat la o probă scurtă",
      intreaba: [
        "cât ulei consumă între revizii?",
        "ai completat ulei între schimburi? de câte ori?",
      ],
    },
    {
      ce: "turbină și actuator",
      cand: "peste 100.000 km, mai des pe mașini conduse blând",
      cost_lei: [1800, 6000],
      gravitate: "medie",
      semne: "intrare în avarie, pierdere de putere; scutul turbinei zornăie la toate",
      intreaba: ["a intrat vreodată în avarie?"],
    },
    {
      ce: "bobine de aprindere care pot strica și calculatorul",
      cand: "oricând",
      cost_lei: [400, 4000],
      gravitate: "medie",
      semne: "rateuri, martor de motor; o bobină în scurt poate lua cu ea și ECU-ul",
      intreaba: [],
      nota:
        "Aici e capcana: o piesă de 300 de lei poate declanșa o pagubă de " +
        "zece ori mai mare dacă nu se prinde la timp.",
    },
    {
      ce: "solenoizi VANOS înfundați",
      cand: "peste 100.000 km",
      cost_lei: [500, 1200],
      gravitate: "mica",
      semne: "putere redusă, consum crescut",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "bmw-b38",
  nume: "BMW B38 1.5 benzină (3 cilindri)",
  verificat: false,
  potrivire: {
    marci: ["bmw"],
    combustibil: "benzina",
    cc: [1450, 1520],
    ani: [2014, 2024],
    // Trei cilindri de 1.5 apar DOAR pe siglele mici: 116i, 118i, 218i,
    // X1 18i. Un 120i sau un 330i sunt 2.0, oricât de asemănătoare ar
    // părea cifrele - la BMW modern, numărul nu mai spune capacitatea.
    titluNu: /\b[1-8]?[2-4][0-9]\s?i\b|drive\s?[2-4][0-9]\s?i\b/i,
  },
  modele: ["Seria 1 F20/F40", "Seria 2 Active Tourer", "X1 F48", "Mini"],
  bun:
    "Succesorul lui N13 și principalul motiv să cauți un exemplar de după " +
    "2015: fără povestea de lanț și de consum de ulei a predecesorului.",
  probleme: [
    {
      ce: "pompă de apă și termostat",
      cand: "60.000-100.000 km",
      cost_lei: [1500, 3000],
      gravitate: "medie",
      semne: "avertisment de temperatură, pierdere de antigel",
      intreaba: ["s-a schimbat pompa de apă?"],
    },
    {
      ce: "consum de curent în staționare, bateria moare",
      cand: "oricând",
      cost_lei: [500, 1200],
      gravitate: "mica",
      semne: "dacă mașina stă 5-7 zile nefolosită, nu mai pornește",
      intreaba: ["ți s-a descărcat bateria când ai lăsat-o nefolosită câteva zile?"],
    },
    {
      ce: "întinzătorul de lanț se uzează",
      cand: "peste 100.000 km",
      cost_lei: [4000, 8000],
      gravitate: "mare",
      semne:
        "zăngănit sau pleoscăit metalic în primele 1-30 de secunde de la " +
        "pornirea la rece: întinzătorul pierde presiunea de ulei peste noapte",
      intreaba: [
        "s-a schimbat lanțul de distribuție?",
        "pot să vin dimineața să-l pornesc eu, complet rece?",
      ],
      nota:
        "Cea mai serioasă chestie de pe motor, dar are un avantaj mare: se " +
        "anunță din timp, prin zgomot. Proba de dimineață o prinde.",
    },
    {
      ce: "joc la actuatorul de wastegate",
      cand: "oricând",
      cost_lei: [1000, 4500],
      gravitate: "mica",
      semne:
        "zornăit la accelerație blândă din turație mică - se aude cel mai " +
        "bine în modurile Comfort și Eco Pro",
      intreaba: [],
      nota: "Foarte răspândit și rareori duce la cedarea turbinei. Contează intensitatea, nu prezența.",
    },
    {
      ce: "depuneri de calamină pe supapele de admisie",
      cand: "peste 80.000 km, mai ales pe mașini de oraș conduse blând",
      cost_lei: [1400, 2200],
      gravitate: "mica",
      semne: "ralanti neregulat, pierdere treptată de putere",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "bmw-m47",
  nume: "BMW M47 2.0d",
  verificat: false,
  // Până în martie 2007, când l-a înlocuit N47.
  potrivire: { marci: ["bmw"], combustibil: "diesel", cc: [1950, 2010], ani: [1998, 2007] },
  modele: ["Seria 1 E87", "Seria 3 E46/E90", "Seria 5 E39/E60", "X3 E83"],
  bun:
    "Predecesorul lui N47 și, pe partea de fiabilitate, varianta liniștită: " +
    "NU are problema de lanț de distribuție. Dacă vrei un BMW diesel vechi " +
    "și te temi de N47, un M47 e răspunsul. Trece de 300.000 km cu " +
    "întreținere corectă. " +
    "Vine în două feluri: până în 2001 cu pompă de injecție, de circa 136 " +
    "CP, iar din 2001 common-rail (M47TU), de circa 150 CP. Diferența " +
    "contează: CLAPETELE DE TURBULENȚĂ sunt o grijă doar la varianta " +
    "common-rail, de după 2001.",
  probleme: [
    {
      ce: "clapete de turbulență se sfărâmă și ajung în motor (DOAR common-rail, de după 2001)",
      cand: "peste 150.000 km, pe exemplarele de după 2001",
      cost_lei: [600, 3000],
      gravitate: "mare",
      semne: "niciunul până se rup; mulți proprietari le scot preventiv",
      intreaba: ["s-au scos sau blindat clapetele de admisie?"],
      nota:
        "Cea mai bună afacere de pe motorul ăsta: un set de dopuri costă " +
        "cât nimic, iar reparația dacă o bucată ajunge în cilindru costă " +
        "cât motorul. Dacă n-au fost scoase, fă-o imediat după cumpărare.",
    },
    {
      ce: "turbina cu geometrie variabilă",
      cand: "peste 150.000 km",
      cost_lei: [3000, 7000],
      gravitate: "mare",
      semne: "fluierat, fum albastru, pierdere de putere",
      intreaba: ["s-a schimbat turbina?"],
      nota:
        "Durata ei depinde direct de două lucruri: schimbul de ulei la timp " +
        "și supapa de ventilație a carterului. O turbină schimbată fără să " +
        "se rezolve cauza se strică din nou.",
    },
    {
      ce: "volantă bimasă și ambreiaj",
      cand: "peste 150.000 km",
      cost_lei: [2500, 5000],
      gravitate: "medie",
      semne: "zornăit la ralanti care DISPARE când apeși ambreiajul, vibrații la plecare",
      intreaba: [],
    },
    {
      ce: "furtunuri de vacuum crăpate",
      cand: "la vârsta asta, garantat",
      cost_lei: [350, 1200],
      gravitate: "mica",
      semne: "pierdere de presiune, intrare în avarie",
      intreaba: [],
      nota: "Cauciuc de 20 de ani. Multă lume plătește diagnoze scumpe pentru ce se rezolvă cu un set de furtunuri.",
    },
    {
      ce: "actuatorul turbinei se gripează",
      cand: "peste 150.000 km",
      cost_lei: [1200, 4500],
      gravitate: "medie",
      semne: "ezitare sau pierdere bruscă de putere la accelerare în treaptă mare",
      intreaba: ["a intrat vreodată în avarie?"],
    },
    {
      ce: "supapa de ventilație a carterului (CCV)",
      cand: "peste 120.000 km",
      cost_lei: [400, 1200],
      gravitate: "medie",
      semne: "scurgeri de ulei, presiune în carter",
      intreaba: [],
      nota: "Ieftină, dar nefăcută împinge uleiul prin garnituri și poate lua cu ea și turbina.",
    },
    {
      ce: "valva EGR se încarcă cu calamină",
      cand: "peste 120.000 km",
      cost_lei: [800, 2000],
      gravitate: "mica",
      semne: "ralanti neregulat, ezitare, coduri de eroare",
      intreaba: ["s-a curățat sau schimbat EGR-ul?"],
    },
    {
      ce: "garnituri de capac culbutori și de carcasă a filtrului de ulei",
      cand: "peste 150.000 km",
      cost_lei: [1000, 2500],
      gravitate: "mica",
      semne: "miros de ars după oprire, ulei pe galeria de evacuare",
      intreaba: [],
    },
  ],
});
