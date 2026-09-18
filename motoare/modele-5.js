/* =========================================================
   motoare/modele-5.js - Dacia Duster, ambele generații
   ---------------------------------------------------------
   Aici e locul unde un ghid făcut în România bate unul german, și nu
   din patriotism. Sursa spune despre rechemarea 0BFC, la furtunurile
   de frână spate, că "în Germania se limitează la importuri gri din
   Europa de Est". Adică exact mașinile construite la Pitești. Ce e
   caz-limită acolo e populația principală aici.
   ========================================================= */

olxmfRegisterModel({
  id: "dacia-duster-mk1",
  nume: "Dacia Duster Mk1",
  verificat: false,
  potrivire: { marca: "dacia", model: "duster", ani: [2010, 2018] },

  rezumat:
    "Mașina care a făcut Dacia să conteze în Europa: SUV ieftin, construit " +
    "pe platforma Logan, cu 4x4 real ca opțiune. Mecanica e simplă și " +
    "reparabilă de orice service. Riscul nu e la motor - K9K-ul e dovedit - " +
    "ci la caroserie și la cât de prost a fost întreținută.",

  ce_conteaza:
    "La vârsta asta nu mai cumperi un model, cumperi un exemplar. Două " +
    "mașini cu același an și același kilometraj pot fi despărțite de câteva " +
    "mii de lei în rugină și curea de distribuție nefăcută. Verifică " +
    "dedesubt și cere factura de curea - restul e negociere.",

  verdict: {
    cumpara_daca:
      "are dovadă de curea de distribuție schimbată, caroseria e curată " +
      "dedesubt și a făcut și drum lung, nu doar oraș",
    evita_daca:
      "e ruginită pe praguri sau pe brațe, nu are niciun act de întreținere, " +
      "sau e 4x4 la care nu s-a schimbat niciodată uleiul din spate",
  },

  intretinere: { anual_lei: [2500, 4500], la_km: 15000 },

  probleme: [
    {
      ce: "rugină, mai ales pe exemplarele 2010-2012",
      cand: "de la 8-10 ani în sus",
      cost_lei: [800, 5000],
      gravitate: "mare",
      semne: "vopsea umflată pe aripi și praguri, rugină pe conducte de frână și pe brațe",
      intreaba: ["s-a sudat sau vopsit ceva la caroserie?"],
      nota:
        "Protecția anticorozivă a fost subțire de la fabrică. E problema " +
        "numărul unu a generației ăsteia și singura care nu se rezolvă ieftin.",
    },
    {
      ce: "apă în habitaclu, pe la garnituri și parbriz",
      cand: "oricând",
      cost_lei: [300, 1200],
      gravitate: "medie",
      semne: "mochetă umedă în față; miros de umezeală; defecte electrice aparent fără legătură",
      intreaba: [],
      nota: "Apa strică pe rând contactele de sub mochetă, iar defectele par întâmplătoare.",
    },
    {
      ce: "releul sau motorul ventilatorului de răcire",
      cand: "oricând",
      cost_lei: [300, 1000],
      gravitate: "medie",
      semne: "temperatura urcă în trafic lent, dar e normală pe șosea",
      intreaba: [],
      nota: "Piesă ieftină, dar dacă cedează în ambuteiaj duce la supraîncălzire.",
    },
    {
      ce: "DOAR la 4x4: cuplajul și diferențialul spate",
      cand: "peste 150.000 km, sau mai devreme dacă nu s-a schimbat uleiul",
      cost_lei: [1500, 7000],
      gravitate: "mare",
      semne:
        "vuiet din spate care crește cu viteza, sau pocnituri la viraje strânse " +
        "pe loc uscat",
      intreaba: [
        "s-a schimbat uleiul din cuplaj și din diferențialul spate? la ce km?",
      ],
      nota:
        "Uleiul se schimbă la circa 60.000 km și e sărit aproape întotdeauna, " +
        "fiindcă nu-l cere nimeni. Pe o mașină de 150.000 km la care nu s-a " +
        "făcut niciodată, ori negociezi, ori pleci.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă de factura de curea de distribuție",
      cum:
        "Și la 1.5 dCi, și la 1.4 și 1.6 benzină, distribuția e pe CUREA, " +
        "nu pe lanț. Se schimbă la 60.000-90.000 km. Dacă sare, îndoaie " +
        "supapele și reparația trece de valoarea mașinii. Fără factură, " +
        "consideră că trebuie făcută imediat și scade din preț.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Întreabă dacă face drumuri scurte sau drum lung",
      cum:
        "La diesel asta decide starea filtrului de particule și a EGR-ului. " +
        "Un Duster de oraș cu 100.000 km poate fi mai obosit decât unul de " +
        "220.000 făcuți pe șosea.",
    },
    {
      faza: "La mașină",
      ce: "Uită-te dedesubt, nu doar la caroserie",
      cum:
        "Praguri, interiorul aripilor, conducte de frână, brațe de " +
        "suspensie, podeaua portbagajului. Ciocănește ușor pragurile. " +
        "Vopsea umflată înseamnă că rugina a mâncat deja pe dinăuntru.",
    },
    {
      faza: "La mașină",
      ce: "Pipăie sub mochetă, în ambele fețe",
      cum: "Umezeală = infiltrații pe la parbriz sau pe la garnituri de ușă.",
    },
    {
      faza: "La mașină",
      ce: "Deschide vasul de expansiune, la motor RECE",
      cum:
        "Antigelul trebuie să fie curat și colorat. Maroniu sau ca laptele " +
        "înseamnă altceva, mult mai scump. Nu deschide vasul la cald.",
    },
    {
      faza: "În probă",
      ce: "Dacă e 4x4, încearcă toate cele trei moduri",
      cum:
        "Pe pietriș sau pământ, treci prin 2WD, Auto și Lock. Vuiet sau " +
        "vibrație care apare doar pe tracțiune integrală, sau pocnituri la " +
        "viraj strâns, înseamnă cuplaj sau diferențial.",
    },
    {
      faza: "În probă",
      ce: "Ține-o la ralanti în loc, cu aerul condiționat pornit, 10 minute",
      cum: "Vezi dacă pornește ventilatorul și dacă temperatura rămâne stabilă.",
    },
  ],

  rechemari: [
    {
      ce: "Suporții furtunurilor de frână spate - campania 0BFC, 4x4 fabricate la Pitești până la 12 aprilie 2011",
      ani: "4x4 până în aprilie 2011",
      gravitate: "critica",
      nota:
        "Cu zăpadă acumulată, conducta de frână putea ceda. În Germania e " +
        "tratată ca o excepție, fiindcă acolo ajung puține mașini de " +
        "Pitești - la noi e exact invers. Se verifică doar cu seria de șasiu.",
    },
    {
      ce: "Contactul de pornire poate rămâne blocat pe poziția de start și supraîncălzi electromotorul - risc de incendiu",
      ani: "fabricație septembrie 2017 - aprilie 2018, 1.5 dCi",
      gravitate: "critica",
    },
    {
      ce: "Arcurile spate pot ieși din locaș",
      ani: "campania 0C4P, H79 4x2 fabricate 13 martie - 2 iunie 2014",
      gravitate: "critica",
    },
    {
      ce: "Cablajul de claxon poate declanșa airbagul",
      ani: "campania 0CM7, exemplare cu claxon pe un singur ton, fabricate până la 25 mai 2017",
      gravitate: "normala",
      nota: "Acoperă cea mai largă populație dintre toate, dar numai varianta cu claxon pe un ton.",
    },
    {
      ce: "Kit de cârlig de remorcare cu contact greșit, lumini de remorcă nefuncționale",
      ani: "doar kituri montate după vânzare, livrate 8 decembrie 2016 - 13 iunie 2017",
      gravitate: "normala",
      nota: "Nu ține de anul mașinii, ci de kitul montat. Multe liste o trec greșit ca rechemare de producție.",
    },
  ],
});

