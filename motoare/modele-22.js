/* =========================================================
   motoare/modele-22.js - Mercedes: C-Class W203/W204, E-Class W211/W212
   ---------------------------------------------------------
   Primele caroserii Mercedes din tot proiectul. Până acum aveam
   motoare și zero mașini - adică un C 220 CDI primea avertizări
   despre motor, dar nimic despre rugina de la puntea spate, care e
   fix lucrul care îl scoate din circulație.

   Firul comun al lotului: la Mercedes, cele mai scumpe surprize nu
   vin din motor. Vin din puntea spate care ruginește pe dinăuntru,
   din frânele electrohidraulice de pe W211, și dintr-o piesă de
   câteva sute de lei din coloana de direcție.
   ========================================================= */

olxmfRegisterModel({
  id: "mb-w203",
  nume: "Mercedes-Benz C-Class W203",
  verificat: false,
  potrivire: { marca: "mercedes-benz", model: "clasa c", ani: [2000, 2007] },

  rezumat:
    "A doua generație de C-Class. Se cumpără azi cu 2.000-4.500 de " +
    "euro, piesele sunt ieftine și se găsesc peste tot. E una dintre " +
    "cele mai accesibile mașini premium vechi - dar are o linie clară " +
    "care o taie în două.",

  ce_conteaza:
    "DATA DE FABRICAȚIE, nu anul din anunț. Exemplarele făcute înainte " +
    "de trimestrul doi din 2003 au zincare proastă și ruginesc serios. " +
    "După, e vizibil mai bine. Se citește pe plăcuța din tocul ușii " +
    "șoferului, în treizeci de secunde, și e cel mai important lucru " +
    "de pe mașina asta.",

  verdict: {
    cumpara_daca:
      "e făcută după 2003, preferabil facelift (2004+), cu tablă " +
      "sănătoasă și, dacă e M271, cu lanțul documentat",
    evita_daca:
      "e dinainte de 2003 și vezi bășici de vopsea la aripi sau praguri",
  },

  intretinere: { anual_lei: [3000, 6000], la_km: 15000 },

  probleme: [
    {
      ce: "rugină la aripi, praguri și marginile de uși (exemplarele dinainte de 2003)",
      cand: "de la vârstă, pe zincarea slabă de la început",
      cost_lei: [2000, 9000],
      gravitate: "mare",
      semne: "bășici de vopsea pe marginea aripii spate, praguri umflate",
      intreaba: ["ce dată de fabricație are? se vede pe plăcuța din tocul ușii"],
      nota:
        "Bășicile înseamnă că rugina e deja pe dedesubt, nu că începe " +
        "acum. Pe o mașină de 3.000 de euro, o reparație serioasă de " +
        "tablă nu are sens economic.",
    },
    {
      ce: "modulul SAM (față sau spate) cedează de la umezeală",
      cand: "de la vârstă",
      cost_lei: [900, 2000],
      gravitate: "medie",
      semne:
        "lumini care se comportă aiurea, indicator de combustibil mort, " +
        "închidere centralizată capricioasă - toate deodată, fără " +
        "legătură între ele",
      intreaba: [],
      nota:
        "Când mai multe lucruri electrice fără legătură se strică " +
        "simultan, nu sunt mai multe defecte - e unul singur. Merită " +
        "știut, ca să nu plătești de trei ori.",
    },
    {
      ce: "brațele și bucșele de la suspensia față se uzează",
      cand: "peste 120.000 km",
      cost_lei: [1400, 2800],
      gravitate: "medie",
      semne: "pocnituri peste denivelări, direcție imprecisă",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă data exactă de fabricație, nu anul",
      cum:
        "Scrie pe plăcuța din tocul ușii șoferului. Înainte de " +
        "trimestrul doi 2003 = zincare proastă. E singura întrebare " +
        "care chiar contează la vizionare.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Verifică pe VIN rechemarea de trapă",
      cum:
        "Lipiciul de la geamul de trapă poate ceda și panoul se poate " +
        "desprinde ÎN MERS. Acoperă exemplare fabricate din 24 " +
        "ianuarie 2000, pe serii anume, și a fost extinsă de mai multe " +
        "ori.",
    },
    {
      faza: "La mașină",
      ce: "Verifică aripile spate, pragurile și marginile de uși",
      cum:
        "Cu mâna, nu doar cu ochiul. Dă la o parte ornamentele de prag " +
        "și trage de mocheta din pasajul de roată.",
    },
    {
      faza: "La mașină",
      ce: "Dacă e Kompressor: pornire la RECE, ascultă primele secunde",
      cum:
        "Zornăit peste o secundă-două = lanț și roți de ax cu came. " +
        "4.000-8.500 de lei pe o mașină care face 15.000. Du-te " +
        "dimineața.",
    },
    {
      faza: "În probă",
      ce: "Dacă e automată, urmărește cuplarea și trecerile de trepte",
      cum:
        "Schimburi dure, ezitare la cuplare sau patinare = placa de " +
        "contacte de la 722.6. Întreabă de ultimul schimb de ulei de " +
        "cutie.",
    },
  ],

  rechemari: [
    {
      ce: "Geamul de trapă se poate desprinde în mers - lipiciul cedează",
      ani: "fabricație din 24 ianuarie 2000, pe serii anume",
      gravitate: "critica",
      nota: "A fost extinsă de mai multe ori. Se verifică pe VIN.",
    },
    { ce: "Airbaguri Takata", ani: "exemplare 2005-2007", gravitate: "critica" },
  ],
});

