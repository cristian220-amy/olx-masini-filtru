/* =========================================================
   motoare/date-3.js - al treilea lot
   ---------------------------------------------------------
   Lotul ăsta a ieșit din trei pagini reale de referință și a corectat
   lucruri pe care le scrisesem greșit din memorie. Merită notat ce:

   - 1.6 TDI din Leon Mk3 e EA288, NU EA189. Aveam doar EA189, deci
     dădeam avertizări de Dieselgate la o mașină care nu e în Dieselgate.
   - EA288 are CUREA de distribuție, nu lanț. La 5 ani sau 120.000 km.
     Dacă n-a fost schimbată, ăla e primul cost după cumpărare.
   - La A5 B8, cutia contează mai mult decât motorul. Motorul e solid;
     multitronic-ul și S-tronic-ul sunt cele care costă.

   Concluzia pe care o trag: CUTIILE lipseau aproape complet din baza
   noastră, deși strică mai scump decât multe motoare.
   ========================================================= */

/* ---------------- Motoare ---------------- */

olxmfRegisterEngine({
  id: "vag-tdi-ea288",
  nume: "VAG 1.6 / 2.0 TDI (EA288)",
  verificat: false,
  // Generația de după EA189. NU e în Dieselgate.
  potrivire: { marci: VAG, combustibil: "diesel", cc: [1550, 2010], ani: [2012, 2024] },
  modele: ["Golf 7", "Golf 8", "Leon Mk3/Mk4", "Octavia 3", "Octavia 4", "A3 8V/8Y", "Passat B8", "Tiguan 2"],
  bun:
    "Motor solid în esență: peste 200.000 km cu întreținere corectă e " +
    "obișnuit. Nu e în Dieselgate, spre deosebire de EA189-ul dinaintea lui.",
  probleme: [
    {
      ce: "curea de distribuție (NU lanț)",
      cand: "la 5 ani sau 120.000 km, oricare vine prima",
      cost_lei: [1200, 2500],
      gravitate: "medie",
      semne: "niciunul dinainte; contează doar factura",
      intreaba: [
        "s-a schimbat cureaua de distribuție? la ce km și în ce an?",
        "ai factura?",
      ],
      nota:
        "Dacă nu s-a schimbat, ăsta e primul cost după ce cumperi - " +
        "socotește-l în preț, nu după.",
    },
    {
      ce: "valva și răcitorul EGR",
      cand: "peste 120.000 km, mult mai devreme pe traseu urban scurt",
      cost_lei: [1500, 4000],
      gravitate: "medie",
      semne: "ralanti neregulat, putere redusă, uneori pierdere de antigel",
      intreaba: ["s-a schimbat sau curățat EGR-ul?"],
    },
    {
      ce: "filtru de particule înfundat",
      cand: "peste 150.000 km pe drumuri scurte",
      cost_lei: [1200, 4500],
      gravitate: "medie",
      semne: "martor aprins, ralanti ridicat, regenerări dese",
      intreaba: [
        "mașina a mers mai mult prin oraș sau pe drum lung?",
        "s-a aprins vreodată martorul de filtru de particule?",
      ],
      nota:
        "Motorul ăsta nu suportă traseul scurt de oraș. Un exemplar de " +
        "navetă pe autostradă și unul de oraș sunt două mașini diferite, " +
        "la același kilometraj.",
    },
    {
      ce: "clapete de turbulență în galeria de admisie (cod P2015)",
      cand: "peste 120.000 km",
      cost_lei: [500, 2500],
      gravitate: "medie",
      semne: "eroare P2015 la diagnoză, pierdere ușoară de putere",
      intreaba: ["a dat vreodată eroarea P2015?"],
    },
    {
      ce: "injectoare (pe codurile de motor de dinainte de 2013)",
      cand: "peste 150.000 km",
      cost_lei: [1200, 7000],
      gravitate: "medie",
      semne: "pornire grea, mers neregulat, fum",
      intreaba: ["s-au schimbat injectoarele?"],
    },
    {
      ce: "senzor NOx (la Euro 6, cu AdBlue)",
      cand: "peste 100.000 km",
      cost_lei: [1200, 2500],
      gravitate: "mica",
      semne: "avertismente de la sistemul AdBlue",
      intreaba: [],
    },
  ],
});

