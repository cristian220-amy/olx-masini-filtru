/* =========================================================
   motoare/modele-19.js - Audi Q5 8R, Q5 FY, A5 B9, A6 C8, A7 C7, A7 C8
   ---------------------------------------------------------
   Q5-ul era singurul SUV Audi de volum care ne lipsea. Cu cele două
   generații ale lui plus A5 B9, A6 C8 și cele două A7, Audi ajunge la
   douăzeci și nouă de caroserii.

   Firul care leagă lotul ăsta: la mașinile mari și noi de la Audi,
   piesa care te lasă în drum nu mai e motorul. E generatorul-demaror
   de 48V, e carcasa de termostat din plastic, e cutia. Motorul de
   obicei rezistă mai mult decât tot ce e în jurul lui.
   ========================================================= */

olxmfRegisterModel({
  id: "audi-q5-8r",
  nume: "Audi Q5 8R",
  verificat: false,
  potrivire: { marca: "audi", model: "q5", ani: [2008, 2017] },

  rezumat:
    "Prima generație de Q5 și unul dintre cele mai bine vândute SUV-uri " +
    "premium din România. Platformă de A4 B8, quattro pe Torsen (adică " +
    "mecanic, nu Haldex), piese peste tot și ieftine pentru ce e mașina. " +
    "Problema nu e caroseria, e ce motor și ce cutie a avut.",

  ce_conteaza:
    "FACELIFTUL DIN 2013 e linia care împarte mașina în două. Înainte " +
    "de el, versiunea 2.0 TFSI are consumul de ulei și întinzătorul de " +
    "lanț care pot costa cât mașina. După, Audi a schimbat pistoanele, " +
    "segmenții și întinzătorul, iar amândouă problemele scad mult. " +
    "Dacă ai de ales între un 2011 cu 150.000 km și un 2014 cu 200.000, " +
    "ia-l pe cel din 2014.",

  verdict: {
    cumpara_daca:
      "e de după 2013, are istoric complet și, dacă e pe benzină, " +
      "documente că s-a verificat consumul de ulei",
    evita_daca:
      "e 2.0 TFSI dinainte de 2013 fără nicio hârtie despre consumul de " +
      "ulei sau despre întinzătorul de lanț",
  },

  intretinere: { anual_lei: [4000, 7500], la_km: 15000 },

  probleme: [
    {
      ce: "brațele și bucșele de la suspensia față",
      cand: "peste 120.000 km, mai devreme pe drumurile noastre",
      cost_lei: [1800, 4500],
      gravitate: "medie",
      semne: "pocnituri peste denivelări, direcție care se simte moale",
      intreaba: [],
      nota:
        "Suspensie multilink cu multe brațe: se uzează sigur și se " +
        "schimbă de obicei tot setul. E cost de întreținere, nu de " +
        "reparație - dar e un cost real de negociat.",
    },
    {
      ce: "trapa panoramică înfundă scurgerile, iar apa ajunge la airbagul-cortină",
      cand: "pe exemplarele cu trapă, la orice vârstă",
      cost_lei: [800, 3500],
      gravitate: "mare",
      semne:
        "mochetă umedă la stâlpi, miros de umezeală, pete pe plafon " +
        "lângă mânerele de sus",
      intreaba: [
        "are trapă panoramică? s-a făcut campania 69P1?",
        "s-au curățat vreodată scurgerile de la trapă?",
      ],
      nota:
        "Nu e o poveste de confort. Apa de la trapă corodează recipientul " +
        "airbagului-cortină, iar Audi a scos campanie pentru asta " +
        "(69P1 / R/2017/131, fabricație mai 2010 - iulie 2016). Dacă " +
        "vezi urme de umezeală la stâlpi, verifică pe VIN înainte de " +
        "orice altceva.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Verifică pe VIN campania de pompă de apă cu risc de incendiu",
      cum:
        "R/2017/115 acoperă Q5 2.0 TFSI fabricate mai 2011 - octombrie " +
        "2016. Pompa electrică se poate bloca și mașina poate lua foc. " +
        "Un telefon la reprezentanță cu seria de șasiu îți spune dacă " +
        "s-a făcut.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Întreabă anul exact de fabricație, nu anul din anunț",
      cum:
        "Faceliftul a venit în 2013. Un anunț care zice \"2013\" poate " +
        "fi oricare dintre cele două variante de motor. Contează mai " +
        "mult decât kilometrajul.",
    },
    {
      faza: "La mașină",
      ce: "Du-te dimineața, la motor RECE",
      cum:
        "Pe 2.0 TFSI dinainte de 2013: pornești și asculți primele 30 " +
        "de secunde. Orice zornăit, ca de maracas, înseamnă întinzător " +
        "de lanț uzat. De la 5.000 lei în sus. Dacă vânzătorul a " +
        "încălzit motorul înainte să ajungi tu, nu e o coincidență.",
    },
    {
      faza: "La mașină",
      ce: "Uită-te la nivelul de antigel și în jurul pompei de apă",
      cum:
        "Urme colorate uscate sau nivel sub minim = pompă sau carcasă " +
        "de termostat pe ducă.",
    },
    {
      faza: "În probă",
      ce: "Dacă e S-tronic, condu 20 de minute prin trafic de oraș",
      cum:
        "DL501 se manifestă la viteză mică, nu pe drum deschis. Simți " +
        "smucituri la 1-2, ezitare la plecare din loc sau tremurat la " +
        "manevre de parcare. Întreabă când s-a schimbat uleiul de cutie " +
        "- Audi o cere în plan, nu e opțional.",
    },
  ],

  rechemari: [
    {
      ce: "Pompa de antigel se poate bloca - risc de incendiu (R/2017/115)",
      ani: "2.0 TFSI fabricate mai 2011 - octombrie 2016",
      gravitate: "critica",
      nota: "Cea mai importantă de pe mașina asta. Verifică pe VIN.",
    },
    {
      ce: "Apa de la trapă corodează recipientul airbagului-cortină (69P1 / R/2017/131)",
      ani: "fabricație mai 2010 - iulie 2016",
      gravitate: "critica",
    },
    {
      ce: "Ornamentul de stâlp A se poate desprinde când se declanșează airbagul",
      ani: "fabricație decembrie 2008 - mai 2009",
      gravitate: "importanta",
    },
    { ce: "Airbaguri Takata", ani: "producție 2008-2015, se stabilește pe VIN", gravitate: "critica" },
  ],
});