olxmfRegisterModel({
  id: "mb-w204",
  nume: "Mercedes-Benz C-Class W204",
  verificat: false,
  potrivire: { marca: "mercedes-benz", model: "clasa c", ani: [2007, 2014] },

  rezumat:
    "Un salt real față de W203: interior mai bun, tablă mai bine " +
    "protejată, construcție mai solidă. C 220 CDI e varianta cea mai " +
    "vândută din Europa și se găsește peste tot la noi, cu 5.000-9.500 " +
    "de euro. Poate trece de 300.000 km fără drame - dar are trei " +
    "lucruri care nu țin de kilometraj.",

  ce_conteaza:
    "PUNTEA SPATE RUGINEȘTE PE DINĂUNTRU. Nu se vede de afară, se " +
    "vede doar de sub mașină, pe elevator. E o slăbire structurală, " +
    "nu o pată de rugină - și Mercedes a înlocuit punți din " +
    "bunăvoință pe mașini de până la 15 ani, de la caz la caz. Dacă nu " +
    "poți ridica mașina, nu ai cum să știi ce cumperi.",

  verdict: {
    cumpara_daca:
      "puntea spate e curată la inspecție pe elevator, are istoric " +
      "complet, iar dacă e din 2009-2010 ai dovada că injectoarele " +
      "Delphi au fost schimbate",
    evita_daca:
      "vânzătorul nu te lasă să ridici mașina, sau e OM651 timpuriu " +
      "fără nicio hârtie despre injectoare",
  },

  intretinere: { anual_lei: [3500, 6500], la_km: 15000 },

  probleme: [
    {
      ce: "puntea spate ruginește pe dinăuntru",
      cand: "de la vârstă, mai ales unde se împrăștie sare",
      cost_lei: [3000, 11000],
      gravitate: "mare",
      semne:
        "de obicei NICIUNUL din exterior; se vede doar de dedesubt - " +
        "rugină care se cojește, umflături, tablă moale la ciocănit",
      intreaba: [
        "pot să ridic mașina pe elevator înainte să mă decid?",
        "s-a verificat vreodată puntea spate?",
      ],
      nota:
        "E singurul motiv pentru care merită să plătești o inspecție " +
        "la un service înainte de cumpărare. Merită și întrebat la " +
        "Mercedes cu seria de șasiu: garanția de 30 de ani la " +
        "perforare prin coroziune poate acoperi cazuri de rugină " +
        "dinspre interior.",
    },
    {
      ce: "blocatorul electronic de volan (ESL) se uzează și mașina nu mai pornește",
      cand: "după 8-10 ani, indiferent de kilometri",
      cost_lei: [1200, 4000],
      gravitate: "mare",
      semne: "cheia nu se rotește, sau pornește abia de a treia încercare",
      intreaba: ["s-a schimbat blocatorul de volan?"],
      nota:
        "NU are rechemare, deci nimeni nu te anunță. Probează la " +
        "vizionare: pornești și oprești de patru-cinci ori la rând.",
    },
    {
      ce: "injectoarele Delphi de pe primele OM651 (2009-2010)",
      cand: "pe exemplarele de la începutul lui OM651",
      cost_lei: [5000, 12000],
      gravitate: "mare",
      semne: "ralanti neregulat, intrare în avarie, pornire grea",
      intreaba: [
        "s-au schimbat injectoarele Delphi cu cele Bosch, pe acțiunea de service?",
      ],
      nota:
        "Mercedes a scos o acțiune de service (nu o rechemare) prin " +
        "care injectoarele piezo Delphi se înlocuiau cu unele Bosch " +
        "magnetice. Fiindcă nu e rechemare, mulți proprietari n-au " +
        "auzit de ea. Pe un exemplar din 2009-2010 fără dovadă, " +
        "consideră că n-a fost făcută.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă dacă poți ridica mașina pe elevator",
      cum:
        "E cea mai importantă condiție de pe mașina asta. Un refuz e " +
        "el însuși un răspuns. Puntea spate nu se vede altfel.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Dacă e 2009-2010, întreabă de injectoare",
      cum:
        "Cere dovada că s-a făcut acțiunea de service Delphi-Bosch. " +
        "Fără ea, pune deoparte 5.000-12.000 de lei.",
    },
    {
      faza: "La mașină",
      ce: "Pornește și oprește mașina de patru-cinci ori",
      cum:
        "Volanul trebuie să se blocheze și să se deblocheze curat, din " +
        "prima, fără clicuri. Ăsta e testul de ESL, și e gratuit.",
    },
    {
      faza: "La mașină",
      ce: "Pornire la rece: ascultă lanțul de distribuție",
      cum: "Pe OM651, zornăit la rece = lanț întins. 4.000-8.500 de lei.",
    },
    {
      faza: "În probă",
      ce: "Dacă e facelift automat (2011-2014), urmărește schimbul de trepte",
      cum:
        "Smucituri sau avarie = placa de contacte de la 7G-Tronic Plus. " +
        "Întreabă de schimbul de ulei de cutie: Mercedes îl cere la " +
        "125.000 km, nu e \"pe viață\".",
    },
  ],

  rechemari: [
    {
      ce: "Conducta de înaltă presiune de la servodirecție pierde",
      ani: "fabricație iunie 2009 - februarie 2010",
      gravitate: "importanta",
    },
    {
      ce: "Garnitura de la întinzătorul de lanț pierde ulei",
      ani: "exemplare OM651 din 2014",
      gravitate: "importanta",
    },
    { ce: "Airbaguri Takata", ani: "se stabilește pe VIN", gravitate: "critica" },
    {
      ce: "Actualizare de software de emisii, cerută de KBA",
      ani: "OM651 Euro 5",
      gravitate: "importanta",
    },
  ],
});

