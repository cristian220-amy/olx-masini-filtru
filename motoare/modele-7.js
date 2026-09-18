/* =========================================================
   motoare/modele-7.js - VW Golf, generațiile 3-8
   ---------------------------------------------------------
   Cea mai vândută mașină de pe OLX merită șase intrări. Anii se
   suprapun la margini intenționat: în anul de tranziție chiar se vând
   ambele generații, iar extensia arată amândouă în loc să aleagă ea
   greșit.

   O observație care se repetă la toate: la Golf, generația spune mai
   multe despre fiabilitate decât anul. Un Mk7 de 2013 și un Mk6 de
   2013 sunt două mașini complet diferite - unul are curea, celălalt
   are lanțul problematic al lui EA111.
   ========================================================= */

olxmfRegisterModel({
  id: "vw-golf-mk3",
  nume: "VW Golf Mk3",
  verificat: false,
  potrivire: { marca: "volkswagen", model: "golf", ani: [1991, 1998] },

  rezumat:
    "Mașină de 30 de ani. Mecanica e simplă și aproape indestructibilă, " +
    "dar ce cumperi de fapt e tabla. La vârsta asta nu mai există " +
    "'exemplare bune în general' - există exemplarul din fața ta, " +
    "verificat dedesubt, sau nimic.",

  ce_conteaza:
    "Vopseaua pe bază de apă și ornamentele de plastic care țin umezeala " +
    "dedesubt au făcut din Mk3 una dintre cele mai ruginite generații de " +
    "Golf. Rugina e ascunsă, nu la vedere.",

  verdict: {
    cumpara_daca: "praguri, aripi și podea sunt sănătoase și ai unde s-o ții la adăpost",
    evita_daca: "are rugină structurală - la prețul ăsta nu merită reparată, mai caută",
  },

  intretinere: { anual_lei: [1800, 3500], la_km: 15000 },

  probleme: [
    {
      ce: "rugină structurală: praguri, aripi, balamale de ușă, podea",
      cand: "la toate, fără excepție",
      cost_lei: [1500, 9000],
      gravitate: "mare",
      semne: "vopsea umflată, tablă moale sub ornamentele de plastic",
      intreaba: ["s-a sudat ceva la praguri sau la podea?"],
      nota: "Ornamentele de plastic de pe aripi și praguri ascund rugina. Trebuie privit pe dedesubt.",
    },
    {
      ce: "suspensie obosită pe toate cele patru colțuri",
      cand: "la vârsta asta, garantat",
      cost_lei: [1200, 3500],
      gravitate: "medie",
      semne: "pocnituri, direcție imprecisă, mașina se leagănă",
      intreaba: [],
      nota: "Bugetează o reîmprospătare completă de suspensie în primul an, nu piesă cu piesă.",
    },
  ],

  checklist: [
    {
      faza: "La mașină",
      ce: "Ridică mocheta din portbagaj și din spate",
      cum:
        "Podeaua e locul unde rugina se vede prima. Apasă cu degetul: dacă " +
        "cedează, e mâncată pe dedesubt.",
    },
    {
      faza: "La mașină",
      ce: "Apasă pe ornamentele de praguri și de aripi",
      cum: "Tabla de sub ele e cea care rugineste. Vopsea umflată pe margine = rugină ieșită deja din interior.",
    },
    {
      faza: "La mașină",
      ce: "Verifică fiecare consumator electric, pe rând",
      cum:
        "Geamuri, oglinzi, lumini, ceasuri de bord. Defectele care apar și " +
        "dispar sunt mase corodate sau relee - ieftine, dar enervante.",
    },
    {
      faza: "În probă",
      ce: "Pornește-l rece și ascultă ticăitul de sus",
      cum: "Tacheții hidraulici ticăie până urcă presiunea de ulei. Dacă nu se liniștesc, uleiul s-a schimbat prea rar.",
    },
  ],

  rechemari: [
    {
      ce: "Cablajul de motor se poate supraîncălzi",
      ani: "fabricație august 1993 - ianuarie 1997",
      gravitate: "critica",
    },
    {
      ce: "Supraîncălzire la blocul de lumini",
      ani: "mai multe campanii, în general pe volan pe dreapta",
      gravitate: "normala",
    },
  ],
});

