/* =========================================================
   motoare/modele-15.js - Audi A4 B7, A3 8V, A6 C7
   ---------------------------------------------------------
   Cu astea, Audi are nouă caroserii și toate motoarele acoperite.

   O temă care se repetă la Audi mai tare decât la BMW: CUTIA decide
   jumătate din risc. Multitronic-ul, S-tronic-ul uscat DQ200 și cel
   umed DL501 au istorii complet diferite, iar manuala nu are niciuna
   dintre ele. La aceeași mașină, aceeași motorizare, riscul poate fi
   de câteva ori mai mare doar din cauza cutiei.
   ========================================================= */

olxmfRegisterModel({
  id: "audi-a4-b7",
  nume: "Audi A4 B7",
  verificat: false,
  potrivire: { marca: "audi", model: "a4", ani: [2004, 2009] },

  rezumat:
    "Ultima A4 dinaintea trecerii la platforma B8 și una dintre cele mai " +
    "vândute Audi de pe OLX la prețuri mici. Motoarele sunt cunoscute și " +
    "piesele se găsesc, dar la vârsta asta caroseria și suspensia cer " +
    "atenție la fel de mult ca motorul.",

  ce_conteaza:
    "La 2.0 TDI, arborii de echilibrare cu pompa de ulei sunt riscul " +
    "principal - și, spre deosebire de A3 sau Golf cu același motor, aici " +
    "ei EXISTĂ. Când cedează, motorul rămâne fără presiune de ulei și se " +
    "distruge. La V6, grija e alta: lanțul din spatele motorului.",

  verdict: {
    cumpara_daca:
      "e 1.9 TDI, sau un 2.0 TDI la care s-a intervenit documentat la " +
      "pompa de ulei, cu caroseria curată pe aripi și praguri",
    evita_daca:
      "e 2.0 TDI fără nicio dovadă despre pompa de ulei, sau are rugină " +
      "care iese pe sub vopsea la aripi",
  },

  intretinere: { anual_lei: [3000, 6000], la_km: 15000 },

  probleme: [
    {
      ce: "brațele de suspensie față se uzează - sunt PATRU pe fiecare parte",
      cand: "peste 120.000 km",
      cost_lei: [1800, 4500],
      gravitate: "medie",
      semne: "pocnituri peste denivelări, direcție vagă, cauciucuri tocite neuniform",
      intreaba: ["s-au schimbat brațele din față? toate sau doar câteva?"],
      nota:
        "Suspensia are patru brațe pe fiecare parte, deci opt în total. " +
        "Când se uzează, se schimbă de obicei pe set - de aia costul sare " +
        "repede. E o lucrare normală la vârsta asta, nu un defect, dar " +
        "merită pusă în preț.",
    },
    {
      ce: "rugină pe aripi, praguri și în jurul plăcuței de număr din spate",
      cand: "peste 12-15 ani",
      cost_lei: [1000, 5000],
      gravitate: "medie",
      semne: "vopsea umflată, mai ales pe marginea aripilor",
      intreaba: ["s-a sudat sau vopsit ceva la caroserie?"],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "La 2.0 TDI, întreabă de pompa de ulei și arborii de echilibrare",
      cum:
        "E riscul care poate distruge motorul. ATENȚIE: același motor din " +
        "A3 8P sau Golf 5 NU are piesa asta - deci sfaturile de pe " +
        "internet despre 'același motor' nu se aplică aici. Pe A4 B7, " +
        "există.",
    },
    {
      faza: "La mașină",
      ce: "Uită-te la marginile aripilor și la pragurile de sub uși",
      cum: "Vopsea umflată înseamnă rugină ieșită deja din interior, deci mai avansată decât pare.",
    },
    {
      faza: "La mașină",
      ce: "Dacă e V6, pornește-l complet rece",
      cum:
        "Zăngănit de peste 3-5 secunde dinspre spatele motorului = " +
        "întinzătoare de lanț. La V6 lanțul e în spate: se scoate motorul.",
    },
    {
      faza: "În probă",
      ce: "Treci peste denivelări la viteză mică și ascultă în față",
      cum: "Pocnituri = brațe de suspensie. Verifică și uzura cauciucurilor pe interior.",
    },
    {
      faza: "În probă",
      ce: "Dacă e V6 diesel, cere să se citească valorile de corecție ale injectoarelor",
      cum:
        "Nu există rechemare pentru injectoarele V6 - problema s-a tratat " +
        "prin buletin tehnic, doar dacă mașina are simptome. Deci singura " +
        "verificare reală e citirea la un service care cunoaște motorul.",
    },
  ],

  rechemari: [
    {
      ce: "Actualizare de software pentru emisii, la V6 diesel",
      ani: "V6 TDI fabricate 2004-2009, campanie germană din noiembrie 2019",
      gravitate: "normala",
      nota: "Poate fi încă deschisă pe mașini importate sau care au stat nefolosite.",
    },
    {
      ce: "Airbaguri Takata",
      ani: "se stabilește pe VIN, nu pe anul modelului",
      gravitate: "critica",
    },
  ],
});

