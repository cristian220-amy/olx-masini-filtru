/* =========================================================
   motoare/date-4.js - al patrulea lot
   ---------------------------------------------------------
   Din pagina de BMW 116d F20, care a scos la iveală o gaură serioasă:
   N47 nu e doar 2.0 litri. Există și N47D16 de 1.6, pus în 116d
   EfficientDynamics din martie 2012. Aveam intervalul limitat la 2.0,
   deci un 116d de 1.6 diesel nu primea nicio avertizare - fix la
   motorul cu cea mai scumpă defecțiune obișnuită de pe piață.

   Lecția: la un motor, capacitatea e cel mai ușor lucru de greșit când
   scrii din memorie, fiindcă ții minte varianta cea mai cunoscută.
   ========================================================= */

olxmfRegisterEngine({
  id: "bmw-b37",
  nume: "BMW B37 1.5d (3 cilindri)",
  verificat: false,
  // Din martie 2015 înlocuiește N47D16 și N47D20 în 116d.
  potrivire: { marci: ["bmw"], combustibil: "diesel", cc: [1450, 1520], ani: [2014, 2022] },
  modele: ["Seria 1 F20/F21", "Seria 2 Active Tourer", "X1 F48", "Mini"],
  bun:
    "Motorul care a înlocuit N47 în variantele mici, și principalul motiv " +
    "să cauți un exemplar de după martie 2015: fără istoricul de lanț al " +
    "predecesorului, și mai bine pus la punct.",
  probleme: [
    {
      ce: "clapete de turbulență în galeria de admisie",
      cand: "peste 120.000 km",
      cost_lei: [1200, 3500],
      gravitate: "medie",
      semne: "intrare în avarie, pierdere de putere",
      intreaba: ["a intrat vreodată în avarie?"],
    },
    {
      ce: "vibrații (e motor de trei cilindri)",
      cand: "din construcție, se accentuează cu uzura suporților",
      cost_lei: [600, 2000],
      gravitate: "mica",
      semne: "vibrații la ralanti, mai ales la rece",
      intreaba: [],
    },
  ],
});
