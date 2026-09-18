/* =========================================================
   motoare/date-21.js - ultimele două motoare Audi
   ---------------------------------------------------------
   Amândouă erau pe lista de lipsă din ACOPERIRE.md, amândouă marcate
   "volum mic". Le scriem oricum, fiindcă sunt exact genul de motoare
   la care omul cumpără o mașină de 6.000 de euro care valorează cât
   o reparație de 25.000.

   EA839 aduce cea mai bună verificare gratuită din tot proiectul:
   pompa de apă se recunoaște după CÂTE ȘURUBURI are fulia. Patru =
   varianta defectă. Șase = cea revizuită. Te uiți, numeri, știi.
   ========================================================= */

olxmfRegisterEngine({
  id: "vag-30-tfsi-ea839",
  nume: "Audi 3.0 TFSI V6 TURBO (EA839)",
  verificat: false,
  potrivire: { marci: VAG, combustibil: "benzina", cc: [2900, 3050], ani: [2017, 2026] },
  modele: ["A6 C8 (55 TFSI)", "A7 C8", "A8 D5 (55 TFSI, 60 TFSI e)", "Q7 4M", "Q8", "Touareg CR", "Cayenne"],
  bun:
    "Nu confunda motorul ăsta cu 3.0 TFSI-ul vechi, cu COMPRESOR " +
    "mecanic. Ăsta e cu turbină, montată în V-ul motorului, și e altă " +
    "construcție. Cutia de lângă el, ZF cu 8 trepte, e una dintre cele " +
    "mai rezistente automate făcute vreodată. Se găsește pe tot grupul, " +
    "de la A6 până la Cayenne, deci piesele și oamenii care știu să-l " +
    "repare există.",
  probleme: [
    {
      ce: "pompa de apă, prima variantă, curge pe interior",
      cand: "aproape sigur pe exemplarele care încă au pompa originală",
      cost_lei: [4000, 9000],
      gravitate: "mare",
      semne:
        "antigel care scade, urme uscate pe partea STÂNGĂ a motorului, " +
        "temperatură care urcă altfel decât de obicei",
      intreaba: [
        "s-a schimbat pompa de apă? cea nouă are ȘASE șuruburi la fulie",
      ],
      nota:
        "Cea mai bună verificare gratuită din tot proiectul: NUMERI " +
        "ȘURUBURILE de la fulia pompei de apă. Patru șuruburi = pompa " +
        "veche, cu defect de construcție, care încă urmează să cedeze. " +
        "Șase șuruburi = pompa revizuită, adică problema e deja " +
        "rezolvată. Nu e o chestiune de kilometri sau de întreținere, e " +
        "de construcție - deci o mașină îngrijită cu pompă de patru " +
        "șuruburi e la fel de expusă ca una neîngrijită. Pe pompa veche " +
        "scurgerea e pe interior și poate strica și instalația de vacuum.",
    },
    {
      ce: "depuneri de calamină pe supapele de admisie",
      cand: "se simte de pe la 80.000-120.000 km",
      cost_lei: [2800, 5000],
      gravitate: "medie",
      semne: "ralanti neregulat, ezitare la accelerație ușoară, putere mai mică",
      intreaba: ["s-a curățat vreodată admisia?"],
      nota:
        "Injecție directă, deci benzina nu mai spală supapele. Se curăță " +
        "cu alice de nucă. Nu e defect, e întreținere - dar una pe care " +
        "aproape nimeni n-o face până nu merge prost mașina.",
    },
    {
      ce: "consum de ulei peste așteptări",
      cand: "pe unele exemplare, de la început",
      cost_lei: [0, 1800],
      gravitate: "mica",
      semne: "trebuie completat ulei între revizii",
      intreaba: ["cât ulei completează între schimburi?"],
      nota:
        "Nu toate exemplarele o au. Dacă vânzătorul îți spune că " +
        "\"mai pune un litru între revizii\", asta e - și e o informație " +
        "pe care ți-o dă rar cineva nesolicitat.",
    },
    {
      ce: "pistoane - construcția a fost reclamată",
      cand: "rar, sub 5% din exemplare",
      cost_lei: [18000, 55000],
      gravitate: "mare",
      semne: "consum brusc de ulei, fum, zgomot de motor la sarcină",
      intreaba: [],
      nota:
        "Îl scriem ca să știi că există, nu ca să te sperie: rata de " +
        "cedare raportată e sub 5%, deci covârșitor de multe exemplare " +
        "nu-l vor avea niciodată. Dar dacă se întâmplă, e o reparație " +
        "care depășește valoarea unei mașini normale.",
    },
  ],
});

