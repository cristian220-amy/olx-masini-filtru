/* =========================================================
   motoare/modele-12.js - SUV-urile BMW: X1, X3, X5
   ---------------------------------------------------------
   Până acum aveam motoarele lor, dar nicio caroserie. Iar la un SUV,
   caroseria aduce lucruri care nu există deloc pe o berlină: cutia de
   transfer, suspensia pneumatică, hayonul care lasă apa să intre.

   Cutia de transfer e scrisă o singură dată, în date-13.js, fiindcă e
   aceeași piesă pe toate. Aici stă doar ce e specific fiecărei mașini.
   ========================================================= */

olxmfRegisterModel({
  id: "bmw-x1-e84",
  nume: "BMW X1 E84",
  verificat: false,
  potrivire: { marca: "bmw", model: "x1", ani: [2009, 2015] },

  rezumat:
    "Primul SUV compact BMW și, spre deosebire de cel care i-a urmat, " +
    "construit pe platforma cu tracțiune SPATE a lui E90. Se conduce mai " +
    "degrabă ca un break înălțat decât ca un SUV, iar piesele se găsesc " +
    "ușor fiindcă le împarte cu Seria 1 și Seria 3.",

  ce_conteaza:
    "Aproape totul depinde de N47 și de lanțul lui din spatele motorului. " +
    "Exemplarele de după 2011 au varianta îmbunătățită. Iar dacă e " +
    "xDrive, se adaugă cutia de transfer, pe care versiunile sDrive n-o au " +
    "deloc - o grijă în minus și câteva mii de lei de risc mai puțin.",

  verdict: {
    cumpara_daca:
      "e de după 2011, cu dovadă de ulei schimbat des, și nu zăngăne la pornirea la rece",
    evita_daca:
      "zăngăne dimineața, sau e xDrive cu martoare de 4x4 aprinse și anvelope nepotrivite între ele",
  },

  intretinere: { anual_lei: [3500, 7000], la_km: 15000 },

  probleme: [],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă dacă e sDrive sau xDrive",
      cum:
        "sDrive n-are cutie de transfer deloc, deci scapi de cea mai " +
        "costisitoare piesă specifică unui SUV. La preț egal, sDrive e " +
        "mașina mai liniștită.",
    },
    {
      faza: "La mașină",
      ce: "Pornește-l complet rece și ascultă dinspre spatele motorului",
      cum:
        "Zăngănit metalic dinspre zona cutiei de viteze, 5-30 de secunde, " +
        "înseamnă lanț uzat. Cu cât ține mai mult, cu atât e mai urgent.",
    },
    {
      faza: "La mașină",
      ce: "Uită-te la profilul tuturor celor patru anvelope",
      cum:
        "La xDrive, anvelope cu uzuri diferite fac ambreiajul din cutia de " +
        "transfer să patineze permanent. E cauza cea mai des ignorată a unei " +
        "reparații de mii de lei.",
    },
    {
      faza: "În probă",
      ce: "Dacă e xDrive, fă cercuri strânse la pas, în ambele sensuri",
      cum:
        "Trepidații, pocnituri sau martor de 4x4 aprins = cutie de transfer. " +
        "Ascultă și după oprirea motorului: un clic dinspre centrul mașinii " +
        "e semn de actuator.",
    },
  ],

  rechemari: [
    { ce: "Răcitorul EGR - risc de incendiu", ani: "motoare N47 și B47, pe VIN", gravitate: "critica" },
    { ce: "Airbaguri Takata", ani: "fabricație 2012-2015", gravitate: "critica" },
    { ce: "Pompa de vacuum de frână", ani: "anumite exemplare 2009-2016", gravitate: "critica" },
  ],
});