olxmfRegisterModel({
  id: "vw-golf-mk4",
  nume: "VW Golf Mk4",
  verificat: false,
  potrivire: { marca: "volkswagen", model: "golf", ani: [1997, 2006] },

  rezumat:
    "Generația care a adus calitate de interior peste clasă și a rămas " +
    "una dintre cele mai cumpărate mașini la prima achiziție. Mecanic e " +
    "solidă; ce cedează previzibil sunt modulul de ABS, macaralele de " +
    "geam și tabla. La benzină, contează enorm dacă e 1.4 sau 1.6.",

  ce_conteaza:
    "1.4 are bloc de ALUMINIU, 1.6 are bloc de FONTĂ. Aluminiul nu iartă " +
    "lipsa de ulei. Dacă ai de ales și mașinile sunt altfel egale, 1.6 e " +
    "varianta mai liniștită. La 1.4, codul de motor BCA (de după 2001) e " +
    "vizibil mai bun decât AHW/AKQ/APE.",

  verdict: {
    cumpara_daca: "e fără rugină, are acte de ulei schimbat regulat și, ideal, e 1.6 sau 1.4 BCA",
    evita_daca: "consumă ulei vizibil, are rugină pe praguri, sau istoricul de întreținere lipsește complet",
  },

  intretinere: { anual_lei: [1800, 3500], la_km: 15000 },

  probleme: [
    {
      ce: "rugină pe aripi, praguri și marginea de jos a ușilor",
      cand: "la toate exemplarele rămase",
      cost_lei: [1200, 6000],
      gravitate: "mare",
      semne: "vopsea umflată; aripa interioară rugineste din spatele buretelui fonoizolant",
      intreaba: ["s-a sudat sau vopsit ceva?"],
    },
    {
      ce: "modulul de ABS cedează electronic",
      cand: "oricând",
      cost_lei: [800, 2500],
      gravitate: "medie",
      semne: "martoarele de ABS și ESP rămân aprinse",
      intreaba: [],
      nota:
        "Sunt lipituri crăpate pe placă, nu senzori. Un electronist auto îl " +
        "reface pentru câteva sute de lei, în loc de modul nou. Pică la ITP, " +
        "deci scade prețul - dar te costă puțin.",
    },
    {
      ce: "clipsuri de macara de geam",
      cand: "oricând",
      cost_lei: [250, 800],
      gravitate: "mica",
      semne: "geamul cade brusc în ușă",
      intreaba: [],
    },
    {
      ce: "bucșele punții spate crapă și curg",
      cand: "peste 150.000 km",
      cost_lei: [900, 2500],
      gravitate: "medie",
      semne: "pocnituri din spate, comportament imprecis în viraje",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Dacă e 1.4, întreabă codul de motor",
      cum:
        "BCA (din 2001 încolo) e considerat net mai bun decât AHW, AKQ sau " +
        "APE. Se citește din talon sau de pe eticheta din compartimentul " +
        "motor. Merită întrebat la telefon.",
    },
    {
      faza: "La mașină",
      ce: "Pune contactul și uită-te la martoarele de ABS și ESP",
      cum:
        "Trebuie să se aprindă scurt, apoi să se stingă. Dacă rămân aprinse, " +
        "e modulul - reparabil ieftin la electronist, dar scade prețul.",
    },
    {
      faza: "La mașină",
      ce: "Verifică aripile pe dinăuntru, nu doar pe dinafară",
      cum: "Rugineste din spatele buretelui fonoizolant, deci se vede afară abia târziu.",
    },
    {
      faza: "La mașină",
      ce: "Coboară și ridică fiecare geam complet",
      cum: "Ezitare sau zgomot de măcinat = clipsuri pe ducă.",
    },
    {
      faza: "În probă",
      ce: "Verifică joja și întreabă direct de consumul de ulei",
      cum:
        "La 1.4, aluminiul se uzează dacă a rămas fără ulei măcar o dată. " +
        "Un consum vizibil pe motorul ăsta e semnal de oprire, nu de negociere.",
    },
  ],

  rechemari: [
    {
      ce: "Calculatorul de ABS - rechemarea germană din martie 2002",
      ani: "fabricație martie - iulie 2001, exemplare cu ABS dar FĂRĂ ASR, EDS sau ESP",
      gravitate: "critica",
      nota:
        "E singura care se aplică sigur unui Golf 4 1.4 hatchback. " +
        "ATENȚIE la ce NU se aplică, fiindcă apar des pe liste greșit: " +
        "acțiunea Takata a vizat tipurile 3B și 1E (Passat și Golf " +
        "Cabriolet cu volan cu inserție de lemn), campania de bobine a " +
        "acoperit motoare ca 1.8T și V6, iar cea de contact de stop a fost " +
        "emisă pentru SUA și Canada. Cere verificare pe VIN, nu te lua " +
        "după liste de pe internet.",
    },
  ],
});

