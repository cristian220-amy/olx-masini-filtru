/* =========================================================
   motoare/modele-20.js - Audi A3 8Y, Q2, TT 8S, A1 GB, A4 B6, A4 B5
   ---------------------------------------------------------
   Cu lotul ăsta, Audi e închis pentru piața românească: de la un A4
   B5 de 1.700 de euro până la un A7 C8 de 38.000. Treizeci și cinci
   de caroserii.

   Observația care leagă lotul: la mașinile mici și noi (A1, Q2, A3),
   riscul cel mai mare nu e motorul, e CUTIA - DQ200 cu ambreiaj
   uscat. La mașinile vechi (A4 B5, B6), riscul cel mai mare nu e
   nici motorul, nici cutia: e rugina.
   ========================================================= */

olxmfRegisterModel({
  id: "audi-a3-8y",
  nume: "Audi A3 8Y",
  verificat: false,
  potrivire: { marca: "audi", model: "a3", ani: [2020, 2026] },

  rezumat:
    "Generația actuală de A3, pe MQB evo - aceeași platformă cu Golf 8 " +
    "și Leon Mk4. Bine construită, economică, cu motoare mici turbo. " +
    "Riscul mare nu e sub capotă, e în cutie.",

  ce_conteaza:
    "MANUALĂ SAU S-TRONIC. Pe versiunile mici, S-tronic-ul e DQ200, cu " +
    "ambreiaj USCAT, iar reparația de mecatronică sau de ambreiaje " +
    "costă cât un motor de mașină mică. Manuala elimină riscul ăsta " +
    "complet. Dacă ai de ales și mergi mult prin oraș, manuala nu e o " +
    "variantă mai slabă - e alegerea corectă.",

  verdict: {
    cumpara_daca: "e cu manuală, sau cu S-tronic dar cu istoric de service dovedit",
    evita_daca:
      "e S-tronic care a trăit numai în trafic de oraș, fără nicio " +
      "hârtie de întreținere la cutie",
  },

  intretinere: { anual_lei: [3200, 5800], la_km: 15000 },

  probleme: [
    {
      ce: "MMI / MIB3 îngheață, se restartează sau pierde setările",
      cand: "mai ales pe fabricație 2020-2021",
      cost_lei: [0, 1200],
      gravitate: "mica",
      semne: "ecran negru, reporniri spontane, setări care nu se mai țin",
      intreaba: ["s-au făcut actualizările de software?"],
      nota:
        "Pe generația asta e în mare parte software și se rezolvă cu " +
        "actualizări. Enervant, nu scump - dar merită probat, ca să știi " +
        "dacă e din alea care se rezolvă sau nu.",
    },
    {
      ce: "actuatorul de wastegate se gripează",
      cand: "mai ales pe mașinile conduse lejer și pe distanțe scurte",
      cost_lei: [1800, 7000],
      gravitate: "medie",
      semne: "martor EPC, avarie, putere care pică",
      intreaba: ["s-a aprins vreodată martorul EPC?"],
      nota:
        "Se gripează de la calamină. O mașină care a mai făcut și drum " +
        "lung e într-o formă mai bună decât una de oraș cu jumătate din " +
        "kilometri.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă direct: manuală sau S-tronic",
      cum:
        "E cea mai importantă întrebare de pe mașina asta și se pune " +
        "prin mesaj, înainte să te urci în mașină ca să te duci.",
    },
    {
      faza: "La mașină",
      ce: "Nivelul de antigel",
      cum:
        "Modulul de pompă de apă cu termostat curge de obicei după " +
        "80.000 km. Se vede la vasul de expansiune.",
    },
    {
      faza: "În probă",
      ce: "Dacă e S-tronic, 15 minute prin trafic dens",
      cum:
        "Cauți smucituri la plecarea din loc, ezitare, sau întârziere " +
        "la cuplare. Pe drum deschis nu se vede nimic.",
    },
    {
      faza: "În probă",
      ce: "Umblă prin tot ecranul",
      cum:
        "Schimbi surse audio, intri în navigație, ieși, oprești și " +
        "pornești mașina. Verifici dacă își ține setările.",
    },
  ],

  rechemari: [],
});