olxmfRegisterModel({
  id: "bmw-x1-f48",
  nume: "BMW X1 F48",
  verificat: false,
  potrivire: { marca: "bmw", model: "x1", ani: [2015, 2022] },

  rezumat:
    "ATENȚIE: generația asta trece pe TRACȚIUNE FAȚĂ, pe platforma " +
    "împărțită cu MINI Countryman. N-are nimic de-a face cu E84 dinaintea " +
    "ei. În schimb e mult mai spațioasă înăuntru, iar motorul B47 e o " +
    "îmbunătățire reală față de N47.",

  ce_conteaza:
    "Cutia nu mai e ZF. E o Aisin cu opt trepte, iar uleiul ei trebuie " +
    "schimbat - lucru pe care producătorul nu-l comunică limpede " +
    "proprietarilor. O cutie fără niciun schimb de ulei e un risc pe care " +
    "îl moștenești tu. Varianta cu manuală nu are grija asta.",

  verdict: {
    cumpara_daca:
      "ai confirmarea pe VIN pentru rechemarea de răcitor EGR și, dacă e " +
      "automată, factura de ulei de cutie",
    evita_daca:
      "e automată fără niciun schimb de ulei documentat, sau simți " +
      "trepidații la viteză mică",
  },

  intretinere: { anual_lei: [3000, 5500], la_km: 15000 },

  probleme: [
    {
      ce: "tampoanele de motor cedează mai devreme decât ar trebui",
      cand: "raportat des pe generația asta",
      cost_lei: [900, 2500],
      gravitate: "medie",
      semne: "vibrații în habitaclu și pocnituri la schimbarea treptelor",
      intreaba: [],
      nota:
        "Se testează simplu: cu motorul pornit și piciorul pe frână, " +
        "accelerează scurt. Un tampon cedat dă o zguduitură clară în " +
        "habitaclu.",
    },
    {
      ce: "cutia automată Aisin de opt trepte, cu ulei vechi",
      cand: "peste 100.000 km fără schimb",
      cost_lei: [1000, 8000],
      gravitate: "mare",
      semne: "schimbări dure, trepidații la viteză mică, vibrație de convertizor",
      intreaba: ["s-a schimbat uleiul de cutie? la ce kilometraj?"],
    },
    {
      ce: "brațe și bucșe de suspensie față",
      cand: "peste 80.000 km",
      cost_lei: [1000, 3500],
      gravitate: "medie",
      semne: "pocnituri peste denivelări",
      intreaba: [],
    },
    {
      ce: "caseta de direcție electrică pocnește",
      cand: "oricând",
      cost_lei: [350, 5500],
      gravitate: "mica",
      semne: "pocnitură peste denivelări mici, la viteză mică",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Verifică pe VIN rechemarea de răcitor EGR",
      cum:
        "Risc de incendiu, extinsă de mai multe ori până în 2024. BMW a " +
        "dat 15 ani de acoperire de la prima înmatriculare, inclusiv pentru " +
        "pagubele produse - deci merită insistat, nu e o formalitate.",
    },
    {
      faza: "La mașină",
      ce: "Cu motorul pornit și frâna apăsată, accelerează scurt",
      cum: "Zguduitură puternică în habitaclu = tampon de motor cedat. Ieftin, dar pune-l în preț.",
    },
    {
      faza: "În probă",
      ce: "Treci peste praguri de viteză, încet",
      cum: "Pocnituri din față = brațe sau casetă de direcție. Amândouă sunt frecvente aici.",
    },
  ],

  rechemari: [
    {
      ce: "Răcitorul EGR - risc de incendiu",
      ani: "motoare B47; campania din 2024 documentează producție de X1 până în 2022",
      gravitate: "critica",
      nota: "Acoperire extinsă la 15 ani de la prima înmatriculare, inclusiv pentru pagubele produse.",
    },
    {
      ce: "Actualizare de software ca o scurgere de EGR să nu treacă nedetectată",
      ani: "exemplare diesel din 2016, pe VIN",
      gravitate: "normala",
    },
    { ce: "Airbaguri Takata", ani: "fabricație 2016-2017", gravitate: "critica" },
  ],
});

