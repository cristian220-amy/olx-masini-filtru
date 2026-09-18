/* =========================================================
   motoare/modele-27.js - Dacia Sandero (toate trei generațiile)
                          și Logan 3
   ---------------------------------------------------------
   Sandero e cea mai vândută mașină din România și, până acum, nu
   exista deloc în baza asta. Aveam Logan și Duster.

   Nu s-a văzut fiindcă ne uitam la ce am adăugat, nu la ce se caută.
   A ieșit la iveală abia la auditul de comportament, când am întrebat
   invers: ce caută lumea și nu prinde nimic la noi.

   Observația care leagă toate patru: la mașinile astea, motorul
   aproape niciodată nu e problema. Tabla, electrica și piesele
   mărunte sunt.
   ========================================================= */

olxmfRegisterModel({
  id: "dacia-sandero-mk1",
  nume: "Dacia Sandero Mk1",
  verificat: false,
  potrivire: { marca: "dacia", model: "sandero", ani: [2008, 2013] },

  rezumat:
    "Prima generație, pe aceeași bază cu Logan 1. Se cumpără azi cu " +
    "1.500-3.000 de euro. Mecanic e dintre cele mai simple mașini de " +
    "pe piață, iar asta e exact motivul pentru care merită - nu are ce " +
    "să se strice scump.",

  ce_conteaza:
    "La vârsta asta, CUREAUA DE DISTRIBUȚIE decide dacă mașina merită " +
    "sau nu. Motoarele sunt cu interferență: dacă se rupe, supapele " +
    "lovesc pistoanele și reparația depășește valoarea mașinii. Și " +
    "contează ANII, nu doar kilometrii - cauciucul îmbătrânește și pe " +
    "o mașină care stă în curte.",

  verdict: {
    cumpara_daca: "ai factura de la curea și tabla e sănătoasă la praguri și aripi",
    evita_daca: "nimeni nu știe când s-a schimbat cureaua - acolo nu negociezi, pui banii deoparte",
  },

  intretinere: { anual_lei: [1800, 3500], la_km: 15000 },

  probleme: [
    {
      ce: "rugină la aripi, praguri și pe sub mașină",
      cand: "de la vârstă; stratul de vopsea e subțire",
      cost_lei: [800, 4000],
      gravitate: "mare",
      semne: "bășici de vopsea, ciupituri care au ruginit, praguri umflate",
      intreaba: [],
      nota:
        "Vopseaua e subțire, deci o ciupitură de piatră lăsată " +
        "netratată ruginește repede. Verifică marginile de jos ale " +
        "ușilor și pragurile sub ornamente.",
    },
    {
      ce: "coloana de direcție se poate slăbi (a existat rechemare)",
      cand: "rar, pe prima generație",
      cost_lei: [0, 1500],
      gravitate: "mare",
      semne: "joc în volan, zgomot la rotire",
      intreaba: ["s-a făcut rechemarea de coloană de direcție?"],
      nota:
        "A existat o rechemare pentru asta pe generația 2008-2012. Se " +
        "rezolvă gratuit dacă n-a fost făcută. E chestiune de " +
        "siguranță, nu de confort.",
    },
    {
      ce: "motorașele de geam electric cedează",
      cand: "de pe la 50.000 km",
      cost_lei: [250, 700],
      gravitate: "mica",
      semne: "geamul urcă greu, se oprește la jumătate sau nu mai merge",
      intreaba: [],
      nota: "Probează toate geamurile la vizionare, complet sus și complet jos.",
    },
    {
      ce: "toba și sistemul de evacuare ruginesc",
      cand: "de obicei între 70.000 și 90.000 km",
      cost_lei: [400, 1200],
      gravitate: "mica",
      semne: "zgomot de evacuare, sunet gros la accelerație",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă de factura de la curea, nu doar dacă s-a schimbat",
      cum:
        "\"S-a schimbat\" fără hârtie nu înseamnă nimic. Și întreabă " +
        "dacă s-a schimbat kitul complet, cu role și pompă de apă, sau " +
        "doar cureaua.",
    },
    {
      faza: "La mașină",
      ce: "Verifică tabla cu mâna, nu doar cu ochiul",
      cum:
        "Marginile de jos ale ușilor, pragurile sub ornamentele de " +
        "plastic, aripile spate pe dinăuntru, și zona de sub mașină.",
    },
    {
      faza: "La mașină",
      ce: "Probează toate geamurile și toate încuietorile",
      cum: "Sunt piese mici și ieftine, dar se strică des și se adună.",
    },
    {
      faza: "În probă",
      ce: "Ascultă la deal sau la o depășire",
      cum:
        "Rateurile sub sarcină, nu la ralanti, sunt semn de bobine de " +
        "aprindere. Ieftin, dar de negociat.",
    },
  ],

  rechemari: [
    {
      ce: "Coloana de direcție se poate slăbi",
      ani: "prima generație, 2008-2012",
      gravitate: "critica",
    },
  ],
});