olxmfRegisterModel({
  id: "audi-q2-ga",
  nume: "Audi Q2",
  verificat: false,
  potrivire: { marca: "audi", model: "q2", ani: [2016, 2026] },

  rezumat:
    "Crossover compact pe MQB, adică un A3 mai înalt. Interior bun " +
    "pentru clasă, amprentă mică, consum mic. Producția s-a oprit în " +
    "aprilie 2026 și nu are urmaș, deci piesele vor rămâne comune cu " +
    "A3 și Golf - ceea ce e o veste bună, nu proastă.",

  ce_conteaza:
    "Din noiembrie 2018 versiunea 35 TFSI trece pe 1.5 EA211 evo, cu " +
    "dezactivare de cilindri. Exemplarele dinainte de februarie 2020 au " +
    "software imatur și SMUCESC la turație mică. Se rezolvă cu " +
    "actualizare, dar mulți vânzători nu știu asta și mulți cumpărători " +
    "cred că e ambreiajul.",

  verdict: {
    cumpara_daca:
      "e cu manuală și are actualizarea de software din februarie 2020 făcută",
    evita_daca:
      "e S-tronic cu istoric necunoscut, sau a făcut numai drumuri scurte",
  },

  intretinere: { anual_lei: [3200, 5800], la_km: 15000 },

  probleme: [
    {
      ce: "compresorul de aer condiționat cedează devreme",
      cand: "de obicei între 40.000 și 80.000 km",
      cost_lei: [3000, 5500],
      gravitate: "medie",
      semne: "aerul nu mai răcește, sau răcește tot mai slab",
      intreaba: ["merge aerul condiționat? s-a schimbat compresorul?"],
      nota:
        "Se probează gratuit, în două minute, indiferent de anotimp: " +
        "pornești clima la minim și pui mâna la guri. Iarna, mulți " +
        "cumpărători sar peste proba asta și descoperă vara.",
    },
    {
      ce: "actuatorul electric al bușonului de rezervor se blochează",
      cand: "oricând",
      cost_lei: [500, 1100],
      gravitate: "mica",
      semne: "clapeta de rezervor nu se mai deschide",
      intreaba: [],
      nota: "Mic, dar enervant. Probează-l când ești la mașină.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă dacă s-a făcut actualizarea de software din februarie 2020",
      cum:
        "Valabil pentru 35 TFSI cu 1.5. Fără ea, mașina smucește la " +
        "mers lent. Cu ea, nu. E gratuit sau aproape.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Dacă e fabricat în vara lui 2020, verifică rechemarea de pedală de frână",
      cum:
        "Acoperă săptămânile 28-35 din 2020: sudura de la pedala de " +
        "frână poate ceda. E siguranță, nu confort. Se verifică pe VIN.",
    },
    {
      faza: "La mașină",
      ce: "Pornește clima și probează bușonul de rezervor",
      cum: "Două lucruri care costă împreună peste 4.000 de lei și se verifică în trei minute.",
    },
    {
      faza: "În probă",
      ce: "Mergi în pas de om, în treapta 1 și 2",
      cum:
        "Dacă saltă sau ezită, mai ales la rece, e efectul de cangur " +
        "al dezactivării de cilindri. Nu e defect mecanic, dar e motiv " +
        "de negociere și de cerut actualizarea înainte de predare.",
    },
  ],

  rechemari: [
    {
      ce: "Sudura de la pedala de frână poate ceda",
      ani: "fabricație săptămânile 28-35 din 2020",
      gravitate: "critica",
    },
    {
      ce: "Fixarea tetierelor din spate",
      ani: "fabricație februarie - martie 2019",
      gravitate: "importanta",
    },
  ],
});

