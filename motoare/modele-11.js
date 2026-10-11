/* =========================================================
   motoare/modele-11.js - E39, G20, G30 și F40
   ---------------------------------------------------------
   Patru generații foarte diferite, cu o temă comună: la niciuna
   motorul nu e cheltuiala principală.

   La E39 e rugina de sub ornamentele de praguri. La G20 și G30 sunt
   rechemările - și, atenție, unele sunt din 2025-2026, deci multe
   mașini n-au fost încă duse. Iar F40 e prima Serie 1 cu TRACȚIUNE
   FAȚĂ: altă platformă, alte cutii, altă mașină sub același nume.
   ========================================================= */

olxmfRegisterModel({
  id: "bmw-seria5-e39",
  nume: "BMW Seria 5 E39",
  verificat: false,
  potrivire: { marca: "bmw", model: "seria 5", ani: [1995, 2004] },

  rezumat:
    "Considerată de mulți cea mai bine făcută Serie 5: suspensie față din " +
    "aluminiu, echilibru bun și un interior care a îmbătrânit frumos. " +
    "Motoarele cu șase cilindri trec lejer de 300.000 km. Problema nu e " +
    "mecanica, ci faptul că absolut tot ce e din cauciuc și plastic a " +
    "trecut de douăzeci de ani.",

  ce_conteaza:
    "PRAGURILE PUTREZESC PE DINĂUNTRU, sub ornamentele de plastic, și iau " +
    "cu ele punctele de cric. Nu se vede până nu ridici ornamentele. E " +
    "cel mai scump lucru pe care poți să-l ratezi la mașina asta.",

  verdict: {
    cumpara_daca:
      "pragurile și punctele de cric sunt sănătoase și ai facturi recente " +
      "pentru sistemul de răcire și brațele din față",
    evita_daca:
      "vezi vopsea umflată pe praguri, sau nu există niciun act pentru " +
      "răcire - atunci cumperi o listă de lucrări, nu o mașină",
  },

  intretinere: { anual_lei: [3200, 6000], la_km: 15000 },

  probleme: [
    {
      ce: "praguri și puncte de cric ruginite pe dinăuntru",
      cand: "la toate exemplarele, e chestiune de cât de avansat",
      cost_lei: [1000, 8000],
      gravitate: "mare",
      semne: "vopsea umflată pe marginea de jos, tablă moale la punctele de cric",
      intreaba: ["s-a sudat ceva la praguri?"],
      nota:
        "Ornamentele de plastic ascund exact zona care rugineste. Trebuie " +
        "ridicate ca să vezi. Dacă punctul de cric cedează, nu mai poți nici " +
        "măcar ridica mașina în siguranță.",
    },
    {
      ce: "bucșele hidraulice ale brațelor din față se rup și curg",
      cand: "peste 150.000 km",
      cost_lei: [900, 2500],
      gravitate: "medie",
      semne: "volanul vibrează la frânare, direcție imprecisă",
      intreaba: ["s-au schimbat brațele din față?"],
    },
    {
      ce: "pixeli lipsă la ceasurile de bord și la radio",
      cand: "la vârsta asta, aproape la toate",
      cost_lei: [350, 2000],
      gravitate: "mica",
      semne: "rânduri de puncte stinse pe afișaj",
      intreaba: [],
      nota: "Se repară la un electronist, nu e nevoie de ceasuri noi. Enervant, nu grav.",
    },
    {
      ce: "supapa de ventilație a carterului se înfundă sau ÎNGHEAȚĂ iarna",
      cand: "oricând, mai ales pe frig",
      cost_lei: [700, 2000],
      gravitate: "medie",
      semne: "consum de ulei crescut, garnituri împinse afară de presiune",
      intreaba: [],
      nota:
        "Pe frig chiar îngheață, iar presiunea împinge uleiul afară prin " +
        "semeringuri. E un defect de iarnă, deci nu se vede la o probă de vară.",
    },
    {
      ce: "cutia automată la care nu s-a schimbat niciodată uleiul",
      cand: "pe majoritatea exemplarelor rămase",
      cost_lei: [1000, 7000],
      gravitate: "medie",
      semne: "schimbări dure, ezitare la cuplare",
      intreaba: ["s-a schimbat vreodată uleiul de cutie?"],
      nota:
        "BMW l-a declarat 'pe viață', așa că aproape nicio mașină rămasă " +
        "n-a primit vreodată ulei nou. Pe una de 250.000 km, asta e un risc " +
        "real, nu o formalitate.",
    },
  ],

  checklist: [
    {
      faza: "La mașină",
      ce: "Ridică ornamentele de plastic de pe praguri",
      cum:
        "E cea mai importantă verificare de pe mașină și singura care nu se " +
        "poate face din ochi. Cauți vopsea umflată și tablă moale la " +
        "punctele de cric. Apasă cu degetul.",
    },
    {
      faza: "La mașină",
      ce: "Verifică vasul de expansiune la rece",
      cum:
        "Fisuri fine, pete maronii pe îmbinare și în jurul senzorului de " +
        "nivel, antigel tulbure sau ruginit. Cere facturi pentru radiator, " +
        "pompă de apă și termostat - se termină toate cam odată.",
    },
    {
      faza: "La mașină",
      ce: "Dacă e un exemplar din 1996-1997 pe benzină, cere test de compresie",
      cum:
        "Blocurile M52B20 europene de până la începutul lui 1998 aveau o " +
        "acoperire de cămăși atacată de benzina cu sulf mult. Contează anul " +
        "BLOCULUI, nu al mașinii.",
    },
    {
      faza: "În probă",
      ce: "Ascultă la ralanti, cu motorul cald, în față",
      cum: "Zăngănit metalic plus ralanti neuniform sau gol sub 3.000 rpm = garnituri de VANOS.",
    },
    {
      faza: "În probă",
      ce: "Frânează de la viteză medie și simte volanul",
      cum: "Vibrație în volan la frânare = bucșe de brațe rupte.",
    },
  ],

  rechemari: [
    {
      ce: "Airbagul șoferului se poate rupe și arunca fragmente metalice în habitaclu",
      ani: "fabricație 7 aprilie 1999 - 10 decembrie 2003, în special exemplarele cărora li s-a schimbat volanul sau airbagul în service",
      gravitate: "critica",
      nota:
        "ATENȚIE: acțiunea asta a fost publicată în DECEMBRIE 2019, iar o a " +
        "doua în 2026. Sunt foarte recente pentru o mașină atât de veche, " +
        "deci o bună parte din exemplarele care au schimbat proprietarul de " +
        "atunci n-au fost niciodată duse. Nu presupune că s-a făcut doar " +
        "fiindcă mașina are 25 de ani - verifică pe VIN.",
    },
    {
      ce: "Airbag șofer Takata PSDI4 - se poate rupe la căldură și umezeală",
      ani: "fabricație 9 noiembrie 1998 - 19 decembrie 2003, în funcție de ce modul are montat efectiv mașina",
      gravitate: "critica",
      nota: "Depinde de dotare, nu doar de an. Se stabilește doar pe VIN.",
    },
  ],
});