olxmfRegisterModel({
  id: "mb-w211",
  nume: "Mercedes-Benz E-Class W211",
  verificat: false,
  potrivire: { marca: "mercedes-benz", model: "clasa e", ani: [2002, 2009] },

  rezumat:
    "Limuzină de clasă executivă care se cumpără azi cu 4.000-7.000 " +
    "de euro. Motoarele diesel de șase cilindri de pe ea sunt dintre " +
    "cele mai durabile făcute vreodată. Problemele nu vin de la ele, " +
    "ci de la tot ce e în jur: frâne, suspensie, electronică.",

  ce_conteaza:
    "FRÂNELE SBC, pe exemplarele dinainte de faceliftul din 2006. Sunt " +
    "electrohidraulice, iar pompa are un NUMĂR MAXIM DE CICLURI " +
    "programat. Când îl atinge, aprinde \"Brake defective\" și mașina " +
    "devine, practic, nefolosibilă până la înlocuire. Nu e uzură " +
    "normală, e o limită numărată de calculator. Un exemplar din 2006 " +
    "facelift, cu arcuri normale, e o cu totul altă mașină ca risc " +
    "decât unul din 2004.",

  verdict: {
    cumpara_daca:
      "e facelift (2006+), pe arcuri normale, nu pe pernă, cu istoric real",
    evita_daca:
      "e pre-facelift cu SBC la care nu vezi autocolantul galben de " +
      "înlocuire pe pompă",
  },

  intretinere: { anual_lei: [3500, 7000], la_km: 15000 },

  probleme: [
    {
      ce: "sistemul de frânare SBC atinge limita de cicluri (exemplarele dinainte de 2006)",
      cand: "când pompa își epuizează ciclurile programate",
      cost_lei: [4000, 9000],
      gravitate: "mare",
      semne: "mesaj \"Brake defective\" pe bord, frână care se comportă ciudat",
      intreaba: [
        "are autocolant galben pe pompa de SBC, cu data înlocuirii?",
      ],
      nota:
        "VERIFICARE GRATUITĂ: cauți autocolantul galben pe unitatea de " +
        "SBC. Dacă e acolo, pompa a fost deja schimbată și ai câștigat " +
        "timp. Dacă nu e, presupune că e cea originală și că se apropie " +
        "de limită. Există și rechemarea KBA 1118, dar e pe serii " +
        "anume, nu pe toate exemplarele pre-facelift.",
    },
    {
      ce: "pernele de suspensie AIRMATIC pierd (pe exemplarele care o au)",
      cand: "de la vârstă",
      cost_lei: [2800, 8000],
      gravitate: "mare",
      semne:
        "mașina lăsată într-un colț dimineața, compresor care merge " +
        "prea mult",
      intreaba: ["are AIRMATIC sau arcuri normale?"],
      nota:
        "NU e pe toate - e opțiune. Un exemplar pe arcuri normale " +
        "elimină riscul ăsta complet, și merită căutat special.",
    },
    {
      ce: "modulul SAM se corodează de la infiltrații",
      cand: "de la vârstă",
      cost_lei: [1000, 3000],
      gravitate: "medie",
      semne: "defecte electrice aleatorii, mai multe deodată",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă dacă e pre-facelift sau facelift, și ce suspensie are",
      cum:
        "Facelift (din 2006) + arcuri normale = cele două riscuri mari " +
        "ale mașinii dispar amândouă. Se află prin mesaj, gratis.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Dacă e 2005 sau 2006, întreabă CE MOTOR are exact",
      cum:
        "E320 CDI a fost și șase cilindri în linie (OM648, până în " +
        "iunie 2006), și V6 (OM642, din iunie 2005). Se suprapun doi " +
        "ani întregi, deci anul singur nu-ți spune. Cere codul de " +
        "motor sau verifică pe VIN - au probleme diferite.",
    },
    {
      faza: "La mașină",
      ce: "Caută autocolantul galben pe pompa de SBC",
      cum: "Prezent = pompa e schimbată. Absent = e cea originală.",
    },
    {
      faza: "La mașină",
      ce: "Dacă e V6 (OM642): uită-te ADÂNC în V-ul motorului",
      cum:
        "Ulei adunat pe cablajul de sub galeria de admisie = garniturile " +
        "de la răcitorul de ulei. 3.000-6.500 de lei.",
    },
    {
      faza: "La mașină",
      ce: "Ridică capacul de motor și uită-te în jurul injectoarelor",
      cum:
        "Smoală neagră tare = garniturile de cupru cedate (\"moartea " +
        "neagră\"). Curat = în regulă.",
    },
    {
      faza: "În probă",
      ce: "Dacă e automată, urmărește trecerile de trepte",
      cum: "Schimburi dure sau refuz de pornire = placa de contacte de la 722.6.",
    },
  ],

  rechemari: [
    {
      ce: "Sistemul de frânare SBC - unitate hidraulică și cablu de masă (KBA 1118)",
      ani: "exemplare produse până în 2005, pe serii anume",
      gravitate: "critica",
      nota: "NU acoperă toate exemplarele pre-facelift. Se stabilește pe VIN.",
    },
  ],
});

