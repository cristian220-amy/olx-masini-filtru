/* =========================================================
   motoare/date-7.js - lotul Dacia / Renault
   ---------------------------------------------------------
   Lotul ăsta contează mai mult decât pare. Până acum aveam multă
   Germanie și aproape nimic din ce se vinde efectiv pe OLX România:
   Duster, Logan, Sandero. Iar motoarele de aici nu sunt doar ale
   Daciei - H4Dt, H5F, H5Ht și K9K sunt sub capota la Clio, Captur,
   Megane, Kadjar, Qashqai și, în cazul lui H5Ht, chiar la Mercedes
   A180. Un singur motor scris bine acoperă zece modele.

   Despre prețuri: sursa dă euro la manoperă germană, care e de 4-6 ori
   mai scumpă decât la un service independent din România. Piesele costă
   însă cam la fel. Deci n-am înmulțit cu un curs fix: la reparațiile
   unde piesa e scumpă și munca puțină (turbină, injectoare) am mers
   spre 3,5-4 lei pe euro, iar la cele unde plătești mai ales manoperă
   (lanț de distribuție, decarbonizare) spre 2,5-3.
   ========================================================= */

olxmfRegisterEngine({
  id: "renault-10-tce-h4dt",
  nume: "Renault / Dacia 1.0 TCe (H4Dt, 3 cilindri turbo)",
  verificat: false,
  potrivire: {
    marci: ["renault", "dacia", "nissan", "mitsubishi"],
    combustibil: "benzina",
    cc: [950, 1010],
    ani: [2017, 2025],
    gpl: false,
    // SCe 75 e aspirat, TCe e turbo - aceeași capacitate, același an, același
    // combustibil. Singura diferență vizibilă e sigla din titlu.
    titluNu: /\bsce\b/i,
  },
  modele: ["Duster 2", "Logan MCV 2", "Sandero 3", "Logan 3", "Jogger", "Clio 5", "Captur 2"],
  bun:
    "Motor simplu și ieftin de întreținut, care ajunge la 250.000 km dacă " +
    "e îngrijit. Îl repară orice service, piesele sunt ieftine și nu are " +
    "niciun defect de construcție de genul celor de la 1.2 TCe dinaintea lui.",
  probleme: [
    {
      ce: "jocul la supape trebuie reglat MANUAL la fiecare 60.000 km",
      cand: "la fiecare 60.000 km, pe viață",
      cost_lei: [600, 1500],
      gravitate: "medie",
      semne:
        "la început niciunul; apoi ticăit la rece și pornire tot mai grea. " +
        "Nesfăcut la timp, duce la supape arse",
      intreaba: [
        "s-a reglat jocul la supape? la ce kilometraj?",
        "ai factura de la reglaj?",
      ],
      nota:
        "Asta e chestia pe care n-o știe aproape nimeni: motorul NU are " +
        "tacheți hidraulici, deci nu se reglează singur. E o operație de " +
        "revizie, nu o defecțiune - dar e sărită aproape sistematic, " +
        "fiindcă nu dă niciun semn când vine scadența. Un exemplar la " +
        "120.000 km fără niciun reglaj în acte e un semn de întrebare, " +
        "nu un chilipir.",
    },
    {
      ce: "lanț de distribuție întins și întinzător slăbit",
      cand: "de obicei între 100.000 și 150.000 km",
      cost_lei: [2500, 5000],
      gravitate: "mare",
      semne: "zăngănit metalic la pornirea la rece, care se estompează după câteva secunde",
      intreaba: [
        "s-a schimbat lanțul de distribuție?",
        "pot să vin dimineața și să-l pornesc eu, cu motorul rece?",
      ],
      nota:
        "Nu are un interval fix de schimbare - se merge după cum sună, nu " +
        "după kilometraj. De aia proba la rece e singurul test care contează.",
    },
    {
      ce: "zornăit de la supapa de descărcare a turbinei",
      cand: "oricând",
      cost_lei: [400, 3000],
      gravitate: "medie",
      semne:
        "zornăit metalic subțire când ridici piciorul de pe accelerație, " +
        "pe la 2.000-3.000 rpm",
      intreaba: [],
      nota:
        "Se aude la foarte multe exemplare și de cele mai multe ori nu e " +
        "grav. Contează cât de tare: un zgomot discret se ignoră, unul care " +
        "se aude cu geamurile închise înseamnă turbină.",
    },
    {
      ce: "bobine de aprindere",
      cand: "oricând",
      cost_lei: [400, 1200],
      gravitate: "mica",
      semne: "rateuri, mers neregulat, martor de motor",
      intreaba: [],
    },
    {
      ce: "garnitura capacului de culbutori",
      cand: "peste 80.000 km",
      cost_lei: [500, 1200],
      gravitate: "mica",
      semne: "ulei prelins pe lateralul motorului",
      intreaba: [],
      nota:
        "Contează mai mult decât pare: baia de ulei ține doar 3,3 litri, " +
        "deci o pierdere mică schimbă nivelul repede. Verifică joja.",
    },
    {
      ce: "cilindrul hidraulic de ambreiaj",
      cand: "oricând",
      cost_lei: [500, 2500],
      gravitate: "medie",
      semne: "pedala de ambreiaj se simte diferit de la o apăsare la alta, sau cade moale",
      intreaba: [],
    },
    {
      ce: "catalizatorul își pierde eficiența mai devreme decât ar trebui",
      cand: "mai ales pe mașini care fac numai drumuri scurte",
      cost_lei: [1500, 4000],
      gravitate: "medie",
      semne: "martor de motor, pică la proba de noxe",
      intreaba: ["a trecut ITP-ul din prima ultima dată?"],
    },
    {
      ce: "erori de software și senzori",
      cand: "oricând",
      cost_lei: [300, 2000],
      gravitate: "mica",
      semne: "martoare aprinse aparent fără motiv, uneori refuză să pornească",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "renault-10-tce-ecog",
  nume: "Dacia 1.0 TCe ECO-G (GPL din fabrică)",
  verificat: false,
  // Același bloc H4Dt, dar instalația schimbă ce se strică. De aia e motor
  // separat, nu o notă pe cel pe benzină.
  potrivire: {
    marci: ["dacia", "renault"],
    combustibil: "benzina",
    cc: [950, 1010],
    ani: [2020, 2025],
    gpl: true,
  },
  modele: ["Duster 2", "Sandero 3", "Logan 3", "Jogger"],
  bun:
    "Instalația e montată pe linia de fabricație, nu adaptată după, iar " +
    "motorul a fost gândit din start pentru gaz - are scaune de supapă și " +
    "aprindere adaptate. Economia reală față de benzină e de circa 30%. " +
    "Are TOATE problemele motorului pe benzină, plus cele de mai jos.",
  probleme: [
    {
      ce: "turbina se uzează mai repede decât pe varianta pe benzină",
      cand: "peste 100.000 km",
      cost_lei: [2500, 5000],
      gravitate: "mare",
      semne: "fluierat sau zornăit care crește cu turația, scurgeri de ulei, pierdere de putere",
      intreaba: ["s-a schimbat turbina?", "cât de des merge efectiv pe GPL?"],
      nota:
        "Gazul arde mai fierbinte decât benzina, iar căldura aia trece prin " +
        "turbină. E prețul economiei la pompă și e cel mai serios punct al " +
        "variantei ECO-G.",
    },
    {
      ce: "bobinele și garniturile de la injectoarele de gaz",
      cand: "peste 80.000 km",
      cost_lei: [700, 2000],
      gravitate: "medie",
      semne:
        "un cilindru nu mai primește gaz și mașina trece singură pe benzină, " +
        "fără să spună de ce",
      intreaba: ["trece vreodată singură de pe GPL pe benzină?"],
    },
    {
      ce: "vaporizatorul (reductorul) devine instabil la cald",
      cand: "oricând",
      cost_lei: [500, 1400],
      gravitate: "medie",
      semne: "merge bine la rece, iar după 15-20 de minute începe să meargă neregulat pe gaz",
      intreaba: [],
      nota: "De aia proba scurtă nu prinde defectul. Trebuie mers pe gaz, cald, cel puțin 20 de minute.",
    },
    {
      ce: "nu comută pe gaz pe frig",
      cand: "iarna",
      cost_lei: [300, 1000],
      gravitate: "mica",
      semne: "rămâne pe benzină la nesfârșit, deși e caldă",
      intreaba: [],
    },
    {
      ce: "filtrul de GPL, sărit la revizie",
      cand: "la interval, ca orice filtru",
      cost_lei: [150, 500],
      gravitate: "mica",
      semne: "niciunul direct - dar un filtru vechi strică injectoarele, care costă de patru ori mai mult",
      intreaba: ["când s-a schimbat ultima dată filtrul de GPL?"],
    },
  ],
});

olxmfRegisterEngine({
  id: "renault-13-tce-h5ht",
  nume: "Renault / Dacia / Mercedes 1.3 TCe (H5Ht)",
  verificat: false,
  potrivire: {
    marci: ["renault", "dacia", "nissan", "mercedes", "mercedesbenz"],
    combustibil: "benzina",
    cc: [1300, 1360],
    ani: [2018, 2025],
    // La Mercedes motorul asta e doar pe compacte (A, B, CLA, GLA din
    // generatia noua). Fara excluderea asta, un C 180 sau un E 200
    // primea motorul de Dacia.
    titluNu: /\b(c|e|s|cls|clk|glc|gle|gls|ml|slk)\s?\d{3}\b|\bclasa\s?[ces]\b|\bvito\b|\bviano\b|\bsprinter\b/i,
  },
  modele: ["Duster 2", "Captur 2", "Megane 4", "Kadjar", "Arkana", "Mercedes A180/A200"],
  bun:
    "Dezvoltat împreună cu Mercedes și înlocuitorul lui 1.2 TCe - adică " +
    "exact motorul cu defectul de consum de ulei. E o îmbunătățire serioasă " +
    "de fiabilitate, fără niciun defect catastrofal cunoscut, și ajunge " +
    "frecvent peste 200.000 km.",
  probleme: [
    {
      ce: "pompa de ulei cu debit variabil",
      cand: "imprevizibil",
      cost_lei: [1800, 4500],
      gravitate: "mare",
      semne: "semnele apar târziu, de multe ori odată cu martorul de presiune",
      intreaba: [],
      nota:
        "Cea mai neplăcută de pe listă, fiindcă nu te avertizează din timp. " +
        "E și cel mai bun argument pentru ulei schimbat la timp.",
    },
    {
      ce: "depuneri de calamină pe supapele de admisie",
      cand: "peste 80.000 km, mai ales pe mașini de oraș",
      cost_lei: [900, 2200],
      gravitate: "medie",
      semne: "ralanti neregulat, pierdere de putere, consum crescut",
      intreaba: [],
      nota:
        "E inerent injecției directe: benzina nu mai spală supapele, fiindcă " +
        "intră direct în cilindru. Se curăță, nu se repară definitiv.",
    },
    {
      ce: "furtunul de la intercooler se desprinde",
      cand: "oricând",
      cost_lei: [200, 900],
      gravitate: "mica",
      semne: "pierdere bruscă de putere, șuierat din compartimentul motor",
      intreaba: [],
      nota:
        "Colierele sunt slabe. Piesa e ieftină, dar în trafic pare o " +
        "defecțiune gravă - mulți plătesc diagnoze scumpe degeaba.",
    },
    {
      ce: "bobine și bujii cedate mai devreme decât te-ai aștepta",
      cand: "bujiile au interval de 30.000 km, mai scurt decât la alte motoare",
      cost_lei: [400, 1400],
      gravitate: "mica",
      semne: "rateuri, mers neregulat",
      intreaba: ["când s-au schimbat ultima dată bujiile?"],
    },
  ],
});

olxmfRegisterEngine({
  id: "renault-15-bluedci",
  nume: "Renault / Dacia 1.5 Blue dCi (K9K cu AdBlue)",
  verificat: false,
  // Îl separăm de K9K-ul vechi fiindcă SCR-ul aduce defecte pe care ăla
  // n-avea cum să le aibă. Vechiul renault-15-dci se oprește în 2017.
  potrivire: {
    marci: ["renault", "dacia", "nissan"],
    combustibil: "diesel",
    cc: [1450, 1520],
    ani: [2018, 2024],
  },
  modele: ["Duster 2", "Logan 3", "Sandero 3", "Captur 2", "Megane 4", "Qashqai"],
  bun:
    "Blocul K9K e unul dintre cele mai produse diesel-uri din lume, peste " +
    "10 milioane de bucăți, și trece lejer de 250.000 km. Partea mecanică " +
    "e dovedită. Ce s-a complicat e sistemul de emisii din jurul lui.",
  probleme: [
    {
      ce: "filtrul de particule se înfundă la drumuri scurte",
      cand: "oricând, dacă mașina face numai oraș",
      cost_lei: [1200, 4000],
      gravitate: "mare",
      semne: "martor de particule, intrare în avarie, pierdere de putere",
      intreaba: [
        "mașina face în general drumuri scurte sau drum lung?",
        "ți s-a aprins vreodată martorul de filtru de particule?",
      ],
      nota:
        "Cel mai probabil defect al mașinii ăsteia și singurul care depinde " +
        "complet de cum a fost condusă, nu de cât. Un Duster de oraș cu " +
        "80.000 km poate fi într-o formă mai proastă decât unul de 200.000 " +
        "făcuți pe șosea.",
    },
    {
      ce: "pompa și senzorii de AdBlue",
      cand: "oricând",
      cost_lei: [1200, 3500],
      gravitate: "medie",
      semne:
        "avertismente de AdBlue chiar cu rezervorul plin; la limită, " +
        "mașina refuză să mai pornească după un număr de porniri",
      intreaba: ["s-a schimbat pompa de AdBlue? ai avut erori de AdBlue?"],
      nota:
        "Pe exemplarele fabricate ianuarie 2019 - iulie 2021 există o acțiune " +
        "pentru garnitura pompei (cod 0E0K). ATENȚIE: nu e o rechemare " +
        "europeană de siguranță, ci o acțiune franceză pornită din reclamații, " +
        "cu suport de cost condiționat. Deci nu presupune că s-a făcut - " +
        "întreabă la reprezentanță, cu seria de șasiu, ce s-a schimbat efectiv " +
        "și cine a plătit.",
    },
    {
      ce: "valva EGR se umple de calamină",
      cand: "peste 120.000 km",
      cost_lei: [600, 1800],
      gravitate: "medie",
      semne: "ralanti neregulat, fum, mesaj de anti-poluare",
      intreaba: ["s-a curățat sau schimbat EGR-ul?"],
    },
    {
      ce: "turbina",
      cand: "peste 150.000 km",
      cost_lei: [2500, 6000],
      gravitate: "mare",
      semne: "fum, pierdere de putere; la limită motorul începe să ardă propriul ulei",
      intreaba: ["s-a schimbat turbina?"],
    },
    {
      ce: "injectoare",
      cand: "în jur de 150.000 km",
      cost_lei: [1500, 5000],
      gravitate: "medie",
      semne: "pornire grea, ralanti neregulat, consum crescut",
      intreaba: ["s-au schimbat injectoarele? ai factura?"],
      nota: "Sunt sensibile la calitatea motorinei - contează de unde a alimentat omul.",
    },
    {
      ce: "pompa de AdBlue face zgomot",
      cand: "oricând",
      cost_lei: [0, 800],
      gravitate: "mica",
      semne: "bâzâit de sub bancheta din spate",
      intreaba: [],
      nota:
        "Un bâzâit normal îl au TOATE. Nu te speria degeaba: doar unul " +
        "neregulat sau foarte tare înseamnă ceva.",
    },
  ],
});
