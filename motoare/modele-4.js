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
    "complet de motorul de sub capotă, iar sub același nume au stat " +
    "motoare foarte diferite: la diesel, M47 (liniștit) apoi N47 (cu " +
    "lanțul în spate); la benzină, N46 cu Valvetronic apoi N43 cu " +
    "injecție directă. Comune tuturor: rugina la puntea spate și apa în " +
    "portbagaj.",

  ce_conteaza:
    "Ce contează e CODUL DE MOTOR, nu anul. Schimbările s-au făcut în " +
    "jurul lui 2007, dar nu la o dată curată pe care să te poți baza: " +
    "există piețe și versiuni la care vechiul motor a mers mai departe. " +
    "Citește codul de pe bloc sau cere confirmarea de la BMW pe seria de " +
    "șasiu. La prețurile astea, un lanț nefăcut costă mai mult decât mașina.",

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
      ce: "Află CODUL de motor, nu doar anul",
      cum:
        "La diesel: M47 e cel liniștit, N47 are lanțul în spatele " +
        "motorului. La benzină: N46 are Valvetronic, N43 are injecție " +
        "directă cu injectoare piezo scumpe. Schimbările s-au făcut în " +
        "jurul lui 2007, dar nu la o dată curată - BMW a listat și un N46 " +
        "de facelift pe unele piețe. Deci data de pe stâlpul ușii ajută, " +
        "dar nu decide. Cere codul din acte sau confirmarea de la BMW.",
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
      ce: "Pornește-l complet RECE",
      cum:
        "La N47, zăngănit dinspre SPATELE motorului, 1-30 de secunde: " +
        "lanțul, iar acolo se scoate motorul ca să ajungi la el. La N43 și " +
        "N46, zăngănit din față: ghidaje de lanț. În ambele cazuri, dacă se " +
        "aude, ori negociezi serios, ori pleci.",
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
      ce: "Cablul pozitiv de baterie se poate freca - pierdere TOTALĂ de curent în mers",
      ani: "campanie germană din mai 2019, fabricație martie 2007 - iulie 2011",
      gravitate: "critica",
      nota:
        "Rămâi fără instalație electrică din mers, nu în parcare. E cea " +
        "mai serioasă de pe generația asta și se verifică doar pe VIN.",
    },
    { ce: "Cablaj la încălzitorul de filtru de motorină", ani: "anumite variante diesel", gravitate: "normala" },
  ],
});
