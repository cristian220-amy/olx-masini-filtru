/* =========================================================
   motoare/modele-17.js - BMW X5 G05, X6 G06, X7 G07
   ---------------------------------------------------------
   Toate trei pe aceeași platformă și cu aceleași trei griji: cutia de
   transfer cu uleiul prost din fabrică, suspensia pneumatică și
   sistemul de emisii. Motorul - B57 la diesel, B58 sau N63 la benzină -
   e de obicei partea cea mai puțin problematică.

   Iar la versiunile hibride plug-in există ceva ce nu apare nicăieri
   altundeva în tot fișierul: rechemări de BATERIE la care producătorul
   le-a spus oamenilor să NU mai încarce mașina până nu se rezolvă.
   ========================================================= */

olxmfRegisterModel({
  id: "bmw-x5-g05",
  nume: "BMW X5 G05",
  verificat: false,
  potrivire: { marca: "bmw", model: "x5", ani: [2018, 2025] },

  rezumat:
    "Considerat unul dintre cele mai bune SUV-uri făcute de BMW. " +
    "Motorul B57 de 3.0 diesel e solid și trece de 300.000 km. Ce " +
    "generează costurile nu e el, ci sistemele din jur: cutia de " +
    "transfer, suspensia pneumatică și emisiile.",

  ce_conteaza:
    "Cutia de transfer are o problemă care NU e uzură normală: uleiul " +
    "pus din fabrică nu respecta propria specificație a producătorului. " +
    "Se manifestă ca trepidație la manevre lente, cu volanul rotit " +
    "complet. Se testează gratuit, în parcare, în două minute - și un " +
    "schimb de ulei făcut devreme previne aproape toată paguba.",

  verdict: {
    cumpara_daca:
      "nu trepidează la viraj strâns, are uleiul de cutie de transfer " +
      "schimbat documentat, iar rechemările de răcitor EGR și electromotor " +
      "sunt confirmate pe VIN",
    evita_daca:
      "trepidează la manevre, stă strâmb dimineața (suspensie pneumatică), " +
      "sau e hibrid fără rechemarea de baterie făcută",
  },

  intretinere: { anual_lei: [4500, 8500], la_km: 15000 },

  probleme: [
    {
      ce: "suspensia pneumatică: perne și compresor",
      cand: "peste 80.000-120.000 km",
      cost_lei: [4000, 12000],
      gravitate: "mare",
      semne: "un colț lăsat dimineața; compresorul lucrează lung la pornire",
      intreaba: ["are suspensie pneumatică? s-a schimbat ceva la ea?"],
      nota:
        "Se testează lăsând mașina peste noapte. O pernă care pierde " +
        "suprasolicită compresorul, iar apoi cedează și el - deci o " +
        "reparație amânată devine două.",
    },
    {
      ce: "vasul de expansiune, din plastic, crapă",
      cand: "peste 5 ani",
      cost_lei: [1000, 2500],
      gravitate: "medie",
      semne: "pierdere lentă de antigel, fisuri fine în jurul racordului de jos",
      intreaba: [],
      nota: "Comun pe toată gama G05. Ieftin de schimbat, scump dacă duce la supraîncălzire.",
    },
    {
      ce: "bateria de 12V se descarcă dacă mașina stă",
      cand: "oricând",
      cost_lei: [700, 1800],
      gravitate: "mica",
      semne: "după 7-10 zile nefolosită, nu mai pornește",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Dacă e HIBRID (45e), cere pe VIN cele TREI rechemări de baterie",
      cum:
        "Sunt trei acțiuni separate pentru bateria de înaltă tensiune, pe " +
        "ferestre diferite între 2019 și 2022. Producătorul le-a spus " +
        "proprietarilor afectați să NU mai încarce mașina până nu se " +
        "rezolvă. Dacă nu sunt confirmate toate, nu e de negociat - e de " +
        "plecat.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Cere pe VIN răcitorul EGR și AMBELE rechemări de electromotor",
      cum:
        "Răcitorul EGR e risc de incendiu, gratuit, cu acoperire de 15 " +
        "ani. Electromotorul are două acțiuni separate - una pentru apă și " +
        "coroziune, alta pentru releu - pe o fereastră care merge din 2015 " +
        "până în 2021.",
    },
    {
      faza: "La mașină",
      ce: "Pune contactul și caută un mesaj de numărătoare inversă",
      cum:
        "La diesel, sistemul AdBlue afișează 'X km până motorul nu mai " +
        "pornește' când ceva e stricat. Durează două secunde de verificat " +
        "și vânzătorul nu poate să-l ascundă.",
    },
    {
      faza: "La mașină",
      ce: "Verifică profilul tuturor celor patru anvelope",
      cum: "Uzuri diferite distrug ambreiajul din cutia de transfer. La prețul mașinii ăsteia, e o greșeală scumpă.",
    },
    {
      faza: "În probă",
      ce: "În parcare, la pas, rotește volanul COMPLET și fă cercuri în ambele sensuri",
      cum:
        "Orice trepidație, smucitură sau săltare a roților înseamnă cutie " +
        "de transfer. E cel mai important test de pe mașina asta și nu " +
        "costă nimic.",
    },
    {
      faza: "În probă",
      ce: "Rotește volanul complet, în ambele sensuri, la viteză mică",
      cum: "Direcția trebuie să fie uniform de ușoară. Zone mai grele sau mesaje de eroare = casetă de direcție electrică.",
    },
  ],

  rechemari: [
    {
      ce: "DOAR la hibrid (45e): bateria de înaltă tensiune - scurtcircuit din impurități de producție",
      ani: "trei acțiuni separate, pe ferestre între decembrie 2019 și septembrie 2022",
      gravitate: "critica",
      nota:
        "Producătorul le-a spus proprietarilor afectați să NU mai încarce " +
        "mașina până la rezolvare. Se stabilește DOAR pe VIN - eticheta de " +
        "model sau de motor nu e suficientă.",
    },
    {
      ce: "Răcitorul EGR - risc de incendiu",
      ani: "diesel, în special exemplarele dinainte de 2022",
      gravitate: "critica",
      nota: "Gratuit, cu acoperire extinsă la 15 ani de la prima înmatriculare.",
    },
    {
      ce: "Electromotor: pătrundere de apă, coroziune și scurtcircuit - risc de incendiu",
      ani: "fereastră lungă, din septembrie 2015 până în septembrie 2021; se verifică pe VIN inclusiv pe G05 de început",
      gravitate: "critica",
    },
    {
      ce: "Modulul sistemului integrat de frânare",
      ani: "fabricație iunie 2022 - ianuarie 2024",
      gravitate: "critica",
    },
  ],
});