olxmfRegisterModel({
  id: "audi-tt-8s",
  nume: "Audi TT 8S (a treia generație)",
  verificat: false,
  potrivire: { marca: "audi", model: "tt", ani: [2014, 2024] },

  rezumat:
    "A treia și ultima generație de TT, pe MQB. Față de 8J e un salt " +
    "clar de fiabilitate: motorul EA888 gen 3 nu mai are nici problema " +
    "de lanț, nici tachetul de pompă de înaltă presiune care distrugea " +
    "axa cu came. Linia TT s-a încheiat în noiembrie 2023, fără urmaș.",

  ce_conteaza:
    "Pe versiunile europene, injecția e MIXTĂ - și directă, și în " +
    "galerie. Asta spală supapele, deci calamina, care era o corvoadă " +
    "pe TFSI-urile vechi, e mult mai mică aici decât pe exemplarele " +
    "americane despre care citești pe forumuri.",

  verdict: {
    cumpara_daca: "are istoric complet, inclusiv uleiul de cutie și, la quattro, de Haldex",
    evita_daca:
      "ceasul digital (Virtual Cockpit) are orice pâlpâire - e singurul " +
      "ecran din mașină și înlocuirea e scumpă",
  },

  intretinere: { anual_lei: [3500, 6500], la_km: 15000 },

  probleme: [
    {
      ce: "ceasul digital (Virtual Cockpit) se stinge sau afișează aiurea",
      cand: "de la uzura cablului plat din interior",
      cost_lei: [3000, 13000],
      gravitate: "mare",
      semne: "pâlpâiri, pornire lentă a afișajului, imagine coruptă",
      intreaba: ["a avut vreodată probleme cu ceasurile?"],
      nota:
        "Pe TT 8S nu există ecran separat de multimedia - tot ce vezi " +
        "și tot ce reglezi trece prin ceasul ăsta. Dacă moare, mașina " +
        "devine greu de folosit, nu doar neplăcută.",
    },
    {
      ce: "tampoanele superioare de la suspensia spate fac zgomot",
      cand: "pe exemplarele din 2015-2016",
      cost_lei: [1000, 2200],
      gravitate: "mica",
      semne: "pocnituri din spate peste denivelări",
      intreaba: ["s-au schimbat tampoanele de la suspensia spate?"],
      nota: "Există piese revizuite pentru exemplarele din 2015-2016.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Dacă e quattro, verifică pe VIN campania 20BX",
      cum:
        "Suportul de scut termic de la rezervor, doar pe quattro, " +
        "fabricație septembrie 2014 - februarie 2019.",
    },
    {
      faza: "La mașină",
      ce: "Nivelul de antigel și urme în jurul carcasei de termostat",
      cum: "Cel mai previzibil defect al motorului EA888 gen 3.",
    },
    {
      faza: "La mașină",
      ce: "Treci prin TOATE modurile ceasului digital",
      cum:
        "Cauți pâlpâiri, pornire lentă, pixeli sau zone corupte. E " +
        "verificarea cea mai importantă de pe mașina asta.",
    },
    {
      faza: "În probă",
      ce: "Motor cald, la ralanti: ascultă zona turbinei",
      cum:
        "Zornăit metalic = actuator de wastegate cu joc. Verifică și " +
        "dacă se aprinde EPC la accelerații mai apăsate.",
    },
    {
      faza: "În probă",
      ce: "Dacă e quattro, întreabă de uleiul de Haldex",
      cum:
        "Se schimbă cam la 60.000 km. Haldex-ul moare fără să aprindă " +
        "vreun martor - rămâi cu tracțiune față și nu-ți spune nimeni.",
    },
  ],

  rechemari: [
    { ce: "Airbaguri Takata", ani: "producție 2014-2017", gravitate: "critica" },
    {
      ce: "Suportul de scut termic de la rezervor (20BX)",
      ani: "doar quattro, fabricație septembrie 2014 - februarie 2019",
      gravitate: "importanta",
    },
  ],
});

