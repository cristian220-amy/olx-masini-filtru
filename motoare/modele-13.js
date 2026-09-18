/* =========================================================
   motoare/modele-13.js - Seria 2, Seria 4, Seria 7 și Z4
   ---------------------------------------------------------
   Cu astea, BMW nu mai are nicio caroserie de volum fără acoperire.

   Se repetă aceeași temă ca peste tot la BMW: o dată din mijlocul
   anului separă două motoare. La F22 e noiembrie 2014, la F32 e
   martie 2015 - în ambele cazuri trecerea de la N47 la B47, adică de
   la riscul de lanț la lipsa lui. Anul din anunț nu ajunge.
   ========================================================= */

olxmfRegisterModel({
  id: "bmw-seria2-f22",
  nume: "BMW Seria 2 Coupe F22/F23",
  verificat: false,
  potrivire: {
    marca: "bmw",
    model: "seria 2",
    ani: [2014, 2021],
    // Coupé cu tracțiune spate - NU monovolumul Active Tourer.
    titluNu: /\b(active|gran)\s?tourer\b/i,
  },

  rezumat:
    "Ultimul coupé compact BMW cu tracțiune spate, pe aceeași bază cu " +
    "Seria 1 F20 și Seria 3 F30. Mecanic nu aduce nimic nou față de ele, " +
    "ceea ce e un avantaj: totul e cunoscut și piesele se găsesc oriunde.",

  ce_conteaza:
    "NOIEMBRIE 2014 separă cele două motoare diesel: înainte e N47, cu " +
    "lanțul la capătul dinspre cutie; după, e B47, la care cedarea aia nu " +
    "s-a repetat. Marea majoritate a exemplarelor sunt de după, dar " +
    "verifică - diferența valorează mii de lei.",

  verdict: {
    cumpara_daca: "e de după noiembrie 2014, cu B47, și cu rechemarea de răcitor EGR confirmată pe VIN",
    evita_daca: "zăngăne la pornirea la rece, sau a făcut numai drumuri scurte prin oraș",
  },

  intretinere: { anual_lei: [3500, 6500], la_km: 15000 },

  probleme: [],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Cere data de fabricație, nu anul din anunț",
      cum: "Înainte de noiembrie 2014 = N47. După = B47. E cea mai importantă diferență de pe mașină.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Cere pe VIN confirmarea pentru răcitorul EGR",
      cum:
        "Risc de incendiu, gratuită, cu acoperire de 15 ani de la prima " +
        "înmatriculare. Întreabă și dacă a fost inclusă în mai multe runde.",
    },
    {
      faza: "La mașină",
      ce: "Dacă e dinainte de noiembrie 2014, pornește-l complet rece",
      cum: "Zăngănit metalic dinspre spatele motorului = lanț întins.",
    },
    {
      faza: "În probă",
      ce: "Condu minim 20 de minute, inclusiv la viteză de drum",
      cum: "Orice martor de particule apărut în probă = filtru înfundat, deci mașină de oraș.",
    },
  ],

  rechemari: [
    {
      ce: "Răcitorul EGR - risc de incendiu",
      ani: "motoare N47 și B47, fabricație 2014-2021",
      gravitate: "critica",
    },
    {
      ce: "Retractorul centurii de siguranță a șoferului se poate bloca",
      ani: "fabricație septembrie 2014 - martie 2015, pe VIN",
      gravitate: "critica",
    },
    { ce: "Airbaguri Takata", ani: "fabricație 2014-2015", gravitate: "critica" },
  ],
});