olxmfRegisterModel({
  id: "audi-q5-fy",
  nume: "Audi Q5 FY",
  verificat: false,
  potrivire: { marca: "audi", model: "q5", ani: [2017, 2025] },

  rezumat:
    "A doua generație, pe platforma MLB evo, aceeași cu A4 B9 și A5 B9. " +
    "Față de 8R e un salt real: consumul de ulei și lanțul de " +
    "distribuție, care erau marile spaime ale primei generații, s-au " +
    "rezolvat în mare parte. Ce a rămas e o piesă de plastic care cedează " +
    "aproape la toate.",

  ce_conteaza:
    "Carcasa de termostat și pompa de apă, din plastic, sunt cvasi-sigure " +
    "între 60.000 și 100.000 km. Nu e \"dacă\", e \"când\". Dacă la mașina " +
    "pe care o vezi nu s-a făcut încă, pune 4.000-6.000 lei deoparte și " +
    "negociază cu ei în mână.",

  verdict: {
    cumpara_daca:
      "are istoric de service complet, inclusiv schimbul de ulei la " +
      "S-tronic, și campania 15ZK făcută dacă e de după august 2020",
    evita_daca:
      "a făcut numai drumuri scurte prin oraș - se adună calamina pe " +
      "supape și uzura ambreiajelor de la S-tronic în același timp",
  },

  intretinere: { anual_lei: [4500, 8000], la_km: 15000 },

  probleme: [
    {
      ce: "carcasa de termostat și pompa de apă, din plastic",
      cand: "aproape sigur între 60.000 și 100.000 km",
      cost_lei: [3500, 6500],
      gravitate: "medie",
      semne: "antigel care scade, urme uscate în față pe motor",
      intreaba: ["s-a schimbat pompa de apă / carcasa de termostat?"],
      nota:
        "Garanția de 8 ani despre care scrie pe internet vine dintr-un " +
        "proces AMERICAN. În Europa nu se aplică. Dacă dealerul face " +
        "ceva din bunăvoință, e bonus - nu contează pe el.",
    },
    {
      ce: "S-tronic DL382: smucituri la viteză mică și uzură de ambreiaje",
      cand: "de obicei peste 100.000 km",
      cost_lei: [6000, 15000],
      gravitate: "mare",
      semne: "smucituri la 1-2, tremurat la parcare, ezitare la plecare din loc",
      intreaba: ["când s-a schimbat uleiul de cutie? Audi îl cere cam la 60.000 km"],
      nota:
        "Cutia e solidă DACĂ i se schimbă uleiul. Fără istoric de " +
        "schimb, riscul e altul decât scrie în broșură.",
    },
    {
      ce: "modulul gateway se udă și taie din putere",
      cand: "de la lichid vărsat în habitaclu sau infiltrații",
      cost_lei: [2000, 6000],
      gravitate: "medie",
      semne: "erori electrice multiple deodată, putere redusă fără motiv mecanic",
      intreaba: [],
      nota:
        "Campania pentru asta e documentată ca acțiune din SUA și Canada. " +
        "Pe o mașină europeană nu presupune că se aplică - verifică pe VIN.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Dacă e de după august 2020, verifică pe VIN campania 15ZK",
      cum:
        "Șuruburile de capac de chiulasă se pot slăbi și uleiul poate " +
        "ajunge pe piese fierbinți - risc de incendiu. Acoperă fabricație " +
        "17 august 2020 - 23 august 2024, adică până la finalul producției.",
    },
    {
      faza: "La mașină",
      ce: "Nivelul și culoarea antigelului",
      cum:
        "Sub minim sau maroniu = carcasa de termostat. Uită-te și sub " +
        "mașină, pe asfalt, după ce a stat peste noapte.",
    },
    {
      faza: "În probă",
      ce: "Cel puțin 15 minute prin trafic, nu pe centură",
      cum:
        "Cutia DL382 își arată defectele doar la viteză mică. Pe drum " +
        "deschis merge perfect chiar și când are probleme.",
    },
    {
      faza: "În probă",
      ce: "Umblă prin tot MMI-ul",
      cum:
        "Schimbi sursa audio, intri în navigație, ieși, te întorci. " +
        "Ecranele care îngheață sau se restartează singure sunt o " +
        "reclamație frecventă și reparația nu e ieftină.",
    },
  ],

  rechemari: [
    {
      ce: "Șuruburile de capac de chiulasă se slăbesc - ulei pe piese fierbinți (15ZK)",
      ani: "fabricație 17 august 2020 - 23 august 2024",
      gravitate: "critica",
    },
    {
      ce: "Ornamentul de aripă spate se poate desprinde (66K8)",
      ani: "fabricație până în august 2019",
      gravitate: "importanta",
    },
    {
      ce: "Generatorul-demaror de 48V se poate supraîncălzi (27H2)",
      ani: "doar exemplarele care au efectiv sistemul; se stabilește pe VIN",
      gravitate: "importanta",
    },
  ],
});