olxmfRegisterModel({
  id: "audi-a1-gb",
  nume: "Audi A1 GB (a doua generație)",
  verificat: false,
  potrivire: { marca: "audi", model: "a1", ani: [2018, 2026] },

  rezumat:
    "Mașină mică premium pe platforma MQB A0, adică sub ea e un Polo 6 " +
    "sau un Ibiza 5. Mecanic e identică cu ele, iar asta e o veste bună: " +
    "piesele sunt ieftine și se găsesc peste tot. Se plătește în plus " +
    "pentru interior și pentru siglă.",

  ce_conteaza:
    "E o mașină de oraș cu un motor mic turbo care are nevoie de drum " +
    "lung ca să nu se îmbâcsească. Contradicția asta e problema centrală " +
    "a modelului: exemplarele folosite exclusiv în oraș ajung la " +
    "actuator de turbină gripat și calamină pe supape mult mai repede " +
    "decât spune kilometrajul.",

  verdict: {
    cumpara_daca: "e cu manuală și a mai ieșit din oraș din când în când",
    evita_daca:
      "e S-tronic cu istoric necunoscut - pe o mașină de clasa asta, " +
      "reparația de cutie se apropie de valoarea mașinii",
  },

  intretinere: { anual_lei: [2800, 5000], la_km: 15000 },

  probleme: [
    {
      ce: "arcurile de suspensie se rup din coroziune",
      cand: "mai ales unde se împrăștie sare pe drum",
      cost_lei: [700, 1800],
      gravitate: "medie",
      semne: "zgomot metalic peste denivelări, mașina stă strâmb",
      intreaba: [],
      nota:
        "Se văd cu ochiul liber dacă te apleci la roată. Verificare " +
        "gratuită care ia zece secunde de roată.",
    },
    {
      ce: "multimedia îngheață și Bluetooth-ul pică",
      cand: "oricând",
      cost_lei: [0, 1800],
      gravitate: "mica",
      semne: "deconectări repetate, ecran blocat, reîmperecheri dese",
      intreaba: [],
      nota:
        "Cea mai reclamată problemă a modelului. E enervantă, nu scumpă - " +
        "dar arată de ce A1-ul iese prost la sondajele de fiabilitate " +
        "deși mecanic nu are nimic grav.",
    },
    {
      ce: "instalația de aer condiționat pierde freon",
      cand: "de la 40.000-60.000 km",
      cost_lei: [700, 3500],
      gravitate: "mica",
      semne: "răcește tot mai slab, apoi deloc",
      intreaba: [],
      nota: "Probeaz-o la vizionare, indiferent de anotimp.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă: manuală sau S-tronic",
      cum: "Pe mașina asta e diferența cea mai mare de risc dintre două exemplare identice la preț.",
    },
    {
      faza: "La mașină",
      ce: "Uită-te la arcuri, la toate patru roțile",
      cum: "Cauți rugină la spirele de jos sau o spiră ruptă. Gratuit.",
    },
    {
      faza: "La mașină",
      ce: "Pornește clima și împerechează-ți telefonul",
      cum:
        "Ții muzica pornită tot timpul probei. Dacă pică o dată, va " +
        "pica și la tine.",
    },
    {
      faza: "În probă",
      ce: "Condu 15 minute cu viteze variate și urmărește martorul EPC",
      cum:
        "Dacă apare EPC cu pierdere de putere, e actuatorul de turbină " +
        "gripat. Poate ajunge la 7.000 de lei.",
    },
  ],

  rechemari: [
    {
      ce: "Eroare de software la camera de marșarier",
      ani: "2019-2025, pe exemplarele cu cameră",
      gravitate: "informativa",
      nota: "Se rezolvă gratuit cu o actualizare.",
    },
    {
      ce: "Detecția ocupantului de pe scaunul pasagerului - airbagul poate să nu se declanșeze",
      ani: "producție 2019-2020, se stabilește pe VIN",
      gravitate: "critica",
    },
  ],
});