olxmfRegisterModel({
  id: "bmw-x6-g06",
  nume: "BMW X6 G06",
  verificat: false,
  potrivire: { marca: "bmw", model: "x6", ani: [2019, 2025] },

  rezumat:
    "Practic un X5 G05 cu acoperiș de coupé: aceeași platformă, aceleași " +
    "motoare, aceleași griji. Tot ce se aplică la X5 se aplică identic " +
    "aici - diferă doar forma și prețul.",

  ce_conteaza:
    "Ca la X5: cutia de transfer cu uleiul prost din fabrică e prima " +
    "verificare, și e gratuită. Apoi răcitorul EGR, care e risc de " +
    "incendiu.",

  verdict: {
    cumpara_daca: "nu trepidează la viraj strâns și are rechemările confirmate pe VIN",
    evita_daca: "trepidează la manevre lente, sau a făcut numai drumuri scurte",
  },

  intretinere: { anual_lei: [4500, 8500], la_km: 15000 },

  probleme: [
    {
      ce: "suspensia pneumatică, pe exemplarele care o au",
      cand: "peste 80.000-120.000 km",
      cost_lei: [2800, 8000],
      gravitate: "medie",
      semne: "un colț lăsat dimineața, compresor care lucrează lung",
      intreaba: ["are suspensie pneumatică?"],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Cere pe VIN răcitorul EGR și modulul de frânare",
      cum:
        "Răcitorul EGR e risc de incendiu, pe exemplarele diesel mai " +
        "vechi. Iar pe cele din 2023-2024 există o acțiune pentru modulul " +
        "sistemului integrat de frânare.",
    },
    {
      faza: "La mașină",
      ce: "Verifică antigelul și caută depuneri albe pe bușon",
      cum: "Antigel care scade fără scurgere vizibilă poate însemna răcitor EGR fisurat intern.",
    },
    {
      faza: "În probă",
      ce: "Cercuri strânse la pas, cu volanul rotit complet",
      cum: "Trepidație sau săltare a roților = cutia de transfer. Cel mai important test, și e gratuit.",
    },
  ],

  rechemari: [
    { ce: "Răcitorul EGR - risc de incendiu", ani: "anumite perioade de fabricație la diesel", gravitate: "critica" },
    { ce: "Modulul sistemului integrat de frânare", ani: "exemplare 2023-2024", gravitate: "critica" },
    { ce: "Programarea calculatorului de trapă", ani: "exemplare 2020-2022", gravitate: "normala" },
  ],
});

