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
    {
      ce: "filtrul de particule se înfundă la drumuri scurte",
      cand: "dacă mașina face numai oraș",
      cost_lei: [1200, 5500],
      gravitate: "mare",
      semne: "martor aprins, intrare în avarie; nivel de ulei peste maxim pe jojă",
      intreaba: ["mașina face drum lung sau numai oraș?"],
      nota:
        "La un motor mic de trei cilindri folosit exclusiv în oraș, ăsta e " +
        "defectul cel mai probabil dintre toate. Mai probabil decât orice " +
        "altceva de pe listă.",
    },
    {
      ce: "răcitorul EGR crapă intern - RECHEMARE, risc de incendiu",
      cand: "pe ferestre de producție stabilite pe VIN",
      cost_lei: [0, 4000],
      gravitate: "mare",
      semne: "pierdere de antigel fără pată vizibilă",
      intreaba: ["s-a făcut rechemarea de răcitor EGR? cere confirmarea pe seria de șasiu"],
      nota:
        "Gratuită, cu acoperire extinsă la 15 ani de la prima înmatriculare. " +
        "ATENȚIE: unii proprietari raportează probleme NOI apărute imediat " +
        "DUPĂ lucrarea de rechemare. Dacă s-a făcut de curând, verifică să " +
        "nu existe coduri de eroare sau pierdere de putere.",
    },
    {
      ce: "tija actuatorului de clapete din galeria de admisie se slăbește sau se rupe",
      cand: "peste 100.000 km",
      cost_lei: [1400, 3500],
      gravitate: "medie",
      semne: "intrare în avarie, pierdere de putere",
      intreaba: [],
    },
    {
      ce: "senzori de NOx și sistemul AdBlue",
      cand: "oricând",
      cost_lei: [1400, 3000],
      gravitate: "medie",
      semne: "avertismente, iar la limită o numărătoare inversă după care nu mai pornește",
      intreaba: ["ai avut vreodată erori de AdBlue?"],
    },
    {
      ce: "garnitura carcasei filtrului de ulei",
      cand: "peste 80.000 km",
      cost_lei: [900, 1800],
      gravitate: "mica",
      semne: "ulei prelins în jurul carcasei",
      intreaba: [],
    },
  ],
});
