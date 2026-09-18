/* =========================================================
   motoare/modele-14.js - Audi: A3 8P, A4 B8, A6 C6, TT 8N, TT 8J
   ---------------------------------------------------------
   Aveam un singur model de Audi (A5 B8), deși motoarele erau acoperite
   de mult prin cele VAG. Aici e de fapt toată munca pe marca asta.

   O temă care se repetă și la Audi, ca la BMW: același motor se poartă
   diferit în funcție de mașina în care stă. 2.0 TDI-ul din A3 8P NU
   are arbori de echilibrare, iar cel din A4 B7 îi are - deci același
   cod de motor, dar un risc în plus pe o mașină și zero pe cealaltă.
   ========================================================= */

olxmfRegisterModel({
  id: "audi-a3-8p",
  nume: "Audi A3 8P",
  verificat: false,
  potrivire: { marca: "audi", model: "a3", ani: [2003, 2013] },

  rezumat:
    "Compactă premium pe aceeași platformă cu Golf 5/6 și Leon Mk2, deci " +
    "cu piese ieftine și service oriunde. E una dintre cele mai " +
    "echilibrate mașini de pe OLX la banii ăștia: destul de bine " +
    "construită cât să reziste, destul de comună cât să nu te ruineze.",

  ce_conteaza:
    "La 2.0 TDI, codul de motor și revizia chiulasei decid totul. " +
    "Exemplarele cu BKD din 2003-2005 pot avea chiulasa poroasă - iar " +
    "litera de revizie e ștanțată pe chiulasă și se citește gratuit, cu " +
    "lanterna. Vestea bună: A3 8P NU are arborii de echilibrare care fac " +
    "probleme pe A4 B7 cu același motor.",

  verdict: {
    cumpara_daca:
      "e un 1.9 TDI, sau un 2.0 TDI cu chiulasa de revizie C sau mai nouă, " +
      "ori un common-rail de după 2008 cu actualizarea de emisii făcută",
    evita_daca:
      "scoate fum alb dulceag la repornirea la cald, sau are antigel care " +
      "scade fără să vezi de unde",
  },

  intretinere: { anual_lei: [2500, 4800], la_km: 15000 },

  probleme: [
    {
      ce: "cablurile macaralelor de geam se rup",
      cand: "oricând",
      cost_lei: [350, 900],
      gravitate: "mica",
      semne: "geamul cade brusc în ușă",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă codul de motor",
      cum:
        "La diesel: BKD și BMM sunt pompe-duze (până în 2008), CBAB și " +
        "CBBB sunt common-rail (din 2008). BMN e varianta de 170 CP. " +
        "Common-rail-ul de după 2008 e în Dieselgate, deci întreabă și " +
        "dacă s-a făcut actualizarea de software.",
    },
    {
      faza: "La mașină",
      ce: "Dacă e BKD, citește litera de revizie de pe chiulasă",
      cum:
        "Caută inscripția 03G 103 308 urmată de o literă. A = risc mare de " +
        "chiulasă poroasă. B = incert. C sau mai departe = rezolvat. E cea " +
        "mai importantă verificare de pe mașină și e gratuită - ai nevoie " +
        "doar de lanterna de pe telefon.",
    },
    {
      faza: "La mașină",
      ce: "Scoate joja și MIROASE uleiul",
      cum:
        "Nivel peste maxim sau miros de motorină = pompa tandem pierde pe " +
        "garnitura interioară. Motorina subțiază uleiul și mănâncă " +
        "lagărele. Zece secunde de verificare.",
    },
    {
      faza: "În probă",
      ce: "Lasă-l la ralanti cu motorul CALD și uită-te în oglindă",
      cum:
        "Fum alb, cu miros dulceag, înseamnă antigel ajuns în cilindri - " +
        "adică exact chiulasa poroasă. Se vede cel mai bine la repornirea " +
        "după ce a stat cald câteva minute.",
    },
    {
      faza: "În probă",
      ce: "Ascultă la ralanti, apoi apasă ambreiajul",
      cum: "Dacă zornăitul dispare când apeși, e volanta bimasă.",
    },
  ],

  rechemari: [
    {
      ce: "Actualizare de software pentru emisii (Dieselgate)",
      ani: "motoare common-rail din 2008 încolo, codurile CBAB și CBBB",
      gravitate: "normala",
      nota: "NU se aplică motoarelor pompe-duze mai vechi, BKD și BMM.",
    },
    {
      ce: "Calculatorul de ABS/ESC - actualizare de software",
      ani: "exemplare 2009-2010",
      gravitate: "critica",
    },
    {
      ce: "Conductele de injectoare pot fisura de la vibrații",
      ani: "common-rail, exemplare 2009-2011",
      gravitate: "critica",
    },
    {
      ce: "Acțiune pentru injectoare pe varianta de 170 CP",
      ani: "motoare BMN, pompe-duze",
      gravitate: "normala",
    },
    { ce: "Airbaguri Takata", ani: "exemplare 2006-2013", gravitate: "critica" },
  ],
});