olxmfRegisterModel({
  id: "vw-golf-mk5",
  nume: "VW Golf Mk5",
  verificat: false,
  potrivire: { marca: "volkswagen", model: "golf", ani: [2003, 2009] },

  rezumat:
    "Platforma PQ35 se simte încă modernă la condus, iar caroseria e " +
    "serios mai bună la rugină decât Mk4. Problema generației e ce e sub " +
    "capotă la benzină: 1.4 TSI e prima versiune de EA111, cu cel mai " +
    "slab întinzător de lanț din toată familia.",

  ce_conteaza:
    "La benzină, lanțul de distribuție decide totul. La diesel, 1.9 TDI " +
    "e exact opusul - unul dintre cele mai liniștite motoare făcute " +
    "vreodată. Aceeași mașină, două experiențe complet diferite de " +
    "proprietate, în funcție doar de motor.",

  verdict: {
    cumpara_daca:
      "e 1.9 TDI, sau e 1.4 TSI cu lanț schimbat documentat - și, în " +
      "ambele cazuri, cu cutie manuală",
    evita_daca:
      "zăngăne la pornirea la rece, nu are acte de întreținere, sau are DSG uscat DQ200",
  },

  intretinere: { anual_lei: [3000, 5500], la_km: 15000 },

  probleme: [
    {
      ce: "modulul de ABS/ESP (pompa Teves MK60)",
      cand: "oricând, imprevizibil",
      cost_lei: [1500, 4000],
      gravitate: "medie",
      semne: "martoare de ABS și ESP aprinse permanent",
      intreaba: [],
      nota: "Punctul slab al platformei. Se poate repara electronic, mai ieftin decât un modul nou.",
    },
    {
      ce: "clipsuri de macara de geam",
      cand: "oricând",
      cost_lei: [250, 900],
      gravitate: "mica",
      semne: "geamul cade în ușă",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Stabilește ca mașina să NU fie pornită înainte să ajungi",
      cum:
        "La 1.4 TSI, proba la rece e singurul test care contează, și e " +
        "singura pe care vânzătorul o poate sabota pornind-o dimineața. " +
        "Cere-i explicit să n-o pornească.",
    },
    {
      faza: "La mașină",
      ce: "Pornește-l tu, complet rece, și ascultă 30 de secunde",
      cum:
        "Zăngănit metalic = întinzătorul nu mai ține lanțul. Pe motorul " +
        "ăsta, lanțul poate sări peste dinți și distruge motorul. Dacă se " +
        "aude, pleacă.",
    },
    {
      faza: "La mașină",
      ce: "Pune contactul și verifică martoarele de ABS și ESP",
      cum: "Rămân aprinse = modul cedat. Reparabil, dar negociabil.",
    },
    {
      faza: "În probă",
      ce: "Condu minim 15 minute și urmărește martorul EPC",
      cum: "EPC cu pierdere de putere = actuator de wastegate gripat.",
    },
  ],

  rechemari: [
    { ce: "Airbaguri Takata", ani: "modele selectate 2004-2014", gravitate: "critica" },
    { ce: "Risc de scurgere în sistemul de alimentare", ani: "modele selectate 2007-2009", gravitate: "critica" },
  ],
});