olxmfRegisterModel({
  id: "audi-a4-b6",
  nume: "Audi A4 B6",
  verificat: false,
  potrivire: { marca: "audi", model: "a4", ani: [2000, 2004] },

  rezumat:
    "Generația dintre B5 și B7. Mașini de 2.000-4.000 de euro, care se " +
    "vând încă bine la noi. Motorul contează enorm aici: același " +
    "caroserie poate însemna o mașină aproape indestructibilă (1.9 TDI) " +
    "sau una care te poate costa cât face ea (2.5 TDI V6 cu cod vechi, " +
    "sau orice variantă cu multitronic).",

  ce_conteaza:
    "CUTIA decide riscul mai mult decât motorul. Multitronic-ul, adică " +
    "CVT-ul, nu se descurcă cu cuplul de diesel și cedează prin lanț, " +
    "ambreiaje și calculator. O reparație de 8.000-16.000 de lei pe o " +
    "mașină care valorează 12.000. Dacă anunțul zice \"automată\", " +
    "întreabă exact ce fel - și dacă e multitronic, gândește-te de două " +
    "ori.",

  verdict: {
    cumpara_daca:
      "e 1.9 TDI cu manuală, cu caroserie sănătoasă și cureaua de " +
      "distribuție documentată",
    evita_daca:
      "e 2.5 TDI V6 cu cod de motor necunoscut, sau are multitronic",
  },

  intretinere: { anual_lei: [2800, 5500], la_km: 15000 },

  probleme: [
    {
      ce: "rugină la aripile spate, praguri și în jurul plăcuței de număr",
      cand: "de la vârstă, indiferent de kilometri",
      cost_lei: [1000, 6000],
      gravitate: "mare",
      semne: "vopsea care face bășici, umflături pe marginea aripii",
      intreaba: [],
      nota:
        "Pe o mașină de peste douăzeci de ani, rugina decide dacă merită " +
        "cumpărată, nu motorul. Bășicile de vopsea înseamnă că rugina e " +
        "deja pe dedesubt, nu că începe acum.",
    },
    {
      ce: "brațele și bucșele de la suspensia față",
      cand: "peste 150.000 km",
      cost_lei: [1400, 4000],
      gravitate: "medie",
      semne: "pocnituri peste denivelări, direcție vagă",
      intreaba: [],
      nota:
        "Patru brațe pe fiecare parte. Se schimbă de obicei tot setul. " +
        "E o mașină ieftină cu suspensie de mașină scumpă.",
    },
    {
      ce: "cutia multitronic (CVT), pe exemplarele care o au",
      cand: "peste 150.000 km, mai devreme cu motor diesel",
      cost_lei: [8000, 16000],
      gravitate: "mare",
      semne: "trepidații, alunecare, avarie, pierderea tracțiunii la accelerație",
      intreaba: ["e multitronic sau tiptronic sau manuală?"],
      nota:
        "Reparația depășește frecvent valoarea mașinii. Nu e un risc " +
        "printre altele, e riscul care decide dacă o cumperi.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă motorul ȘI cutia, exact",
      cum:
        "\"2.5 TDI automată\" poate fi cea mai proastă combinație de pe " +
        "mașina asta. \"1.9 TDI manuală\" e cea mai bună. Se află prin " +
        "mesaj, gratis.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Dacă e 2.5 TDI V6, cere codul de motor",
      cum:
        "Codurile vechi (AKE, AYM, BFC) au tacheți plani care mănâncă " +
        "axele cu came - 6.000-11.000 de lei. Codurile târzii (BAU, " +
        "BCZ, BDG, BDH, de la finalul lui 2002 încolo) au tacheți cu " +
        "rolă și sunt mult mai sigure. E scris pe plăcuța de motor.",
    },
    {
      faza: "La mașină",
      ce: "Verifică aripile spate și pragurile",
      cum:
        "Dai la o parte ornamentele de prag și mocheta de pasaj. Rugina " +
        "structurală face mașina nereparabilă economic.",
    },
    {
      faza: "La mașină",
      ce: "La V6: ascultă la ralanti, cald, pe ambele părți ale motorului",
      cum:
        "Orice ticăit metalic ritmic din zona supapelor = axă cu came " +
        "uzată. E cea mai importantă ascultare de pe motorul ăsta.",
    },
    {
      faza: "La mașină",
      ce: "Proba bușonului de ulei",
      cum:
        "Cu motorul pornit, deșurubezi încet bușonul. Trebuie tras " +
        "spre interior. Dacă îl împinge afară, ventilația carterului e " +
        "înfundată - de acolo vin scurgerile de ulei și turbina moartă.",
    },
  ],

  rechemari: [
    {
      ce: "Airbag șofer cu generator de tip NADI",
      ani: "fabricație 10 ianuarie 2000 - 13 august 2001",
      gravitate: "critica",
    },
    {
      ce: "Airbagul șoferului poate să nu se declanșeze (volan sport cu trei spițe)",
      ani: "campanie britanică R/2002/143 / Audi 69E1, pe serii anume",
      gravitate: "critica",
    },
  ],
});