olxmfRegisterModel({
  id: "audi-a4-b8",
  nume: "Audi A4 B8 / B8.5",
  verificat: false,
  potrivire: { marca: "audi", model: "a4", ani: [2007, 2015] },

  rezumat:
    "Una dintre cele mai vândute Audi de pe piața second și, pe versiunile " +
    "diesel de 2.0, o mașină rezonabilă de ținut. Riscurile cresc însă " +
    "brusc pe variantele mari: V6-ul are lanțul în spate, iar cutia " +
    "S-tronic are mecatronica ei.",

  ce_conteaza:
    "Ce cutie are decide jumătate din riscul mașinii. Manuala n-are " +
    "nicio grijă. Multitronic-ul, adică varianta cu variator, are cea mai " +
    "proastă reputație din gamă. S-tronic-ul de șapte trepte e undeva la " +
    "mijloc, dar cere ulei schimbat la timp.",

  verdict: {
    cumpara_daca:
      "e 2.0 TDI cu manuală și acte de întreținere, sau un facelift " +
      "(din 2012) cu S-tronic și ulei de cutie schimbat documentat",
    evita_daca:
      "zăngăne la pornirea la rece, are multitronic cu istoric de " +
      "smucituri, sau e un 3.0 TDI fără nicio dovadă de lanț",
  },

  intretinere: { anual_lei: [3200, 6500], la_km: 15000 },

  probleme: [
    {
      ce: "apă în portbagaj, care strică amplificatorul și modulul MMI",
      cand: "oricând",
      cost_lei: [1000, 3000],
      gravitate: "medie",
      semne: "umezeală sub mocheta din portbagaj; sunet care dispare, MMI care se comportă ciudat",
      intreaba: ["ai avut vreodată umezeală în portbagaj?"],
      nota:
        "Vine de la scurgerile de sub parbriz sau de la trapă, înfundate. " +
        "Modulele scumpe stau fix acolo, deci o scurgere de câțiva lei " +
        "produce o pagubă de mii.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă ce CUTIE are, exact",
      cum:
        "Manuală, multitronic (variator) sau S-tronic de șapte trepte. " +
        "Sunt trei riscuri complet diferite. Multitronic-ul e cel mai " +
        "prost cotat din toată gama.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Dacă e 3.0 TDI din 2012, întreabă de rechemarea la servofrână",
      cum:
        "Pe exemplarele de 3.0 TDI fabricate martie - decembrie 2012 a " +
        "existat o rechemare: uleiul putea ataca membrana servofrânei și " +
        "reducea asistența la frânare. E chestiune de siguranță, se " +
        "verifică pe VIN.",
    },
    {
      faza: "La mașină",
      ce: "Ridică mocheta din portbagaj",
      cum: "Umezeală = scurgeri înfundate. Acolo stau amplificatorul și modulul MMI.",
    },
    {
      faza: "La mașină",
      ce: "Dacă e V6, pornește-l complet rece",
      cum:
        "Zăngănit metalic de peste 2-3 secunde = întinzător de lanț. La " +
        "V6 lanțul e în SPATELE motorului, deci reparația cere scoaterea " +
        "motorului și costă cât o mașină mică.",
    },
    {
      faza: "În probă",
      ce: "Dacă are S-tronic, condu-l minim 20 de minute, inclusiv prin trafic lent",
      cum:
        "Cauți schimbări dure, ezitare, trepidații la viteză mică sau " +
        "martore aprinse. Exemplarele de 2009-2010 sunt cele mai afectate.",
    },
  ],

  rechemari: [
    {
      ce: "Uleiul poate ataca membrana servofrânei - asistență de frânare redusă",
      ani: "3.0 TDI fabricate martie - decembrie 2012",
      gravitate: "critica",
    },
    {
      ce: "Actualizare de software pentru emisii (Dieselgate)",
      ani: "se aplică pe VIN, nu automat la toate motoarele",
      gravitate: "normala",
      nota:
        "La V6-urile de 3.0 TDI nu a acoperit automat fiecare exemplar " +
        "european - se confirmă doar cu seria de șasiu. Unii proprietari " +
        "raportează consum ușor mai mare și cuplu mai mic după actualizare.",
    },
    { ce: "Airbaguri Takata", ani: "perioade selectate de producție", gravitate: "critica" },
  ],
});

