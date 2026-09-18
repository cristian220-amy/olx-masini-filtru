/* =========================================================
   motoare/modele-26.js - Mercedes GLE W166, GLE W167, C-Class W206
   ---------------------------------------------------------
   Ultimele caroserii Mercedes de volum. Cu ele marca e închisă
   pentru piața românească: șaptesprezece caroserii, de la un
   C-Class W203 de 3.000 de euro până la un GLE 400 d de 57.000.

   O observație care se repetă la toate trei și merită reținută
   dincolo de Mercedes: la mașinile noi, o parte din campaniile care
   circulă pe internet sunt AMERICANE și listează versiuni pe benzină
   care nici nu s-au vândut aici. Pe o mașină europeană nu se
   presupune - se verifică pe seria de șasiu.
   ========================================================= */

olxmfRegisterModel({
  id: "mb-gle-w166",
  nume: "Mercedes-Benz GLE W166",
  verificat: false,
  potrivire: { marca: "mercedes-benz", model: "gle", ani: [2015, 2019] },

  rezumat:
    "SUV mare de lux, urmașul direct al lui ML. Se cumpără cu " +
    "16.600-28.000 de euro, ceea ce îl face una dintre cele mai " +
    "accesibile mașini mari de la Mercedes. Motorul V6 diesel trece " +
    "de 250.000 km fără drame.",

  ce_conteaza:
    "NUMELE S-A SCHIMBAT ÎN AUGUST 2015, dar nu doar numele. Înainte " +
    "era ML 350 BlueTEC, cu cutie de 7 trepte. Din august 2015 e " +
    "GLE 350 d, cu cutie de 9 trepte. Sunt două mașini diferite ca " +
    "risc, chiar dacă arată aproape la fel. Iar din 2019, GLE 350 d " +
    "e deja altceva: W167, cu motor cu șase cilindri în linie.",

  verdict: {
    cumpara_daca:
      "e pe arcuri normale, nu vezi ulei în V-ul motorului, și are " +
      "campaniile confirmate pe VIN",
    evita_daca:
      "stă strâmb dimineața, sau a făcut numai drumuri scurte - la un " +
      "diesel mare cu AdBlue ăsta e cel mai prost scenariu",
  },

  intretinere: { anual_lei: [4500, 8500], la_km: 15000 },

  probleme: [
    {
      ce: "pernele de suspensie AIRMATIC pierd (pe exemplarele care o au)",
      cand: "de la vârstă",
      cost_lei: [5000, 14000],
      gravitate: "mare",
      semne: "mașina lăsată într-un colț dimineața, compresor care merge mult",
      intreaba: ["are AIRMATIC sau arcuri normale?"],
      nota:
        "E OPȚIUNE. Un exemplar pe arcuri normale scoate din calcul cea " +
        "mai scumpă cheltuială previzibilă a mașinii. Merită întrebat " +
        "prin mesaj, înainte să te deplasezi.",
    },
    {
      ce: "semeringurile de la cutia de transfer (4MATIC) pierd",
      cand: "peste 150.000 km",
      cost_lei: [1800, 5000],
      gravitate: "medie",
      semne: "urme de ulei sub mașină, în zona centrală",
      intreaba: [],
      nota:
        "Dacă se lasă, rămâne fără ulei și se distrug rulmenții. " +
        "Verificare gratuită: te uiți sub mașină, în zona dintre cutie " +
        "și punți.",
    },
    {
      ce: "apa se adună în locașul roții de rezervă și strică modulul pompei de combustibil",
      cand: "oricând",
      cost_lei: [1500, 5000],
      gravitate: "mare",
      semne: "motorul se oprește în mers, sau nu mai pornește",
      intreaba: [],
      nota:
        "VERIFICARE GRATUITĂ și des uitată: ridici podeaua " +
        "portbagajului și te uiți în locașul roții de rezervă. Apă sau " +
        "urme de umezeală acolo înseamnă că urmează. Există campanie, " +
        "dar acoperă doar anumite serii.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Verifică pe VIN campania de șuruburi de casetă de direcție",
      cum:
        "Șuruburile de aluminiu se pot rupe și caseta se poate " +
        "desprinde. Campania 4694204, fabricație 14 aprilie 2010 - " +
        "12 aprilie 2017. E cea mai serioasă de pe mașina asta.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Și campania de antigel în circuitul de vacuum",
      cum:
        "Campania europeană 2090008, diesel fabricate 27 ianuarie 2017 " +
        "- 12 octombrie 2021. Risc de incendiu electrochimic.",
    },
    {
      faza: "La mașină",
      ce: "Uită-te ADÂNC în V-ul motorului",
      cum:
        "Luciu proaspăt de ulei între galeriile de admisie = garniturile " +
        "de la răcitorul de ulei. Pe OM642 e reparația clasică, iar " +
        "manopera e partea scumpă.",
    },
    {
      faza: "La mașină",
      ce: "Ridică podeaua portbagajului",
      cum:
        "Apă în locașul roții de rezervă strică modulul pompei de " +
        "combustibil, iar simptomul e maşina care se oprește în mers.",
    },
    {
      faza: "La mașină",
      ce: "Dacă are AIRMATIC, vino dimineața",
      cum: "Toate patru colțurile la aceeași înălțime, după ce a stat peste noapte.",
    },
    {
      faza: "În probă",
      ce: "Verifică bordul pentru orice mesaj de AdBlue",
      cum: "Și întreabă dacă s-a schimbat rezistența de încălzire de la AdBlue.",
    },
  ],

  rechemari: [
    {
      ce: "Șuruburile de aluminiu de la caseta de direcție se pot rupe (4694204)",
      ani: "fabricație 14 aprilie 2010 - 12 aprilie 2017",
      gravitate: "critica",
    },
    {
      ce: "Antigel în circuitul de vacuum - risc de incendiu electrochimic (2090008)",
      ani: "diesel fabricate 27 ianuarie 2017 - 12 octombrie 2021",
      gravitate: "critica",
    },
    {
      ce: "Apă în locașul roții de rezervă, cu deteriorarea modulului de pompă de combustibil",
      ani: "producție 2011-2019, se stabilește pe VIN",
      gravitate: "importanta",
    },
  ],
});

