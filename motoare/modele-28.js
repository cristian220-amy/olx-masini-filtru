/* =========================================================
   motoare/modele-28.js - BMW Seria 3 E36, X5 E53, Seria 7 E65
   ---------------------------------------------------------
   Trei mașini pe care le cumperi cu 2.500-6.000 de euro și care se
   repară la prețuri care n-au nicio legătură cu ce ai dat pe ele.

   Asta e categoria unde extensia ajută cel mai mult. Cine cumpără un
   Golf de 5.000 de euro riscă o factură de 3.000. Cine cumpără un
   745i de 4.000 riscă una de 20.000.
   ========================================================= */

olxmfRegisterModel({
  id: "bmw-e36",
  nume: "BMW Seria 3 E36",
  verificat: false,
  potrivire: { marca: "bmw", model: "seria 3", ani: [1990, 2000] },

  rezumat:
    "Seria 3 din anii '90, cu propulsie spate și motoare în linie care " +
    "trec lejer de 300.000 km. Se cumpără cu 4.600-8.300 de euro pe " +
    "exemplarele bune. E una dintre cele mai simple BMW-uri de " +
    "întreținut, cu piese ieftine și service oriunde.",

  ce_conteaza:
    "RUGINA decide, nu motorul. La 25-35 de ani, motorul e cel mai " +
    "sănătos lucru de pe mașină. Corozia pleacă DIN INTERIOR spre " +
    "exterior, în pasajele spate, praguri, punctele de cric și " +
    "prinderile brațelor din spate - adică exact acolo unde nu se vede " +
    "stând în picioare lângă mașină.",

  verdict: {
    cumpara_daca:
      "ai văzut-o pe elevator și tabla e curată, iar sistemul de răcire " +
      "a fost refăcut",
    evita_daca:
      "nu poți ridica mașina, sau e M52 dinainte de martie 1998 fără " +
      "probă de compresie",
  },

  intretinere: { anual_lei: [2500, 4800], la_km: 15000 },

  probleme: [
    {
      ce: "rugină structurală la praguri, puncte de cric și prinderile punții spate",
      cand: "de la vârstă, mai ales unde se pune sare",
      cost_lei: [1500, 9000],
      gravitate: "mare",
      semne:
        "de multe ori NIMIC din exterior - corozia vine dinspre " +
        "interior; se vede doar de dedesubt",
      intreaba: ["pot să o ridic pe elevator înainte să mă decid?"],
      nota:
        "E verificarea numărul unu de pe mașina asta, și nu se poate " +
        "face altfel. Pe elevator, cu o șurubelniță, se ciocănesc " +
        "pragurile, punctele de cric, prinderile brațelor din spate și " +
        "zona bateriei. Rugina structurală înseamnă că mașina nu se mai " +
        "repară economic.",
    },
    {
      ce: "bucșele brațelor din spate se delaminează",
      cand: "peste 150.000 km",
      cost_lei: [400, 1200],
      gravitate: "medie",
      semne: "pocnituri din spate, spate care se simte vag, uzură inegală a cauciucurilor",
      intreaba: [],
    },
    {
      ce: "mecanismul de geam se rupe",
      cand: "de la vârstă",
      cost_lei: [300, 800],
      gravitate: "mica",
      semne: "geamul cade în ușă sau se blochează",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă ce motor are ȘI din ce lună e fabricat",
      cum:
        "M50 are bloc de fontă și n-are problema de Nikasil. M52 are " +
        "bloc de aluminiu, iar exemplarele dinainte de martie 1998 " +
        "trebuie verificate cu o probă de compresie.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Întreabă dacă poți ridica mașina pe elevator",
      cum: "Un refuz e el însuși un răspuns. Rugina nu se vede altfel.",
    },
    {
      faza: "La mașină",
      ce: "Verifică sistemul de răcire, piesă cu piesă",
      cum:
        "Gâtul radiatorului, vasul de expansiune, carcasa de termostat. " +
        "Strânge furtunurile cu mâna: dacă sunt tari și casante, e " +
        "totul de schimbat. Dacă piesele par originale, calculează-le " +
        "în preț.",
    },
    {
      faza: "La mașină",
      ce: "Proba bușonului de ulei",
      cum:
        "Cu motorul pornit, deșurubezi încet bușonul. Trebuie tras " +
        "spre interior. Dacă îl împinge afară, ventilația carterului e " +
        "înfundată.",
    },
    {
      faza: "În probă",
      ce: "Urmărește acul de temperatură în trafic, nu pe drum deschis",
      cum:
        "Sistemele de răcire obosite se dau de gol la ralanti prelungit " +
        "și în ambuteiaj, nu la 100 km/h.",
    },
  ],

  rechemari: [
    {
      ce: "Contactorul de stop se defectează",
      ani: "exemplare 1992-1998",
      gravitate: "importanta",
    },
    {
      ce: "Inelul de contact al airbagului",
      ani: "exemplare 1993-1997",
      gravitate: "critica",
    },
  ],
});