olxmfRegisterModel({
  id: "bmw-seria2-f45",
  nume: "BMW Seria 2 Active Tourer / Gran Tourer F45-F46",
  verificat: false,
  potrivire: {
    marca: "bmw",
    model: "seria 2",
    ani: [2014, 2022],
    // Doar monovolumul cu tracțiune față.
    titluDa: /\b(active|gran)\s?tourer\b/i,
  },

  rezumat:
    "ATENȚIE: sub numele Seria 2 se ascund două mașini complet diferite. " +
    "Active Tourer e un monovolum cu TRACȚIUNE FAȚĂ, pe platforma " +
    "împărțită cu MINI și X1 - prima BMW cu tracțiune față vreodată. " +
    "N-are nicio legătură cu coupé-ul F22, în afară de nume.",

  ce_conteaza:
    "Cutia nu e ZF, ci o Aisin cu opt trepte, iar uleiul ei trebuie " +
    "schimbat - lucru pe care producătorul nu-l spune limpede. Plus " +
    "faptul că un monovolum de familie face, prin natura lui, drumuri " +
    "scurte - exact ce distruge filtrul de particule la un diesel.",

  verdict: {
    cumpara_daca:
      "a făcut și drum lung, are rechemarea de răcitor EGR confirmată și, " +
      "dacă e automată, factură de ulei de cutie",
    evita_daca:
      "a fost folosită exclusiv la școală și la magazin - acolo filtrul de " +
      "particule e aproape sigur obosit, indiferent de kilometraj",
  },

  intretinere: { anual_lei: [3000, 5500], la_km: 15000 },

  probleme: [],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă direct cum a fost folosită mașina",
      cum:
        "La un monovolum de familie, răspunsul e de obicei 'oraș'. Aia " +
        "înseamnă filtru de particule încărcat, indiferent ce arată " +
        "kilometrajul. Un exemplar de 150.000 km făcuți pe șosea e într-o " +
        "formă mai bună decât unul de 80.000 făcuți prin cartier.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Cere pe VIN confirmarea pentru răcitorul EGR",
      cum:
        "Risc de incendiu. Din 2022, piesele de schimb vin de la alt " +
        "furnizor și sunt considerate mai bune - merită întrebat ce s-a " +
        "montat efectiv.",
    },
    {
      faza: "La mașină",
      ce: "Dacă poți, cere o citire a încărcării filtrului de particule",
      cum: "Peste 40 de grame de funingine înseamnă probleme de regenerare, deci cheltuială care vine.",
    },
    {
      faza: "În probă",
      ce: "Dacă e automată, condu-o 15 minute prin trafic oprit-pornit",
      cum:
        "Cauți smucituri, ezitare între prima și a treia, întârziere la " +
        "băgat în marșarier. Pe șosea nu se simte nimic - de aia proba " +
        "trebuie făcută în oraș.",
    },
  ],

  rechemari: [
    {
      ce: "Răcitorul EGR - risc de incendiu",
      ani: "motoare B47, N47 și N57, fabricație 2014-2022",
      gravitate: "critica",
    },
    { ce: "Airbaguri Takata", ani: "fabricație 2014-2017", gravitate: "critica" },
    {
      ce: "Sistemul de reținere și modulul de airbag",
      ani: "fabricație iulie - decembrie 2016",
      gravitate: "critica",
    },
  ],
});

