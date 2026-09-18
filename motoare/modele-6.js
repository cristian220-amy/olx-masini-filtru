/* =========================================================
   motoare/modele-6.js - Dacia Logan, ambele generații
   ---------------------------------------------------------
   Potrivirea se face pe "logan", deci prinde și berlina, și MCV-ul, și
   Logan Van. Mecanic sunt aceeași mașină, iar rugina și electrica se
   comportă la fel. Unde contează că e break, scrie explicit.
   ========================================================= */

olxmfRegisterModel({
  id: "dacia-logan-mk1",
  nume: "Dacia Logan / Logan MCV Mk1",
  verificat: false,
  potrivire: { marca: "dacia", model: "logan", ani: [2004, 2013] },

  rezumat:
    "Mașina cu cel mai mic cost de funcționare care circulă în România, și " +
    "nu doar la vorbă: piesele sunt ieftine, o repară absolut orice service, " +
    "iar motoarele K7J și K9K trec lejer de 250.000 km. La un Logan de " +
    "vârsta asta, motorul aproape niciodată nu e problema. Caroseria e.",

  ce_conteaza:
    "Nu te uiți la kilometraj, te uiți la rugină și la cureaua de " +
    "distribuție. Un exemplar curat dedesubt, cu curea făcută, e cea mai " +
    "ieftină mașină de ținut din țară. Unul ruginit pe praguri costă, în " +
    "tablă și sudură, mai mult decât face - și sunt destule în stare bună " +
    "ca să nu ai motiv să-l cumperi pe ăla.",

  verdict: {
    cumpara_daca:
      "pragurile și podeaua sunt sănătoase și ai factura de curea de distribuție",
    evita_daca:
      "are rugină structurală pe praguri sau pe podea - acolo se oprește " +
      "discuția, indiferent cât de bine merge motorul",
  },

  intretinere: { anual_lei: [1800, 3500], la_km: 15000 },

  probleme: [
    {
      ce: "rugină pe praguri, aripi, hayon și podeaua portbagajului",
      cand: "de la 10 ani în sus, la toate",
      cost_lei: [600, 6000],
      gravitate: "mare",
      semne:
        "vopsea umflată pe marginea de jos a ușilor, pe interiorul aripilor " +
        "spate și în jurul siglei de pe hayon",
      intreaba: ["s-a sudat ceva la praguri sau la podea?"],
      nota:
        "Tabla nu e galvanizată și vopseaua e subțire. Vopseaua umflată " +
        "înseamnă că rugina a ieșit deja din interior spre exterior, deci e " +
        "mai avansată decât pare. Asta decide dacă mașina merită sau nu.",
    },
    {
      ce: "electrică obosită: macarale de geam, închidere centralizată, senzori",
      cand: "oricând, la vârsta asta",
      cost_lei: [200, 1200],
      gravitate: "mica",
      semne: "geamuri care nu mai urcă, centralizată capricioasă, uneori nu pornește",
      intreaba: [],
      nota: "Piese ieftine și ușor de găsit. Enervant, nu scump.",
    },
    {
      ce: "eșapament ruginit la mijloc și la tobă",
      cand: "peste 60.000-100.000 km",
      cost_lei: [400, 1400],
      gravitate: "mica",
      semne: "zgomot crescut; pică la ITP",
      intreaba: [],
    },
    {
      ce: "bucșe, bielete și flanșe de suspensie",
      cand: "mai devreme decât la rivalele europene",
      cost_lei: [600, 1800],
      gravitate: "mica",
      semne: "pocnituri peste denivelări, direcție imprecisă",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Cere factura de curea de distribuție",
      cum:
        "Și 1.4/1.6 benzină, și 1.5 dCi au CUREA, nu lanț. Interval: " +
        "60.000-90.000 km, maxim 5 ani. Sunt motoare cu interferență - dacă " +
        "sare cureaua, supapele se îndoaie și reparația depășește valoarea " +
        "mașinii. Fără factură, schimb-o imediat după cumpărare.",
    },
    {
      faza: "La mașină",
      ce: "Verifică pragurile, pe dinăuntru și pe dinafară",
      cum:
        "Ridică mocheta din față dacă te lasă. Ciocănește ușor marginea de " +
        "jos. Un sunet mat, înfundat, înseamnă tablă mâncată. Aici se decide " +
        "dacă mai continui.",
    },
    {
      faza: "La mașină",
      ce: "Interiorul aripilor spate, hayonul, podeaua portbagajului",
      cum:
        "Ridică mocheta din portbagaj și scoate roata de rezervă. La MCV, " +
        "podeaua e mare și adună apă pe la stopuri.",
    },
    {
      faza: "La mașină",
      ce: "Cu motorul cald, la ralanti, deschide capota și ascultă sus",
      cum:
        "Un ticăit ritmic din capul motorului înseamnă joc la supape " +
        "nereglat. La K7J se reglează manual, la 20-30.000 km, și e sărit " +
        "aproape întotdeauna. Ieftin de făcut, dar cere-l în preț.",
    },
    {
      faza: "În probă",
      ce: "Dacă e diesel, pornește-l rece și ascultă",
      cum:
        "O bătaie puternică și persistentă la rece înseamnă injectoare " +
        "obosite. Fumul trebuie să dispară în câteva secunde.",
    },
    {
      faza: "În probă",
      ce: "Dacă ai un tester OBD ieftin, citește codurile",
      cum:
        "P2004 și P2005 sunt clapetele de turbulență, P0401 e EGR-ul. Sunt " +
        "cele mai frecvente coduri de pe 1.5 dCi și sunt argument direct la " +
        "negociere.",
    },
  ],

  rechemari: [
    {
      ce: "Airbagul șoferului poate să nu se declanșeze",
      ani: "exemplare de început",
      gravitate: "critica",
    },
    {
      ce: "Airbaguri Takata",
      ani: "mai multe serii de șasiu",
      gravitate: "critica",
      nota: "Se verifică doar cu VIN-ul. La vârsta asta, mulți proprietari nici nu știu că există.",
    },
    {
      ce: "Defect de sudură la prinderea scaunelor față",
      ani: "producție de început",
      gravitate: "critica",
    },
    {
      ce: "Cureaua de accesorii se destramă și taie cablajul",
      ani: "nespecificat",
      gravitate: "normala",
    },
  ],
});