olxmfRegisterModel({
  id: "audi-a6-c6",
  nume: "Audi A6 C6",
  verificat: false,
  potrivire: { marca: "audi", model: "a6", ani: [2004, 2011] },

  rezumat:
    "Limuzină mare care se cumpără acum cu bani de compactă, exact ca " +
    "Seria 5 E60. Motoarele V6 diesel sunt puternice și liniștite, dar " +
    "toate reparațiile sunt de categoria mașinii de origine, nu de " +
    "categoria prețului la care o iei acum.",

  ce_conteaza:
    "Sunt patru niveluri de putere sub același nume de 3.0 TDI, cu " +
    "coduri de motor diferite, iar exemplarele de facelift (din 2008) au " +
    "injectoare și întinzător îmbunătățite. Anul contează mai mult decât " +
    "kilometrajul.",

  verdict: {
    cumpara_daca: "e un facelift (2008+) cu acte de întreținere și ulei de cutie schimbat",
    evita_daca: "zăngăne la rece, sau n-are niciun istoric - la mașina asta, necunoscutul costă mult",
  },

  intretinere: { anual_lei: [4000, 7500], la_km: 15000 },

  probleme: [],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Cere pe VIN verificarea rechemării de emisii",
      cum:
        "Există o rechemare de software pentru V6-urile diesel fabricate " +
        "2004-2009, ordonată în noiembrie 2019. O mașină importată sau " +
        "care a stat nefolosită poate să o aibă încă deschisă.",
    },
    {
      faza: "La mașină",
      ce: "Pornește-l complet rece și ascultă 30 de secunde",
      cum:
        "Zăngănit metalic = întinzător de lanț. La V6, lanțul e în spatele " +
        "motorului: ca să ajungi la el, se scoate motorul.",
    },
    {
      faza: "În probă",
      ce: "Accelerează apăsat, până sus",
      cum: "Intrare în avarie sau martor EPC = actuator de turbină gripat.",
    },
    {
      faza: "În probă",
      ce: "Simte trecerile între trepte, cu cutia caldă",
      cum:
        "Trepidații între trepte = ulei de cutie vechi sau cutie obosită. " +
        "Cere factura de schimb - producătorul îl dă la 150.000 km, iar " +
        "mașina asta trece de mult de atât.",
    },
  ],

  rechemari: [
    {
      ce: "Actualizare de software pentru emisii, ordonată de autoritatea germană",
      ani: "V6 diesel fabricate 2004-2009",
      gravitate: "normala",
      nota: "Poate fi încă deschisă pe mașini importate sau care au stat nefolosite.",
    },
    {
      ce: "Software pentru senzorul de declanșare a airbagului",
      ani: "fabricație februarie 2004 - martie 2005",
      gravitate: "critica",
    },
    {
      ce: "Airbag pasager Takata",
      ani: "pe VIN, în funcție de piață",
      gravitate: "critica",
    },
  ],
});