olxmfRegisterModel({
  id: "bmw-x3-e83",
  nume: "BMW X3 E83",
  verificat: false,
  potrivire: { marca: "bmw", model: "x3", ani: [2003, 2010] },

  rezumat:
    "Primul X3, construit în Austria. Toate au tracțiune integrală, fără " +
    "excepție. Piesele se găsesc bine fiindcă le împarte cu E46 și E90. " +
    "La vârsta asta, uzura de vârstă e garantată - nu e o întrebare, e un " +
    "buget.",

  ce_conteaza:
    "Anul spune ce motor are, iar cele două au griji complet diferite: " +
    "până în 2007 e M47TU2 de 150 CP, unde problema sunt CLAPETELE de " +
    "admisie; din 2007 e N47 de 177 CP, unde problema e LANȚUL din spatele " +
    "motorului. Prima se rezolvă cu 500 de lei preventiv, a doua costă " +
    "cât mașina.",

  verdict: {
    cumpara_daca:
      "e un M47TU2 cu clapetele blindate, cu cutia de transfer sănătoasă " +
      "și cu anvelope la fel pe toate patru",
    evita_daca: "e N47 care zăngăne la rece, sau trepidează la viraj strâns",
  },

  intretinere: { anual_lei: [3500, 6500], la_km: 15000 },

  probleme: [
    {
      ce: "cardanul din față și cruciile se uzează",
      cand: "peste 150.000 km",
      cost_lei: [1400, 3500],
      gravitate: "medie",
      semne: "vibrație și pocnituri la accelerare",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Află anul exact de fabricație",
      cum:
        "Până în 2007 e M47TU2, de 150 CP, numai cu manuală. Din 2007 e " +
        "N47, de 177 CP, și abia atunci a apărut și automata. Deci dacă " +
        "anunțul zice automată, aproape sigur e N47 - adică varianta cu lanț.",
    },
    {
      faza: "La mașină",
      ce: "Dacă e M47, uită-te după dopuri de aluminiu pe galeria de admisie",
      cum:
        "Alea înseamnă că s-au blindat clapetele - e un PLUS. Dacă sunt " +
        "clapetele originale, bugetează câteva sute de lei pentru blindare, " +
        "imediat după cumpărare.",
    },
    {
      faza: "La mașină",
      ce: "Dacă e N47, pornește-l complet rece",
      cum: "Zăngănit dinspre spatele motorului, 10-30 de secunde = lanț. E cea mai scumpă reparație de aici.",
    },
    {
      faza: "În probă",
      ce: "Viraj complet, la pas, în ambele sensuri",
      cum: "Clic, pocnitură sau blocaj = cutia de transfer. Verifică și martorul de 4x4.",
    },
  ],

  rechemari: [
    {
      ce: "Încălzitorul filtrului de motorină - risc de incendiu",
      ani: "diesel fabricate 20 august 2008 - 12 iunie 2009 (înregistrarea germană spune octombrie 2008 - iunie 2009)",
      gravitate: "critica",
    },
    {
      ce: "Airbaguri Takata",
      ani: "listele diferă de la o țară la alta; în Franța acoperă exemplare 1 iulie 2003 - 23 august 2010",
      gravitate: "critica",
      nota: "BMW cere confirmare pe VIN, nu pe an - listele naționale nu se suprapun.",
    },
    {
      ce: "Campanie tehnică pentru întinzătorul de lanț N47",
      ani: "fabricație februarie 2007 - iunie 2008",
      gravitate: "critica",
    },
  ],
});