olxmfRegisterModel({
  id: "mb-gle-w167",
  nume: "Mercedes-Benz GLE W167",
  verificat: false,
  potrivire: { marca: "mercedes-benz", model: "gle", ani: [2019, 2026] },

  rezumat:
    "Generația actuală de GLE. Se cumpără cu 50.000-63.000 de euro pe " +
    "versiunea de 400 d. Motorul cu șase cilindri în linie e foarte " +
    "liniștit și consumă 8-10 litri pe o mașină de peste două tone.",

  ce_conteaza:
    "ÎNTÂI ÎNTREABĂ DACĂ ARE SISTEM DE 48V, abia apoi ce e cu el. Pe " +
    "mașina asta e OPȚIUNE, nu e pe toate exemplarele, deși pe internet " +
    "se scrie de parcă ar fi. Diferența contează: fără el, o categorie " +
    "întreagă de defecte și o campanie de siguranță pur și simplu nu " +
    "te privesc.",

  verdict: {
    cumpara_daca:
      "e de după 2021, cu istoric de service la reprezentanță și cu " +
      "cele trei campanii critice confirmate pe VIN",
    evita_daca:
      "auzi orice ticăit sau bubuit de sus din motor la ralanti, cu " +
      "motorul cald",
  },

  intretinere: { anual_lei: [5000, 9000], la_km: 15000 },

  probleme: [
    {
      ce: "pernele de suspensie AIRMATIC crapă (pe exemplarele care o au)",
      cand: "de obicei după 5-8 ani",
      cost_lei: [5000, 13000],
      gravitate: "mare",
      semne: "mașina lăsată într-un colț dimineața",
      intreaba: ["are AIRMATIC sau arcuri normale?"],
      nota: "Opțiune, nu standard. Se întreabă prin mesaj.",
    },
    {
      ce: "ecranul MBUX se face negru sau îngheață",
      cand: "oricând",
      cost_lei: [0, 4000],
      gravitate: "medie",
      semne: "ecran negru la pornire; pierzi navigația, camerele și audio",
      intreaba: [],
      nota:
        "De multe ori e software și se rezolvă cu o actualizare. " +
        "Campania care circulă pentru asta listează versiuni pe benzină " +
        "din SUA, deci pe o mașină europeană pe diesel se verifică pe " +
        "VIN, nu se presupune.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă dacă are sistem de 48V",
      cum:
        "E opțiune. Dacă nu-l are, o campanie de siguranță și o " +
        "categorie de defecte nu te privesc deloc.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Verifică pe VIN trei campanii critice",
      cum:
        "Pompa de antigel poate lăsa antigel în circuitul de vacuum " +
        "(motoare OM656 fabricate ianuarie 2017 - octombrie 2021). " +
        "Împământarea de 48V de sub scaunul pasagerului se poate " +
        "supraîncălzi. Și furtunurile de scurgere de la aerul " +
        "condiționat, montate greșit, pot scurtcircuita - campania " +
        "europeană A12/00700/23, fabricație 29 august 2018 - " +
        "2 februarie 2021.",
    },
    {
      faza: "La mașină",
      ce: "Cu motorul CALD, ascultă lângă cutia filtrului de aer",
      cum:
        "Bubuit surd sau ticăit = culbutori și came uzate. E " +
        "verificarea numărul unu de pe mașina asta, e gratuită, și " +
        "exemplarele de după 2021 au piese revizuite.",
    },
    {
      faza: "La mașină",
      ce: "Dacă are 48V, pornește-o după ce a stat câteva ore",
      cum:
        "Bateria de 48V degradată se vede exact așa: mașina a stat și " +
        "nu mai pornește. La vizionare, cere să n-o pornească înainte " +
        "să ajungi tu.",
    },
    {
      faza: "În probă",
      ce: "Urmărește schimbul de trepte la viteză mică",
      cum:
        "Trepidații la 1-2 pot fi și de la furtunul de vacuum al " +
        "turbinei, turtit de la căldură - o piesă ieftină care pare " +
        "problemă de cutie.",
    },
  ],

  rechemari: [
    {
      ce: "Pompa de antigel lasă antigel în circuitul de vacuum - risc de incendiu",
      ani: "motoare OM656 fabricate ianuarie 2017 - octombrie 2021",
      gravitate: "critica",
    },
    {
      ce: "Împământarea de 48V de sub scaunul pasagerului se poate supraîncălzi",
      ani: "campanie europeană, extinsă de KBA la 2017-2023; doar exemplarele cu 48V",
      gravitate: "critica",
    },
    {
      ce: "Furtunurile de scurgere de la clima montate greșit - scurtcircuit și risc de incendiu (A12/00700/23)",
      ani: "GLE și GLS fabricate 29 august 2018 - 2 februarie 2021",
      gravitate: "critica",
    },
  ],
});