olxmfRegisterModel({
  id: "audi-a3-8v",
  nume: "Audi A3 8V",
  verificat: false,
  potrivire: { marca: "audi", model: "a3", ani: [2012, 2020] },

  rezumat:
    "Pe platforma MQB, împărțită cu Golf 7 - deci o generație de motoare " +
    "net mai bune decât la 8P. EA211 și EA888 Gen 3 sunt amândouă " +
    "îmbunătățiri reale. Ce rămâne de verificat e răcirea și, mai ales, " +
    "ce cutie are.",

  ce_conteaza:
    "Pompa de apă și carcasa de termostat, amândouă din plastic, sunt o " +
    "chestiune de CÂND, nu de dacă. Iar la cutie: manuala n-are nicio " +
    "grijă, în timp ce S-tronic-ul uscat de șapte trepte are cel mai " +
    "prost istoric din gamă.",

  verdict: {
    cumpara_daca: "are manuală, sau S-tronic cu ulei de cutie schimbat documentat, și răcirea deja făcută",
    evita_daca: "are S-tronic uscat cu smucituri la viteză mică și niciun act de cutie",
  },

  intretinere: { anual_lei: [2800, 5000], la_km: 15000 },

  probleme: [],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă ce cutie are, exact",
      cum:
        "Manuală sau S-tronic. Dacă e S-tronic, întreabă dacă e cea uscată " +
        "de șapte trepte sau cea udă - istoricul lor e complet diferit, iar " +
        "cea uscată e cea problematică.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Verifică pe VIN campania pentru pompa de combustibil",
      cum:
        "A existat o campanie în 2015: acoperirea cu nichel era " +
        "insuficientă, iar pompa se putea bloca și opri motorul ÎN MERS. " +
        "Reparația e gratuită, dar se aplică doar anumitor serii.",
    },
    {
      faza: "La mașină",
      ce: "Verifică nivelul de antigel și caută urme la termostat",
      cum:
        "Pompa de apă și carcasa de termostat crapă de la ciclurile de " +
        "căldură. Dacă n-au fost schimbate, pune costul în ofertă - e " +
        "chestiune de când, nu de dacă.",
    },
    {
      faza: "La mașină",
      ce: "Pornește-l complet rece și ascultă primele 10 secunde",
      cum: "Zăngănit de peste câteva secunde = întinzător de lanț.",
    },
    {
      faza: "În probă",
      ce: "Dacă e S-tronic, condu-l 15 minute prin trafic cu opriri dese",
      cum: "Smucituri, ezitare la plecarea din loc sau trepidații la viteză mică = mecatronică.",
    },
  ],

  rechemari: [
    {
      ce: "Pompa de combustibil se poate gripa și OPRI MOTORUL în mers",
      ani: "campanie din 2015, exemplare selectate, inclusiv 1.8 TFSI",
      gravitate: "critica",
    },
    { ce: "Airbaguri Takata", ani: "producție selectată 2012-2016", gravitate: "critica" },
    {
      ce: "Campania pentru senzorul de dezactivare a airbagului pasager NU se aplică aici",
      ani: "-",
      gravitate: "normala",
      nota: "E limitată la SUA și Canada, pe A3 Sedan și Cabriolet din 2015-2019. Nu ajunge la un A3 european.",
    },
  ],
});

