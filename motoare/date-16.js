/* =========================================================
   motoare/date-16.js - 3.2 FSI V6 și 4.0 TFSI V8
   ---------------------------------------------------------
   Ultimele două motoare Audi care lipseau.

   3.2 FSI e V6-ul aspirat de pe A6 C6 și A4 - fără turbină, deci fără
   niciunul dintre defectele ei, dar cu lanțul tot în spatele
   motorului. Aceeași poveste ca la V6-ul diesel.

   4.0 TFSI V8 e mai rar pe OLX România, dar are o rechemare pe care
   n-ai voie s-o ratezi: sita de ulei a turbinelor se înfundă și le
   omoară. Reparația costă cât o mașină.
   ========================================================= */

olxmfRegisterEngine({
  id: "vag-32-fsi-v6",
  nume: "Audi 3.2 FSI V6 aspirat",
  verificat: false,
  potrivire: {
    marci: VAG,
    combustibil: "benzina",
    cc: [3100, 3250],
    ani: [2004, 2011],
    // Reversul regulii de la VR6.
    titluNu: /\bvr6\b|\br32\b/i,
  },
  modele: ["A6 C6", "A4 B7/B8", "A5", "A3 8P (3.2 quattro)", "Q7", "TT 8J"],
  bun:
    "V6 aspirat, fără turbină - deci fără niciunul dintre defectele " +
    "scumpe ale motoarelor supraalimentate din aceeași perioadă. Trece de " +
    "200.000 km fără dramă la partea de bază.",
  probleme: [
    {
      ce: "întinzătoarele de lanț, iar lanțul e în SPATELE motorului",
      cand: "peste 120.000 km",
      cost_lei: [8000, 16000],
      gravitate: "mare",
      semne:
        "zăngănit la pornirea la rece, primele 10-30 de secunde. Un ticăit " +
        "scurt e normal; unul susținut nu e",
      intreaba: [
        "s-a schimbat vreun întinzător de lanț? ai factura?",
        "pot să vin dimineața să-l pornesc eu, complet rece?",
      ],
      nota:
        "Cea mai importantă verificare de pe motorul ăsta, și e gratuită. " +
        "Ca la V6-ul diesel, lanțul e în spate - deci se scoate motorul ca " +
        "să ajungi la el. De aia intervalul de cost e atât de mare: " +
        "manopera depășește cu mult piesele.",
    },
    {
      ce: "depuneri de calamină pe supapele de admisie",
      cand: "peste 100.000 km",
      cost_lei: [1800, 3000],
      gravitate: "medie",
      semne: "ralanti neregulat, rateuri, pierdere treptată de putere",
      intreaba: ["s-a făcut vreodată curățare la admisie?"],
    },
    {
      ce: "clapetele din galeria de admisie se gripează",
      cand: "peste 120.000 km",
      cost_lei: [1400, 3000],
      gravitate: "medie",
      semne: "martor de motor, ralanti prost",
      intreaba: [],
    },
    {
      ce: "scurgeri de ulei: capace de culbutori, solenoizi, capace de distribuție",
      cand: "peste 120.000 km",
      cost_lei: [1400, 3500],
      gravitate: "mica",
      semne: "ulei pe lateralul motorului și în valea dintre bancurile de cilindri",
      intreaba: [],
    },
    {
      ce: "blocatorul electronic de coloană de direcție",
      cand: "oricând",
      cost_lei: [1000, 3500],
      gravitate: "medie",
      semne: "mașina pur și simplu nu mai pornește",
      intreaba: ["ți-a dat vreodată eroare la coloana de direcție?"],
      nota: "Te lasă în parcare fără niciun avertisment. Pornește și oprește de câteva ori la vizionare.",
    },
    {
      ce: "modulul MMI cedează de la umezeală",
      cand: "oricând",
      cost_lei: [1000, 2500],
      gravitate: "mica",
      semne: "ecran negru, sistem care se restartează în buclă",
      intreaba: ["funcționează tot din MMI?"],
    },
  ],
});

olxmfRegisterEngine({
  id: "vag-40-tfsi-v8",
  nume: "Audi 4.0 TFSI V8 bi-turbo",
  verificat: false,
  potrivire: { marci: VAG, combustibil: "benzina", cc: [3900, 4050], ani: [2012, 2019] },
  modele: ["RS6 C7", "RS7", "S6", "S7", "S8", "A8", "Panamera", "Touareg"],
  bun:
    "Blocul și cutia ZF de opt trepte sunt solide și duc puterea fără " +
    "probleme - exemplare de peste 150.000 km fără cedări majore sunt " +
    "obișnuite. Ce costă la mașina asta nu e motorul, ci tot ce vine cu el.",
  probleme: [
    {
      ce: "sita de ulei a turbinelor se înfundă - RECHEMARE",
      cand: "pe ferestre de producție stabilite pe VIN",
      cost_lei: [0, 40000],
      gravitate: "mare",
      semne:
        "niciunul dinainte. Sita se astupă cu depuneri, turbinele rămân " +
        "fără ulei și se distrug",
      intreaba: [
        "s-a făcut rechemarea pentru sita de ulei a turbinelor? cere confirmarea pe VIN",
      ],
      nota:
        "Singura verificare care chiar contează pe motorul ăsta, și e " +
        "cea mai scumpă dacă o ratezi. ATENȚIE: prelungirea de garanție " +
        "pentru turbine, care se citează des, a fost un program AMERICAN " +
        "pentru A8, RS7, S6, S7 și S8 - NU acoperă un RS6 european. Deci " +
        "presupune că o eventuală reparație de turbine o plătești tu, și " +
        "verifică rechemarea înainte de orice altceva.",
    },
    {
      ce: "suspensia hidraulică DRC, pe exemplarele care o au",
      cand: "peste 100.000 km",
      cost_lei: [10000, 20000],
      gravitate: "mare",
      semne: "scurgeri la amortizoare, gardă la sol inegală, mers dur",
      intreaba: ["are suspensie DRC sau pneumatică? s-a umblat la ea?"],
      nota: "E cea mai scumpă reparație de pe mașină după motor. Întreabă ce fel de suspensie are ÎNAINTE de drum.",
    },
    {
      ce: "plasticele din sistemul de răcire crapă",
      cand: "de la 60.000 km în sus",
      cost_lei: [5000, 9000],
      gravitate: "mare",
      semne: "antigel care scade; pete roz sau violet sub mașină",
      intreaba: ["s-a schimbat pompa de apă sau carcasa de termostat?"],
    },
    {
      ce: "ventilația carterului și separatorul de ulei",
      cand: "între 100.000 și 130.000 km",
      cost_lei: [3500, 6000],
      gravitate: "medie",
      semne: "consum de ulei, martor de motor",
      intreaba: [],
    },
    {
      ce: "suspensia pneumatică",
      cand: "peste 80.000-120.000 km",
      cost_lei: [5000, 10000],
      gravitate: "medie",
      semne: "un colț lăsat dimineața, compresor care lucrează lung",
      intreaba: [],
    },
    {
      ce: "depuneri de calamină pe supapele de admisie",
      cand: "peste 80.000-110.000 km",
      cost_lei: [2800, 4500],
      gravitate: "medie",
      semne: "pierdere de putere și de consum",
      intreaba: [],
    },
    {
      ce: "garniturile pompei de înaltă presiune lasă combustibil în ulei",
      cand: "oricând",
      cost_lei: [2500, 4500],
      gravitate: "medie",
      semne: "nivel de ulei care urcă; miros de benzină pe jojă",
      intreaba: [],
    },
  ],
});