olxmfRegisterModel({
  id: "vw-golf-mk6",
  nume: "VW Golf Mk6",
  verificat: false,
  potrivire: { marca: "volkswagen", model: "golf", ani: [2008, 2013] },

  rezumat:
    "Interior mai îngrijit și construcție mai bună decât Mk5, pe aceeași " +
    "bază mecanică. Tot lanțul EA111 e subiectul principal la benzină - " +
    "dar aici există o dată care schimbă totul: noiembrie 2011.",

  ce_conteaza:
    "Piesele revizuite de lanț au apărut în noiembrie 2011. Un Golf 6 " +
    "fabricat înainte și unul fabricat după sunt două mașini diferite, " +
    "chiar dacă anunțul zice același an - fiindcă anul din anunț e anul " +
    "înmatriculării, nu al fabricației. Data reală e pe autocolantul de " +
    "pe stâlpul ușii șoferului.",

  verdict: {
    cumpara_daca:
      "e fabricat după noiembrie 2011, sau are lanț schimbat cu kit " +
      "revizuit și factură; ideal cu cutie manuală",
    evita_daca: "zăngăne la rece, sau are DSG uscat DQ200 care smucește la viteză mică",
  },

  intretinere: { anual_lei: [3000, 5500], la_km: 15000 },

  probleme: [
    {
      ce: "cutia DSG uscată DQ200, pe exemplarele care o au",
      cand: "oricând",
      cost_lei: [4000, 9000],
      gravitate: "mare",
      semne: "smucituri la viteză mică, tremurat la plecarea din loc, pierdere de treaptă",
      intreaba: ["a dat vreodată eroare de cutie? s-a schimbat mecatronica?"],
      nota:
        "În noiembrie 2013 a existat o acțiune de service prin care uleiul " +
        "de cutie a fost schimbat din sintetic în mineral, pe exemplarele " +
        "care se calificau. Merită întrebat dacă s-a făcut.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă data de fabricație, nu anul din anunț",
      cum:
        "Înainte sau după noiembrie 2011 - asta decide dacă are lanțul " +
        "vechi sau cel revizuit. E pe autocolantul de pe stâlpul ușii " +
        "șoferului. Cere-i o poză, înainte să faci drumul.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Sună la o reprezentanță VW cu seria de șasiu",
      cum:
        "Întreabă două lucruri separate: dacă mașina a fost în acțiunea " +
        "15D8 și dacă lucrarea s-a făcut efectiv. 15D8 acoperă exemplare " +
        "selectate pe VIN, de 77 kW, nu orice motor vechi - deci nu " +
        "presupune nimic în niciun sens.",
    },
    {
      faza: "La mașină",
      ce: "Pornește-l tu, complet rece",
      cum: "Zăngănit metalic în primele 1-30 de secunde = lanț întins. Cel mai important test de pe mașina asta.",
    },
    {
      faza: "În probă",
      ce: "Dacă e DSG, condu-l prin oraș, cu opriri dese",
      cum: "Smucituri la viteză mică sau tremurat la plecarea din loc = mecatronică pe ducă.",
    },
  ],

  rechemari: [
    {
      ce: "Calculatorul de ABS/ESP poate raporta greșit diagnoza",
      ani: "fabricație 2008-2010",
      gravitate: "critica",
    },
    {
      ce: "Acțiune de service 15D8, întinzătorul de lanț",
      ani: "exemplare selectate pe VIN, de 77 kW",
      gravitate: "critica",
      nota:
        "Nu e rechemare formală, ci acțiune de service, și NU acoperă orice " +
        "motor de dinainte de noiembrie 2011. Se verifică doar pe VIN.",
    },
    {
      ce: "Acțiune de service DQ200: ulei de cutie schimbat din sintetic în mineral",
      ani: "noiembrie 2013, exemplare DQ200 care se calificau",
      gravitate: "normala",
    },
    {
      ce: "Acțiune 34F6: ulei de cutie schimbat și software actualizat, fiindcă depunerile conductoare puteau da scurtcircuit",
      ani: "2013, doar exemplare 1.4 TSI cu DSG de 7 trepte DQ200",
      gravitate: "normala",
    },
    {
      ce: "Acțiune de service 24S4: software de motor pentru versiunea twincharger",
      ani: "motoare CAVD fabricate august 2008 - mai 2010",
      gravitate: "normala",
      nota: "E acțiune de service, nu rechemare de siguranță. Se aplică doar variantei de circa 160 CP.",
    },
    {
      ce: "Supraîncălzire termică a calculatorului de ABS/ESP - actualizare de software",
      ani: "an-model 2009, pe platforma PQ",
      gravitate: "critica",
    },
    { ce: "Airbaguri Takata", ani: "selectate pe VIN", gravitate: "critica" },
  ],
});

