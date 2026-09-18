/* =========================================================
   motoare/date-14.js - cutia Aisin de pe platforma cu tracțiune față
   ---------------------------------------------------------
   BMW folosește ZF pe mașinile cu tracțiune spate, dar pe platforma
   cu tracțiune față - X1 F48, Seria 2 Active Tourer, Seria 1 F40,
   X2 - montează o cutie Aisin. E o cutie diferită, cu alte defecte,
   iar exemplarele de 2016-2017 au un istoric vizibil mai prost.

   De aia merită intrare proprie: cine citește "automată BMW" și se
   gândește la ZF-ul de opt trepte se înșală pe jumătate din gamă.
   ========================================================= */

olxmfRegisterEngine({
  id: "bmw-aisin-8at",
  nume: "Cutie automată Aisin 8 trepte (BMW cu tracțiune față)",
  verificat: false,
  potrivire: {
    marci: ["bmw"],
    ani: [2014, 2024],
    cutie: "automata",
    // Doar pe platforma cu tracțiune față. Restul gamei are ZF.
    titluDa: /\bx1\b|\bx2\b|\bactive\s?tourer\b|\bgran\s?tourer\b|\bf4[05]\b|\bf48\b/i,
  },
  modele: ["X1 F48", "X2 F39", "Seria 2 Active Tourer F45", "Seria 2 Gran Tourer F46", "Seria 1 F40"],
  probleme: [
    {
      ce: "uzura gâtului pompei de ulei și a pachetelor de ambreiaj (exemplarele 2016-2017)",
      cand: "oricând pe exemplarele de început",
      cost_lei: [5000, 15000],
      gravitate: "mare",
      semne:
        "smucituri la viteză mică, patinare, întârziere la cuplarea " +
        "marșarierului; se agravează în timp",
      intreaba: [
        "s-a schimbat uleiul de cutie? la ce kilometraj?",
        "simți vreo smucitură la mers la pas sau la băgat în marșarier?",
      ],
      nota:
        "Exemplarele din 2016-2017 au istoricul cel mai prost. Din 2018, " +
        "pe unele modele s-a trecut pe o cutie cu dublu ambreiaj, care se " +
        "comportă mai bine. Proba se face OBLIGATORIU în trafic lent, nu " +
        "pe șosea: la viteză de croazieră nu se simte nimic.",
    },
    {
      ce: "uleiul de cutie, prezentat ca fiind pe viață",
      cand: "recomandat la 60.000-80.000 km",
      cost_lei: [1500, 3000],
      gravitate: "medie",
      semne: "schimbări tot mai dure și ezitări, pe măsură ce uleiul îmbătrânește",
      intreaba: ["ai factura de schimb de ulei la cutie?"],
      nota:
        "Producătorul nu comunică limpede că uleiul trebuie schimbat, așa " +
        "că foarte multe exemplare n-au primit niciodată ulei nou. Pe o " +
        "cutie care costă mii de lei să o repari, schimbul e cea mai " +
        "ieftină asigurare de pe mașină.",
    },
  ],
});