olxmfRegisterModel({
  id: "bmw-x3-f25",
  nume: "BMW X3 F25",
  verificat: false,
  potrivire: { marca: "bmw", model: "x3", ani: [2010, 2017] },

  rezumat:
    "Generația care a făcut din X3 o alternativă serioasă la Q5 și XC60. " +
    "Consum bun pentru un SUV, cutie ZF 8HP foarte bună, spațiu real. " +
    "Fiabilitatea depinde aproape complet de anul de fabricație.",

  ce_conteaza:
    "FACELIFTUL DIN 2014 SCHIMBĂ MOTORUL: până atunci e N47 de 184 CP, cu " +
    "lanțul în spate; după, e B47 de 190 CP, net mai liniștit. E cea mai " +
    "importantă diferență de pe mașină și se citește de pe autocolantul de " +
    "pe stâlpul ușii, nu din anunț.",

  verdict: {
    cumpara_daca: "e de după 2014, cu B47, și cu rechemarea de răcitor EGR confirmată pe VIN",
    evita_daca: "e N47 care zăngăne la rece, sau n-are niciun act de întreținere",
  },

  intretinere: { anual_lei: [3500, 6500], la_km: 15000 },

  probleme: [
    {
      ce: "caseta de direcție electrică pocnește",
      cand: "oricând",
      cost_lei: [350, 6500],
      gravitate: "medie",
      semne: "pocnitură peste denivelări mici, la viteză mică",
      intreaba: [],
      nota: "Foarte frecventă pe generația asta. Nu e periculoasă, dar e enervantă și scumpă dacă se schimbă caseta.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Cere data de fabricație de pe stâlpul ușii",
      cum: "Înainte de 2014 = N47, cu lanțul în spate. După = B47. E diferența cea mai mare de pe mașină.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Cere pe VIN confirmarea pentru răcitorul EGR",
      cum:
        "Risc de incendiu, extinsă de mai multe ori din 2018. O reparație " +
        "veche nu dovedește că mașina e în afara scopului actual - întreabă " +
        "în câte runde a fost inclusă.",
    },
    {
      faza: "La mașină",
      ce: "Dacă e N47, pornește-l complet rece",
      cum: "Zăngănit peste câteva secunde = lanț întins. Ori negociezi serios, ori pleci.",
    },
    {
      faza: "În probă",
      ce: "Viraj strâns la pas, apoi praguri de viteză",
      cum: "Trepidații la viraj = cutie de transfer. Pocnituri peste praguri = casetă de direcție.",
    },
  ],

  rechemari: [
    {
      ce: "Răcitorul EGR - risc de incendiu",
      ani: "diesel, extinsă de mai multe ori din 2018; se stabilește pe VIN și pe perioadă de fabricație",
      gravitate: "critica",
    },
    {
      ce: "Remediere de emisii, hardware și software (campania germană 14099R)",
      ani: "N47 Euro 5 xDrive20d fabricate 2010-2014",
      gravitate: "normala",
    },
    { ce: "Prinderea ISOFIX pentru scaunul de copil", ani: "fabricație până în aprilie 2016", gravitate: "critica" },
    { ce: "Airbaguri Takata", ani: "fabricație 2011-2017, în mai multe runde", gravitate: "critica" },
    {
      ce: "Campanii care NU se aplică unui diesel",
      ani: "-",
      gravitate: "normala",
      nota: "Conectorul de pompă de apă electrică și pompa de vacuum de frână acoperă motoarele N20 pe BENZINĂ.",
    },
  ],
});

olxmfRegisterModel({
  id: "bmw-x3-g01",
  nume: "BMW X3 G01",
  verificat: false,
  potrivire: { marca: "bmw", model: "x3", ani: [2017, 2024] },

  rezumat:
    "Pe platforma CLAR, mai ușoară și mai rafinată decât F25. Combinația " +
    "B47 plus ZF 8HP e una dintre cele mai liniștite de pe piață. Ca la " +
    "toate BMW-urile recente, verificarea nu se face cu urechea, ci pe VIN.",

  ce_conteaza:
    "Sunt mai multe rechemări, unele foarte recente: electromotorul are " +
    "DOUĂ acțiuni, una din februarie 2026 și o extindere din iulie 2026. " +
    "Plus una de software, din mai 2022, care putea opri motorul ÎN MERS.",

  verdict: {
    cumpara_daca: "toate campaniile sunt confirmate pe VIN și cele patru anvelope sunt la fel",
    evita_daca: "trepidează la viraj strâns, sau faci numai drumuri scurte prin oraș",
  },

  intretinere: { anual_lei: [3500, 6500], la_km: 15000 },

  probleme: [
    {
      ce: "bateria de 12V se descarcă dacă mașina stă",
      cand: "oricând",
      cost_lei: [700, 1800],
      gravitate: "mica",
      semne: "după 7-14 zile nefolosită, nu mai pornește",
      intreaba: [],
    },
    {
      ce: "brațe și bucșe de suspensie față",
      cand: "între 60.000 și 100.000 km",
      cost_lei: [1400, 5000],
      gravitate: "medie",
      semne: "pocnituri peste denivelări, direcție vagă",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Cere lista COMPLETĂ de campanii pe VIN",
      cum:
        "Patru contează: răcitorul EGR (gratuit, cu 15 ani de acoperire), " +
        "electromotorul (DOUĂ acțiuni, din februarie și iulie 2026), " +
        "software-ul de diagnoză din mai 2022 care putea opri motorul în " +
        "mers, și șina din portbagaj. Întreabă de toate, nu de una.",
    },
    {
      faza: "La mașină",
      ce: "Verifică profilul tuturor celor patru anvelope",
      cum:
        "Uzuri diferite distrug ambreiajul din cutia de transfer. La " +
        "prețul mașinii ăsteia, un set greșit de cauciucuri e o greșeală " +
        "scumpă.",
    },
    {
      faza: "În probă",
      ce: "Cercuri strânse la pas, în parcare, în ambele sensuri",
      cum: "Trepidații sau smucituri = ambreiajul din cutia de transfer.",
    },
  ],

  rechemari: [
    {
      ce: "Răcitorul EGR - risc de incendiu",
      ani: "B47 diesel, extinsă între 2018 și 2024",
      gravitate: "critica",
      nota: "Gratuită, cu garanție extinsă de 15 ani de la prima înmatriculare.",
    },
    {
      ce: "Software de diagnoză montat în service putea OPRI MOTORUL în mers",
      ani: "mai 2022, specifică motoarelor B47 pe G01",
      gravitate: "critica",
      nota: "Nu e o problemă de piesă, ci de software pus greșit în atelier. Merită întrebată explicit.",
    },
    {
      ce: "Electromotor - supraîncălzire, risc de incendiu",
      ani: "acțiunea din februarie 2026 acoperă componente montate iulie 2020 - iulie 2022; extinderea din iulie 2026 acoperă o perioadă mai largă",
      gravitate: "critica",
      nota: "A mers în etape, cu ferestre diferite. Întreabă care acțiune se aplică.",
    },
    {
      ce: "Șina din portbagaj se poate desprinde la impact din spate",
      ani: "fabricație 2017-2024; campania a fost extinsă de două ori",
      gravitate: "normala",
      nota: "La unele mașini prima reparație n-a fost bună, fiindcă șurubul folosit era prea scurt. Întreabă dacă s-a refăcut.",
    },
  ],
});