olxmfRegisterModel({
  id: "audi-a5-b9",
  nume: "Audi A5 B9",
  verificat: false,
  potrivire: { marca: "audi", model: "a5", ani: [2016, 2025] },

  rezumat:
    "Aceeași platformă MLB evo ca A4 B9 și Q5 FY, în caroserie de coupé, " +
    "Sportback sau cabrio. Una dintre cele mai sigure mașini de la Audi " +
    "din ultimii zece ani: motorul e cunoscut, piesele se găsesc, iar " +
    "problemele sunt puține și previzibile.",

  ce_conteaza:
    "Pe versiunea de 2.0 benzină, injecția e MIXTĂ - și directă, și în " +
    "galerie. Asta înseamnă că supapele se spală, deci calamina, marea " +
    "bătaie de cap a TFSI-urilor vechi, aproape dispare. Dacă o mașină " +
    "din asta merge prost la ralanti, cauza e mai degrabă supapa de " +
    "carter sau bobinele, nu admisia murdară.",

  verdict: {
    cumpara_daca: "are istoric complet, inclusiv schimburile de ulei la S-tronic",
    evita_daca:
      "a făcut numai drumuri sub 15 km - e greu și pentru turbină, și " +
      "pentru ventilația carterului, și pentru cutie",
  },

  intretinere: { anual_lei: [4000, 7000], la_km: 15000 },

  probleme: [
    {
      ce: "carcasa de termostat și pompa de apă, din plastic",
      cand: "între 60.000 și 100.000 km",
      cost_lei: [3000, 6000],
      gravitate: "medie",
      semne: "antigel care scade, urme uscate pe motor în față",
      intreaba: ["s-a schimbat pompa de apă?"],
      nota:
        "Cel mai previzibil defect al mașinii. Acoperirea de 8 ani de " +
        "care se vorbește online e dintr-un proces american, nu se " +
        "aplică aici.",
    },
    {
      ce: "zornăit de la actuatorul de wastegate",
      cand: "peste 80.000 km",
      cost_lei: [200, 2000],
      gravitate: "mica",
      semne: "zornăit metalic la accelerație, între 1.800 și 3.000 rpm",
      intreaba: [],
      nota:
        "Sună mult mai rău decât e. De multe ori e doar bucșa de la " +
        "tija de wastegate. Merită identificat exact înainte să accepți " +
        "o ofertă de turbină nouă.",
    },
    {
      ce: "condens în farurile LED",
      cand: "oricând",
      cost_lei: [0, 3000],
      gravitate: "mica",
      semne: "aburire pe interiorul geamului de far",
      intreaba: [],
      nota:
        "LED-urile fac mai puțină căldură decât halogenul, deci nu mai " +
        "usucă umezeala din far. Uneori dispare singur, alteori e " +
        "garnitura. Un far LED de Audi nu e ieftin.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Dacă e hibrid ușor, verifică pe VIN campania 27H2",
      cum:
        "Generatorul-demaror de 48V poate lua umezeală și scurtcircuita - " +
        "risc de incendiu. Acoperă fabricație aproximativ iunie 2017 - " +
        "martie 2020, pe serii de șasiu anume.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Verifică și campania 42L1 (piulițele de la puntea spate)",
      cum:
        "Pe exemplare fabricate din noiembrie 2019 în 2021, piulițele de " +
        "la brațele punții spate n-au fost strânse la cuplul corect. " +
        "Poate însemna pierderea controlului. Se stabilește pe VIN.",
    },
    {
      faza: "La mașină",
      ce: "Antigel și urme sub mașină",
      cum: "Cea mai bună investiție de treizeci de secunde pe mașina asta.",
    },
    {
      faza: "În probă",
      ce: "20 de minute prin trafic, atenție la treapta 1-2",
      cum:
        "Pe 45 TFSI, cutia DL382 lucrează mai aproape de limita ei de " +
        "cuplu decât pe 40 TFSI. Schimbul de ulei de cutie (cam la " +
        "60.000 km) contează aici mai mult decât pe alte modele.",
    },
  ],

  rechemari: [
    {
      ce: "Generator-demaror de 48V - umezeală și scurtcircuit, risc de incendiu (27H2)",
      ani: "hibrid ușor, fabricație cca. iunie 2017 - martie 2020, pe VIN",
      gravitate: "critica",
    },
    {
      ce: "Piulițele brațelor de la puntea spate, strânse greșit (42L1)",
      ani: "fabricație noiembrie 2019 - 2021, pe VIN",
      gravitate: "critica",
    },
  ],
});