olxmfRegisterModel({
  id: "bmw-seria3-g20",
  nume: "BMW Seria 3 G20/G21",
  verificat: false,
  potrivire: { marca: "bmw", model: "seria 3", ani: [2019, 2025] },

  rezumat:
    "Generația actuală, pe platforma CLAR. Motorul B47 din 320d e dovedit, " +
    "cutia ZF 8HP e printre cele mai bune făcute vreodată, iar consumul pe " +
    "șosea e foarte bun. Din primăvara lui 2020 a primit sistem hibrid " +
    "ușor de 48V în serie, iar din 2022 a venit faceliftul.",

  ce_conteaza:
    "La o mașină atât de nouă, verificarea nu se face cu urechea, ci cu " +
    "TELEFONUL: sunt mai multe rechemări, unele intrate în vigoare în " +
    "2025 și 2026, deci multe exemplare n-au fost încă duse. Una dintre " +
    "ele e la bara de direcție, alta la electromotor, cu risc de incendiu.",

  verdict: {
    cumpara_daca:
      "ai verificat pe VIN toate rechemările - răcitor EGR, electromotor " +
      "și bară de direcție - și mașina a făcut drum lung, nu oraș",
    evita_daca:
      "faci numai drumuri scurte sub 15 km: la un diesel modern cu filtru " +
      "de particule și AdBlue, asta e cea mai sigură cale spre reparații",
  },

  intretinere: { anual_lei: [3000, 5500], la_km: 15000 },

  probleme: [
    {
      ce: "electronica oglinzilor rabatabile cedează de la umezeală",
      cand: "oricând, indiferent de kilometraj",
      cost_lei: [1000, 2800],
      gravitate: "mica",
      semne: "oglinzile nu se mai pliază; uneori se blochează și comenzile de pe ușă",
      intreaba: ["se pliază amândouă oglinzile?"],
      nota: "Specific generației ăsteia. Apare pe multe exemplare, indiferent de kilometraj.",
    },
    {
      ce: "motorină ajunsă în ulei, de la regenerări nereușite",
      cand: "pe mașinile de oraș",
      cost_lei: [500, 6000],
      gravitate: "mare",
      semne: "nivelul de ulei URCĂ peste maxim pe jojă; miros de motorină pe jojă",
      intreaba: ["mașina face drum lung sau numai oraș?"],
      nota:
        "Verificarea cu joja e gratuită și spune mai mult decât orice. " +
        "Uleiul diluat cu motorină unge prost, iar de acolo se ajunge la " +
        "turbină și la lagăre.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Sună la BMW cu VIN-ul și cere TOATE campaniile",
      cum:
        "Trei contează: răcitorul EGR (risc de incendiu, reparație " +
        "gratuită, cu garanție extinsă de 15 ani), electromotorul (două " +
        "acțiuni separate, una din ianuarie 2026) și bara de direcție (pe " +
        "exemplarele de început). Cere lista completă, nu întreba de una.",
    },
    {
      faza: "La mașină",
      ce: "Scoate joja și uită-te la nivel ȘI miroase",
      cum:
        "Nivel peste maxim sau miros de motorină = regenerări care nu " +
        "reușesc, deci mașină de oraș. E cel mai clar semn despre cum a " +
        "fost folosită, indiferent ce zice vânzătorul.",
    },
    {
      faza: "La mașină",
      ce: "DACĂ e pe benzină: scoate bușonul de ulei, nu joja",
      cum:
        "Generația asta n-are jojă deloc - nivelul se citește electronic, " +
        "din iDrive: Car (Mașină) > Vehicle status (Stare vehicul) > " +
        "Engine oil level. Merită cerut, fiindcă un nivel scăzut pe o " +
        "mașină recentă înseamnă consum de ulei, nu neglijență. " +
        "Apoi scoate bușonul de ulei și uită-te pe dedesubtul lui: o " +
        "depunere ca o cremă maro-deschisă înseamnă antigel amestecat cu " +
        "ulei, de obicei de la carcasa filtrului de ulei crăpată. Aia " +
        "oprește discuția.",
    },
    {
      faza: "La mașină",
      ce: "Verifică nivelul de AdBlue și caută cristale la gura de umplere",
      cum: "Depuneri albe în jurul bușonului înseamnă scurgeri în sistemul SCR.",
    },
    {
      faza: "În probă",
      ce: "Condu minim 20 de minute, inclusiv la viteză de drum",
      cum: "Orice martor de particule, anti-poluare sau AdBlue apărut în probă e motiv serios de negociere.",
    },
  ],

  rechemari: [
    {
      ce: "Bara de direcție - RECHEMARE, pe exemplarele de început",
      ani: "producția timpurie de G20",
      gravitate: "critica",
    },
    {
      ce: "Electromotorul: uzura contactului magnetic din releu - risc de incendiu",
      ani: "în vigoare din 30 ianuarie 2026, pe un subset stabilit pe VIN din exemplarele fabricate 28 mai 2020 - 4 octombrie 2024",
      gravitate: "critica",
      nota:
        "Foarte recentă. Fereastra de producție e largă, dar se aplică doar " +
        "unui subset - deci nu presupune în niciun sens, verifică pe VIN.",
    },
    {
      ce: "Electromotorul: pătrundere de apă și coroziune - acțiune SEPARATĂ",
      ani: "2025",
      gravitate: "critica",
      nota: "E alt defect decât cel de releu. O mașină poate intra sub una, sub alta, sub amândouă sau sub niciuna.",
    },
    {
      ce: "Răcitorul EGR - risc de incendiu",
      ani: "motoare B47, pe diverse perioade de fabricație",
      gravitate: "critica",
      nota: "Reparație gratuită, cu garanție extinsă de 15 ani de la prima înmatriculare.",
    },
    {
      ce: "Actualizare de software pentru monitorizarea EGR",
      ani: "exemplare 2019-2020",
      gravitate: "normala",
    },
    {
      ce: "Campania de suduri la scaunele din față NU se aplică aici",
      ani: "-",
      gravitate: "normala",
      nota: "E o acțiune americană pentru 330i și M340i pe benzină. Nu ajunge la un 320d european.",
    },
  ],
});