olxmfRegisterModel({
  id: "bmw-x5-e70",
  nume: "BMW X5 E70",
  verificat: false,
  potrivire: { marca: "bmw", model: "x5", ani: [2006, 2013] },

  rezumat:
    "A doua generație de X5 și referința segmentului la vremea ei. " +
    "Motoarele de 3.0 diesel, M57 și apoi N57, sunt printre cele mai " +
    "durabile făcute de BMW - peste 300.000 km e realist. Dar mașina din " +
    "jurul lor e complexă, iar la 12-18 ani vechime absolut toate " +
    "garniturile și cauciucurile sunt la capătul vieții.",

  ce_conteaza:
    "Un amănunt de anunț care încurcă lumea: același model de 235 CP s-a " +
    "vândut ca 'X5 3.0d' din 2007, iar numele 'xDrive30d' a apărut abia " +
    "în toamna lui 2008. Deci un exemplar de început apare pe OLX sub " +
    "ambele denumiri - e aceeași mașină, nu două.",

  verdict: {
    cumpara_daca:
      "are clapetele blindate (la M57), cutia de transfer sănătoasă și " +
      "istoric de service la un specialist",
    evita_daca:
      "trepidează la viraj strâns, spatele se lasă peste noapte, sau nu " +
      "există niciun act pentru cutia de transfer",
  },

  intretinere: { anual_lei: [4500, 9000], la_km: 15000 },

  probleme: [
    {
      ce: "suspensia pneumatică spate: perne și compresor",
      cand: "după 8-12 ani",
      cost_lei: [2800, 7000],
      gravitate: "medie",
      semne: "spatele se lasă peste noapte; compresorul lucrează lung dimineața",
      intreaba: ["s-au schimbat pernele de aer sau compresorul?"],
      nota: "Lasă mașina peste noapte și vino dimineața. E singurul test real.",
    },
    {
      ce: "apă în stopurile de pe hayon",
      cand: "peste 10 ani",
      cost_lei: [700, 2500],
      gravitate: "mica",
      semne: "condens în stopuri, LED-uri care nu mai merg",
      intreaba: ["s-au schimbat garniturile de la stopurile de pe hayon?"],
      nota: "Banda de etanșare se degradează, apa intră și corodează electronica dinăuntru.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Lasă-l peste noapte, dacă poți, și vezi dimineața",
      cum: "Spatele lăsat = perne de aer. E cea mai scumpă surpriză de pe mașina asta, după cutia de transfer.",
    },
    {
      faza: "La mașină",
      ce: "Dacă e M57, întreabă de clapetele de admisie",
      cum: "Blindate = plus mare. Originale = bugetează blindarea imediat, e ieftin față de ce previne.",
    },
    {
      faza: "La mașină",
      ce: "Verifică toate LED-urile de pe hayon și caută condens",
      cum: "Apa de acolo ajunge la electronică și dă defecte care par fără legătură.",
    },
    {
      faza: "În probă",
      ce: "Cercuri strânse la pas, în ambele sensuri",
      cum: "Trepidații sau blocaj = ambreiajul din cutia de transfer.",
    },
  ],

  rechemari: [
    {
      ce: "Airbaguri Takata, șofer și pasager",
      ani: "fabricație 2007-2013, în mai multe runde",
      gravitate: "critica",
      nota: "Acoperă toată generația. Nu conduce mașina cu rechemarea asta nefăcută.",
    },
    { ce: "Încălzitorul filtrului de motorină", ani: "campanie europeană pentru diesel", gravitate: "critica" },
    { ce: "Șurubul rolei de întindere a curelei de accesorii", ani: "campanie din decembrie 2012, diesel de 3.0", gravitate: "normala" },
    { ce: "Campanie tehnică pentru răcitorul EGR", ani: "diesel de șase cilindri fabricate din iulie 2012", gravitate: "critica" },
    {
      ce: "Campanii care NU se aplică unui diesel",
      ani: "-",
      gravitate: "normala",
      nota: "Conectorul de pompă de apă a vizat X5-urile pe benzină, iar încălzitorul de ventilație a carterului motoarele N51/N52, în afara Europei.",
    },
  ],
});