olxmfRegisterModel({
  id: "audi-a6-c8",
  nume: "Audi A6 C8",
  verificat: false,
  potrivire: { marca: "audi", model: "a6", ani: [2018, 2026] },

  rezumat:
    "Generația actuală de A6, pe MLB evo. Interior și mers de clasă, " +
    "motoare cunoscute. Ce e nou și ce nu exista la generațiile " +
    "anterioare e sistemul hibrid ușor: o piesă în plus care poate lăsa " +
    "mașina în drum și n-are nimic de-a face cu motorul.",

  ce_conteaza:
    "GENERATORUL-DEMAROR DE 48V. Pe exemplarele 2019-2020 există " +
    "rechemarea 27H2: intră umezeală, scurtcircuitează, și e risc de " +
    "incendiu, nu doar de pană. E primul lucru de verificat pe VIN, " +
    "înaintea oricărei probe de drum.",

  verdict: {
    cumpara_daca:
      "are 27H2 și 42L1 confirmate ca făcute și istoric de service la zi",
    evita_daca: "vânzătorul nu poate sau nu vrea să verifice rechemările pe VIN",
  },

  intretinere: { anual_lei: [4500, 8500], la_km: 15000 },

  probleme: [
    {
      ce: "generatorul-demaror de 48V ia umezeală",
      cand: "mai ales pe fabricație 2019-2020",
      cost_lei: [3500, 10000],
      gravitate: "mare",
      semne:
        "erori la sistemul electric, start-stop care nu mai merge, " +
        "avertizare la servofrână",
      intreaba: ["s-a făcut rechemarea 27H2?"],
      nota:
        "Se rezolvă în rechemare, gratuit. Fără ea, e o factură mare pe " +
        "o piesă care n-are legătură cu cât de bine a fost întreținut " +
        "motorul.",
    },
    {
      ce: "carcasa de termostat și pompa de apă, din plastic",
      cand: "între 60.000 și 100.000 km",
      cost_lei: [3500, 6500],
      gravitate: "medie",
      semne: "antigel care scade, urme uscate lângă carcasa de termostat",
      intreaba: [],
      nota: "Aceeași poveste ca pe tot ce are EA888 sub capotă.",
    },
    {
      ce: "MMI care îngheață sau se restartează în mers",
      cand: "oricând",
      cost_lei: [0, 9000],
      gravitate: "medie",
      semne: "ecrane negre, reporniri spontane, comenzi care nu răspund",
      intreaba: [],
      nota:
        "Uneori e software și se rezolvă cu o actualizare. Alteori e " +
        "memoria care s-a uzat și atunci se schimbă unitatea. Diferența " +
        "dintre zero lei și nouă mii - de aia merită probat serios.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Cere să verifice pe VIN 27H2, 42L1 și 42L5",
      cum:
        "27H2 = generatorul de 48V, risc de incendiu. 42L1 = piulițele " +
        "de la puntea spate. 42L5 = realinierea punții după 42L1 - cele " +
        "două merg împreună, una fără alta nu e completă.",
    },
    {
      faza: "La mașină",
      ce: "Pornește și uită-te la bord înainte de orice",
      cum:
        "Orice avertizare de sistem electric, de start-stop sau de " +
        "servofrână poate însemna generator de 48V pe ducă.",
    },
    {
      faza: "La mașină",
      ce: "Nivel de antigel și urme uscate în jurul carcasei de termostat",
      cum: "Treizeci de secunde, gratis, și îți spune dacă urmează o factură.",
    },
    {
      faza: "În probă",
      ce: "Umblă prin tot MMI-ul, minim 20 de minute",
      cum:
        "Schimbi surse, intri în navigație, ieși, te întorci, pornești " +
        "radioul. O defecțiune care apare o dată la zece minute nu se " +
        "vede la o probă de cinci minute.",
    },
  ],

  rechemari: [
    {
      ce: "Generator-demaror - umezeală, scurtcircuit, risc de incendiu (27H2)",
      ani: "2019-2020, 2.0 TFSI",
      gravitate: "critica",
    },
    {
      ce: "Piulițele brațelor de la puntea spate (42L1) + realinierea punții (42L5)",
      ani: "fabricație 7 noiembrie 2019 - 16 aprilie 2021",
      gravitate: "critica",
      nota: "Cele două campanii merg împreună.",
    },
    {
      ce: "Airbagul pasagerului: linia de rupere din planșă, executată greșit (70i2)",
      ani: "2020",
      gravitate: "critica",
    },
    {
      ce: "Traductorul de nivel de combustibil se blochează - indicație greșită",
      ani: "2019-2022",
      gravitate: "informativa",
    },
  ],
});

