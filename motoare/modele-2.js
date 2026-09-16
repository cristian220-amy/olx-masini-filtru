/* =========================================================
   motoare/modele-2.js - al doilea lot de modele
   ---------------------------------------------------------
   Aici stă doar ce ține de MAȘINĂ. Ce ține de motor sau de cutie e în
   date*.js și se aplică tuturor mașinilor care îl poartă.
   ========================================================= */

olxmfRegisterModel({
  id: "bmw-seria3-f30",
  nume: "BMW Seria 3 F30",
  verificat: false,
  potrivire: { marca: "bmw", model: "seria 3", ani: [2012, 2019] },

  rezumat:
    "Aceeași mașină ascunde două experiențe complet diferite, în funcție " +
    "de motor. Exemplarele cu N47 au riscul de lanț de distribuție, cele " +
    "cu B47 sunt mult mai liniștite. Restul - direcție, filtru de " +
    "particule, EGR - e comun.",

  ce_conteaza:
    "Ce motor are contează mai mult decât kilometrajul sau dotările. " +
    "N47 sau B47 - asta decide dacă te așteaptă o reparație de 10.000 de lei.",

  verdict: {
    cumpara_daca:
      "găsești un exemplar de după martie 2015 cu B47, sau unul mai vechi " +
      "cu istoric de ulei la intervale scurte și fără zgomot la pornirea la rece",
    evita_daca:
      "face zgomot la pornire la rece, n-are istoric de service, sau a mers " +
      "aproape numai pe distanțe scurte prin oraș",
  },

  intretinere: { anual_lei: [3500, 6500], la_km: 15000 },

  probleme: [
    {
      ce: "caseta de direcție bate peste denivelări mici",
      cand: "oricând",
      cost_lei: [500, 5000],
      gravitate: "medie",
      semne: "bufnitură din față la viteză mică, pe pavaj sau praguri",
      intreaba: ["se aude vreo bufnitură din față când treci peste denivelări?"],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Află CE MOTOR are: N47 sau B47",
      cum:
        "Nu te lua după facelift. B47 a intrat în martie 2015, iar producția " +
        "LCI abia în iulie - deci sunt exemplare pre-facelift care au deja " +
        "B47, și o regulă pe an le clasifică greșit. Citește codul de pe bloc " +
        "sau cere-i BMW-ului să-l confirme după seria de șasiu.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Cere confirmarea rechemării pentru răcitorul EGR",
      cum:
        "E rechemare cu risc de incendiu și se aplică după seria de șasiu, " +
        "nu la toate mașinile. Nu cumpăra fără confirmare de la BMW că s-a " +
        "făcut. A fost extinsă de mai multe ori din 2018 încoace.",
    },
    {
      faza: "La mașină",
      ce: "Pornește-l RECE și ascultă (doar la N47)",
      cum:
        "Zăngănit metalic mai mult de câteva secunde la pornire înseamnă lanț " +
        "întins. Vino dimineața, nu accepta o mașină deja încălzită. Pe un " +
        "B47 riscul e mult mai mic, dar un zgomot tot merită verificat.",
    },
    {
      faza: "În probă",
      ce: "Treci peste praguri și denivelări la viteză mică",
      cum: "Bufnitura din față e casetă de direcție, un defect obișnuit la F30.",
    },
    {
      faza: "În probă",
      ce: "Mergi minimum 20 de minute, inclusiv pe drum deschis",
      cum:
        "Urmărește martorul de filtru de particule, ralanti ridicat sau " +
        "pierdere de putere - toate înseamnă regenerare cu probleme.",
    },
  ],

  rechemari: [
    {
      ce: "Răcitor EGR care crapă - RISC DE INCENDIU",
      ani: "producție dec. 2011 - nov. 2017, după serie de șasiu",
      gravitate: "critica",
      nota: "Cea mai importantă. Extinsă de mai multe ori, se verifică doar cu VIN-ul.",
    },
    { ce: "Software de motor care detectează scurgeri EGR", ani: "dec. 2014 - mar. 2018", gravitate: "normala" },
    { ce: "Airbag Takata", ani: "producție până în ian. 2018, după VIN", gravitate: "critica" },
    { ce: "Sudură la airbag-ul de cortină", ani: "feb.-apr. 2014, serii restrânse", gravitate: "normala" },
    { ce: "Calculator de servodirecție, risc de incendiu", ani: "2015-2016, serii selectate", gravitate: "critica" },
  ],
});

olxmfRegisterModel({
  id: "audi-a5-b8",
  nume: "Audi A5 B8",
  verificat: false,
  potrivire: { marca: "audi", model: "a5", ani: [2008, 2016] },

  rezumat:
    "Platforma B8, aceeași cu A4 și Q5. Motorul diesel e solid și poate " +
    "trece de 250.000 km. Riscul nu e la motor, e la cutie: majoritatea " +
    "exemplarelor sunt automate, iar ambele variante - multitronic și " +
    "S-tronic - au slăbiciuni documentate.",

  ce_conteaza:
    "Cutia contează mai mult decât motorul. Înainte să te uiți la " +
    "kilometraj, află ce cutie are și dacă i s-a schimbat uleiul.",

  verdict: {
    cumpara_daca:
      "poți verifica faptic că s-a făcut întreținerea la cutie, și mașina " +
      "a mers mai mult pe drum lung decât prin oraș",
    evita_daca:
      "are multitronic cu istoric necunoscut, sau a mers aproape numai " +
      "pe distanțe scurte",
  },

  intretinere: { anual_lei: [4000, 7500], la_km: 15000 },

  probleme: [],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă ce cutie are și când i s-a schimbat uleiul",
      cum:
        "Multitronic (CVT) sau S-tronic. Fără un istoric clar de ulei la " +
        "cutie, prețul trebuie să reflecte riscul.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Cere confirmarea rechemării de la încălzirea auxiliară",
      cum: "Conector care se supraîncălzește, cu risc de incendiu. Campania 80C6, exemplare 2011-2015.",
    },
    {
      faza: "În probă",
      ce: "Conduce minimum 20 de minute, până se încălzește cutia",
      cum:
        "Urmărește schimbări dure, ezitare, smucituri între 30 și 50 km/h, " +
        "sau marșarier care intră greu. La rece se comportă bine și când e obosită.",
    },
    {
      faza: "În probă",
      ce: "La varianta de 177 CP: măsoară presiunea de ulei cu manometru",
      cum:
        "Cu motorul cald, la ralanti. Specificația e 1,0-3,5 bar. Motorul " +
        "are doar contact de presiune, nu senzor cu valoare - deci o " +
        "diagnoză obișnuită NU-ți spune nimic aici.",
    },
  ],

  rechemari: [
    {
      ce: "Dieselgate - actualizare software de emisii (motoarele EA189)",
      ani: "2008-2015",
      gravitate: "critica",
      nota:
        "Varianta de 190 CP (cod CNHA) e EA288 și NU intră în Dieselgate. " +
        "Proprietarii raportează consum mai mare și mers mai brutal după actualizare.",
    },
    {
      ce: "Conector de încălzire auxiliară care se supraîncălzește - risc de incendiu",
      ani: "2011-2015 (campania 80C6)",
      gravitate: "critica",
    },
    { ce: "Airbag Takata", ani: "mai ales 2009-2011, după VIN", gravitate: "normala" },
  ],
});