olxmfRegisterModel({
  id: "mb-w212",
  nume: "Mercedes-Benz E-Class W212",
  verificat: false,
  potrivire: { marca: "mercedes-benz", model: "clasa e", ani: [2009, 2016] },

  rezumat:
    "Una dintre cele mai de încredere mașini moderne de la Mercedes. " +
    "Motorul OM651 e folosit masiv ca taxi în toată Europa, iar " +
    "exemplare peste 300.000 km sunt normale. Se cumpără cu " +
    "8.500-14.000 de euro. Față de W211, riscurile mari - frânele SBC " +
    "și electronica capricioasă - au dispărut.",

  ce_conteaza:
    "FACELIFTUL DIN 2013 e linia care contează. După el: injectoare " +
    "magnetice în loc de cele Delphi problematice, calibrare mai bună " +
    "de cutie, Euro 6. Un exemplar din 2014 cu 250.000 km e o achiziție " +
    "mai sigură decât unul din 2010 cu 180.000.",

  verdict: {
    cumpara_daca:
      "e facelift (2013+), cu istoric complet și cu blocatorul de " +
      "volan probat la vizionare",
    evita_daca:
      "e din 2009-2011 fără dovada că injectoarele au fost schimbate - " +
      "acolo nu se negociază, se pleacă",
  },

  intretinere: { anual_lei: [3500, 6500], la_km: 15000 },

  probleme: [
    {
      ce: "injectoarele Delphi de pe exemplarele dinainte de 2012",
      cand: "pe primele serii de OM651",
      cost_lei: [5000, 11000],
      gravitate: "mare",
      semne: "mers neregulat, intrare în avarie, pornire grea",
      intreaba: ["s-au schimbat injectoarele pe acțiunea de service?"],
      nota:
        "Dacă acțiunea de service nu s-a făcut pe un exemplar din " +
        "2009-2011, ăsta e motiv de renunțat, nu de negociat.",
    },
    {
      ce: "blocatorul electronic de volan (ESL) cedează",
      cand: "după 8-13 ani, indiferent de kilometri",
      cost_lei: [1200, 4000],
      gravitate: "mare",
      semne: "cheia nu se rotește, pornire abia după mai multe încercări",
      intreaba: [],
      nota:
        "Afectează până la urmă majoritatea exemplarelor. Se probează " +
        "gratis: pornești și oprești de patru-cinci ori.",
    },
    {
      ce: "puntea spate ruginește pe dinăuntru",
      cand: "de la vârstă, unde se împrăștie sare",
      cost_lei: [5000, 12000],
      gravitate: "mare",
      semne: "niciunul din exterior; se vede doar de sub mașină",
      intreaba: ["pot să ridic mașina pe elevator?"],
      nota:
        "Merită întrebat la Mercedes cu seria de șasiu: pentru " +
        "coroziunea de punte spate există o acoperire de 20 de ani, " +
        "kilometraj nelimitat, pe exemplarele mai noi.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă dacă e pre-facelift sau facelift",
      cum:
        "Faceliftul a venit în 2013. După el, injectoarele sunt " +
        "magnetice și problema cea mare a mașinii dispare.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Verifică pe VIN rechemarea de conductă de combustibil",
      cum:
        "Pe exemplare OM651 fabricate octombrie - noiembrie 2015, " +
        "conducta de înaltă presiune poate crăpa - risc de incendiu. " +
        "Campanie austriacă, deci depinde de serie și de piață.",
    },
    {
      faza: "La mașină",
      ce: "Pornește și oprește de patru-cinci ori",
      cum: "Testul de blocator de volan. Clicuri sau ezitare = ESL pe ducă.",
    },
    {
      faza: "La mașină",
      ce: "Pornire la rece, ascultă 30 de secunde",
      cum: "Orice zornăit = întinzător de lanț. 4.000-8.500 de lei.",
    },
    {
      faza: "În probă",
      ce: "Urmărește schimbul de trepte și întreabă de uleiul de cutie",
      cum:
        "7G-Tronic Plus NU e \"pe viață\" - Mercedes cere schimb la " +
        "125.000 km. Mulți proprietari nu știu asta.",
    },
  ],

  rechemari: [
    {
      ce: "Conducta de înaltă presiune de combustibil poate crăpa - risc de incendiu",
      ani: "OM651, fabricație octombrie - noiembrie 2015, pe serii și piețe anume",
      gravitate: "critica",
    },
    {
      ce: "Garnitura de la întinzătorul de lanț pierde ulei - risc de incendiu",
      ani: "fabricație februarie - noiembrie 2014",
      gravitate: "critica",
    },
    {
      ce: "Airbaguri Takata",
      ani: "fabricație mai 2009 - septembrie 2011",
      gravitate: "critica",
    },
    {
      ce: "Airbagul șoferului se poate declanșa de la descărcare electrostatică",
      ani: "fabricație din noiembrie 2011",
      gravitate: "critica",
    },
    {
      ce: "Filtrul de combustibil pierde",
      ani: "fabricație noiembrie 2009, extins până în iulie 2011",
      gravitate: "importanta",
    },
  ],
});