olxmfRegisterModel({
  id: "bmw-x5-e53",
  nume: "BMW X5 E53",
  verificat: false,
  potrivire: { marca: "bmw", model: "x5", ani: [1999, 2007] },

  rezumat:
    "Primul X5 și, mecanic, cel mai simplu din toată familia: arcuri " +
    "normale în loc de pernă pe multe exemplare, mai puține " +
    "calculatoare, motoare cunoscute. Se cumpără cu 4.000-8.700 de " +
    "euro.",

  ce_conteaza:
    "CUTIA ȘI CUTIA DE TRANSFER, nu motorul. Motorul de 3.0 benzină e " +
    "printre cele mai durabile făcute de BMW. Dar cutia automată nu e " +
    "ZF, e GM, și se distruge dacă nu i s-a schimbat uleiul. Iar în " +
    "cutia de transfer există o roată dințată de PLASTIC care se " +
    "mănâncă și aprinde martorul de tracțiune.",

  verdict: {
    cumpara_daca:
      "are dovada schimbului de ulei la cutie și la cutia de transfer, " +
      "și sistemul de răcire refăcut",
    evita_daca:
      "e automată fără niciun istoric de ulei, sau auzi scrâșnit la " +
      "manevre lente cu volanul la capăt",
  },

  intretinere: { anual_lei: [3500, 6500], la_km: 15000 },

  probleme: [
    {
      ce: "roata dințată de plastic din actuatorul cutiei de transfer se mănâncă",
      cand: "peste 150.000 km",
      cost_lei: [700, 6000],
      gravitate: "medie",
      semne:
        "martor de tracțiune integrală, pocnituri sau scrâșnet la " +
        "manevre lente cu volanul la capăt",
      intreaba: ["s-a umblat la cutia de transfer?"],
      nota:
        "VERIFICARE GRATUITĂ: în parcare, la viteză de mers pe jos, " +
        "rotești volanul la capăt și faci un cerc complet, în ambele " +
        "sensuri. Scrâșnetul sau pocniturile se aud imediat. Prinsă " +
        "devreme, se schimbă doar roata dințată; lăsată, se strică " +
        "toată cutia de transfer.",
    },
    {
      ce: "sistemul de răcire, tot din plastic, se sfărâmă",
      cand: "inevitabil la vârsta asta",
      cost_lei: [2000, 6000],
      gravitate: "mare",
      semne: "antigel care scade, vas de expansiune crăpat, temperatură instabilă",
      intreaba: ["s-a refăcut sistemul de răcire?"],
      nota:
        "Pe un motor de șase cilindri, o supraîncălzire costă mult mai " +
        "mult decât prevenirea. Dacă piesele par originale, e o " +
        "cheltuială care urmează sigur.",
    },
    {
      ce: "clapeta DISA din galeria de admisie se rupe",
      cand: "de la vârstă - e din plastic",
      cost_lei: [400, 1400],
      gravitate: "medie",
      semne: "zgomot de zdrăngănit din admisie, putere pierdută la turații mici",
      intreaba: [],
      nota:
        "Dacă se sfărâmă și bucățile ajung în motor, socoteala se " +
        "schimbă complet. E ieftin de prevenit.",
    },
    {
      ce: "consum de curent la staționare, de la module obosite",
      cand: "de la vârstă",
      cost_lei: [300, 1600],
      gravitate: "mica",
      semne: "bateria se descarcă dacă mașina stă câteva zile",
      intreaba: ["ține bateria dacă stă o săptămână?"],
      nota:
        "Întrebare care pare banală, dar pe o mașină de vârsta asta " +
        "spune multe despre starea electricii.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă de uleiul de cutie ȘI de cel de la cutia de transfer",
      cum:
        "Sunt două lucruri diferite, iar oamenii le confundă. Cutia " +
        "automată e GM, nu ZF, și nu iartă lipsa schimbului de ulei.",
    },
    {
      faza: "La mașină",
      ce: "Verifică sistemul de răcire cu lanterna",
      cum:
        "Vas de expansiune crăpat, urme albe în jurul radiatorului, " +
        "furtunuri umflate sau tari.",
    },
    {
      faza: "La mașină",
      ce: "Caută ulei în trei locuri",
      cum:
        "Capacul de culbutori (sus), carcasa filtrului de ulei " +
        "(lateral) și baia de ulei (jos). Puțină transpirație e " +
        "normală la vârsta asta; picurat activ nu.",
    },
    {
      faza: "În probă",
      ce: "Cercuri lente în parcare, cu volanul la capăt",
      cum: "Ăsta e testul de cutie de transfer, și e gratuit.",
    },
    {
      faza: "În probă",
      ce: "Pornire la RECE: ascultă câteva secunde",
      cum:
        "Un zornăit ca de bile într-o cutie de tablă, din față, " +
        "înseamnă garnituri de VANOS. Sub 3 secunde e obișnuit; mai " +
        "mult, nu.",
    },
  ],

  rechemari: [
    { ce: "Airbaguri Takata", ani: "producție 2000-2006", gravitate: "critica" },
    {
      ce: "Ansamblul coloanei de direcție",
      ani: "fabricație septembrie 2000 - ianuarie 2001",
      gravitate: "critica",
    },
    {
      ce: "Modulul airbagului de șofer",
      ani: "exemplare 2002-2006",
      gravitate: "critica",
    },
  ],
});