olxmfRegisterModel({
  id: "bmw-seria4-f32",
  nume: "BMW Seria 4 F32/F33/F36",
  verificat: false,
  potrivire: { marca: "bmw", model: "seria 4", ani: [2013, 2020] },

  rezumat:
    "Versiunea coupé a lui F30, cu aceeași platformă, aceleași motoare și " +
    "aceeași suspensie. Practic tot ce știi despre un 320d F30 se aplică " +
    "identic aici - diferă doar caroseria și prețul.",

  ce_conteaza:
    "MARTIE 2015 separă cele două motoare diesel: înainte N47 de 184 CP, " +
    "după B47 de 190 CP. Se citește de pe autocolantul de pe stâlpul " +
    "ușii, nu din anunț.",

  verdict: {
    cumpara_daca: "e de după martie 2015, cu B47, și cu rechemarea de răcitor EGR verificată pe VIN",
    evita_daca: "zăngăne la rece, sau n-are niciun act de întreținere",
  },

  intretinere: { anual_lei: [3500, 6500], la_km: 15000 },

  probleme: [
    {
      ce: "caseta de direcție electrică pocnește",
      cand: "oricând",
      cost_lei: [200, 5500],
      gravitate: "mica",
      semne: "pocnitură peste denivelări mici, la viteză mică",
      intreaba: [],
      nota: "Comună pe toată platforma F30/F32. Nu e periculoasă, dar e scumpă dacă se schimbă caseta întreagă.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Cere data de fabricație de pe stâlpul ușii",
      cum: "Înainte de martie 2015 = N47 de 184 CP. După = B47 de 190 CP.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Cere pe VIN confirmarea pentru răcitorul EGR",
      cum:
        "Datele germane de rechemare acoperă producția 2013-2017, dar " +
        "campania a fost extinsă de mai multe ori din 2018 - deci " +
        "exemplarele mai noi se verifică pe VIN, nu se presupun în afara " +
        "scopului. Iar o reparație veche poate cădea într-o extindere " +
        "ulterioară.",
    },
    {
      faza: "La mașină",
      ce: "Dacă e dinainte de martie 2015, pornește-l complet rece",
      cum: "Zăngănit care ține mai mult de câteva secunde = lanț întins. Ori negociezi mult, ori pleci.",
    },
    {
      faza: "În probă",
      ce: "Treci peste praguri de viteză, la pas",
      cum: "Pocnituri din față = caseta de direcție.",
    },
  ],

  rechemari: [
    {
      ce: "Răcitorul EGR - risc de incendiu",
      ani: "fabricație 2013-2017 după datele germane, extinsă de mai multe ori din 2018",
      gravitate: "critica",
    },
    {
      ce: "Retractorul centurii pasagerului din față se poate bloca",
      ani: "campanie italiană, exemplare 420d fabricate 10 septembrie - 3 decembrie 2014",
      gravitate: "critica",
    },
    { ce: "Airbaguri Takata", ani: "2013-2015, cu extinderi europene pe 2016-2017 stabilite pe VIN", gravitate: "critica" },
    {
      ce: "Campania de sudură la airbagul de cortină NU se aplică aici",
      ani: "-",
      gravitate: "normala",
      nota: "E o acțiune americană pentru 428i, 435i și M4 pe benzină. Nu ajunge la un 420d european.",
    },
  ],
});