olxmfRegisterModel({
  id: "dacia-duster-mk2",
  nume: "Dacia Duster Mk2",
  verificat: false,
  potrivire: { marca: "dacia", model: "duster", ani: [2018, 2024] },

  rezumat:
    "Cel mai bine vândut SUV ieftin din Europa. Mecanic e o generație mai " +
    "liniștită decât prima: motoarele 1.3 TCe și 1.5 Blue dCi n-au defecte " +
    "de construcție. În schimb, suspensia și direcția se uzează vizibil mai " +
    "repede decât la concurență, iar de la al patrulea an încolo asta se " +
    "vede direct la ITP.",

  ce_conteaza:
    "Nu motorul e cheltuiala, ci piesele de uzură. Bucșe, bieletele, " +
    "flanșe de amortizor și capete de bară se schimbă mai des decât te-ai " +
    "aștepta - dar sunt ieftine. Contează să știi asta dinainte și să pui " +
    "suma în ofertă, nu să te surprindă la prima inspecție.",

  verdict: {
    cumpara_daca:
      "vrei costuri mici pe termen lung și accepți că suspensia e " +
      "consumabilă; ideal un exemplar din 2020 încolo, cu mai puține " +
      "probleme electrice",
    evita_daca:
      "te aștepți la finisaje premium, sau te uiți la un exemplar la care " +
      "reviziile au fost sărite - Dusterul neglijat se degradează mai " +
      "repede decât concurența",
  },

  intretinere: { anual_lei: [2500, 4500], la_km: 15000 },

  probleme: [
    {
      ce: "flanșe și rulmenți de amortizor față",
      cand: "de la 15.000-30.000 km, adică foarte devreme",
      cost_lei: [700, 1600],
      gravitate: "medie",
      semne: "pocnituri sau scârțâit din față peste denivelări și la viraje lente",
      intreaba: [],
      nota: "E cel mai frecvent defect al modelului. Ieftin, dar se repetă.",
    },
    {
      ce: "capete de bară uzate - punct clasic de picat la ITP",
      cand: "peste 60.000 km",
      cost_lei: [600, 1400],
      gravitate: "medie",
      semne: "joc în direcție, zgomot de la roata din față",
      intreaba: ["a trecut ITP-ul din prima ultima dată?"],
      nota:
        "Statisticile germane de inspecție arată rate de respingere peste " +
        "medie de la al patrulea an, tocmai pe articulații de direcție.",
    },
    {
      ce: "amortizoare care curg",
      cand: "de la 40.000 km",
      cost_lei: [1200, 2800],
      gravitate: "medie",
      semne: "urme de ulei pe corpul amortizorului, mașina se leagănă după denivelare",
      intreaba: [],
      nota: "Sunt clasificate ca piese de uzură, deci garanția le acoperea doar până la 30.000 km.",
    },
    {
      ce: "Media Nav îngheață sau se restartează",
      cand: "mai ales pe exemplarele 2018-2019",
      cost_lei: [300, 1400],
      gravitate: "mica",
      semne: "ecran negru, blocat pe siglă, sau reporniri în timpul mersului",
      intreaba: [],
    },
    {
      ce: "apă în portbagaj",
      cand: "oricând",
      cost_lei: [150, 700],
      gravitate: "mica",
      semne: "umezeală sub mocheta din portbagaj sau în roata de rezervă",
      intreaba: [],
      nota: "Intră pe la garnitura hayonului, pe la butucul de cheie sau pe la trecerea de cablaj.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Lămurește ce variantă e, că sunt trei sub același nume",
      cum:
        "TCe 100 pe benzină (iulie 2019 - septembrie 2020), apoi de la " +
        "faceliftul din 2021 vine TCe 90 și ECO-G 100 pe GPL, cu șase " +
        "trepte. Au puteri diferite. Nu te lua după anunț, întreabă direct.",
    },
    {
      faza: "La mașină",
      ce: "Prinde fiecare roată din față la ora 3 și 9 și zgâlțâie",
      cum:
        "Orice joc perceptibil înseamnă capăt de bară. Pică la ITP și e " +
        "cel mai bun argument de negociere de pe mașina asta.",
    },
    {
      faza: "La mașină",
      ce: "Ridică mocheta din portbagaj și verifică locașul roții de rezervă",
      cum: "Umezeală sau rugină acolo înseamnă infiltrație pe la hayon.",
    },
    {
      faza: "La mașină",
      ce: "Dacă e ECO-G, miroase în jurul motorului și la spate, lângă rezervor",
      cum:
        "Orice miros de gaz înseamnă scurgere la rampă, injectoare, " +
        "vaporizator sau rezervor. Nu e de negociat, e de plecat.",
    },
    {
      faza: "În probă",
      ce: "Treci peste denivelări și praguri de viteză, încet",
      cum:
        "Pocnituri metalice sau scârțâit din față = flanșe de amortizor. " +
        "Cel mai comun defect, ieftin de reparat, dar pune-l în preț.",
    },
    {
      faza: "În probă",
      ce: "Dacă e ECO-G: mergi pe GPL cel puțin 20 de minute, sub sarcină",
      cum:
        "Vaporizatorul se strică abia când se încălzește bine. Accelerează " +
        "apăsat și urmărește dacă trece singură pe benzină sau dacă apar " +
        "ezitări. O probă de cinci minute nu prinde nimic.",
    },
    {
      faza: "În probă",
      ce: "Dacă e diesel, ține-o 20 de minute, inclusiv la viteză de drum",
      cum: "Orice martor de particule sau de anti-poluare înseamnă filtru înfundat.",
    },
  ],

  rechemari: [
    {
      ce: "Defect de sudură la rezervorul de GPL - risc de scăpare de gaz în habitaclu",
      ani: "doar ECO-G fabricate 6 februarie - 3 iulie 2023",
      gravitate: "critica",
      nota: "Cea mai serioasă de pe generația asta, dar pe o fereastră de producție îngustă.",
    },
    {
      ce: "Airbagul cortină stânga poate să nu se declanșeze corect",
      ani: "campania 0E92, fabricație 21 iulie 2022",
      gravitate: "critica",
    },
    {
      ce: "Cadrul banchetei spate insuficient de rezistent",
      ani: "campania 0D8D, versiuni 4x2 fabricate 26 noiembrie 2018 - 29 octombrie 2019",
      gravitate: "critica",
      nota: "Fereastra se suprapune peste lansarea lui TCe 100, deci merită verificată pe exemplarele de început.",
    },
    {
      ce: "Garnitura pompei de AdBlue (cod 0E0K)",
      ani: "fabricație ianuarie 2019 - iulie 2021, Blue dCi",
      gravitate: "normala",
      nota:
        "ATENȚIE: nu e rechemare europeană de siguranță, ci acțiune franceză " +
        "pornită din reclamații, cu suport de cost condiționat de vechime și " +
        "kilometraj. Nu presupune că s-a făcut - întreabă ce s-a schimbat " +
        "efectiv și cine a plătit.",
    },
  ],
});