/* ---------------- Cutii ----------------
   Lipseau aproape complet, deși la unele mașini contează mai mult decât
   motorul: la A5 B8, motorul e solid, dar cutia e cea care costă. */

olxmfRegisterEngine({
  id: "vag-dl501-stronic",
  nume: "Cutie S-tronic 7 trepte (DL501)",
  verificat: false,
  potrivire: { marci: ["audi"], cutie: "dsg", cc: [1900, 3100], ani: [2008, 2016] },
  modele: ["A4 B8", "A5 B8", "A6 C7", "Q5"],
  probleme: [
    {
      ce: "mecatronica și solenoizii",
      cand: "peste 120.000 km",
      cost_lei: [4000, 9000],
      gravitate: "mare",
      semne: "schimbări dure, ezitare, smucituri între 30 și 50 km/h",
      intreaba: [
        "s-a schimbat uleiul de cutie? la ce km?",
        "s-a intervenit vreodată la mecatronică?",
      ],
      nota:
        "La mașinile astea cutia contează mai mult decât motorul. Cere " +
        "istoricul de ulei la cutie înainte de orice altceva.",
    },
  ],
});

olxmfRegisterEngine({
  id: "vag-multitronic",
  nume: "Cutie multitronic (CVT)",
  verificat: false,
  potrivire: { marci: ["audi"], cutie: "automata", cc: [1600, 3100], ani: [2000, 2015] },
  modele: ["A4 B7/B8", "A5 B8", "A6 C6/C7"],
  probleme: [
    {
      ce: "lanțul CVT se întinde, blocul de valve se uzează",
      cand: "peste 150.000 km",
      cost_lei: [3500, 8000],
      gravitate: "mare",
      semne: "smucituri, ezitare la accelerare, uneori pierderea marșarierului",
      intreaba: [
        "s-a schimbat uleiul de cutie? la ce km?",
        "pot s-o conduc 20 de minute, până se încălzește?",
      ],
      nota:
        "Cea mai frecventă cauză de mașină ieftină la Audi. Testeaz-o " +
        "DUPĂ ce s-a încălzit, la rece se comportă bine și când e obosită.",
    },
  ],
});

/* ---------------- Specific pe cod de motor ----------------
   Schema permite restrângere pe putere, deci putem viza exact o variantă,
   nu toată familia. */

olxmfRegisterEngine({
  id: "vag-20tdi-cglc-ulei",
  nume: "VAG 2.0 TDI 177 CP (cod CGLC)",
  verificat: false,
  potrivire: {
    marci: ["audi"],
    combustibil: "diesel",
    cc: [1950, 2010],
    ani: [2008, 2016],
    cp: [170, 182],
  },
  modele: ["A4 B8", "A5 B8", "Q5"],
  probleme: [
    {
      ce: "presiune scăzută de ulei la ralanti, cu motorul cald",
      cand: "oricând, e o slăbiciune a variantei ăsteia",
      cost_lei: [5000, 14000],
      gravitate: "mare",
      semne: "nu se vede la diagnoză - motorul are doar un contact de presiune, nu un senzor care dă valoarea",
      intreaba: [
        "pot să vin cu un manometru mecanic, să măsor presiunea de ulei?",
      ],
      nota:
        "Se măsoară cu manometru mecanic, cu motorul cald, la ralanti. " +
        "Specificația e 1,0-3,5 bar. O diagnoză obișnuită NU-ți dă cifra, " +
        "deci un vânzător care zice că 'nu are erori' nu spune nimic aici.",
    },
  ],
});