olxmfRegisterModel({
  id: "bmw-x7-g07",
  nume: "BMW X7 G07",
  verificat: false,
  potrivire: { marca: "bmw", model: "x7", ani: [2019, 2025] },

  rezumat:
    "SUV-ul de vârf al gamei, cu șapte locuri. Pe versiunea diesel, cu " +
    "B57, e o mașină previzibilă. Pe cea cu V8 pe benzină, N63, " +
    "întreținerea urcă într-o altă categorie - și nu din cauza " +
    "consumului, ci a uleiului pe care îl arde motorul.",

  ce_conteaza:
    "Alegerea motorului decide totul aici. B57-ul diesel și B58-ul de " +
    "3.0 benzină sunt amândouă liniștite. N63-ul de 4.4 V8 are, prin " +
    "construcție, turbinele între bancurile de cilindri - iar căldura de " +
    "acolo îi coace semeringurile de supapă. O reparație de semeringuri " +
    "costă cât o mașină mică.",

  verdict: {
    cumpara_daca:
      "e xDrive40i sau 30d, cu rechemările verificate și fără trepidație " +
      "la manevre",
    evita_daca:
      "e M50i cu V8 și fără istoric documentat de consum de ulei și de " +
      "lucrări la semeringuri",
  },

  intretinere: { anual_lei: [6000, 12000], la_km: 15000 },

  probleme: [
    {
      ce: "suspensia pneumatică - e pe toate, nu e opțională",
      cand: "peste 80.000-120.000 km",
      cost_lei: [5000, 14000],
      gravitate: "mare",
      semne: "un colț lăsat dimineața, compresor care lucrează mult",
      intreaba: ["s-au schimbat pernele de aer sau compresorul?"],
    },
    {
      ce: "arcurile de blocare ale spătarului de pe rândul trei",
      cand: "pe exemplarele care au al treilea rând",
      cost_lei: [0, 1400],
      gravitate: "medie",
      semne: "spătarul nu se blochează ferm în poziție",
      intreaba: ["s-a făcut acțiunea pentru spătarul de pe rândul trei?"],
      nota: "A existat o acțiune pentru arcuri montate greșit. E chestiune de siguranță la impact.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Dacă e M50i, întreabă cât ulei completează între revizii",
      cum:
        "Peste un litru la 3.000 km înseamnă că semeringurile de supapă " +
        "se coc deja. E reparația cea mai scumpă de pe mașină și singurul " +
        "lucru care chiar contează la un V8.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Cere pe VIN toate acțiunile: electromotor, trapă, rând trei, cameră",
      cum: "Generația asta are mai multe campanii, pe ani diferiți. Cere lista completă, nu întreba de una.",
    },
    {
      faza: "La mașină",
      ce: "Dacă e V8: pornește-l RECE, dimineața, cu cineva la evacuare",
      cum:
        "Fum albăstrui la pornire = ulei trecut prin semeringuri peste " +
        "noapte. E verificarea decisivă și e gratuită. La cald nu se vede " +
        "nimic.",
    },
    {
      faza: "La mașină",
      ce: "Lasă-l parcat peste noapte și uită-te dimineața",
      cum: "Un colț lăsat = pernă de aer care pierde. Toate au suspensie pneumatică aici, deci se aplică la orice exemplar.",
    },
    {
      faza: "În probă",
      ce: "Cercuri strânse la pas, în parcare",
      cum: "Trepidație = cutia de transfer.",
    },
  ],

  rechemari: [
    {
      ce: "Electromotorul se poate supraîncălzi - risc de incendiu",
      ani: "exemplare 2019-2020",
      gravitate: "critica",
    },
    {
      ce: "Arcurile de blocare ale spătarului de pe rândul trei, montate greșit",
      ani: "exemplare 2019-2022 cu trei rânduri de scaune",
      gravitate: "critica",
    },
    {
      ce: "Trapa se poate închide fără cheia prezentă",
      ani: "exemplare 2019-2022",
      gravitate: "normala",
    },
    {
      ce: "Imaginea camerei de mers înapoi se poate bloca",
      ani: "exemplare 2019-2021, se rezolvă prin software",
      gravitate: "normala",
    },
  ],
});