olxmfRegisterModel({
  id: "bmw-seria7-f01",
  nume: "BMW Seria 7 F01/F02",
  verificat: false,
  potrivire: { marca: "bmw", model: "seria 7", ani: [2008, 2015] },

  rezumat:
    "Limuzină de top care a pierdut enorm din valoare, deci se cumpără " +
    "acum cu banii unei compacte. Motorul N57 de 3.0 diesel e printre " +
    "cele mai solide de la BMW. Restul mașinii, însă, a rămas la nivel " +
    "de limuzină: suspensie pneumatică, electronică complexă și costuri " +
    "de întreținere pe măsură.",

  ce_conteaza:
    "Prețul mic de achiziție e înșelător. O reparație la suspensia " +
    "pneumatică sau la electronică poate depăși o treime din ce face " +
    "mașina. Cumperi ieftin, dar întreții scump - și asta trebuie " +
    "acceptat dinainte, nu descoperit după.",

  verdict: {
    cumpara_daca:
      "are istoric complet la reprezentanță, lucrări recente la suspensia " +
      "pneumatică și rechemarea de răcitor EGR confirmată",
    evita_daca:
      "nu-ți permiți o reparație de patru cifre fără să te doară, sau " +
      "faci numai drumuri scurte",
  },

  intretinere: { anual_lei: [5000, 10000], la_km: 15000 },

  probleme: [
    {
      ce: "pernele și compresorul suspensiei pneumatice",
      cand: "peste 8-10 ani",
      cost_lei: [4000, 11000],
      gravitate: "mare",
      semne: "un colț lăsat dimineața; compresorul lucrează lung la pornire",
      intreaba: ["s-au schimbat pernele de aer sau compresorul?"],
      nota:
        "Cea mai scumpă chestie previzibilă de pe mașină. O pernă care " +
        "pierde suprasolicită compresorul, iar apoi cedează și el - deci o " +
        "reparație amânată devine două.",
    },
    {
      ce: "module electronice, iDrive și consum de curent în staționare",
      cand: "oricând, la vârsta asta",
      cost_lei: [1000, 6000],
      gravitate: "medie",
      semne:
        "iDrive care se blochează, erori aleatorii, bateria moartă dacă " +
        "mașina stă câteva zile",
      intreaba: ["funcționează tot din iDrive? ți s-a descărcat bateria dacă a stat?"],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Cere-i s-o lase parcată peste noapte",
      cum:
        "Întâi lămurește dacă are suspensie pneumatică în spate. Dacă are " +
        "și dimineața un colț stă mai jos, perna aia pierde. E singurul " +
        "test real și nu costă nimic.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Cere pe VIN confirmarea pentru răcitorul EGR",
      cum:
        "Campania a fost extinsă de mai multe ori fiindcă reparațiile " +
        "anterioare s-au dovedit insuficiente. Deci întreabă în câte runde " +
        "a intrat mașina, nu doar dacă s-a făcut o dată.",
    },
    {
      faza: "La mașină",
      ce: "Umblă prin tot iDrive-ul și testează fiecare funcție",
      cum: "Blocaje, reporniri sau erori aleatorii = module care încep să cedeze. Repararea lor e scumpă.",
    },
    {
      faza: "În probă",
      ce: "Pornește-l complet rece, mai ales dacă e dinainte de octombrie 2010",
      cum: "Zăngănit metalic în primele 5-30 de secunde = lanț întins. Exemplarele de început sunt cele expuse.",
    },
  ],

  rechemari: [
    {
      ce: "Răcitorul EGR - risc de incendiu",
      ani: "campanie extinsă la nivel mondial, circa 1,6 milioane de diesel N47, N57 și B47; se stabilește pe VIN",
      gravitate: "critica",
      nota: "Extinsă de mai multe ori fiindcă reparațiile anterioare s-au dovedit insuficiente.",
    },
    {
      ce: "Scurtcircuit la încălzitorul filtrului de motorină",
      ani: "campania germană acoperă mai - noiembrie 2009; cea britanică, 20 august 2008 - 12 iunie 2009",
      gravitate: "critica",
      nota: "Ferestrele diferă de la o țară la alta. Întreabă care se aplică exemplarului.",
    },
    {
      ce: "Software de senzor de airbag care putea împiedica declanșarea corectă",
      ani: "fabricație decembrie 2011 - iunie 2012, pe VIN",
      gravitate: "critica",
    },
  ],
});

