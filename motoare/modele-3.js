/* =========================================================
   motoare/modele-3.js
   ---------------------------------------------------------
   Caseta de direcție care bate apare și la F20, și la F30. E defect de
   platformă, nu de model - dacă ajungem la multe mașini BMW din
   generația aia, merită un strat separat de platformă. Deocamdată, cu
   două intrări, duplicarea e mai ieftină decât încă un nivel.
   ========================================================= */

olxmfRegisterModel({
  id: "bmw-seria1-f20",
  nume: "BMW Seria 1 F20/F21",
  verificat: false,
  potrivire: { marca: "bmw", model: "seria 1", ani: [2011, 2019] },

  rezumat:
    "Aceeași mașină ascunde trei motoare diferite, iar diferența dintre " +
    "ele decide totul. Până în martie 2015 putea fi N47 de 2.0 sau N47 de " +
    "1.6, ambele cu riscul de lanț. Din martie 2015 a venit B37 de 1.5 cu " +
    "trei cilindri, mult mai liniștit.",

  ce_conteaza:
    "Ce motor are contează mai mult decât orice altceva, iar la 116d sunt " +
    "TREI variante sub același nume, toate de 116 CP: la lansare, în 2011, " +
    "un 2.0 N47; din martie 2012, un 1.6 N47 pe versiunea " +
    "EfficientDynamics - iar cele două s-au vândut în paralel; din martie " +
    "2015, un 1.5 cu trei cilindri, B37. Primele două au lanțul în " +
    "spatele motorului, a treia nu are povestea aia. Deci nici capacitatea " +
    "nu te lămurește singură: și 1.6, și 2.0 sunt N47.",

  verdict: {
    cumpara_daca:
      "găsești un exemplar de după martie 2015 cu B37 și istoric de service, " +
      "sau unul mai vechi cu lanțul schimbat dovedit cu factură",
    evita_daca:
      "e dinainte de 2015, are kilometraj mare și nicio dovadă că s-a umblat " +
      "la lanț, sau a mers numai pe distanțe scurte prin oraș",
  },

  intretinere: { anual_lei: [3500, 6500], la_km: 15000 },

  probleme: [
    {
      ce: "caseta de direcție bate peste denivelări",
      cand: "oricând",
      cost_lei: [500, 4500],
      gravitate: "medie",
      semne: "bufnitură din față la viteză mică",
      intreaba: ["se aude vreo bufnitură din față peste praguri?"],
    },
    {
      ce: "apă în portbagaj",
      cand: "oricând",
      cost_lei: [200, 900],
      gravitate: "mica",
      semne: "umezeală sub mochetă, lângă baterie; poate strica bateria",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Află ce motor are: N47D20, N47D16 sau B37",
      cum:
        "Nu presupune după capacitate. Până în martie 2015 putea fi 2.0 " +
        "(N47D20) sau 1.6 (N47D16, din martie 2012, la EfficientDynamics " +
        "Edition) - ambele cu riscul de lanț. Din martie 2015 e 1.5 cu trei " +
        "cilindri (B37). Verifică data de fabricație de pe stâlpul ușii și " +
        "codul motorului.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Cere confirmarea rechemării pentru răcitorul EGR",
      cum:
        "E rechemare de siguranță, cu risc de incendiu, și acoperă exemplare " +
        "fabricate din martie 2012 până în mai 2019. Se aplică după seria de " +
        "șasiu, nu la toate. Nu cumpăra fără confirmare de la BMW.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Întreabă la ce interval s-a schimbat uleiul",
      cum:
        "La N47, uleiul schimbat la ~10.000 km, nu la intervalul lung din " +
        "carte, e ce ține lanțul în viață. Un istoric de intervale scurte " +
        "valorează mai mult decât un kilometraj mic.",
    },
    {
      faza: "La mașină",
      ce: "Pornește-l complet RECE și ascultă (doar la N47)",
      cum:
        "Zăngănit metalic dinspre spatele motorului, între 1 și 30 de " +
        "secunde. Dacă se aude, e semnul timpuriu de lanț și întinzător " +
        "uzate - motiv de reducere serioasă de preț sau de plecat.",
    },
    {
      faza: "La mașină",
      ce: "Ridică mocheta din portbagaj",
      cum: "Umezeală lângă baterie înseamnă infiltrații pe la stopuri sau aerisiri.",
    },
    {
      faza: "În probă",
      ce: "Treci peste praguri la viteză mică",
      cum: "Bufnitura din față e casetă de direcție, defect obișnuit pe platforma asta.",
    },
  ],

  rechemari: [
    {
      ce: "Răcitor EGR care crapă - RISC DE INCENDIU",
      ani: "producție mar. 2012 - mai 2019, după serie de șasiu",
      gravitate: "critica",
      nota: "Cea mai importantă. Unii proprietari raportează erori noi după intervenție - verifică dacă s-a făcut recent.",
    },
    { ce: "Software de motor care detectează scurgeri EGR", ani: "feb. 2015 - mar. 2018", gravitate: "normala" },
    { ce: "Airbag Takata", ani: "se stabilește după VIN, nu după an", gravitate: "critica" },
  ],
});