olxmfRegisterModel({
  id: "audi-a7-c7",
  nume: "Audi A7 C7",
  verificat: false,
  potrivire: { marca: "audi", model: "a7", ani: [2010, 2018] },

  rezumat:
    "A6 C7 îmbrăcat în caroserie de coupé cu patru uși. Aceeași " +
    "platformă, același 3.0 V6 TDI, aceleași cutii - deci aceleași " +
    "riscuri, dar la un preț de cumpărare mai mic pentru că e o " +
    "caroserie de nișă. Ca mașină de drum lung, e greu de bătut.",

  ce_conteaza:
    "V6-ul în V adună sub el, între cei doi chiulasi, tot ce curge: " +
    "valva de antigel, garnitura de la răcitorul de ulei, EGR-ul. " +
    "Piesele nu sunt scumpe - manopera e, fiindcă trebuie desfăcut " +
    "jumătate din motor ca să ajungi la ele. Aici se duc banii pe " +
    "mașina asta, nu pe defecte de motor.",

  verdict: {
    cumpara_daca:
      "a mers mult pe autostradă, are istoric și nu zornăie la pornire la rece",
    evita_daca:
      "a trăit prin oraș, sau vezi urme de antigel și ulei în V-ul motorului",
  },

  intretinere: { anual_lei: [4500, 9000], la_km: 15000 },

  probleme: [
    {
      ce: "valva de antigel și garnitura de la răcitorul de ulei, în V-ul motorului",
      cand: "peste 150.000 km",
      cost_lei: [2500, 8000],
      gravitate: "mare",
      semne:
        "antigel care scade fără baltă, urme albe cristalizate între " +
        "chiulase, ulei umed acolo",
      intreaba: [],
      nota:
        "Verificare gratuită și cea mai importantă de pe mașina asta: " +
        "deschizi capota și te uiți ADÂNC între cele două bănci de " +
        "cilindri, nu pe deasupra motorului. Acolo se vede tot.",
    },
    {
      ce: "suspensia pneumatică, pe exemplarele care o au",
      cand: "peste 120.000 km",
      cost_lei: [3000, 9000],
      gravitate: "medie",
      semne:
        "mașina lăsată pe o parte dimineața, compresor care merge mult, " +
        "avertizare de suspensie",
      intreaba: ["are suspensie pneumatică? s-a schimbat vreo pernă?"],
      nota:
        "Nu toate o au. Dacă are și e încă originală la 150.000 km, " +
        "urmează.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă de rechemarea de emisii 23X6 (Dieselgate pe V6)",
      cum:
        "Se aplică variantelor de motor și putere de pe lista KBA, NU " +
        "tuturor lui 3.0 TDI. Plus o a doua rechemare din 2021, pentru " +
        "software-ul de \"fereastră termică\" pe Euro 6. Se stabilește " +
        "pe VIN. Contează și legal, și la revânzare.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Cere o citire de erori, caută P2015 și P2011",
      cum:
        "Sunt codurile pentru clapetele din galeria de admisie. Bilele " +
        "de plastic de la tije se uzează. Ieftin de reparat cu kit, " +
        "scump dacă a intrat ceva în motor.",
    },
    {
      faza: "La mașină",
      ce: "Pornire la RECE, ascultă primele secunde",
      cum:
        "Zornăit scurt = întinzător de lanț. Pe V6-ul ăsta lanțul e în " +
        "SPATELE motorului, deci se scoate motorul ca să ajungi la el. " +
        "De la 7.000 lei în sus.",
    },
    {
      faza: "În probă",
      ce: "Dacă e S-tronic, condu 20 de minute inclusiv prin trafic",
      cum:
        "DL501 dă retrogradări dure 2-1, smucituri la oprire, sau " +
        "martor EPC. Întreabă de istoricul de schimb al uleiului de cutie.",
    },
  ],

  rechemari: [
    {
      ce: "Software de emisii pe V6 TDI (23X6, Dieselgate)",
      ani: "2010-2018, doar variantele de pe lista KBA",
      gravitate: "critica",
      nota: "Nu toate exemplarele de 3.0 TDI intră. Se verifică pe VIN.",
    },
    {
      ce: "Eliminarea software-ului de fereastră termică, ordonată de KBA",
      ani: "Euro 6, campanie din 2021",
      gravitate: "importanta",
    },
    {
      ce: "Ulei de motor în conducta de vacuum a servofrânei - frânare mai slabă (47L8)",
      ani: "modele 2012-2014; notificarea e austriacă, depinde de piață și VIN",
      gravitate: "importanta",
    },
  ],
});