olxmfRegisterEngine({
  id: "vag-42-tdi-v8",
  nume: "Audi 4.2 TDI V8 bi-turbo",
  verificat: false,
  potrivire: { marci: VAG, combustibil: "diesel", cc: [4100, 4250], ani: [2005, 2017] },
  modele: ["A8 D3", "A8 D4", "Q7 4L", "Touareg"],
  bun:
    "Ca motor, e considerat unul dintre cei mai rezistenți V8 diesel " +
    "făcuți vreodată: exemplare peste 200.000 km cu turbinele și " +
    "interiorul original sunt obișnuite, dacă li s-a schimbat uleiul. " +
    "Problema nu e motorul, e ce costă să ajungi la el.",
  probleme: [
    {
      ce: "lanțurile de distribuție se întind, iar lanțul e în SPATELE motorului",
      cand: "peste 200.000 km",
      cost_lei: [9000, 20000],
      gravitate: "mare",
      semne:
        "zornăit metalic la pornirea la RECE, în primele 5-30 de " +
        "secunde",
      intreaba: ["s-a umblat vreodată la lanțul de distribuție?"],
      nota:
        "Aici e toată povestea mașinii ăsteia. Lanțul stă la capătul " +
        "dinspre cutie, deci ca să ajungi la el se scoate motorul sau " +
        "cutia. Piesele sunt câteva sute de lei, manopera e restul. " +
        "Verificare gratuită și obligatorie: du-te DIMINEAȚA, la motor " +
        "care a stat peste noapte. Un zornăit sub două secunde mai " +
        "trece; unul care ține e avertisment. Dacă vânzătorul a " +
        "încălzit motorul înainte să ajungi tu, cere să te întorci a " +
        "doua zi - refuzul e el însuși un răspuns.",
    },
    {
      ce: "tijele clapetelor din galeria de admisie se uzează",
      cand: "aproape pe toate, mai ales înainte de faceliftul din 2007",
      cost_lei: [600, 6000],
      gravitate: "medie",
      semne: "martor de motor, putere mai mică, mers neregulat",
      intreaba: ["s-a montat kit de reparație la clapetele de admisie?"],
      nota:
        "Afectează aproape toate exemplarele, DAR se repară ieftin cu un " +
        "kit dacă o prinzi la timp. Devine scump doar dacă se rupe ceva " +
        "și ajunge în motor. Exemplarele de după faceliftul din 2007 au " +
        "piese îmbunătățite.",
    },
    {
      ce: "cele două turbine Garrett cedează",
      cand: "la kilometraj mare",
      cost_lei: [7000, 20000],
      gravitate: "mare",
      semne: "fluierat sau șuierat neobișnuit la accelerație, fum, putere pierdută",
      intreaba: [],
      nota:
        "Sunt DOUĂ, deci și prețul e dublu. Cedează de la lipsa de ulei " +
        "sau de la uzura lagărelor. Ascultă la accelerație: trebuie să " +
        "urce curat, fără sunete metalice.",
    },
    {
      ce: "filtrul de particule se înfundă la mers scurt",
      cand: "pe mașinile de oraș",
      cost_lei: [1800, 9000],
      gravitate: "mare",
      semne: "regenerări dese, martor de DPF, ulei peste nivelul maxim",
      intreaba: ["cât a mers pe autostradă?"],
      nota:
        "Verificare gratuită: uleiul peste semnul MAXIM de pe jojă " +
        "înseamnă motorină ajunsă în ulei de la regenerări nereușite. " +
        "E semn de mașină de oraș, indiferent ce spune vânzătorul.",
    },
    {
      ce: "valva și răcitorul EGR se umplu de calamină",
      cand: "peste 150.000 km",
      cost_lei: [1500, 5500],
      gravitate: "medie",
      semne: "ralanti neregulat, putere mai mică, martor de motor",
      intreaba: [],
    },
    {
      ce: "AdBlue și senzorii de NOx (pe exemplarele care au)",
      cand: "peste 100.000 km",
      cost_lei: [1500, 5500],
      gravitate: "mare",
      semne: "numărătoare inversă pe bord care ajunge să blocheze pornirea",
      intreaba: [],
      nota: "Când ajunge la zero, mașina nu mai pornește. Nu e avertisment, e blocare.",
    },
  ],
});