olxmfRegisterModel({
  id: "vw-golf-mk7",
  nume: "VW Golf Mk7",
  verificat: false,
  potrivire: { marca: "volkswagen", model: "golf", ani: [2012, 2020] },

  rezumat:
    "Generația care a reparat problema principală a predecesorilor: " +
    "motoarele EA211 trec de la lanț la CUREA, iar VW nici măcar nu-i dă " +
    "un interval fix de schimbare - prima inspecție e prevăzută la " +
    "240.000 km. Pe platforma MQB, e probabil cel mai echilibrat Golf " +
    "de pe piața second.",

  ce_conteaza:
    "Aici nu motorul e riscul, ci două lucruri punctuale: campania 15H2 " +
    "pentru șuruburile roții de distribuție (fabricație decembrie 2013 - " +
    "martie 2015) și cutia DSG uscată DQ200. Restul e o mașină liniștită.",

  verdict: {
    cumpara_daca: "are cutie manuală și 15H2 verificată la reprezentanță pe VIN",
    evita_daca: "e din fereastra 15H2 fără dovadă că s-a făcut, sau are DQ200 cu istoric de smucituri",
  },

  intretinere: { anual_lei: [3000, 5500], la_km: 15000 },

  probleme: [
    {
      ce: "cutia DSG uscată DQ200",
      cand: "oricând",
      cost_lei: [4000, 9000],
      gravitate: "mare",
      semne: "smucituri la viteză mică, tremurat la plecarea din loc",
      intreaba: ["a dat vreodată eroare de cutie?"],
      nota: "Varianta cu manuală e net mai liniștită. Dacă ai de ales, alege manuala.",
    },
    {
      ce: "clipsuri de macara de geam",
      cand: "oricând",
      cost_lei: [300, 900],
      gravitate: "mica",
      semne: "geamul cade sau merge cu intermitențe",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Sună la reprezentanță cu VIN-ul pentru campania 15H2",
      cum:
        "Fabricație decembrie 2013 - martie 2015. Șuruburile roții de " +
        "distribuție se pot slăbi, iar cureaua sare - motorul se distruge, " +
        "fără niciun avertisment înainte. E singura chestie serioasă de pe " +
        "generația asta și se lămurește cu un telefon, înainte de drum.",
    },
    {
      faza: "La mașină",
      ce: "Verifică antigelul la rece și caută urme în dreapta motorului",
      cum: "Carcasa de termostat e din plastic și se deformează în timp. Miros dulceag = pierdere.",
    },
    {
      faza: "În probă",
      ce: "Condu 15 minute și urmărește martorul EPC",
      cum: "EPC cu pierdere de putere = actuator de wastegate gripat, defectul cel mai frecvent al familiei.",
    },
    {
      faza: "În probă",
      ce: "Dacă e DSG, condu-l prin oraș cu opriri dese",
      cum: "Smucituri la viteză mică = mecatronică.",
    },
  ],

  rechemari: [
    {
      ce: "Șuruburile roții de distribuție a axei cu came - campania 15H2",
      ani: "fabricație decembrie 2013 - martie 2015",
      gravitate: "critica",
      nota: "Cea mai importantă de pe generația asta.",
    },
    {
      ce: "Amestecul pirotehnic din airbag și din pretensionarul de centură - campania 69P4",
      ani: "fereastră îngustă de producție 2016-2017",
      gravitate: "critica",
    },
    {
      ce: "Dispozitivele de blocare pentru copii se pot debloca - campania 58C9",
      ani: "fabricație noiembrie 2015 - aprilie 2016",
      gravitate: "normala",
    },
    {
      ce: "Software de calculator de bord: defectele de lumini exterioare pot fi raportate greșit - campania 97CH",
      ani: "clasificată pentru Finlanda și Marea Britanie, pe VIN",
      gravitate: "normala",
    },
    { ce: "Airbaguri Takata", ani: "pe VIN, verifică pe piață", gravitate: "critica" },
  ],
});

