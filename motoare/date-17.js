/* =========================================================
   motoare/date-17.js - VR6 3.2 și cutiile S-tronic ude
   ---------------------------------------------------------
   VR6-ul e ultimul motor Audi care lipsea: aspirat, cu injecție în
   poartă, deci fără calamina care chinuie motoarele cu injecție
   directă din aceeași perioadă. E considerat printre cele mai
   durabile din tot grupul.

   Iar cutiile S-tronic ude - DQ500 și DL382 - sunt vizibil mai
   liniștite decât DQ200 cea uscată, dar tot cer ulei schimbat. Le
   ținem separat fiindcă altfel cine citește "S-tronic" nu știe pe
   care dintre ele o are.
   ========================================================= */

olxmfRegisterEngine({
  id: "vag-32-vr6",
  nume: "VAG 3.2 VR6 aspirat",
  verificat: false,
  potrivire: {
    marci: VAG,
    combustibil: "benzina",
    cc: [3100, 3250],
    ani: [2003, 2010],
    // Aceeași capacitate ca 3.2 FSI, dar alt motor și alte mașini.
    // Sigla din titlu e singurul lucru care îi separă.
    titluDa: /\bvr6\b|\br32\b/i,
  },
  modele: ["TT 8N/8J", "A3 8P 3.2 quattro", "Golf 4 R32", "Golf 5 R32", "Passat B6"],
  bun:
    "Considerat printre cele mai durabile motoare din tot grupul: " +
    "aspirat, cu injecție în POARTĂ - nu directă - deci benzina spală " +
    "supapele și calamina practic nu se formează. Exemplare de peste " +
    "200.000 km fără nimic desfăcut sunt obișnuite.",
  probleme: [
    {
      ce: "lanțul de distribuție se întinde, iar accesul cere scoaterea motorului",
      cand: "peste 150.000 km",
      cost_lei: [8000, 16000],
      gravitate: "mare",
      semne: "zăngănit la pornirea la rece; risc ca lanțul să sară peste dinți",
      intreaba: [
        "s-a schimbat lanțul de distribuție?",
        "s-a măsurat vreodată abaterea de distribuție cu testerul?",
      ],
      nota:
        "Aici există o verificare pe care puțini o știu și care e mai bună " +
        "decât urechea: cu un tester de diagnoză se poate CITI abaterea " +
        "axelor cu came. O valoare în afara specificației înseamnă lanț " +
        "întins, chiar dacă încă nu se aude nimic. Merită cei câțiva zeci " +
        "de lei la un service, înainte să dai mii.",
    },
    {
      ce: "bobinele de aprindere cedează de la apă și ulei în locașuri",
      cand: "oricând",
      cost_lei: [700, 1800],
      gravitate: "mica",
      semne: "rateuri, mers neregulat, martor de motor",
      intreaba: [],
      nota:
        "Cauza nu e bobina, ci ce ajunge la ea: condensul de sub capotă și " +
        "uleiul scurs de la garnitura capacului de culbutori. Scoate o " +
        "bobină și uită-te în locaș - dacă e ulei sau apă acolo, schimbi " +
        "bobinele degeaba până nu rezolvi cauza.",
    },
    {
      ce: "conducta de antigel de sub galeria de admisie crapă",
      cand: "peste 120.000 km",
      cost_lei: [700, 2000],
      gravitate: "medie",
      semne: "pierdere de antigel care pare să vină de nicăieri",
      intreaba: [],
      nota:
        "E din plastic și stă ASCUNSĂ sub galeria de admisie, deci " +
        "scurgerea nu se vede de sus. Piesă ieftină, manoperă mare.",
    },
    {
      ce: "membrana de ventilație a carterului se rupe",
      cand: "peste 120.000 km",
      cost_lei: [500, 1600],
      gravitate: "mica",
      semne: "ralanti neregulat, prize false de aer, coduri de eroare",
      intreaba: [],
    },
    {
      ce: "garnitura capacului de culbutori pierde ulei",
      cand: "peste 120.000 km",
      cost_lei: [500, 1400],
      gravitate: "mica",
      semne: "ulei în locașurile bujiilor și pe evacuare",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "vag-stronic-umed",
  nume: "Cutii S-tronic / DSG cu ambreiaj UMED (DQ500, DL382)",
  verificat: false,
  potrivire: { marci: VAG, ani: [2010, 2025], cutie: "dsg" },
  modele: ["Q3 8U", "A4 B9", "A5 B9", "Q5 FY", "Tiguan 2", "Golf R"],
  bun:
    "Varianta udă e net mai liniștită decât DQ200 cea uscată, care are " +
    "cel mai prost istoric din gamă. Dacă alegi între două mașini " +
    "identice și una are cutie udă, aia e alegerea mai sigură.",
  probleme: [
    {
      ce: "mecatronica și ambreiajele se uzează dacă uleiul nu s-a schimbat",
      cand: "uleiul se schimbă la circa 60.000 km",
      cost_lei: [4500, 10000],
      gravitate: "mare",
      semne:
        "schimbări bruște între prima și a doua, ezitare la plecarea din " +
        "loc, pocnituri la băgat în marșarier",
      intreaba: [
        "s-a schimbat uleiul de cutie? la ce kilometraj?",
        "pot să conduc prin trafic cu opriri dese?",
      ],
      nota:
        "Cutia e bună, dar uleiul nu e pe viață. Se schimbă la circa " +
        "60.000 km, costă o fracțiune din reparație, iar foarte multe " +
        "exemplare n-au primit niciodată ulei nou. Proba se face " +
        "OBLIGATORIU în trafic lent - la viteză de croazieră nu se simte " +
        "nimic.",
    },
  ],
});