olxmfRegisterModel({
  id: "audi-tt-8n",
  nume: "Audi TT 8N (prima generație)",
  verificat: false,
  potrivire: { marca: "audi", model: "tt", ani: [1998, 2006] },

  rezumat:
    "Prima generație de TT, pe aceeași platformă cu Golf 4. Motorul 1.8T " +
    "e dovedit și are o comunitate uriașă în spate, iar piesele se " +
    "găsesc. La 20+ ani însă, mașina din jurul motorului e cea care cere " +
    "atenție: furtunuri crăpate, ceasuri de bord care cedează, Haldex " +
    "care n-a văzut ulei nou niciodată.",

  ce_conteaza:
    "Dacă e quattro, Haldex-ul e piesa despre care nimeni nu întreabă și " +
    "care moare în tăcere: mașina merge la fel, doar că nu mai trage în " +
    "spate. Uleiul se schimbă la 30-40.000 km, costă puțin și e sărit " +
    "aproape sistematic.",

  verdict: {
    cumpara_daca:
      "are factura de curea de distribuție, dovadă de ulei schimbat " +
      "regulat și, la quattro, istoric de Haldex",
    evita_daca:
      "n-are niciun act de întreținere - pe un motor turbo de vârsta asta, " +
      "nămolul din ulei omoară turbina și nu se vede până e târziu",
  },

  intretinere: { anual_lei: [3200, 6000], la_km: 15000 },

  probleme: [
    {
      ce: "ceasurile de bord pierd pixeli sau se sting complet",
      cand: "la vârsta asta, la aproape toate",
      cost_lei: [500, 1400],
      gravitate: "medie",
      semne: "puncte lipsă pe afișaj, indicații false, uneori bordul se stinge de tot",
      intreaba: ["funcționează toate ceasurile corect?"],
      nota:
        "Sunt lipituri crăpate pe placă. Se repară la un electronist, nu " +
        "e nevoie de ceasuri noi. Dar un martor de ulei fals te poate face " +
        "să ignori unul adevărat.",
    },
    {
      ce: "cablurile macaralelor de geam se corodează și se rup",
      cand: "oricând",
      cost_lei: [700, 1800],
      gravitate: "mica",
      semne: "geamul rămâne blocat sau cade în ușă",
      intreaba: [],
      nota: "Geamurile n-au ramă, deci un geam blocat înseamnă că nu mai poți deschide ușa normal.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Dacă e quattro, întreabă de uleiul de Haldex",
      cum:
        "Se schimbă la 30-40.000 km și costă câteva sute de lei. Aproape " +
        "nimeni nu-l face, fiindcă mașina nu dă niciun semn. Dacă n-a fost " +
        "făcut niciodată, bugetează-l imediat.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Cere factura de curea de distribuție",
      cum: "Se schimbă la 75.000 km sau 5 ani. Fără factură, consideră că trebuie făcută imediat.",
    },
    {
      faza: "La mașină",
      ce: "Scoate bușonul de ulei și uită-te pe dedesubt",
      cum:
        "Nămol maro gros înseamnă ulei schimbat rar sau greșit. Pe 1.8T, " +
        "nămolul înfundă sorbul, iar turbina rămâne fără ulei.",
    },
    {
      faza: "La mașină",
      ce: "Pune contactul și verifică fiecare ceas de pe bord",
      cum: "Pixeli lipsă sau indicații aiurea = placa de bord. Reparabilă, dar negociabilă.",
    },
    {
      faza: "În probă",
      ce: "Dacă e quattro, testează tracțiunea pe suprafață alunecoasă",
      cum:
        "La viteză mică, pe pietriș sau pe umed, verifică dacă trag toate " +
        "patru roțile. Dacă nu, Haldex-ul e mort - și n-o să-ți spună " +
        "niciun martor de pe bord.",
    },
  ],

  rechemari: [
    {
      ce: "Rechemare de stabilitate: eleron spate, arcuri mai dure și actualizare de ESP",
      ani: "exemplare 1999-2000",
      gravitate: "critica",
      nota:
        "A fost emisă după accidente cauzate de instabilitate la viteză " +
        "mare. Practic toate mașinile rămase ar trebui să aibă eleronul " +
        "montat - dacă vezi una fără, întreabă de ce.",
    },
    { ce: "Airbaguri Takata", ani: "exemplare 1998-2006", gravitate: "critica" },
    { ce: "Conducta de combustibil deteriorată la montaj", ani: "exemplare selectate", gravitate: "critica" },
  ],
});