olxmfRegisterModel({
  id: "bmw-z4-e89",
  nume: "BMW Z4 E89",
  verificat: false,
  potrivire: { marca: "bmw", model: "z4", ani: [2009, 2016] },

  rezumat:
    "Roadster cu plafon rigid retractabil, ceea ce îl face utilizabil tot " +
    "anul, nu doar vara. Pe versiunile de 2.0 are motorul N20, care aduce " +
    "problema lui de ghidaje de lanț. Restul grijilor sunt ale caroseriei " +
    "decapotabile, nu ale motorului.",

  ce_conteaza:
    "Plafonul retractabil e un sistem hidraulic care îmbătrânește, iar " +
    "repararea lui costă cât o reparație serioasă de motor. Se testează " +
    "gratuit, în două minute: deschide-l și închide-l de două ori.",

  verdict: {
    cumpara_daca:
      "e de după mijlocul lui 2015 (ghidaje revizuite), plafonul " +
      "funcționează lin de mai multe ori la rând și portbagajul e uscat",
    evita_daca:
      "auzi fluierat la 1.500-2.500 rpm, plafonul se oprește la mijloc, " +
      "sau găsești umezeală sub mocheta din portbagaj",
  },

  intretinere: { anual_lei: [3500, 6500], la_km: 15000 },

  probleme: [
    {
      ce: "pompa hidraulică a plafonului retractabil",
      cand: "peste 8-10 ani",
      cost_lei: [2800, 7000],
      gravitate: "mare",
      semne: "plafonul se mișcă încet, ezită sau se oprește la jumătatea cursei",
      intreaba: ["s-a umblat vreodată la plafon?"],
      nota:
        "Garniturile pompei se degradează de la apă și de la vârstă. Un " +
        "plafon care merge greu azi se blochează complet mâine, iar atunci " +
        "mașina devine greu de folosit.",
    },
    {
      ce: "apă în portbagaj și în stopuri",
      cand: "de la circa 5 ani în sus",
      cost_lei: [700, 1600],
      gravitate: "medie",
      semne: "mochetă umedă în portbagaj, condens în stopuri",
      intreaba: [],
      nota:
        "Etanșarea din fabrică se degradează. A existat și o acțiune de " +
        "service pentru asta - o clemă verde pe hayon arată că s-a făcut.",
    },
    {
      ce: "jante de 19 inch care crapă pe interiorul obezii",
      cand: "oricând, pe modelele de jante cunoscute",
      cost_lei: [1000, 3500],
      gravitate: "medie",
      semne: "fisuri fine pe partea dinspre interior a jantei; pierdere lentă de aer",
      intreaba: ["s-a reparat sau schimbat vreo jantă?"],
      nota: "Se vede doar dacă te uiți pe partea dinspre mașină. Verifică toate patru.",
    },
  ],

  checklist: [
    {
      faza: "La mașină",
      ce: "Deschide și închide plafonul de DOUĂ ori la rând",
      cum:
        "Cauți ezitare, mișcare lentă sau oprire la mijloc. A doua " +
        "deschidere e cea care scoate la iveală o pompă obosită - prima " +
        "poate merge bine.",
    },
    {
      faza: "La mașină",
      ce: "Ridică mocheta din portbagaj și verifică stopurile",
      cum: "Umezeală, pete sau condens = etanșare degradată. Caută o clemă verde pe hayon: arată că s-a făcut acțiunea de service.",
    },
    {
      faza: "La mașină",
      ce: "Uită-te pe interiorul jantelor, la toate patru",
      cum: "Fisuri fine pe obadă, pe partea dinspre mașină. Apar mai ales pe cele de 19 inch.",
    },
    {
      faza: "În probă",
      ce: "Ascultă un fluierat subțire la 1.500-2.500 rpm",
      cum:
        "E primul semn de ghidaje de lanț uzate la N20 și apare cu mult " +
        "înainte de zăngănitul la rece. Cu geamurile închise, fără muzică.",
    },
  ],

  rechemari: [
    {
      ce: "Ghidajele și întinzătorul de lanț la N20",
      ani: "diverse perioade; a fost program de bunăvoință, nu rechemare formală",
      gravitate: "critica",
      nota: "Acoperirea a expirat, deci contează doar ce s-a făcut efectiv. Cere factura.",
    },
    { ce: "Acțiune de service pentru infiltrațiile pe la hayon", ani: "diverse perioade de producție", gravitate: "normala" },
    { ce: "Airbaguri Takata", ani: "fabricație 2011-2016", gravitate: "critica" },
    {
      ce: "Șurubul de VANOS NU se aplică la versiunile de 2.0",
      ani: "-",
      gravitate: "normala",
      nota: "Acea rechemare privește doar exemplarele cu șase cilindri din 2010-2012.",
    },
  ],
});