olxmfRegisterModel({
  id: "bmw-x5-f15",
  nume: "BMW X5 F15",
  verificat: false,
  potrivire: { marca: "bmw", model: "x5", ani: [2013, 2018] },

  rezumat:
    "Mai ușoară și mai rafinată decât E70, cu N57-ul de 3.0 și cutia ZF " +
    "8HP - combinația considerată cea mai sigură din toată gama de diesel " +
    "a generației. Confort de autostradă foarte bun, la 6-8 litri.",

  ce_conteaza:
    "Ca la orice diesel BMW modern: rechemarea de răcitor EGR, care e " +
    "risc de incendiu, se verifică pe VIN înainte de orice altceva. " +
    "Restul sunt scurgeri de ulei previzibile și uzură de vârstă.",

  verdict: {
    cumpara_daca: "rechemarea de răcitor EGR e confirmată și mașina a făcut drum lung",
    evita_daca: "faci numai oraș, sau spatele se lasă peste noapte",
  },

  intretinere: { anual_lei: [4500, 9000], la_km: 15000 },

  probleme: [
    {
      ce: "suspensia pneumatică spate",
      cand: "peste 8-10 ani",
      cost_lei: [2800, 7000],
      gravitate: "medie",
      semne: "spatele lăsat dimineața, compresor care lucrează lung",
      intreaba: ["s-au schimbat pernele de aer?"],
    },
    {
      ce: "scurgeri de ulei din mai multe locuri deodată",
      cand: "peste 120.000 km",
      cost_lei: [1400, 3500],
      gravitate: "mica",
      semne: "miros de ars după mers; ulei care ajunge pe cureaua de accesorii",
      intreaba: [],
      nota:
        "Carcasa filtrului de ulei și capacul culbutorilor cedează cam " +
        "odată. Merită făcute împreună, ca să plătești manopera o dată.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Cere pe VIN confirmarea pentru răcitorul EGR",
      cum: "Risc de incendiu. Gratuită, cu acoperire extinsă la 15 ani de la prima înmatriculare.",
    },
    {
      faza: "La mașină",
      ce: "Uită-te dacă uleiul a ajuns pe cureaua de accesorii",
      cum: "Cureaua îmbibată de ulei se rupe, iar bucățile pot fi trase în motor. Nu e doar o pată.",
    },
    {
      faza: "În probă",
      ce: "Cercuri strânse la pas",
      cum: "Trepidații = cutia de transfer.",
    },
  ],

  rechemari: [
    {
      ce: "Răcitorul EGR - risc de incendiu",
      ani: "diesel, campanie extinsă de mai multe ori",
      gravitate: "critica",
      nota: "Gratuită, cu 15 ani de acoperire de la prima înmatriculare.",
    },
  ],
});