olxmfRegisterModel({
  id: "audi-tt-8j",
  nume: "Audi TT 8J (a doua generație)",
  verificat: false,
  potrivire: { marca: "audi", model: "tt", ani: [2006, 2014] },

  rezumat:
    "Generația a doua, mai bine făcută și mai rezistentă la rugină decât " +
    "prima. Pe 2.0 TFSI însă, totul depinde de care dintre cele două " +
    "familii de motoare e sub capotă - au griji complet diferite.",

  ce_conteaza:
    "EA113 (până pe la 2010) se verifică pentru TACHETUL pompei de " +
    "înaltă presiune. EA888 (din 2008 încolo) se verifică pentru " +
    "ÎNTINZĂTORUL de lanț. Sunt două lucruri diferite, iar dacă verifici " +
    "greșit nu ai verificat nimic.",

  verdict: {
    cumpara_daca: "știi exact ce motor are și ai dovada verificării potrivite pentru el",
    evita_daca: "nimeni nu poate să-ți spună ce motor e - atunci nu poți evalua riscul deloc",
  },

  intretinere: { anual_lei: [3200, 6000], la_km: 15000 },

  probleme: [
    {
      ce: "macaralele de geam cedează fără avertisment",
      cand: "oricând",
      cost_lei: [700, 1800],
      gravitate: "mica",
      semne: "geamul cade sau rămâne blocat",
      intreaba: [],
      nota: "Slăbiciune recunoscută a generației, apare practic pe toate.",
    },
    {
      ce: "arcurile spate se rup",
      cand: "mai ales unde se împrăștie sare pe drumuri",
      cost_lei: [500, 1400],
      gravitate: "medie",
      semne: "zgomot metalic peste denivelări; mașina stă strâmb în spate",
      intreaba: [],
      nota: "Se rup jos, la ultima spiră, de la coroziune. Se vede dacă te uiți la roata din spate.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Află familia de motor: EA113 sau EA888",
      cum:
        "E cea mai importantă întrebare. EA113 (coduri BWA sau BPY) are " +
        "grija de tachet la pompa de înaltă presiune. EA888 (CCZA, CESA, " +
        "CETA) are grija de întinzător de lanț. Cere codul din acte.",
    },
    {
      faza: "La mașină",
      ce: "Dacă e EA113, cere dovada verificării tachetului",
      cum:
        "Se verifică într-o jumătate de oră. Dacă s-a ros prin acoperire, " +
        "mănâncă și axa cu came și pompa - și de acolo nota de plată crește " +
        "de douăzeci de ori.",
    },
    {
      faza: "La mașină",
      ce: "Dacă e EA888, pornește-l complet rece",
      cum:
        "Zgomot metalic scurt la pornire = întinzător. La motorul ăsta " +
        "lanțul poate sări peste dinți chiar la pornire, iar supapele " +
        "lovesc pistoanele.",
    },
    {
      faza: "La mașină",
      ce: "Uită-te la arcurile din spate, jos",
      cum: "Ultima spiră ruptă de la coroziune e defect clasic aici.",
    },
    {
      faza: "În probă",
      ce: "Coboară și ridică ambele geamuri complet",
      cum: "Ezitare sau zgomot de măcinat = macara pe ducă. Aproape toate ajung acolo.",
    },
  ],

  rechemari: [
    { ce: "Airbaguri Takata", ani: "perioade selectate de producție", gravitate: "critica" },
  ],
});