olxmfRegisterModel({
  id: "bmw-e65",
  nume: "BMW Seria 7 E65/E66",
  verificat: false,
  potrivire: { marca: "bmw", model: "seria 7", ani: [2001, 2008] },

  rezumat:
    "Limuzina-far a BMW din anii 2000, cu primul iDrive și suspensie " +
    "pneumatică spate. Se cumpără azi cu 3.000-6.900 de euro. Dar e " +
    "una dintre cele mai puțin fiabile BMW-uri moderne, iar asta " +
    "trebuie spus direct, nu ocolit.",

  ce_conteaza:
    "PREȚUL DE CUMPĂRARE NU ARE NICIO LEGĂTURĂ CU PREȚUL DE " +
    "ÎNTREȚINERE. O reparație obișnuită aici costă 2.000-5.000 de " +
    "lei, iar una mare poate depăși valoarea mașinii. Dacă bugetul " +
    "tău se termină la cumpărare, asta nu e mașina.",

  verdict: {
    cumpara_daca:
      "e de la finalul producției (2004-2005 sau mai nou), cu istoric " +
      "complet la un service specializat, și poți pune deoparte " +
      "câteva mii de lei pe an",
    evita_daca:
      "e primul val (2001-2003) fără nicio hârtie, sau vezi fum " +
      "albastru după ralanti",
  },

  intretinere: { anual_lei: [5000, 10000], la_km: 15000 },

  probleme: [
    {
      ce: "pernele de suspensie spate pierd",
      cand: "de la vârstă",
      cost_lei: [2500, 7000],
      gravitate: "mare",
      semne: "spatele lăsat dimineața, compresor care merge mult",
      intreaba: ["are suspensie pneumatică spate? s-au schimbat pernele?"],
      nota:
        "E standard pe versiunea lungă și opțiune pe cea normală. " +
        "VERIFICARE GRATUITĂ: vino dimineața și uită-te dacă un colț " +
        "din spate stă mai jos decât celălalt.",
    },
    {
      ce: "mecatronica cutiei ZF 6HP26 cedează",
      cand: "peste 150.000 km, mai ales fără schimb de ulei",
      cost_lei: [4000, 12000],
      gravitate: "mare",
      semne: "schimburi dure, intrare în avarie, ezitare la cuplare",
      intreaba: ["s-a schimbat uleiul de cutie? la câți km?"],
      nota:
        "BMW a vândut-o ca fiind \"pe viață\". Nu e. Un exemplar cu " +
        "schimburi de ulei documentate e o cu totul altă mașină ca risc.",
    },
    {
      ce: "primul iDrive și modulele de electronică se blochează",
      cand: "de la vârstă și de la căldură",
      cost_lei: [1500, 7000],
      gravitate: "medie",
      semne: "ecran care îngheață, repornește singur, sau moare de tot",
      intreaba: [],
      nota:
        "Pe mașina asta aproape tot trece prin iDrive. Probează-l lung, " +
        "nu cinci minute.",
    },
    {
      ce: "consum de curent la staționare",
      cand: "de la module care nu mai adorm",
      cost_lei: [600, 2500],
      gravitate: "medie",
      semne: "bateria moartă dacă mașina stă câteva zile",
      intreaba: ["ține bateria dacă stă o săptămână?"],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Verifică pe VIN rechemarea de servofrână",
      cum:
        "Pe V8 și V12 fabricate din august 2001, uleiul putea ajunge " +
        "în servofrână și reducea asistența la frânare. E siguranță. " +
        "BMW suportă costul rechemărilor indiferent de vârsta mașinii.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Întreabă anul exact",
      cum:
        "Exemplarele de la finalul producției au primit îmbunătățiri " +
        "din mers și sunt vizibil mai cuminți decât primul val din " +
        "2001-2003.",
    },
    {
      faza: "La mașină",
      ce: "Vino dimineața și uită-te la spate",
      cum: "Un colț mai jos decât celălalt = pernă de suspensie care pierde.",
    },
    {
      faza: "La mașină",
      ce: "Uită-te sub mașină după antigel și ulei",
      cum:
        "Antigel = conducta dintre bănci sau garnitura tăvii. Ulei pe " +
        "puntea față = garnitura de sub suportul alternatorului. " +
        "Amândouă sunt clasice și scumpe.",
    },
    {
      faza: "În probă",
      ce: "După drum, lasă mașina la ralanti 3-5 minute, apoi ambalează",
      cum:
        "Fum albastru în spate = semeringuri de supapă. E cea mai " +
        "scumpă reparație a motorului. Proba durează cinci minute și " +
        "nu costă nimic.",
    },
  ],

  rechemari: [
    {
      ce: "Ulei în servofrână - asistență redusă la frânare",
      ani: "V8 și V12 fabricate din august 2001, inclusiv 745i",
      gravitate: "critica",
      nota:
        "Mai multe campanii care circulă pe internet pentru E65 sunt " +
        "americane. Se verifică pe VIN, nu se presupune.",
    },
  ],
});