olxmfRegisterModel({
  id: "dacia-sandero-mk2",
  nume: "Dacia Sandero / Sandero Stepway Mk2",
  verificat: false,
  potrivire: { marca: "dacia", model: "sandero", ani: [2012, 2021] },

  rezumat:
    "A doua generație, cea care a vândut cel mai mult. Se cumpără cu " +
    "4.000-8.000 de euro. Motoarele sunt simple și cunoscute, iar " +
    "piesele se găsesc în orice oraș.",

  ce_conteaza:
    "Ce se strică aici NU e motorul, e ELECTRICA și tabla. În " +
    "sondajele de fiabilitate, defectele raportate de proprietari sunt " +
    "în majoritate electrice, nu mecanice. Iar exemplarele din " +
    "2013-2016 sunt cele mai afectate de rugină.",

  verdict: {
    cumpara_daca:
      "e de după 2016, cu tabla curată, cureaua documentată și toate " +
      "butoanele funcționale",
    evita_daca:
      "e din 2013-2016 cu bășici de vopsea la aripi, sau ai mai multe " +
      "lucruri electrice care nu merg",
  },

  intretinere: { anual_lei: [2000, 3800], la_km: 15000 },

  probleme: [
    {
      ce: "defecte electrice diverse",
      cand: "oricând",
      cost_lei: [200, 2500],
      gravitate: "medie",
      semne:
        "mașina nu pornește din prima, butoane care nu răspund, " +
        "geamuri sau închidere centralizată capricioase",
      intreaba: [],
      nota:
        "E categoria cea mai reclamată de proprietari, peste mecanică. " +
        "Fiecare în parte e ieftin, dar se adună. La vizionare, apasă " +
        "efectiv fiecare buton din mașină - e gratis și durează două " +
        "minute.",
    },
    {
      ce: "rugină la aripi și praguri (mai ales 2013-2016)",
      cand: "de la vârstă și de la vopseaua subțire",
      cost_lei: [800, 4000],
      gravitate: "mare",
      semne: "bășici de vopsea, ciupituri ruginite, praguri umflate",
      intreaba: ["ce an de fabricație exact are?"],
      nota:
        "Exemplarele din 2013-2016 sunt cele mai afectate. După 2016 e " +
        "vizibil mai bine.",
    },
    {
      ce: "pompa de combustibil cedează",
      cand: "de obicei între 80.000 și 100.000 km",
      cost_lei: [600, 1800],
      gravitate: "medie",
      semne: "pornire grea, motorul se stinge în mers, pierdere de putere",
      intreaba: [],
    },
    {
      ce: "zgomote din suspensie",
      cand: "de pe la 40.000 km",
      cost_lei: [400, 1500],
      gravitate: "mica",
      semne: "pocnituri și scârțâit peste denivelări",
      intreaba: [],
      nota: "Bucșe și bieletele. Ieftin, dar apare devreme pe mașina asta.",
    },
    {
      ce: "plăcuțele de frână se consumă devreme",
      cand: "uneori la 20.000-30.000 km",
      cost_lei: [300, 800],
      gravitate: "mica",
      semne: "frânare mai slabă, zgomot metalic",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă anul exact de fabricație",
      cum:
        "2013-2016 e fereastra cu cele mai multe probleme de rugină. " +
        "După 2016 e altă discuție.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Cere factura de la cureaua de distribuție",
      cum:
        "Interval 90.000-120.000 km SAU 5-6 ani. Pe o mașină care a " +
        "stat mult, anii contează mai mult decât kilometrii.",
    },
    {
      faza: "La mașină",
      ce: "Apasă FIECARE buton din mașină",
      cum:
        "Geamuri, oglinzi, închidere centralizată, climă, radio, " +
        "semnalizări, ștergătoare. Electrica e principala reclamație a " +
        "modelului, iar proba asta e gratuită și durează două minute.",
    },
    {
      faza: "La mașină",
      ce: "Verifică tabla la aripi, praguri și marginile ușilor",
      cum: "Bășicile înseamnă că rugina e deja pe dedesubt, nu că începe acum.",
    },
    {
      faza: "În probă",
      ce: "Treci peste denivelări la viteză mică",
      cum: "Pocnituri din față = bucșe și bieletele. Ieftin, dar de negociat.",
    },
  ],

  rechemari: [],
});