olxmfRegisterModel({
  id: "audi-a6-c7",
  nume: "Audi A6 C7",
  verificat: false,
  potrivire: { marca: "audi", model: "a6", ani: [2011, 2018] },

  rezumat:
    "Limuzină mare, foarte liniștită pe autostradă, cu motoare mai bune " +
    "decât la C6. Se cumpără acum la prețuri accesibile, dar întreținerea " +
    "a rămas de categoria mașinii - nu a prețului de achiziție.",

  ce_conteaza:
    "Aici cutia decide riscul, ca la toate Audi din perioada asta: " +
    "multitronic-ul, care apare pe variantele cu tracțiune față de " +
    "dinainte de 2014, are cel mai prost istoric. S-tronic-ul de șapte " +
    "trepte e mai bun, dar cere ulei schimbat.",

  verdict: {
    cumpara_daca:
      "e quattro cu S-tronic sau Tiptronic și ulei de cutie schimbat " +
      "documentat, cu rechemările de combustibil confirmate pe VIN",
    evita_daca: "e tracțiune față cu multitronic și istoric de smucituri",
  },

  intretinere: { anual_lei: [4000, 7500], la_km: 15000 },

  probleme: [
    {
      ce: "compresorul suspensiei pneumatice, pe exemplarele care o au",
      cand: "între 80.000 și 120.000 km",
      cost_lei: [4000, 9000],
      gravitate: "medie",
      semne: "mașina se lasă peste noapte, compresorul lucrează lung dimineața",
      intreaba: ["are suspensie pneumatică? s-a schimbat ceva la ea?"],
      nota: "Nu toate o au. Întreabă înainte de drum - schimbă complet bugetul de risc.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Dacă e 3.0 TFSI, verifică pe VIN AMBELE campanii de combustibil",
      cum:
        "Sunt două, nu una: prima pentru rampa de combustibil pe " +
        "exemplarele de 2011-2012, a doua pentru scurgeri, pe fabricație " +
        "septembrie 2013 - aprilie 2018. Între ele acoperă aproape toată " +
        "producția, și amândouă sunt risc de incendiu.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Întreabă ce cutie are",
      cum:
        "Multitronic (variator) pe tracțiune față de dinainte de 2014 e " +
        "varianta de evitat. S-tronic sau Tiptronic pe quattro sunt " +
        "vizibil mai liniștite.",
    },
    {
      faza: "La mașină",
      ce: "Dacă e 3.0 TFSI, întreabă direct cât ulei consumă",
      cum:
        "Peste jumătate de litru la 1.000 km înseamnă supapa de ventilație " +
        "a carterului. Piesa e ieftină, dar stă SUB compresor - deci " +
        "manopera e mare. Merită întrebat dacă se poate obține o " +
        "contribuție de la reprezentanță.",
    },
    {
      faza: "În probă",
      ce: "Condu minim 20 de minute și testează și marșarierul",
      cum: "Schimbări dure, ezitare la plecarea din loc sau trepidații = mecatronică.",
    },
  ],

  rechemari: [
    {
      ce: "Scurgere la rampa de combustibil - risc de incendiu",
      ani: "3.0 TFSI, exemplare din 2011-2012",
      gravitate: "critica",
    },
    {
      ce: "Risc de scurgere în sistemul de alimentare",
      ani: "fabricație septembrie 2013 - aprilie 2018",
      gravitate: "critica",
    },
    {
      ce: "Airbaguri Takata",
      ani: "se stabilește pe VIN și pe piață",
      gravitate: "critica",
      nota:
        "Codurile de campanie care circulă pentru 3.0 TFSI vin de multe " +
        "ori din America și NU se transferă la mașinile europene. Verifică " +
        "fiecare pe VIN și pe țara primei înmatriculări.",
    },
  ],
});