olxmfRegisterModel({
  id: "bmw-seria5-g30",
  nume: "BMW Seria 5 G30/G31",
  verificat: false,
  potrivire: { marca: "bmw", model: "seria 5", ani: [2017, 2024] },

  rezumat:
    "Trecerea pe platforma CLAR a făcut-o mai ușoară și mai rafinată decât " +
    "F10. Combinația B47 plus ZF 8HP e una dintre cele mai liniștite de pe " +
    "piață, cu consum în jur de 5 litri. Din toamna lui 2019 a primit " +
    "sistem hibrid ușor de 48V, iar faceliftul a venit la mijlocul lui 2020.",

  ce_conteaza:
    "Ca la G20, verificarea se face pe VIN, nu cu urechea. Există DOUĂ " +
    "campanii separate pentru electromotor - una de pătrundere de apă, " +
    "alta de uzură de releu - plus rechemarea de răcitor EGR, care s-a " +
    "extins de mai multe ori între 2018 și 2024.",

  verdict: {
    cumpara_daca: "toate campaniile sunt confirmate pe VIN și mașina a făcut kilometri pe șosea",
    evita_daca: "faci numai oraș, sau vânzătorul nu vrea să-ți dea seria de șasiu",
  },

  intretinere: { anual_lei: [3500, 6500], la_km: 15000 },

  probleme: [
    {
      ce: "bateria de 12V se descarcă dacă mașina stă",
      cand: "oricând",
      cost_lei: [700, 1800],
      gravitate: "mica",
      semne: "după 7-14 zile nefolosită, nu mai pornește",
      intreaba: ["ți s-a descărcat bateria când ai lăsat-o nefolosită o săptămână?"],
      nota: "De obicei senzorul de baterie sau un modul care nu adoarme. Enervant, dar nu scump.",
    },
    {
      ce: "brațe și bucșe de suspensie față",
      cand: "peste 120.000 km",
      cost_lei: [1400, 4500],
      gravitate: "medie",
      semne: "pocnituri peste denivelări, direcție care se simte vagă",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Cere verificarea pe VIN pentru AMBELE campanii de electromotor",
      cum:
        "Una e din 2025, pentru pătrundere de apă și coroziune. Cealaltă e " +
        "din 2026, pentru uzura releului, și vizează relee montate între " +
        "iulie 2020 și iulie 2022. Sunt defecte diferite - întreabă de " +
        "amândouă, nu de 'rechemarea de electromotor'.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Cere și confirmarea pentru răcitorul EGR",
      cum:
        "Risc de incendiu. Extinsă de mai multe ori între 2018 și 2024, " +
        "deci o reparație veche poate să nu acopere ce se cere acum. " +
        "Gratuită, cu garanție de 15 ani de la prima înmatriculare.",
    },
    {
      faza: "La mașină",
      ce: "Scoate joja: nivel și miros",
      cum: "Peste maxim sau miros de motorină = regenerări nereușite, mașină de oraș.",
    },
    {
      faza: "În probă",
      ce: "Treci peste denivelări la viteză mică",
      cum: "Pocnituri din față = brațe și bucșe. Ieftin față de restul mașinii, dar pune-l în preț.",
    },
  ],

  rechemari: [
    {
      ce: "Răcitorul EGR - risc de incendiu",
      ani: "motoare B47; perioadele s-au extins între 2018 și 2024",
      gravitate: "critica",
      nota: "Cea mai importantă. Gratuită, cu garanție extinsă de 15 ani.",
    },
    {
      ce: "Electromotor: pătrundere de apă, coroziune și scurtcircuit - risc de incendiu",
      ani: "campanie europeană din 2025",
      gravitate: "critica",
    },
    {
      ce: "Electromotor: uzura contactului magnetic din releu - campanie SEPARATĂ",
      ani: "2026, relee montate iulie 2020 - iulie 2022, pe VIN",
      gravitate: "critica",
    },
  ],
});