olxmfRegisterModel({
  id: "mb-w206",
  nume: "Mercedes-Benz C-Class W206",
  verificat: false,
  potrivire: { marca: "mercedes-benz", model: "clasa c", ani: [2021, 2026] },

  rezumat:
    "Generația actuală de C-Class, cu bord complet digital și sistem " +
    "de 48V pe TOATE motoarele, nu ca opțiune. Se cumpără cu " +
    "36.000-46.000 de euro. Motorul e cunoscut și bun, dar mașina are " +
    "un lucru care merită spus direct.",

  ce_conteaza:
    "A AVUT NEOBIȘNUIT DE MULTE RECHEMĂRI în primii ani de producție, " +
    "dintre care DOUĂ cu risc de incendiu, amândouă legate de " +
    "cablaj și siguranțe. Nu e motiv de panică - se rezolvă gratuit - " +
    "dar e motiv să nu cumperi nimic fără o verificare pe seria de " +
    "șasiu. Ferestrele de fabricație sunt înguste și diferă de la " +
    "campanie la campanie.",

  verdict: {
    cumpara_daca:
      "toate campaniile sunt confirmate ca făcute pe VIN și are istoric " +
      "de service la zi cu uleiul corect",
    evita_daca:
      "vânzătorul nu poate sau nu vrea să verifice rechemările la " +
      "reprezentanță",
  },

  intretinere: { anual_lei: [3500, 6500], la_km: 15000 },

  probleme: [
    {
      ce: "bateria de 48V și generatorul-demaror integrat dau erori",
      cand: "oricând - e pe toate exemplarele, nu e opțiune",
      cost_lei: [2800, 9000],
      gravitate: "mare",
      semne: "vâjâit de la generator, avertizări electrice, pornire greoaie",
      intreaba: [],
      nota:
        "Spre deosebire de GLE, aici sistemul de 48V e STANDARD pe " +
        "toate motoarele. Deci nu e o întrebare de pus, e o " +
        "caracteristică de acceptat. Merită știut că bateria de 48V " +
        "intră sub garanția normală a mașinii, nu sub un certificat " +
        "separat de baterie - alea sunt pentru electrice și hibrizi " +
        "plug-in.",
    },
    {
      ce: "MBUX îngheață, se restartează, pierde Bluetooth-ul",
      cand: "oricând",
      cost_lei: [0, 4000],
      gravitate: "mica",
      semne: "ecran blocat, reporniri spontane, deconectări de telefon",
      intreaba: ["s-au făcut actualizările de software?"],
      nota: "Se îmbunătățește cu actualizările. Probează-l lung, nu cinci minute.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Cere verificarea COMPLETĂ a rechemărilor pe VIN",
      cum:
        "Sunt două cu risc de incendiu - cuplul insuficient la " +
        "împământările de 12V și 48V, și cablajul greșit conectat la " +
        "cutia de siguranțe. Plus o siguranță de 80A care poate ceda, " +
        "o pompă de combustibil care poate pierde tracțiunea, și o " +
        "cuplare de direcție. Ferestrele sunt înguste, deci se " +
        "stabilește pe serie, nu pe an.",
    },
    {
      faza: "La mașină",
      ce: "Pornire la RECE, ascultă partea de sus a motorului",
      cum:
        "Ticăit sau bătaie = culbutori și came, slăbiciunea familiei " +
        "OM654. Se previne cu ulei corect și schimburi la timp, deci " +
        "istoricul contează mai mult decât kilometrajul.",
    },
    {
      faza: "La mașină",
      ce: "Cere o citire de erori pe sistemul de AdBlue",
      cum: "Și întreabă dacă au apărut vreodată mesaje de numărătoare inversă.",
    },
    {
      faza: "În probă",
      ce: "Umblă prin tot MBUX-ul și împerechează-ți telefonul",
      cum: "Ține muzica pornită toată proba. Dacă pică o dată, va pica și la tine.",
    },
  ],

  rechemari: [
    {
      ce: "Împământările de 12V și 48V strânse insuficient - risc de incendiu",
      ani: "exemplare 2021-2023",
      gravitate: "critica",
    },
    {
      ce: "Cablajul de la cutia de siguranțe, conectat greșit - risc de incendiu",
      ani: "exemplare 2021-2022",
      gravitate: "critica",
    },
    {
      ce: "Siguranțele de 80A pot ceda (campania 8297011)",
      ani: "fabricație 25 ianuarie - 17 noiembrie 2023",
      gravitate: "importanta",
    },
    {
      ce: "Rotorul pompei de combustibil se deformează - se poate pierde tracțiunea (4790205)",
      ani: "exemplare 2021-2023",
      gravitate: "critica",
    },
    {
      ce: "Cuplarea de direcție (4691007)",
      ani: "tipurile R2CW și R2CS fabricate 2 martie 2022 - 23 iulie 2025, pe serii anume",
      gravitate: "critica",
    },
  ],
});
