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
  potrivire: { marci: ["bmw"], ani: [2001, 2014], cutie: "automata" },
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