olxmfRegisterModel({
  id: "audi-a4-b5",
  nume: "Audi A4 B5 (prima generație)",
  verificat: false,
  potrivire: { marca: "audi", model: "a4", ani: [1994, 2001] },

  rezumat:
    "Prima generație de A4. Are 25-30 de ani, iar la vârsta asta " +
    "motorul aproape niciodată nu e motivul pentru care mașina iese din " +
    "circulație. Rugina, suspensia și piesele de plastic și cauciuc " +
    "îmbătrânite decid dacă merită sau nu.",

  ce_conteaza:
    "Nu evalua mașina asta după kilometraj și nici după cum merge " +
    "motorul. Evalueaz-o după CAROSERIE. Un 1.6 sau un 1.9 TDI cu " +
    "tablă sănătoasă e o mașină bună și ieftină. Aceeași mașină cu " +
    "rugină structurală nu se repară economic, indiferent cât de bine " +
    "sună motorul.",

  verdict: {
    cumpara_daca:
      "tabla e sănătoasă și ai dovada schimbului de curea de distribuție",
    evita_daca:
      "vezi bășici de vopsea la praguri sau aripi, sau nu poți ridica " +
      "mașina ca să te uiți pe dedesubt",
  },

  intretinere: { anual_lei: [2200, 4500], la_km: 15000 },

  probleme: [
    {
      ce: "rugină la aripile spate, praguri și marginile de uși",
      cand: "de la vârstă",
      cost_lei: [1000, 7000],
      gravitate: "mare",
      semne: "bășici de vopsea, umflături, tablă care cedează la apăsare",
      intreaba: [],
      nota:
        "Ăsta e criteriul, nu un defect printre altele. Aripile din " +
        "spate cedează primele.",
    },
    {
      ce: "brațele de suspensie față se uzează",
      cand: "peste 150.000 km; exemplarele dinainte de finalul lui 1999 mai devreme",
      cost_lei: [1400, 4000],
      gravitate: "medie",
      semne: "pocnituri și scârțâit peste denivelări, direcție vagă",
      intreaba: [],
      nota:
        "Construcția a fost îmbunătățită spre finalul lui 1999. Pe " +
        "exemplarele mai vechi, setul se schimbă mai des.",
    },
    {
      ce: "modulul ABS (Bosch 5.3) cedează",
      cand: "de la vârstă - lipituri crăpate în interior",
      cost_lei: [900, 2800],
      gravitate: "medie",
      semne: "martor ABS și martor de frână aprinse permanent",
      intreaba: [],
      nota:
        "Se poate repara la un electronist, nu trebuie neapărat modul " +
        "nou. Dar e și motiv de picat la ITP.",
    },
    {
      ce: "pompa de vacuum a închiderii centralizate se strică",
      cand: "de la vârstă - se sfărâmă rotorul de grafit din interior",
      cost_lei: [350, 1400],
      gravitate: "mica",
      semne: "ușile se încuie greu sau deloc, pompa merge la nesfârșit",
      intreaba: [],
      nota: "Clasic pe VAG-urile din perioada aia. Enervant, nu grav.",
    },
    {
      ce: "pixeli morți la afișajul din bord",
      cand: "de la vârstă",
      cost_lei: [280, 700],
      gravitate: "mica",
      semne: "rânduri de puncte stinse pe ecranul din mijlocul ceasurilor",
      intreaba: [],
      nota:
        "Se repară cu o bandă conductoare, ieftin. Dar dacă nu se " +
        "citește, nu vezi mesajele de avertizare - deci nu e doar estetic.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Cere factura de la cureaua de distribuție",
      cum:
        "Pe o mașină de vârsta asta ar fi trebuit schimbată de 2-3 ori. " +
        "Motoarele sunt cu interferență: dacă sare cureaua, se " +
        "distruge motorul. Fără dovadă, pui 1.200-2.200 de lei deoparte " +
        "din prima zi.",
    },
    {
      faza: "La mașină",
      ce: "Verifică tabla peste tot, cu mâna, nu doar cu ochiul",
      cum:
        "Dai la o parte ornamentele de prag și tragi de mocheta din " +
        "pasajele de roată. Aripile spate primele, apoi pragurile, " +
        "marginile de uși și zona bușonului de rezervor.",
    },
    {
      faza: "La mașină",
      ce: "Pornește și uită-te dacă sunt aprinse ABS-ul și martorul de frână",
      cum: "Amândouă aprinse permanent = modul ABS. E și problemă de ITP.",
    },
    {
      faza: "La mașină",
      ce: "Încuie și descuie de câteva ori de la cheie",
      cum: "Dacă pompa merge lung sau ușile nu se încuie toate, e pompa de vacuum.",
    },
    {
      faza: "În probă",
      ce: "Treci încet peste praguri de limitare de viteză",
      cum: "Pocnituri și scârțâit din față = brațele de suspensie.",
    },
  ],

  rechemari: [
    {
      ce: "Airbaguri Takata, partea șoferului",
      ani: "1998-2001",
      gravitate: "critica",
    },
    {
      ce: "Îmbunătățirea construcției brațelor de suspensie față",
      ani: "fabricație dinainte de finalul lui 1999",
      gravitate: "informativa",
    },
    {
      ce: "Risc de scurgere la sistemul de combustibil",
      ani: "exemplare din 1996-1999, se stabilește pe VIN",
      gravitate: "critica",
    },
  ],
});