olxmfRegisterModel({
  id: "dacia-logan-mk2",
  nume: "Dacia Logan / Logan MCV Mk2",
  verificat: false,
  potrivire: { marca: "dacia", model: "logan", ani: [2013, 2021] },

  rezumat:
    "Aceeași idee ca la prima generație - spațiu și cost mic - dar cu " +
    "caroserie și protecție anticorozivă serios îmbunătățite, plus motoare " +
    "moderne. MCV-ul rămâne cel mai ieftin break din Europa. Aici rugina nu " +
    "mai e subiectul principal; cutia și rechemările sunt.",

  ce_conteaza:
    "Un singur lucru decide cel mai mult: manuală sau Easy-R. Cutia " +
    "robotizată are un istoric prost, iar o reparație de cutie pe o mașină " +
    "din clasa asta poate depăși ce face mașina. Dacă ai de ales, alegi " +
    "manuala și ai scăpat de cel mai scump risc.",

  verdict: {
    cumpara_daca:
      "are cutie manuală, acte de revizie și rechemările verificate la reprezentanță",
    evita_daca:
      "are Easy-R, mai ales cu istoric de smucituri sau opriri din mers",
  },

  intretinere: { anual_lei: [2000, 3800], la_km: 15000 },

  probleme: [
    {
      ce: "ambreiaj și volantă care vibrează",
      cand: "mai devreme pe mașini de oraș",
      cost_lei: [2000, 4500],
      gravitate: "medie",
      semne: "vibrații la pornirea din loc, în treapta întâi și a doua, la rece",
      intreaba: ["s-a schimbat ambreiajul?"],
    },
    {
      ce: "cutia Easy-R, pe exemplarele care o au",
      cand: "oricând",
      cost_lei: [3000, 8000],
      gravitate: "mare",
      semne: "schimbări bruște, se oprește din mers, la final refuză să intre în treaptă",
      intreaba: ["a dat vreodată eroare de cutie?"],
      nota:
        "Nu e cutie automată clasică, ci manuala obișnuită cu un robot care " +
        "apasă ambreiajul. Smuciturile sunt normale prin construcție; " +
        "problema e cât rezistă robotul.",
    },
    {
      ce: "defecte electrice și martoare aleatorii",
      cand: "mai ales pe exemplarele de început",
      cost_lei: [200, 1400],
      gravitate: "mica",
      semne: "martor de motor sau de injecție care apare și dispare",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă direct dacă e manuală sau Easy-R",
      cum:
        "E cea mai importantă întrebare de pe mașina asta și se pune la " +
        "telefon, nu după ce ai făcut 100 de km. Anunțurile scriu adesea " +
        "doar 'automată'.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Cere seria de șasiu și sună la o reprezentanță Dacia",
      cum:
        "Generația asta are mai multe rechemări pe ferestre înguste de " +
        "producție, inclusiv una de risc de incendiu. Un telefon îți spune " +
        "exact care se aplică și dacă s-au făcut.",
    },
    {
      faza: "La mașină",
      ce: "Dacă e 0.9 TCe, caută urme de antigel în față",
      cum:
        "Carcasa de termostat e din plastic și e cel mai raportat defect al " +
        "motorului. Caută umezeală sau depuneri albe. Deschide vasul de " +
        "expansiune DOAR la motor rece: antigelul trebuie să fie curat.",
    },
    {
      faza: "În probă",
      ce: "Pornește-l stins complet, rece, și ascultă primele 30 de secunde",
      cum:
        "Zăngănit metalic sub 5 secunde e întinzătorul de lanț care și-a " +
        "pierdut presiunea peste noapte. Peste 5 secunde, constant, e lanțul " +
        "însuși - și aia e o reparație de mii de lei.",
    },
    {
      faza: "În probă",
      ce: "Dacă e Easy-R, condu-o cel puțin 20 de minute prin oraș",
      cum:
        "Opriri și porniri repetate, ambuteiaj dacă găsești. Cauți smucituri " +
        "care se înrăutățesc, ezitare la plecarea din loc sau opriri de motor.",
    },
  ],

  rechemari: [
    {
      ce: "Borna de baterie poate atinge radiatorul alternatorului - risc de incendiu (campania 0D9F)",
      ani: "Logan II cu motor H4Bt (0.9 TCe) fabricate înainte de 26 iulie 2019",
      gravitate: "critica",
      nota: "Cea mai importantă de pe variantele pe benzină.",
    },
    {
      ce: "Contactul de pornire se poate bloca pe poziția de start - risc de incendiu la electromotor",
      ani: "fabricație septembrie 2017 - octombrie 2018, doar 1.5 dCi",
      gravitate: "critica",
    },
    {
      ce: "Airbagul șoferului poate să nu se declanșeze corect",
      ani: "fabricație aprilie - august 2018",
      gravitate: "critica",
    },
    {
      ce: "Furtunul de combustibil se freacă de cablaj sau de conducta de AC - risc de scurgere",
      ani: "fabricație februarie 2013 - iunie 2015",
      gravitate: "critica",
    },
    {
      ce: "Șuruburile suportului coloanei de direcție, insuficient strânse",
      ani: "două alerte separate, cu ferestre diferite (una nov. 2016 - feb. 2018)",
      gravitate: "critica",
      nota:
        "Există două acțiuni distincte, cu perioade diferite. Nu te lua " +
        "după un interval combinat de pe internet - cere verificarea pe VIN.",
    },
    {
      ce: "Defect de sudură la catalizator - scăpări de gaze de evacuare",
      ani: "fabricație martie - aprilie 2018",
      gravitate: "normala",
    },
    {
      ce: "Plăcuțe de frână montate greșit, cu efect asupra ESP",
      ani: "fabricație mai - iunie 2020",
      gravitate: "normala",
    },
  ],
});