olxmfRegisterModel({
  id: "audi-a7-c8",
  nume: "Audi A7 C8",
  verificat: false,
  potrivire: { marca: "audi", model: "a7", ani: [2018, 2026] },

  rezumat:
    "Generația actuală, pe aceeași platformă cu A6 C8. Pe diesel, " +
    "3.0 V6 TDI cu hibrid ușor de 48V: motor solid, consum bun pentru " +
    "cât e mașina, dar cu două lucruri în jurul lui care merită " +
    "verificate înainte de orice.",

  ce_conteaza:
    "Generatorul-demaror de 48V are o acoperire extinsă de 10 ani de la " +
    "prima vânzare. E singurul caz din tot proiectul în care o acoperire " +
    "lungă chiar se aplică în Europa - deci merită verificată pe VIN " +
    "înainte să plătești tu 5.000-10.000 lei pentru piesa asta.",

  verdict: {
    cumpara_daca:
      "a mers mult pe autostradă, are istoric complet și acoperirea de " +
      "10 ani la generator e încă valabilă",
    evita_daca:
      "a făcut numai drumuri scurte prin oraș - la un diesel modern cu " +
      "DPF și AdBlue ăsta e cel mai prost scenariu posibil",
  },

  intretinere: { anual_lei: [4500, 9000], la_km: 15000 },

  probleme: [
    {
      ce: "generatorul-demaror de 48V cedează",
      cand: "de la supraîncălzirea tranzistoarelor din invertor",
      cost_lei: [5000, 10000],
      gravitate: "mare",
      semne: "mașina se poate opri brusc; erori de sistem electric",
      intreaba: [
        "s-a verificat acoperirea de 10 ani la generator?",
        "a fost schimbat deja cu unitatea actualizată?",
      ],
      nota:
        "Cel mai important lucru de verificat pe mașina asta. Acoperirea " +
        "curge 10 ani de la data primei vânzări, nu de la anul din " +
        "talon. Se verifică pe VIN la reprezentanță.",
    },
    {
      ce: "presiune mică de ulei la ralanti (pompă de ulei cu comandă variabilă)",
      cand: "pe exemplarele dinainte de martie 2020",
      cost_lei: [900, 14000],
      gravitate: "mare",
      semne: "de obicei niciunul până apare o avertizare sau se aude lanțul",
      intreaba: ["s-a făcut actualizarea de software pentru pompa de ulei?"],
      nota:
        "Pompa e comandată după hartă și ține presiunea intenționat mică " +
        "la ralanti. Pe exemplarele vechi asta uzează lanțul de " +
        "distribuție și lagărele de turbină. Există actualizare de " +
        "software. Diferența dintre a o face și a n-o face e diferența " +
        "dintre 900 și 14.000 de lei.",
    },
    {
      ce: "tijele clapetelor din galeria de admisie se uzează",
      cand: "peste 120.000 km",
      cost_lei: [900, 6000],
      gravitate: "medie",
      semne: "coduri P2015 sau P2011 la citire, putere mai mică",
      intreaba: [],
      nota: "Clasic pe V6 TDI. Se vede doar la citirea de erori.",
    },
    {
      ce: "AdBlue și sistemul SCR",
      cand: "peste 100.000 km",
      cost_lei: [1800, 8000],
      gravitate: "mare",
      semne:
        "numărătoare inversă pe bord care ajunge să nu te mai lase să " +
        "pornești motorul",
      intreaba: ["s-a schimbat vreun senzor de NOx?"],
      nota:
        "Când numărătoarea ajunge la zero, mașina pur și simplu nu mai " +
        "pornește. Nu e avertisment, e blocare.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Verifică pe VIN acoperirea de 10 ani la generatorul de 48V",
      cum:
        "Un telefon la reprezentanță cu seria de șasiu. Dacă mai e " +
        "valabilă, riscul cel mai mare de pe mașină dispare.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Întreabă dacă s-a făcut actualizarea pentru pompa de ulei",
      cum:
        "Valabil pentru exemplarele dinainte de martie 2020. Fără ea, " +
        "lanțul și turbina se uzează în tăcere.",
    },
    {
      faza: "La mașină",
      ce: "Uită-te pe bord după orice numărătoare de AdBlue",
      cum: "Și întreabă câtă AdBlue e în rezervor și când s-a completat ultima dată.",
    },
    {
      faza: "În probă",
      ce: "Cere o citire de erori completă, nu doar \"ștergere de martori\"",
      cum:
        "P2015 și P2011 pentru clapete, plus orice eroare de NOx sau de " +
        "sistem hibrid. Ștergerea nu rezolvă nimic, doar amână.",
    },
  ],

  rechemari: [
    {
      ce: "Traductorul de nivel de combustibil se blochează",
      ani: "fabricație aprilie 2018 - mai 2021",
      gravitate: "informativa",
    },
    {
      ce: "Airbagul pasagerului se poate declanșa prin planșa de bord",
      ani: "fabricație decembrie 2017 - decembrie 2020",
      gravitate: "critica",
    },
    {
      ce: "Șurubul de braț de la arcul punții spate - coroziune sub tensiune",
      ani: "se stabilește pe VIN",
      gravitate: "critica",
    },
    {
      ce: "Protecție împotriva lichidelor pentru modulul gateway",
      ani: "2019-2022",
      gravitate: "importanta",
    },
  ],
});
