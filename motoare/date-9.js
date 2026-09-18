/* =========================================================
   motoare/date-9.js - Golf-urile vechi, pe benzină
   ---------------------------------------------------------
   Mk3 și Mk4 nu mai contează în Germania, dar la noi sunt încă printre
   cele mai vândute mașini de pe OLX - și sunt exact mașinile pe care
   le cumpără cineva la prima mașină, cu bani puțini și fără pe cine
   întreba. Aici sfatul valorează cel mai mult.

   La ambele, motorul aproape niciodată nu e problema. Caroseria e.
   ========================================================= */

olxmfRegisterEngine({
  id: "vag-14-16v-bca",
  nume: "VAG 1.4 16V aspirat (AHW / AKQ / APE / AXP / BCA)",
  verificat: false,
  potrivire: { marci: VAG, combustibil: "benzina", cc: [1350, 1420], ani: [1997, 2006] },
  modele: ["Golf 4", "Bora", "Polo 4", "Ibiza 3", "Fabia 1", "A2"],
  probleme: [
    {
      ce: "uzura cămășilor, pe blocul de aluminiu",
      cand: "oricând, dacă a rămas fără ulei sau a fost solicitat la rece",
      cost_lei: [5000, 12000],
      gravitate: "mare",
      semne: "consum de ulei care crește, pierdere de compresie, mers neregulat",
      intreaba: [
        "cât ulei consumă la 1.000 km?",
        "s-a aprins vreodată martorul de presiune a uleiului?",
      ],
      nota:
        "Asta e diferența față de 1.6, care are bloc de fontă: aluminiul " +
        "nu iartă lipsa de ulei. Motorul de după 2001, cu codul BCA, e " +
        "considerat vizibil mai bun decât AHW/AKQ/APE de dinainte. Dacă " +
        "alegi între două exemplare, codul de motor contează mai mult " +
        "decât kilometrajul - se citește de pe eticheta din compartimentul " +
        "motor sau din talon.",
    },
    {
      ce: "curea de distribuție",
      cand: "la interval, iar la vârsta asta conteaza și anii, nu doar kilometrii",
      cost_lei: [800, 1800],
      gravitate: "mare",
      semne: "niciunul dinainte",
      intreaba: ["când s-a schimbat cureaua de distribuție? ai factura?"],
      nota:
        "Motor cu interferență: dacă sare cureaua, supapele se îndoaie. Pe " +
        "o mașină care face 6.000 de lei, asta înseamnă mașină aruncată.",
    },
    {
      ce: "modulul de ABS cedează electronic",
      cand: "oricând",
      cost_lei: [800, 2500],
      gravitate: "medie",
      semne: "martoarele de ABS și ESP rămân aprinse permanent",
      intreaba: [],
      nota:
        "E un defect de lipituri pe placa electronică, nu de senzori. Se " +
        "repară la un electronist auto pentru o fracțiune din prețul unui " +
        "modul nou. Pică la ITP, deci e argument bun la negociat.",
    },
    {
      ce: "bobine și transformator de aprindere",
      cand: "oricând",
      cost_lei: [350, 1100],
      gravitate: "mica",
      semne: "rateuri, mers neregulat; nereparat, poate distruge catalizatorul",
      intreaba: [],
    },
    {
      ce: "senzorul de temperatură a antigelului",
      cand: "oricând",
      cost_lei: [150, 450],
      gravitate: "mica",
      semne: "pornire grea, ventilator care pornește aiurea, indicație greșită pe bord",
      intreaba: [],
      nota: "Piesa cu cel mai bun raport între cât costă și câte lucruri strică. Senzorul vechi are capul negru.",
    },
    {
      ce: "bucșele punții spate, umplute cu ulei, crapă",
      cand: "peste 150.000 km",
      cost_lei: [900, 2500],
      gravitate: "medie",
      semne: "pocnituri din spate, mașina se simte imprecisă în viraje",
      intreaba: [],
    },
    {
      ce: "clipsuri de macara de geam rupte",
      cand: "oricând",
      cost_lei: [250, 800],
      gravitate: "mica",
      semne: "geamul cade brusc în ușă",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "vag-14-8v-abd",
  nume: "VW 1.4 8V aspirat, injecție monopunct (ABD / AEX)",
  verificat: false,
  potrivire: { marci: VAG, combustibil: "benzina", cc: [1350, 1420], ani: [1991, 1998] },
  modele: ["Golf 3", "Vento", "Polo 3"],
  bun:
    "Unul dintre ultimele motoare VW cu adevărat simple: fără turbo, fără " +
    "injecție directă, cu tacheți hidraulici care se reglează singuri. " +
    "Trece de 250.000 km cu întreținere de bază. La mașina asta nu motorul " +
    "e riscul, ci tabla din jurul lui.",
  probleme: [
    {
      ce: "relee și mase corodate",
      cand: "oricând, la vârsta asta",
      cost_lei: [150, 1800],
      gravitate: "medie",
      semne: "pornire capricioasă, se oprește din mers, defecte care apar și dispar",
      intreaba: [],
      nota:
        "Releul 30 (alimentarea calculatorului) și releul 109 (pompa de " +
        "benzină) sunt clasice. Costă zeci de lei și lasă mașina în drum - " +
        "merită schimbate preventiv, nu diagnosticate scump.",
    },
    {
      ce: "flanșa de antigel, din plastic, crapă",
      cand: "oricând",
      cost_lei: [300, 1500],
      gravitate: "medie",
      semne: "pierdere de antigel, urme albe pe chiulasă",
      intreaba: [],
      nota: "Furtunurile de cauciuc au și ele 30 de ani. Bugetează schimbarea lor toată, nu pe bucată.",
    },
    {
      ce: "ralanti instabil de la injecția monopunct",
      cand: "oricând",
      cost_lei: [300, 1200],
      gravitate: "mica",
      semne: "turația urcă și coboară singură, se oprește la ralanti",
      intreaba: [],
    },
    {
      ce: "tacheți hidraulici zgomotoși",
      cand: "mai ales dacă uleiul s-a schimbat rar",
      cost_lei: [600, 1800],
      gravitate: "mica",
      semne: "ticăit la pornire, care se liniștește pe măsură ce urcă presiunea de ulei",
      intreaba: [],
    },
    {
      ce: "eșapament ruginit și catalizator obosit",
      cand: "oricând",
      cost_lei: [800, 3500],
      gravitate: "medie",
      semne: "zgomot crescut; pică la proba de noxe",
      intreaba: ["a trecut ITP-ul din prima ultima dată?"],
    },
  ],
});
