/* =========================================================
   motoare/date-11.js - N43 și cutia ZF
   ---------------------------------------------------------
   N43 era gaura pe care o semnalasem: 116i, 118i și 120i de pe E87
   fabricate din 2007 încolo, plus 316i/318i/320i pe E90. Adică fix
   mașinile care se vând acum ieftin, la prima achiziție. Fără el,
   un 120i de 2009 nu primea nicio avertizare.

   Iar ZF 6HP nu e motor, dar e sub aproape orice BMW automat din
   perioada aia - și are un mit care costă bani: "ulei pe viață".
   ========================================================= */

olxmfRegisterEngine({
  id: "bmw-n43",
  nume: "BMW N43 1.6 / 2.0 benzină cu injecție directă",
  verificat: false,
  // Înlocuiește N46 din 2007. Renunță la Valvetronic și pune injecție
  // directă - deci defectele sunt complet altele, nu o continuare.
  potrivire: { marci: ["bmw"], combustibil: "benzina", cc: [1550, 2010], ani: [2007, 2013] },
  modele: ["Seria 1 E87 (116i/118i/120i)", "Seria 3 E90 (316i/318i/320i)", "Seria 5 E60 (520i)"],
  probleme: [
    {
      ce: "injectoare piezo",
      cand: "oricând, e defectul emblematic al motorului",
      cost_lei: [1500, 6000],
      gravitate: "mare",
      semne:
        "rateuri, mers neregulat la ralanti, ezitare la accelerare, martor " +
        "de motor - de multe ori intermitent, apare și dispare",
      intreaba: [
        "s-au schimbat injectoarele? câte și când?",
        "a avut vreodată rateuri sau martor de motor aprins?",
      ],
      nota:
        "Se schimbă rar unul singur - de obicei pleacă pe rând, iar un " +
        "injector care merge prost strică și bobina de deasupra lui. De " +
        "aia intervalul de cost e larg: depinde câte mai sunt originale. " +
        "Întreabă exact câte au fost schimbate, nu doar dacă s-a umblat.",
    },
    {
      ce: "senzorul de NOx",
      cand: "oricând",
      cost_lei: [1200, 2200],
      gravitate: "medie",
      semne: "ralanti instabil, consum crescut, coduri de noxe",
      intreaba: [],
      nota: "Piesă scumpă pentru ce face. Mulți o ignoră, dar strică consumul și poate pica la ITP.",
    },
    {
      ce: "ghidajele și întinzătorul lanțului de distribuție",
      cand: "peste 120.000 km",
      cost_lei: [2500, 8000],
      gravitate: "mare",
      semne: "zăngănit metalic la pornirea la rece, primele 1-30 de secunde",
      intreaba: [
        "s-a schimbat lanțul de distribuție?",
        "pot să vin dimineața să-l pornesc eu, complet rece?",
      ],
      nota:
        "La N43 e mai serios decât la N46: ghidajele sfărâmate pot înfunda " +
        "circuitul de ulei, iar de acolo se ajunge la gripare. " +
        "ATENȚIE la un mit: se vorbește despre o rechemare de lanț la " +
        "N43. Nu a fost asta. A fost o acțiune de service din 2016, pentru " +
        "motoare fabricate ianuarie 2007 - octombrie 2013, al cărei scop era " +
        "montarea monitorizării vacuumului de frână; verificarea lanțului a " +
        "fost doar un pas secundar în atelier și NICIUN lanț nu s-a schimbat " +
        "preventiv. Deci întreabă explicit dacă s-a lucrat la lanț, nu dacă " +
        "s-a făcut acțiunea.",
    },
    {
      ce: "sistemul de răcire: vas de expansiune, termostat, electronica pompei",
      cand: "peste 120.000 km",
      cost_lei: [700, 2500],
      gravitate: "medie",
      semne: "pierdere de antigel, temperatură instabilă",
      intreaba: ["s-a schimbat pompa de apă?"],
      nota: "La N43 cedează electronica pompei, nu paleta de plastic ca la N46.",
    },
    {
      ce: "garnitura capacului de culbutori",
      cand: "peste 120.000 km",
      cost_lei: [700, 2000],
      gravitate: "mica",
      semne: "miros de ars, ulei pe galeria de evacuare și în locașul bujiei",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "bmw-zf-6hp",
  nume: "Cutie automată ZF 6HP (6 trepte, BMW)",
  verificat: false,
  // Se oprește în 2011, când preia ZF 8HP. Altfel o mașină din 2013
  // primea două cutii deodată.
  potrivire: { marci: ["bmw"], ani: [2001, 2011], cutie: "automata" },
  modele: ["Seria 3 E90", "Seria 5 E60", "Seria 7 E65", "X3", "X5"],
  bun:
    "Una dintre cele mai bune cutii automate făcute vreodată, dacă i se " +
    "schimbă uleiul. Problemele ei aproape toate vin din faptul că nu i " +
    "s-a schimbat.",
  probleme: [
    {
      ce: "mecatronica: manșonul curge, electrovalvele se uzează",
      cand: "peste 150.000 km, mai devreme dacă uleiul n-a fost schimbat",
      cost_lei: [4500, 10000],
      gravitate: "mare",
      semne: "schimbări dure, ezitare între trepte, întârziere la cuplare",
      intreaba: [
        "s-a schimbat uleiul și filtrul de cutie? la ce kilometraj?",
        "schimbă treptele lin sau se simte o smucitură?",
      ],
      nota:
        "BMW a vândut-o cu ulei 'pe viață'. NU e. Service-urile care " +
        "cunosc cutia schimbă uleiul și filtrul la 80.000-100.000 km, iar " +
        "diferența de durată e uriașă. Pe o mașină de 200.000 km fără " +
        "niciun schimb, riscul e real și îl plătești tu. Schimbul costă o " +
        "fracțiune din mecatronică.",
    },
  ],
});

olxmfRegisterEngine({
  id: "bmw-n55",
  nume: "BMW N55 3.0 benzină turbo (6 cilindri)",
  verificat: false,
  potrivire: {
    marci: ["bmw"],
    combustibil: "benzina",
    cc: [2900, 3010],
    ani: [2009, 2017],
    // N55 e turbo, N52 e aspirat, si amandoua sunt 3.0 pe ani care se
    // suprapun. Singurul lucru care le separă e sigla: 35i, M135i,
    // M235i si M2 sunt N55; 125i, 130i, 325i, 330i sunt N52.
    titluDa: /\bm?[1-8]?35\s?i\b|\bm\s?[24]\b/i,
  },
  modele: [
    "Seria 1 M135i F20", "Seria 2 M235i F22", "M2 F87",
    "Seria 3 335i F30", "Seria 4 435i F32", "Seria 5 535i F10",
    "X3 35i", "X5 35i", "Z4 35i",
  ],
  bun:
    "Succesorul lui N54 și varianta mai linistita: o singura turbina cu " +
    "dublă spirală in loc de doua, deci mai puține piese care cedează. " +
    "Trece de 200.000 km fără dramă. Ce are sunt scurgeri de ulei și " +
    "răceală - lucruri previzibile, nu catastrofale.",
  probleme: [
    {
      ce: "pompa de apă electrică cedează FĂRĂ niciun avertisment",
      cand: "de obicei peste 100.000 km",
      cost_lei: [2200, 4000],
      gravitate: "mare",
      semne:
        "niciunul dinainte. Se oprește pur și simplu, iar temperatura urcă " +
        "foarte repede - de acolo se ajunge la chiulasă",
      intreaba: ["s-a schimbat pompa de apă? la ce kilometraj?"],
      nota:
        "Cel mai periculos defect al motorului, tocmai fiindcă nu te " +
        "anunță. Pe un exemplar cu peste 100.000 km pe pompa originală, " +
        "schimbarea preventivă e mai ieftină decât consecința.",
    },
    {
      ce: "garnitura carcasei filtrului de ulei",
      cand: "aproape sigur până la 100.000 km",
      cost_lei: [1400, 3000],
      gravitate: "medie",
      semne: "ulei prelins pe lateralul motorului, uneori pe evacuare - miros de ars",
      intreaba: ["s-a schimbat garnitura de la carcasa filtrului de ulei?"],
      nota: "Nu e o chestiune de dacă, ci de când. Dacă n-a fost făcută, pune-o în ofertă.",
    },
    {
      ce: "garnitura capacului de culbutori",
      cand: "peste 100.000 km",
      cost_lei: [1600, 3500],
      gravitate: "medie",
      semne: "ulei pe partea de sus a motorului, miros de ars după oprire",
      intreaba: [],
    },
    {
      ce: "axul excentric și motorașul Valvetronic",
      cand: "oricând, de la ungere slabă",
      cost_lei: [2800, 8000],
      gravitate: "mare",
      semne: "ralanti neregulat, pierdere de putere, uneori refuză să pornească",
      intreaba: [],
    },
    {
      ce: "conducta de aer de sub presiune, din plastic, crapă",
      cand: "oricand",
      cost_lei: [500, 1600],
      gravitate: "mica",
      semne: "pierdere bruscă de presiune și de putere, ca și cum ar fi cedat turbina",
      intreaba: [],
      nota:
        "Sperie rău, dar e piesă ieftină. Mulți plătesc diagnoze scumpe " +
        "convinși că s-a dus turbina. Există variante metalice de schimb.",
    },
    {
      ce: "joc la actuatorul de wastegate",
      cand: "peste 80.000 km",
      cost_lei: [500, 5000],
      gravitate: "medie",
      semne: "ticăit metalic la ralanti și la turație mică",
      intreaba: [],
      nota: "Un ticăit ușor îl au multe. Unul puternic și constant înseamnă actuator uzat.",
    },
    {
      ce: "semeringul de intrare în diferențialul spate",
      cand: "peste 100.000 km",
      cost_lei: [1400, 2600],
      gravitate: "mica",
      semne: "urme de ulei în jurul diferențialului",
      intreaba: [],
    },
    {
      ce: "solenoizi VANOS înfundați",
      cand: "peste 100.000 km",
      cost_lei: [700, 1600],
      gravitate: "mica",
      semne: "ralanti neregulat, putere redusă",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "bmw-dct",
  nume: "Cutie M-DCT 7 trepte (dublu ambreiaj, BMW M)",
  verificat: false,
  potrivire: {
    marci: ["bmw"],
    ani: [2008, 2021],
    cutie: "automata",
    // N-a existat decât pe M-uri și pe câteva șase-cilindri sportive.
    // Fără asta, un 530d cu automată primea o cutie pe care n-o are.
    titluDa: /\bm\s?[2-5]\b|\bm?[13]35\s?i\b|\bm1[34]0i\b|\bm235i\b/i,
  },
  modele: ["M2 F87", "M3 E92/F80", "M4 F82", "135i", "335i", "M135i"],
  probleme: [
    {
      ce: "uleiul de cutie, vândut ca fiind pe viață",
      cand: "la fiecare ~60.000 km, deși producătorul nu-l cere",
      cost_lei: [1500, 3000],
      gravitate: "medie",
      semne: "schimbări mai dure sau ezitare la viteză mică, pe măsură ce uleiul îmbătrânește",
      intreaba: ["s-a schimbat uleiul de cutie? la ce kilometraj?"],
      nota:
        "Cutia în sine e solidă. Problema e mitul de 'ulei pe viață', exact " +
        "ca la ZF. Service-urile care o cunosc schimbă uleiul la 60.000 km, " +
        "iar diferența de durată e mare. Schimbul costă o fracțiune dintr-o " +
        "reparație de cutie.",
    },
  ],
});
