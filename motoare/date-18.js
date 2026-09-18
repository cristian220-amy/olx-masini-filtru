/* =========================================================
   motoare/date-18.js - B57 și N63, găurile din harta de acoperire
   ---------------------------------------------------------
   B57 era gaura de volum: N57 se oprea în 2017, iar succesorul lui nu
   exista deloc. Consecința era că un 530d G30 din 2019, un X5 30d G05
   sau un 730d G11 nu primeau NICIUN motor. Alea nu sunt mașini rare.

   N63 e V8-ul de 4.4 de pe 550i, 750i, X5 50i și M50i. E un motor
   "hot-V": turbinele stau ÎNTRE bancurile de cilindri, în V, nu pe
   laterale. De acolo vine toată căldura care îi definește defectele.
   ========================================================= */

olxmfRegisterEngine({
  id: "bmw-b57",
  nume: "BMW B57 3.0d (6 cilindri)",
  verificat: false,
  potrivire: { marci: ["bmw"], combustibil: "diesel", cc: [2900, 3010], ani: [2015, 2025] },
  modele: ["Seria 5 G30 (530d)", "Seria 7 G11 (730d)", "X5 G05", "X6 G06", "X7 G07", "Seria 3 G20 (330d)"],
  bun:
    "Succesorul lui N57 și considerat unul dintre cele mai bune diesel-uri " +
    "moderne de la BMW: exemplare peste 300.000 km sunt realiste. Blocul " +
    "nu e problema aici. Ce costă sunt sistemele din jurul lui - cutia de " +
    "transfer, emisiile și, unde există, suspensia pneumatică.",
  probleme: [
    {
      ce: "răcitorul EGR crapă intern - RECHEMARE, risc de incendiu",
      cand: "mai ales pe exemplarele dinainte de 2022",
      cost_lei: [0, 6000],
      gravitate: "mare",
      semne: "antigel care scade fără pată vizibilă; depuneri albe pe bușonul vasului de expansiune",
      intreaba: ["s-a făcut rechemarea de răcitor EGR? în câte runde a fost inclusă mașina?"],
      nota:
        "Aceeași poveste ca la N47 și B47, extinsă de mai multe ori. " +
        "Exemplarele de după 2022 au un răcitor reproiectat. Reparația e " +
        "gratuită, cu acoperire extinsă la 15 ani de la prima înmatriculare.",
    },
    {
      ce: "sistemul AdBlue: senzori de NOx, pompă, încălzitor de rezervor",
      cand: "oricând",
      cost_lei: [1800, 7000],
      gravitate: "mare",
      semne:
        "avertisment cu NUMĂRĂTOARE INVERSĂ pe bord - 'X km până motorul " +
        "nu mai pornește'. Când ajunge la zero, chiar nu mai pornește",
      intreaba: ["ai avut vreodată erori de AdBlue sau vreo numărătoare pe bord?"],
      nota:
        "Verificarea e gratuită și durează cât pui contactul: uită-te dacă " +
        "apare vreun mesaj de tip numărătoare. Un vânzător poate să " +
        "'uite' să spună, dar bordul nu.",
    },
    {
      ce: "filtrul de particule se înfundă la drumuri scurte",
      cand: "dacă mașina face numai oraș",
      cost_lei: [2800, 7000],
      gravitate: "mare",
      semne: "martor aprins, intrare în avarie; nivel de ulei peste maxim pe jojă",
      intreaba: ["mașina a făcut drum lung sau numai oraș?"],
    },
    {
      ce: "caseta de direcție electrică cedează",
      cand: "raportat mai ales pe exemplarele 2019-2021",
      cost_lei: [7000, 12000],
      gravitate: "mare",
      semne: "direcție care devine brusc grea, mesaje de eroare pe bord",
      intreaba: ["a dat vreodată eroare de direcție?"],
      nota: "Una dintre cele mai scumpe reparații de pe mașină și n-are nicio legătură cu motorul.",
    },
    {
      ce: "scurgeri de ulei de la capacul culbutorilor și carcasa filtrului",
      cand: "peste 120.000 km",
      cost_lei: [1800, 4500],
      gravitate: "mica",
      semne: "miros de ars după mers, ulei pe partea de evacuare",
      intreaba: [],
    },
    {
      ce: "electromotorul - DOUĂ rechemări de risc de incendiu",
      cand: "ferestre de producție lungi, stabilite pe VIN",
      cost_lei: [0, 0],
      gravitate: "mare",
      semne: "niciunul; e risc de incendiu, nu defect de funcționare",
      intreaba: ["s-au verificat AMBELE rechemări de electromotor?"],
      nota:
        "Una pentru pătrundere de apă și coroziune, alta pentru uzura " +
        "releului. Fereastra e lungă - din 2015 până în 2021 - deci se " +
        "verifică inclusiv pe exemplarele de început. Ambele sunt recente " +
        "(2025-2026), deci multe mașini n-au fost încă duse.",
    },
    {
      ce: "hayonul electric se blochează",
      cand: "oricând",
      cost_lei: [1400, 3500],
      gravitate: "mica",
      semne: "nu se mai deschide sau nu se mai închide complet",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "bmw-n63",
  nume: "BMW N63 4.4 V8 bi-turbo",
  verificat: false,
  potrivire: {
    marci: ["bmw"],
    combustibil: "benzina",
    cc: [4300, 4500],
    ani: [2008, 2024],
  },
  modele: ["550i", "M550i", "650i", "750i", "X5 50i", "X6 50i", "X7 M50i", "850i"],
  probleme: [
    {
      ce: "semeringurile de supapă se întăresc și motorul arde ULEI",
      cand: "de la 80.000-120.000 km",
      cost_lei: [12000, 25000],
      gravitate: "mare",
      semne:
        "consum de ulei peste un litru la 3.000 km; fum ALBĂSTRUI la " +
        "pornirea de dimineață, după ce mașina a stat peste noapte",
      intreaba: [
        "cât ulei completează între revizii?",
        "s-au schimbat semeringurile de supapă? ai factura?",
      ],
      nota:
        "Ăsta e defectul care definește motorul, și vine direct din " +
        "construcție: turbinele stau ÎNTRE bancurile de cilindri, în V. " +
        "Căldura lor coace cauciucul semeringurilor, iar uleiul începe să " +
        "treacă în cilindri. " +
        "Verificare gratuită: roagă pe cineva să se uite la evacuare când " +
        "pornești mașina rece, dimineața. Fum albăstrui = semeringuri. Și " +
        "întreabă direct cât ulei completează - peste un litru la 3.000 km " +
        "înseamnă că procesul e deja în curs.",
    },
    {
      ce: "conductele de ulei ale turbinelor se coc și turbinele rămân fără ungere",
      cand: "peste 120.000 km, mai ales dacă motorul se oprea imediat după drum lung",
      cost_lei: [9000, 25000],
      gravitate: "mare",
      semne: "fluierat, fum, pierdere de presiune",
      intreaba: ["s-au schimbat turbinele sau conductele lor de ulei?"],
      nota:
        "Uleiul se carbonizează în conducte de la căldura din V. O turbină " +
        "schimbată fără să se curețe sau să se înlocuiască conducta se " +
        "strică din nou. Obiceiul de a lăsa motorul un minut la ralanti " +
        "după drum lung chiar prelungește viața turbinelor aici.",
    },
    {
      ce: "garniturile de capac culbutori și de carcasă a filtrului de ulei",
      cand: "mai devreme decât pe alte motoare, din cauza căldurii",
      cost_lei: [5000, 10000],
      gravitate: "medie",
      semne: "ulei scurs pe evacuare și pe electromotor; miros puternic de ars",
      intreaba: [],
      nota: "Uleiul ajuns pe electromotor e o problemă în plus, nu doar o pată.",
    },
    {
      ce: "injectoare care curg sau cedează",
      cand: "oricând",
      cost_lei: [2800, 9000],
      gravitate: "medie",
      semne: "rateuri; benzină ajunsă în ulei, care urcă nivelul pe jojă",
      intreaba: [],
    },
  ],
});
