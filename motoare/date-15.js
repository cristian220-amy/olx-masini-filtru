/* =========================================================
   motoare/date-15.js - V6-urile Audi și cuplajul Haldex
   ---------------------------------------------------------
   Astea sunt singurele motoare pe care Audi NU le împarte cu Golf și
   Octavia, deci singurele care lipseau cu adevărat. Restul gamei e
   deja acoperit de cele 19 motoare VAG.

   V6-ul diesel are lanțul în SPATELE motorului, exact ca N47-ul de la
   BMW - se scoate motorul ca să ajungi la el. Aceeași poveste, alt
   producător, preț și mai mare.

   Iar Haldex e echivalentul cutiei de transfer de la BMW: piesa care
   apare pe orice quattro transversal și pe niciun model cu tracțiune
   față. Se strică aproape exclusiv fiindcă nimeni nu-i schimbă uleiul.
   ========================================================= */

olxmfRegisterEngine({
  id: "vag-v6-tdi",
  nume: "VAG 2.7 / 3.0 V6 TDI",
  verificat: false,
  potrivire: { marci: VAG, combustibil: "diesel", cc: [2650, 3010], ani: [2004, 2025] },
  modele: ["A4 B7/B8/B9", "A5", "A6 C6/C7", "A7", "A8", "Q5", "Q7", "Touareg", "Phaeton"],
  bun:
    "Motor puternic și liniștit, care trece de 250.000 km dacă a fost " +
    "întreținut. Problema nu e rezistența, ci prețul fiecărei reparații: " +
    "e V6, are lanțul în spate, iar aproape nimic nu se face repede.",
  probleme: [
    {
      ce: "întinzătorul de lanț, iar lanțul e în SPATELE motorului",
      cand: "peste 150.000 km",
      cost_lei: [6000, 16000],
      gravitate: "mare",
      semne:
        "zăngănit metalic la pornirea la rece, în primele 2-30 de secunde: " +
        "întinzătorul pierde presiunea de ulei peste noapte",
      intreaba: [
        "s-a schimbat lanțul de distribuție? ai factura?",
        "pot să vin dimineața să-l pornesc eu, complet rece?",
      ],
      nota:
        "Exact aceeași poveste ca la N47-ul de la BMW: ca să ajungi la " +
        "lanț, se scoate motorul. De aia intervalul de cost e atât de mare - " +
        "manopera e mai scumpă decât piesele. Proba de dimineață, cu " +
        "motorul stins peste noapte, e singura care contează. Exemplarele " +
        "de facelift au întinzător revizuit.",
    },
    {
      ce: "injectoare piezo",
      cand: "peste 150.000 km, mai des pe exemplarele de început",
      cost_lei: [4500, 12000],
      gravitate: "mare",
      semne: "rateuri, mers neregulat, pornire grea",
      intreaba: ["s-au schimbat injectoarele? câte și când?"],
      nota:
        "Se schimbă rar unul singur. Un injector care curge intern poate " +
        "ajunge să spargă un piston, deci nu e o problemă de amânat. " +
        "Versiunile de după 2008 sunt considerate mai bune. " +
        "ATENȚIE la o confuzie frecventă: pentru injectoarele V6 NU a " +
        "existat rechemare. Producătorul a tratat problema printr-un " +
        "buletin tehnic, care se aplică doar dacă mașina are simptomele și " +
        "doar pe anumite serii. Acțiunea de injectoare despre care se " +
        "vorbește pe internet a fost pentru motoarele de 2.0 cu pompe-duze, " +
        "nu pentru V6. Deci nu te baza pe ea - cere să se citească valorile " +
        "de corecție ale injectoarelor la un service care știe motorul.",
    },
    {
      ce: "tijele clapetelor din galeria de admisie se uzează",
      cand: "peste 150.000 km",
      cost_lei: [1800, 5000],
      gravitate: "medie",
      semne: "martor de motor aprins, pierdere de putere; pică la ITP",
      intreaba: ["s-a umblat la galeria de admisie?"],
      nota: "Tijele de plastic dintre actuator și clapete se uzează. Defect clasic al motorului.",
    },
    {
      ce: "actuatorul de turbină se gripează",
      cand: "peste 150.000 km",
      cost_lei: [1400, 4500],
      gravitate: "medie",
      semne: "intrare în avarie, pierdere bruscă de putere",
      intreaba: ["a intrat vreodată în avarie?"],
    },
    {
      ce: "valva și răcitorul EGR",
      cand: "peste 150.000 km",
      cost_lei: [2000, 4500],
      gravitate: "medie",
      semne: "mers neregulat; antigel care scade fără pată vizibilă, dacă răcitorul crapă",
      intreaba: [],
    },
    {
      ce: "valva de antigel și garnitura de la răcitorul de ulei, în V-ul motorului",
      cand: "peste 150.000 km",
      cost_lei: [2500, 8000],
      gravitate: "mare",
      semne:
        "antigel sau ulei care scad fără baltă pe jos; urme albe " +
        "cristalizate sau umezeală între cele două bănci de cilindri",
      intreaba: [],
      nota:
        "Piesele în sine nu sunt scumpe. Manopera e, fiindcă totul stă " +
        "ADÂNC în V-ul motorului și se desface jumătate din el ca să " +
        "ajungi. Verificare gratuită și dintre cele mai bune de pe " +
        "motorul ăsta: deschizi capota și te uiți ÎNTRE chiulase, nu pe " +
        "deasupra motorului.",
    },
    {
      ce: "presiune mică de ulei la ralanti (pompă cu comandă variabilă, EA897 evo)",
      cand: "pe exemplarele fabricate înainte de martie 2020",
      cost_lei: [900, 14000],
      gravitate: "mare",
      semne:
        "de obicei niciunul, până apare o avertizare pe bord sau se " +
        "aude lanțul de distribuție",
      intreaba: ["s-a făcut actualizarea de software pentru pompa de ulei?"],
      nota:
        "Pompa e comandată după hartă și ține presiunea INTENȚIONAT mică " +
        "la ralanti, ca să scadă consumul. Pe exemplarele vechi, asta " +
        "uzează lanțul de distribuție și lagărele de turbină - adică " +
        "exact cele două reparații scumpe ale motorului. Există " +
        "actualizare de software. Se aplică doar versiunilor moderne " +
        "(A6 C8, A7 C8, Q7 4M, Q8, Touareg CR).",
    },
    {
      ce: "cutia automată Tiptronic trepidează dacă nu i s-a schimbat uleiul",
      cand: "peste 150.000 km fără schimb",
      cost_lei: [3000, 10000],
      gravitate: "mare",
      semne: "trepidații între trepte, la cald",
      intreaba: ["s-a schimbat uleiul de cutie? la ce kilometraj?"],
      nota:
        "Cutia e solidă, dar uleiul se schimbă - producătorul îl dă la " +
        "150.000 km, iar la o mașină folosită greu sau cu trecut necunoscut, " +
        "mai devreme. Un exemplar de 250.000 km fără niciun schimb e risc real.",
    },
    {
      ce: "fulia amortizor de pe vibrochen se delaminează",
      cand: "peste 150.000 km",
      cost_lei: [1000, 2800],
      gravitate: "medie",
      semne: "inelul exterior al fuliei oscilează sau se mișcă vizibil, cu motorul pornit",
      intreaba: [],
      nota: "Dacă se desprinde, aruncă cureaua de accesorii și te lasă în drum. Se vede cu ochiul liber.",
    },
    {
      ce: "ventilația carterului se înfundă și împinge ulei în admisie",
      cand: "peste 150.000 km",
      cost_lei: [1400, 3500],
      gravitate: "medie",
      semne: "consum de ulei, scurgeri, ulei în furtunurile de admisie",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "vag-v6-tfsi-compresor",
  nume: "Audi 3.0 TFSI V6 cu COMPRESOR mecanic",
  verificat: false,
  potrivire: { marci: VAG, combustibil: "benzina", cc: [2900, 3010], ani: [2008, 2018] },
  modele: ["S4 B8", "S5", "A6 C7 3.0 TFSI", "A7", "Q5 SQ5", "Q7"],
  bun:
    "Unul dintre cele mai sigure motoare de performanță făcute de Audi: " +
    "nu are turbină, ci compresor mecanic, deci răspunde instantaneu și " +
    "n-are nicio piesă de turbo care să cedeze. Trece lejer de 200.000 km. " +
    "Exemplarele de facelift, din februarie 2012 încolo, au primit " +
    "îmbunătățiri reale la răcire, la mecatronică și la ventilația " +
    "carterului.",
  probleme: [
    {
      ce: "supapa de ventilație a carterului, montată SUB compresor",
      cand: "peste 100.000 km",
      cost_lei: [1500, 5500],
      gravitate: "medie",
      semne: "consum de ulei, ralanti neregulat, pierdere de presiune",
      intreaba: ["cât ulei consumă la 1.000 km?"],
      nota:
        "Piesa nu e scumpă - manopera e. Ca să ajungi la ea, se scoate " +
        "compresorul de deasupra motorului. De aia orice lucrare de acolo " +
        "costă de câteva ori mai mult decât ai crede uitându-te la piesă. " +
        "Dacă se scoate compresorul oricum, merită făcute toate odată.",
    },
    {
      ce: "pompa de apă și carcasa de termostat, din plastic",
      cand: "mai ales pe exemplarele dinainte de 2012",
      cost_lei: [2200, 5000],
      gravitate: "mare",
      semne: "pierdere de antigel, urme în jurul termostatului",
      intreaba: ["s-a schimbat pompa de apă sau termostatul?"],
    },
    {
      ce: "întinzătoarele de lanț de sus",
      cand: "peste 120.000 km",
      cost_lei: [4500, 10000],
      gravitate: "mare",
      semne: "zăngănit scurt la pornirea la rece, de o secundă sau mai mult",
      intreaba: ["s-a schimbat vreun întinzător de lanț?"],
      nota:
        "Există întinzătoare revizuite. Producătorul a scos un buletin " +
        "tehnic, nu o rechemare - deci NU s-a făcut automat pe toate " +
        "mașinile. Întreabă explicit, nu presupune.",
    },
    {
      ce: "capacele de distribuție pierd ulei",
      cand: "pe exemplarele cu kilometraj mare",
      cost_lei: [5000, 12000],
      gravitate: "medie",
      semne: "scurgeri de ulei în spatele motorului",
      intreaba: [],
      nota: "Ieftin ca piesă, foarte scump ca manoperă - se ajunge greu acolo.",
    },
    {
      ce: "depuneri de calamină pe supapele de admisie",
      cand: "peste 100.000 km",
      cost_lei: [2000, 3500],
      gravitate: "mica",
      semne: "ralanti neregulat, rateuri, pierdere de putere",
      intreaba: [],
      nota: "Și curățarea cere scos compresorul, deci se face odată cu altceva.",
    },
    {
      ce: "tampoanele hidraulice de motor curg",
      cand: "peste 120.000 km",
      cost_lei: [1400, 3000],
      gravitate: "mica",
      semne: "vibrații și pocnituri la ralanti",
      intreaba: [],
    },
    {
      ce: "fulia de pe vibrochen se delaminează",
      cand: "peste 120.000 km",
      cost_lei: [1400, 3500],
      gravitate: "medie",
      semne: "inelul exterior al fuliei se mișcă sau oscilează vizibil",
      intreaba: [],
      nota: "Dacă se desprinde complet, rupe cureaua de accesorii. Se vede cu ochiul liber, cu motorul pornit.",
    },
    {
      ce: "contactorul de presiune a uleiului (exemplarele dinainte de 2012)",
      cand: "oricând",
      cost_lei: [500, 1200],
      gravitate: "mica",
      semne: "motorul refuză să treacă de 4.000 rpm",
      intreaba: [],
      nota: "Sperie rău - pare defect grav de motor - dar e o piesă ieftină. Merită știut înainte să plătești o diagnoză scumpă.",
    },
  ],
});

olxmfRegisterEngine({
  id: "vag-haldex",
  nume: "Cuplaj Haldex (quattro / 4Motion transversal)",
  verificat: false,
  potrivire: {
    marci: VAG,
    ani: [1998, 2025],
    // Doar pe exemplarele cu tracțiune integrală.
    titluDa: /\bquattro\b|\b4motion\b|\b4x4\b|\b4drive\b/i,
    // ...dar NU pe orice quattro. Haldex-ul e doar pe mașinile cu motorul
    // montat TRANSVERSAL: A3, TT, Q3, Golf, Tiguan. Cele cu motorul
    // longitudinal - A4, A5, A6, Q5, Q7, Q8 - au cu totul alt sistem,
    // cu diferențial central, care n-are nici pompă, nici filtru de
    // schimbat. Un Q7 nu trebuie să primească avertizarea asta.
    titluNu: /\bq[5-8]\b|\ba[4-8]\b|\bs[4-8]\b|\brs\s?[4-7]\b|\btouareg\b|\bcayenne\b/i,
  },
  modele: ["A3 quattro", "TT quattro", "Q3", "S3", "Golf 4Motion", "Tiguan", "Octavia 4x4"],
  probleme: [
    {
      ce: "pompa și calculatorul de Haldex cedează dacă nu s-a schimbat uleiul",
      cand: "uleiul și filtrul se schimbă la 30.000-40.000 km",
      cost_lei: [1400, 3500],
      gravitate: "medie",
      semne:
        "mașina devine, practic, cu tracțiune față - nu dă niciun mesaj, " +
        "pur și simplu nu mai trage în spate",
      intreaba: [
        "s-a schimbat vreodată uleiul și filtrul de Haldex? la ce km?",
      ],
      nota:
        "Cel mai important lucru de știut: Haldex-ul NU te anunță când " +
        "moare. Mașina merge la fel, doar că nu mai e quattro - și mulți " +
        "proprietari nici nu-și dau seama. Schimbul de ulei costă câteva " +
        "sute de lei și se face la 30-40.000 km, dar e sărit aproape " +
        "sistematic fiindcă nu-l cere nimeni. " +
        "Test: pe o suprafață alunecoasă, la viteză mică, verifică dacă " +
        "trag toate patru roțile. Dacă nu, cuplajul e mort sau uleiul e " +
        "terminat.",
    },
  ],
});