olxmfRegisterModel({
  id: "vw-golf-mk8",
  nume: "VW Golf Mk8",
  verificat: false,
  potrivire: { marca: "volkswagen", model: "golf", ani: [2020, 2024] },

  rezumat:
    "Mecanic e o continuare liniștită a lui Mk7 - aceeași familie EA211, " +
    "acum în versiunea evo. Ce definește generația asta nu e motorul, ci " +
    "interiorul: MIB3, ecranul tactil și comenzile care au înlocuit " +
    "butoanele. Exemplarele de început au avut probleme serioase de " +
    "software.",

  ce_conteaza:
    "Anul de fabricație contează aici mai mult pentru electronică decât " +
    "pentru mecanică. Mașinile de după 2022, cu software actualizat, sunt " +
    "vizibil mai bune de folosit zi de zi decât cele din 2020-2021.",

  verdict: {
    cumpara_daca: "e din 2022 încolo, cu software recent, și ai verificat rechemarea de senzori de impact",
    evita_daca: "e din 2020-2021 cu software vechi, sau ai nevoie de cutie automată la 1.0 TSI (nu există)",
  },

  intretinere: { anual_lei: [2800, 5000], la_km: 15000 },

  probleme: [
    {
      ce: "sistemul MIB3: ecran care îngheață, se face negru sau nu răspunde",
      cand: "mai ales pe exemplarele 2020-2021",
      cost_lei: [0, 5000],
      gravitate: "medie",
      semne: "ecran blocat, reporniri, comenzi care nu răspund",
      intreaba: ["ce versiune de software are? s-au făcut toate actualizările?"],
      nota:
        "Uneori se rezolvă cu o actualizare gratuită, alteori a fost nevoie " +
        "de schimbare de componente. De aia intervalul de cost începe de la " +
        "zero: depinde complet de ce s-a făcut deja.",
    },
    {
      ce: "bateria de 12V și sistemul start-stop",
      cand: "oricând",
      cost_lei: [500, 1400],
      gravitate: "mica",
      semne: "mai multe martoare aprinse deodată, start-stop care nu mai funcționează",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Verifică pe VIN rechemarea senzorilor de impact din uși",
      cum:
        "Fabricație 1 septembrie - 2 octombrie 2020. Senzori defecți pot " +
        "afecta airbagurile laterale, cele de cortină ȘI pretensionarele de " +
        "centură. E singura acțiune critică de siguranță a generației - " +
        "restul au fost în mare parte software.",
    },
    {
      faza: "La mașină",
      ce: "Umblă prin tot ecranul, nu doar prin meniul principal",
      cum:
        "Bluetooth, CarPlay sau Android Auto, camera de mers înapoi, " +
        "comenzi vocale. Apoi oprește și repornește mașina și numără cât " +
        "durează până pornește ecranul - peste 5 secunde e semn.",
    },
    {
      faza: "La mașină",
      ce: "Cere versiunea de software și verifică dacă e actualizată",
      cum: "Exemplarele de început au primit mai multe actualizări succesive. Una veche înseamnă mașină nefolosită la zi.",
    },
    {
      faza: "În probă",
      ce: "Ascultă zornăit metalic la ralanti și la accelerație ușoară",
      cum: "Actuatorul de wastegate e moștenit de la Mk7. Martorul EPC în probă e semn clar.",
    },
  ],

  rechemari: [
    {
      ce: "Senzori de impact defecți în uși - pot afecta airbagurile laterale și de cortină, plus pretensionarele de centură",
      ani: "fabricație 1 septembrie - 2 octombrie 2020 (EU Safety Gate INFO/00090/21)",
      gravitate: "critica",
      nota: "Singura acțiune critică de siguranță a generației. Restul au fost software.",
    },
    {
      ce: "Software pentru sistemul de apel de urgență eCall",
      ani: "pe VIN și fereastră de fabricație; acțiunea britanică a acoperit 12 martie - 8 mai 2020",
      gravitate: "normala",
    },
    {
      ce: "Reparație pentru multimedia și camera de mers înapoi",
      ani: "fabricație înainte de iulie 2020, circa 56.000 de mașini",
      gravitate: "normala",
      nota: "A fost măsură voluntară de service, nu rechemare de siguranță. Unele mașini au avut nevoie de piese noi, nu doar software.",
    },
    {
      ce: "Actualizare de software pentru sisteme de asistență, recunoașterea cheii și multimedia",
      ani: "fabricație 2019-2021, circa 220.000 de mașini în Germania",
      gravitate: "normala",
      nota: "Tot măsură voluntară de service, nu rechemare.",
    },
  ],
});
