/* =========================================================
   motoare/modele-4.js - BMW Seria 1 E87
   ---------------------------------------------------------
   Se suprapune cu F20 în 2011, intenționat: în anul ăla se vând ambele
   generații, iar extensia arată amândouă în loc să aleagă ea greșit.
   ========================================================= */

olxmfRegisterModel({
  id: "bmw-seria1-e87",
  nume: "BMW Seria 1 E87/E81",
  verificat: false,
  potrivire: { marca: "bmw", model: "seria 1", ani: [2004, 2011] },

  rezumat:
    "Prima Serie 1, cu tracțiune spate. Fiabilitatea depinde aproape " +
    "complet de motor: până în martie 2007 e M47, care nu are problema de " +
    "lanț; după, e N47, care o are. Comune ambelor: clapetele de admisie, " +
    "rugina la puntea spate și apa în portbagaj.",

  ce_conteaza:
    "Martie 2007 e linia care desparte totul: înainte M47 (liniștit), după " +
    "N47 (cu lanțul în spatele motorului). La prețurile astea, un lanț " +
    "nefăcut costă mai mult decât mașina.",

  verdict: {
    cumpara_daca:
      "găsești un exemplar dinainte de 2007 cu M47, sau unul cu N47 la care " +
      "lanțul s-a schimbat și ai factura",
    evita_daca:
      "e N47 cu kilometraj mare, fără dovadă de lanț, sau are punte spate " +
      "ruginită serios",
  },

  intretinere: { anual_lei: [3500, 6500], la_km: 15000 },

  probleme: [
    {
      ce: "rugină la puntea spate",
      cand: "pe exemplarele vechi, mai ales cele ținute afară",
      cost_lei: [800, 4000],
      gravitate: "mare",
      semne: "rugină groasă sau tablă care se exfoliază pe marginile de jos",
      intreaba: ["s-a umblat la puntea spate? are rugină?"],
      nota: "E problemă structurală: poate pica la ITP și nu se repară ieftin.",
    },
    {
      ce: "apă în portbagaj, care strică modulul de senzori de parcare",
      cand: "oricând",
      cost_lei: [150, 1200],
      gravitate: "mica",
      semne: "umezeală sub mochetă; senzorii de parcare încep să dea rateuri",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Află data de fabricație: înainte sau după martie 2007",
      cum:
        "Înainte = M47 de 122 CP, mult mai liniștit. După = N47 de 143 CP, " +
        "cu riscul de lanț. Data e pe autocolantul de pe stâlpul ușii, nu te " +
        "lua după anul din anunț.",
    },
    {
      faza: "La mașină",
      ce: "Uită-te sub mașină, la puntea spate",
      cum:
        "Marginile de jos. Ciocănește ușor cu o șurubelniță ca să vezi cât " +
        "material a mai rămas. Rugina serioasă e picată la ITP.",
    },
    {
      faza: "La mașină",
      ce: "Pornește-l complet RECE (doar la N47)",
      cum:
        "Zăngănit metalic dinspre spatele motorului, 1-30 de secunde. Dacă " +
        "se aude, negociezi serios sau pleci.",
    },
    {
      faza: "La mașină",
      ce: "Ridică mocheta din portbagaj",
      cum: "Umezeală înseamnă infiltrații pe la aerisiri sau stopuri.",
    },
    {
      faza: "În probă",
      ce: "Pornește din loc lin, de câteva ori",
      cum: "Vibrații la punctul de priză înseamnă ambreiaj sau volantă bimasă.",
    },
  ],

  rechemari: [
    {
      ce: "Răcitor EGR care crapă - risc de incendiu",
      ani: "exemplare diesel din 2010-2011; acoperirea depinde de țară și de VIN",
      gravitate: "critica",
      nota: "Nu acoperă toate N47-urile. Se verifică doar cu seria de șasiu.",
    },
    { ce: "Airbag Takata", ani: "campanii pe 2004-2005 și 2006-2008", gravitate: "critica" },
    {
      ce: "Conexiunea de plus a bateriei",
      ani: "fabricație mar. 2007 - iul. 2011",
      gravitate: "normala",
      nota: "Dacă cedează, rămâi fără instalație electrică și fără motor.",
    },
    { ce: "Cablaj la încălzitorul de filtru de motorină", ani: "anumite variante diesel", gravitate: "normala" },
  ],
});