olxmfRegisterModel({
  id: "dacia-sandero-mk3",
  nume: "Dacia Sandero / Stepway Mk3",
  verificat: false,
  potrivire: { marca: "dacia", model: "sandero", ani: [2020, 2026] },

  rezumat:
    "Generația actuală, pe platforma CMF-B, împărțită cu Renault " +
    "Clio 5. E un salt mare față de Mk2: alt interior, altă " +
    "electronică, alte motoare. Se cumpără cu 9.000-14.000 de euro.",

  ce_conteaza:
    "ASPIRAT SAU TURBO. Versiunea SCe e aspirată, TCe e cu turbină. " +
    "Aceeași capacitate, același an, dar riscuri diferite: fără " +
    "turbină nu ai actuator care se gripează și nu ai intercooler. " +
    "Dacă mergi prin oraș, SCe nu e varianta slabă - e cea potrivită.",

  verdict: {
    cumpara_daca: "are istoric de service la zi și a mai ieșit din oraș din când în când",
    evita_daca: "e TCe folosit exclusiv la drumuri scurte, fără nicio hârtie de întreținere",
  },

  intretinere: { anual_lei: [2200, 4200], la_km: 15000 },

  probleme: [],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă dacă e SCe sau TCe",
      cum:
        "SCe e aspirat, TCe e turbo. Se află prin mesaj și schimbă ce " +
        "ai de verificat.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Cere istoricul de service",
      cum:
        "E o mașină încă tânără: aici istoricul contează mai mult " +
        "decât orice probă, fiindcă nimic nu s-a stricat încă.",
    },
    {
      faza: "La mașină",
      ce: "Probează tot ce e electric și tot ce e pe ecran",
      cum:
        "Generația asta are mult mai multă electronică decât Mk2. " +
        "Media, camera, senzorii, clima - toate.",
    },
    {
      faza: "În probă",
      ce: "La TCe, urmărește dacă apare martorul de motor",
      cum:
        "Actuatorul de turbină se gripează de la calamină pe mașinile " +
        "care fac numai drumuri scurte.",
    },
  ],

  rechemari: [],
});

olxmfRegisterModel({
  id: "dacia-logan-mk3",
  nume: "Dacia Logan Mk3",
  verificat: false,
  potrivire: { marca: "dacia", model: "logan", ani: [2021, 2026] },

  rezumat:
    "A treia generație de Logan, pe aceeași platformă cu Sandero 3 și " +
    "Clio 5. Practic un Sandero cu portbagaj. Se cumpără cu " +
    "9.000-13.000 de euro.",

  ce_conteaza:
    "E aceeași mașină cu Sandero 3 pe dedesubt: același motor, aceeași " +
    "cutie, aceeași electronică. Dacă un Logan 3 ți se pare scump, un " +
    "Sandero 3 de același an îți dă exact aceeași mecanică.",

  verdict: {
    cumpara_daca: "are istoric de service la zi",
    evita_daca: "e TCe de oraș fără nicio revizie documentată",
  },

  intretinere: { anual_lei: [2200, 4200], la_km: 15000 },

  probleme: [],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă dacă e SCe sau TCe",
      cum: "Aspirat sau turbo - schimbă ce ai de verificat.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Compară și cu Sandero 3 de același an",
      cum:
        "E aceeași mașină pe dedesubt. Dacă nu ai nevoie neapărat de " +
        "portbagaj separat, s-ar putea să găsești mai ieftin.",
    },
    {
      faza: "La mașină",
      ce: "Probează toată partea electrică și ecranul",
      cum: "Media, cameră, senzori, climă.",
    },
  ],

  rechemari: [],
});