olxmfRegisterModel({
  id: "bmw-seria1-f40",
  nume: "BMW Seria 1 F40",
  verificat: false,
  potrivire: { marca: "bmw", model: "seria 1", ani: [2019, 2024] },

  rezumat:
    "ATENȚIE: e prima Serie 1 cu TRACȚIUNE FAȚĂ. Platformă împărțită cu " +
    "MINI și cu X1, deci n-are nimic de-a face cu E87 și F20 dinaintea ei " +
    "- nici caracter, nici cutii, nici componente. Dacă ai condus un F20 " +
    "și te aștepți la aceeași mașină, nu e.",

  ce_conteaza:
    "Cutia nu mai e ZF 8HP. Pe 120d e o Aisin cu opt trepte, mai puțin " +
    "fină decât ZF-ul; pe 116d e o cutie cu dublu ambreiaj care smucește " +
    "la viteză mică și pe rece. Dacă vrei liniște, varianta cu manuală " +
    "scoate complet grija asta din ecuație.",

  verdict: {
    cumpara_daca:
      "vrei un diesel economic pentru drumuri lungi, ai verificat " +
      "rechemarea de răcitor EGR și, ideal, are manuală",
    evita_daca:
      "cauți tracțiune spate ca la generațiile vechi, sau faci numai " +
      "drumuri scurte prin oraș",
  },

  intretinere: { anual_lei: [2800, 5000], la_km: 15000 },

  probleme: [
    {
      ce: "cutia automată smucește la viteză mică",
      cand: "mai ales pe rece și în trafic cu opriri dese",
      cost_lei: [700, 6000],
      gravitate: "medie",
      semne: "smucituri la mers la pas, ezitare între trepte, pocnitură la marșarier",
      intreaba: ["are manuală sau automată? ce fel de automată?"],
      nota:
        "Pe 116d e cutie cu dublu ambreiaj, iar o parte din smucituri sunt " +
        "normale prin construcție. Contează dacă se înrăutățesc. Testul se " +
        "face în trafic lent, nu pe șosea.",
    },
    {
      ce: "multimedia îngheață sau se restartează",
      cand: "mai ales pe exemplarele 2019-2020",
      cost_lei: [0, 1000],
      gravitate: "mica",
      semne: "ecran blocat, Bluetooth care se deconectează",
      intreaba: ["s-au făcut actualizările de software?"],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Lămurește ce cutie are",
      cum:
        "Manuală, Aisin cu opt trepte (pe 120d) sau dublu ambreiaj (pe " +
        "116d). Sunt trei experiențe diferite, iar manuala e cea fără griji.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Verifică pe VIN rechemarea de răcitor EGR",
      cum: "Risc de incendiu, gratuită, cu garanție extinsă de 15 ani de la prima înmatriculare.",
    },
    {
      faza: "La mașină",
      ce: "Scoate joja: nivel și miros",
      cum: "Peste maxim sau miros de motorină = regenerări nereușite.",
    },
    {
      faza: "În probă",
      ce: "Condu-l la pas, prin sensuri giratorii și trafic oprit-pornit",
      cum:
        "Cauți smucituri care se înrăutățesc, ezitare la plecare și " +
        "pocnituri la cuplarea marșarierului. Pe șosea nu se simte nimic - " +
        "de aia proba trebuie făcută în oraș.",
    },
  ],

  rechemari: [
    {
      ce: "Răcitorul EGR crapă intern - risc de incendiu",
      ani: "motoare B47 și B37, pe perioade care variază",
      gravitate: "critica",
    },
    {
      ce: "Geometria de declanșare a airbagului șoferului",
      ani: "exemplare din 2020",
      gravitate: "critica",
    },
    {
      ce: "Senzorul de răsturnare din calculatorul de airbag",
      ani: "exemplare din 2020",
      gravitate: "critica",
    },
    {
      ce: "Semnalul senzorului de poziție de la servofrână",
      ani: "fabricație iunie - septembrie 2022",
      gravitate: "critica",
    },
    {
      ce: "Calitatea șurubului de prindere a centurii",
      ani: "circa 64 de mașini, exemplare din 2021",
      gravitate: "normala",
      nota: "Fereastră foarte îngustă, dar se verifică oricum pe VIN.",
    },
  ],
});
