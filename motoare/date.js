/* =========================================================
   motoare/date.js - baza de cunoștințe despre motoare
   ---------------------------------------------------------
   PRIMA VARIANTĂ. Toate au "verificat: false": sunt scrise din ce
   știu, nu verificate de nimeni. Trebuie citite și corectate înainte
   să ajungă la utilizatori - un detaliu care sună credibil și e greșit
   e mai rău decât niciun detaliu, fiindcă omul se bazează pe el.

   Costurile sunt estimări pentru România, manoperă inclusă, și variază
   mult între service autorizat și unul de cartier. Sunt acolo ca să dea
   ordinul de mărime ("mii, nu sute"), nu ca deviz.

   Câmpul "intreaba" e cel mai valoros din tot fișierul: aia e diferența
   dintre "motorul ăsta are o problemă cunoscută" și "uite exact ce-i
   spui omului la telefon".

   Potrivire: marca și combustibilul trebuie să dea; capacitatea și
   puterea doar restrâng, fiindcă pagina de căutare OLX nu le oferă.
   ========================================================= */

const VAG = ["volkswagen", "vw", "audi", "skoda", "seat"];

/* ---------------- GRUPUL VAG ---------------- */

olxmfRegisterEngine({
  id: "vag-14-tsi-ea111",
  nume: "VAG 1.4 TSI (EA111)",
  verificat: false,
  potrivire: { marci: VAG, combustibil: "benzina", cc: [1350, 1420], ani: [2006, 2013] },
  modele: ["Golf 5/6", "Octavia 2", "Leon 2", "A3 8P", "Passat B6/B7", "Polo 5", "Ibiza 4"],
  bun:
    "Vine în două variante care se cheamă la fel: CAXA, cu o singură " +
    "turbină, de circa 122 CP, și CAVD, cu turbină ȘI compresor mecanic, " +
    "de circa 160 CP. Ambele sunt EA111 cu injecție directă și LANȚ, deci " +
    "au aceeași grijă principală - dar CAVD are mai multe piese care se " +
    "pot strica, pentru cei 40 de cai în plus.",
  probleme: [
    {
      ce: "lanț de distribuție sărit",
      cand: "de la 60.000 km, oricând după",
      cost_lei: [3000, 5000],
      gravitate: "mare",
      semne: "zăngănit metalic la pornirea la rece, primele 2-3 secunde",
      intreaba: [
        "s-a schimbat lanțul de distribuție? ai factura?",
        "pot să-l pornesc eu, cu motorul complet rece?",
        "ce dată de fabricație are? (de pe stâlpul ușii, nu anul din anunț)",
      ],
      nota:
        "NOIEMBRIE 2011 e linia care desparte totul. VW a recunoscut defectul " +
        "și a scos piese revizuite atunci, plus acțiunea de service 15D8. Un " +
        "exemplar fabricat după și unul fabricat înainte sunt două mașini " +
        "diferite, chiar dacă anunțul zice același an: data reală e pe " +
        "autocolantul de pe stâlpul ușii șoferului, nu în anunț. ATENȚIE " +
        "însă: 15D8 acoperă exemplare SELECTATE pe VIN, de 77 kW - nu orice " +
        "motor de dinainte de noiembrie 2011. Deci întreabă la reprezentanță " +
        "și dacă mașina a fost în campanie, și dacă lucrarea s-a făcut " +
        "efectiv. Fără nicio dovadă de lanț schimbat, pune costul în ofertă.",
    },
    {
      ce: "consum mare de ulei, de la pistoanele de dinainte de februarie 2012",
      cand: "peste 120.000 km",
      cost_lei: [6000, 15000],
      gravitate: "mare",
      semne: "consumă peste 0,5 l ulei la 1.000 km, fum albăstrui",
      intreaba: [
        "cât ulei consumă la 1.000 km?",
        "ce dată de fabricație are? (de pe stâlpul ușii)",
      ],
      nota:
        "A DOUA dată importantă de pe motorul ăsta, și e alta decât cea de " +
        "la lanț: pistoanele au fost revizuite în FEBRUARIE 2012, lanțul în " +
        "noiembrie 2011. Deci un exemplar poate avea lanțul bun și " +
        "pistoanele vechi. Verifică data reală de fabricație, nu anul din " +
        "anunț - un consum mare de ulei aici înseamnă motor desfăcut.",
    },
    {
      ce: "actuatorul de wastegate se gripează",
      cand: "mai ales pe mașini conduse blând, doar în oraș",
      cost_lei: [1500, 5000],
      gravitate: "medie",
      semne: "intrare în avarie, pierdere bruscă de putere",
      intreaba: ["s-a aprins vreodată martorul EPC?"],
    },
    {
      ce: "pompa de apă și carcasa de termostat pierd antigel",
      cand: "peste 80.000 km",
      cost_lei: [1200, 2700],
      gravitate: "medie",
      semne: "antigel care scade fără baltă vizibilă, miros dulceag",
      intreaba: ["s-a schimbat pompa de apă?"],
    },
    {
      ce: "depuneri de calamină pe supapele de admisie",
      cand: "peste 100.000 km",
      cost_lei: [900, 2000],
      gravitate: "mica",
      semne: "pierdere treptată de putere, ralanti neregulat",
      intreaba: [],
    },
    {
      ce: "bobine de aprindere",
      cand: "oricând",
      cost_lei: [350, 900],
      gravitate: "mica",
      semne: "rateuri, mers neregulat, martor de motor",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "vag-12-tsi-ea111",
  nume: "VAG 1.2 TSI (EA111)",
  verificat: false,
  potrivire: { marci: VAG, combustibil: "benzina", cc: [1150, 1230], ani: [2009, 2015] },
  modele: ["Golf 6", "Polo 5", "Octavia 2/3", "Ibiza 4", "A1"],
  probleme: [
    {
      ce: "lanț de distribuție",
      cand: "peste 100.000 km",
      cost_lei: [2500, 4500],
      gravitate: "mare",
      semne: "zăngănit metalic la pornirea la rece, primele 1-30 de secunde",
      intreaba: [
        "s-a schimbat lanțul de distribuție? ai factura?",
        "pot să vin dimineața să-l pornesc eu, complet rece?",
        "ce dată de fabricație are? (de pe stâlpul ușii)",
      ],
      nota:
        "NOIEMBRIE 2011 e linia care desparte totul. VW a recunoscut defectul " +
        "și a scos piese revizuite atunci, plus acțiunea de service 15D8. Un " +
        "exemplar fabricat după și unul fabricat înainte sunt două mașini " +
        "diferite, chiar dacă anunțul zice același an: data reală e pe " +
        "autocolantul de pe stâlpul ușii șoferului, nu în anunț. ATENȚIE " +
        "însă: 15D8 acoperă exemplare SELECTATE pe VIN, de 77 kW - nu orice " +
        "motor de dinainte de noiembrie 2011. Deci întreabă la reprezentanță " +
        "și dacă mașina a fost în campanie, și dacă lucrarea s-a făcut " +
        "efectiv. Fără nicio dovadă de lanț schimbat, pune costul în ofertă.",
    },
    {
      ce: "clapetele din galeria de admisie se gripează",
      cand: "peste 100.000 km",
      cost_lei: [700, 2200],
      gravitate: "medie",
      semne: "pierdere de putere, martor de motor",
      intreaba: [],
      nota: "Cu un tester OBD ieftin, codul P2015 e exact ăsta. Argument bun la negociat.",
    },
    {
      ce: "supapa de ventilație a carterului (PCV)",
      cand: "peste 100.000 km",
      cost_lei: [700, 1800],
      gravitate: "mica",
      semne: "fluierat, consum de ulei, garnituri împinse afară de presiune",
      intreaba: [],
    },
    {
      ce: "bobine și fișe de aprindere",
      cand: "oricând, mai des pe vreme umedă",
      cost_lei: [350, 1000],
      gravitate: "mica",
      semne: "rateuri, mers neregulat",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "vag-tsi-ea888-g12",
  nume: "VAG 1.8 / 2.0 TSI (EA888, gen. 1-2)",
  verificat: false,
  potrivire: { marci: VAG, combustibil: "benzina", cc: [1750, 2010], ani: [2007, 2014] },
  modele: ["Golf 6 GTI", "Passat B7", "A4 B8", "A5", "Octavia 2 RS", "Tiguan 1"],
  probleme: [
    {
      ce: "consum mare de ulei (segmenți)",
      cand: "peste 100.000 km",
      cost_lei: [6000, 12000],
      gravitate: "mare",
      semne: "un litru de ulei la 1.000-2.000 km",
      intreaba: [
        "cât ulei consumă la 1.000 km?",
        "s-au schimbat segmenții? ai factura?",
      ],
    },
    {
      ce: "întinzătorul de lanț poate lăsa lanțul să SARĂ la pornire",
      cand: "60.000-150.000 km",
      cost_lei: [4500, 11000],
      gravitate: "mare",
      semne: "zgomot scurt și metalic la pornire, mai ales la rece",
      intreaba: [
        "s-a schimbat întinzătorul de lanț cu versiunea revizuită?",
        "pot să-l pornesc eu, cu motorul complet rece?",
      ],
      nota:
        "Nu e doar un zgomot: întinzătorul defect poate lăsa lanțul să " +
        "sară peste dinți chiar la pornire, iar atunci supapele lovesc " +
        "pistoanele. Există o versiune revizuită - întreabă explicit dacă " +
        "s-a montat, nu doar dacă s-a umblat la lanț.",
    },
    {
      ce: "supapa de descărcare (diverter) cu membrană de cauciuc se rupe",
      cand: "oricând",
      cost_lei: [300, 900],
      gravitate: "mica",
      semne: "pierdere de presiune și de putere, martor EPC aprins",
      intreaba: [],
      nota: "Piesă ieftină, cu variantă revizuită. Se schimbă preventiv, nu se așteaptă.",
    },
    {
      ce: "pompa de apă și carcasa de termostat, din plastic",
      cand: "de obicei între 80.000 și 120.000 km",
      cost_lei: [1800, 3500],
      gravitate: "medie",
      semne: "pierdere de antigel, avertisment de temperatură",
      intreaba: ["s-a schimbat pompa de apă?"],
    },
    {
      ce: "depuneri de calamină pe supapele de admisie",
      cand: "peste 100.000 km",
      cost_lei: [1200, 2200],
      gravitate: "medie",
      semne: "rateuri, ralanti neregulat, pierdere de putere",
      intreaba: ["s-a făcut vreodată curățare la admisie?"],
    },
    {
      ce: "bobine de aprindere",
      cand: "oricând",
      cost_lei: [350, 1200],
      gravitate: "mica",
      semne: "rateuri, mers neregulat",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "vag-tdi-ea189",
  nume: "VAG 1.6 / 2.0 TDI (EA189) - motoarele din Dieselgate",
  verificat: false,
  potrivire: { marci: VAG, combustibil: "diesel", cc: [1550, 2010], ani: [2009, 2015] },
  modele: ["Golf 6", "Passat B7", "Octavia 2", "Leon 2", "A3 8P", "A4 B8", "Tiguan 1"],
  probleme: [
    {
      ce: "probleme după actualizarea software de la Dieselgate",
      cand: "după rechemarea în service",
      cost_lei: [1500, 6000],
      gravitate: "medie",
      semne: "EGR și filtrul de particule se înfundă mai des decât înainte",
      intreaba: [
        "s-a făcut actualizarea de la rechemare? (contează, mașina se comportă diferit după)",
        "la 1.6: s-a montat și piesa din galeria de admisie, nu doar software?",
        "s-a schimbat vreodată valva EGR sau filtrul de particule?",
      ],
      nota:
        "ATENȚIE la două lucruri pe care mulți le înțeleg greșit. " +
        "PRIMUL: la motoarele de 1.6, reparația NU a fost doar software. " +
        "S-a montat și o piesă fizică în galeria de admisie, un " +
        "transformator de flux. Deci întreabă ce s-a făcut efectiv, nu " +
        "doar dacă s-a făcut. " +
        "AL DOILEA: acoperirea oferită după lucrare nu e o garanție " +
        "generală. E o măsură condiționată, limitată la 250.000 km și la " +
        "unsprezece componente anume - deci citește condițiile înainte să " +
        "te bazezi pe ea.",
    },
    {
      ce: "filtru de particule înfundat",
      cand: "peste 150.000 km, mai ales dacă a mers doar prin oraș",
      cost_lei: [3000, 6000],
      gravitate: "medie",
      semne: "regenerări dese, martor aprins, consum crescut",
      intreaba: ["mașina a mers mai mult în oraș sau pe drum lung?"],
    },
  ],
});

olxmfRegisterEngine({
  id: "vag-20-tdi-pd",
  nume: "VAG 2.0 TDI pompe-duze (PD)",
  verificat: false,
  potrivire: { marci: VAG, combustibil: "diesel", cc: [1950, 2010], ani: [2003, 2009] },
  modele: ["Golf 5", "Passat B6", "Octavia 2", "A3 8P", "A4 B7", "Leon 2"],
  probleme: [
    {
      ce: "pompe-duze (injectoare)",
      cand: "peste 200.000 km",
      cost_lei: [2500, 7000],
      gravitate: "mare",
      semne: "pornire grea la rece, mers neregulat, fum",
      intreaba: ["s-au schimbat pompele-duze? ai factura?"],
    },
    {
      ce: "arbore de echilibrare cu pompa de ulei",
      cand: "peste 150.000 km, pe variantele cu arbori de echilibrare",
      cost_lei: [4000, 9000],
      gravitate: "mare",
      semne: "presiune scăzută de ulei; când cedează, distruge motorul",
      intreaba: ["s-a intervenit la pompa de ulei / arborele de echilibrare?"],
      nota:
        "ATENȚIE unde se aplică: arborii de echilibrare sunt pe A4 B7 și " +
        "pe alte mașini cu motorul montat longitudinal. A3 8P și Golf 5 NU " +
        "au piesa asta, deci nici riscul. Același motor, două niveluri de " +
        "grijă, în funcție de mașina în care stă.",
    },
    {
      ce: "chiulasă POROASĂ pe codul de motor BKD, reviziile A și B",
      cand: "oricând; mai ales exemplarele 2003-2005",
      cost_lei: [4500, 9000],
      gravitate: "mare",
      semne:
        "fum ALB dulceag la ralanti, mai ales la repornirea cu motorul " +
        "cald; antigel care scade fără nicio pată pe jos",
      intreaba: [
        "ce cod de motor are și ce revizie e chiulasa?",
        "a scăzut vreodată antigelul fără să vezi unde pierde?",
      ],
      nota:
        "Cea mai concretă verificare de pe motorul ăsta, și e gratuită: " +
        "revizia e ȘTANȚATĂ pe chiulasă, după codul piesei 03G 103 308, " +
        "urmat de o literă. " +
        "UNDE O CAUȚI: pe partea DREAPTĂ a chiulasei, SUB conductele " +
        "metalice de combustibil - și e scrisă cu susul în jos, de aia " +
        "o ratează lumea. Lanterna de pe telefon ajunge. " +
        "CE ÎNSEAMNĂ: A (2003 - mijlocul lui 2005) - aproape toate " +
        "crapă până la urmă. B (mijlocul lui 2005 - mijlocul lui 2006) - " +
        "doar câteva. C și mai departe (din mijlocul lui 2006) - nu s-a " +
        "raportat niciuna. " +
        "(verificat pe surse independente, septembrie 2026) " +
        "Antigelul trece prin porii turnării direct în cilindri - de aia " +
        "fumul e alb și dulceag, iar nivelul scade fără să vezi vreo " +
        "scurgere pe jos.",
    },
    {
      ce: "pompa tandem pierde pe garnitura interioară",
      cand: "peste 150.000 km",
      cost_lei: [1200, 2800],
      gravitate: "medie",
      semne:
        "nivelul de ulei URCĂ peste maxim și uleiul miroase a motorină; " +
        "sau frâna devine tare, dacă pierde vacuum",
      intreaba: [],
      nota:
        "Scoate joja și miroase-o. Motorina în ulei subțiază uleiul și " +
        "distruge lagărele - e o verificare de zece secunde care poate " +
        "salva motorul.",
    },
    {
      ce: "volantă bimasă obosită",
      cand: "peste 150.000 km",
      cost_lei: [2800, 5000],
      gravitate: "medie",
      semne: "zornăit la ralanti care dispare când apeși ambreiajul; vibrații la plecarea din loc",
      intreaba: ["s-a schimbat ambreiajul și volanta?"],
    },
  ],
});

/* ---------------- BMW ---------------- */

olxmfRegisterEngine({
  id: "bmw-n47",
  nume: "BMW N47 2.0d",
  verificat: false,
  // Până în MARTIE 2015, nu până la facelift. Schimbarea pe B47 nu coincide
  // cu LCI-ul (care a început în iulie 2015), deci există exemplare
  // pre-facelift care au deja B47 și invers. O regulă pe an le clasifică
  // greșit - de aia anii se suprapun cu B47 și arătăm ambele variante.
  // ATENȚIE la capacitate: N47 nu e doar 2.0. Există și N47D16 de 1.6 litri,
  // pus în 116d EfficientDynamics din martie 2012. Cu intervalul limitat la
  // 2.0 litri, un 116d de 1.6 diesel nu primea NICIO avertizare - exact la
  // motorul cu cea mai scumpă defecțiune obișnuită de pe piață.
  potrivire: { marci: ["bmw"], combustibil: "diesel", cc: [1550, 2010], ani: [2007, 2015] },
  modele: ["Seria 1 E87/F20", "Seria 3 E90/F30", "Seria 5 E60/F10", "X1 E84", "X3 F25"],
  probleme: [
    {
      ce: "lanț de distribuție",
      unde: "în SPATELE motorului, lângă volantă",
      cand: "100.000-200.000 km",
      cost_lei: [4000, 7000],
      gravitate: "mare",
      semne:
        "zăngănit metalic la pornirea la rece, mai mult de câteva secunde, " +
        "dinspre spatele motorului",
      intreaba: [
        "s-a schimbat lanțul de distribuție? ai factura?",
        "face vreun zgomot la pornire dimineața?",
        "pot să vin dimineața, să-l pornesc eu cu motorul rece?",
        "la câți km s-a schimbat uleiul? caut unul făcut la ~10.000 km, nu la intervalul din carte",
      ],
      nota:
        "Cea mai scumpă reparație obișnuită de pe piață: se scoate motorul ca " +
        "să se ajungă la lanț. Un N47 la preț bun nu e chilipir dacă lanțul " +
        "n-a fost făcut - e reparația care te așteaptă. " +
        "IANUARIE 2009: atunci s-au schimbat piesele. Exemplarele de " +
        "dinainte sunt cele mai afectate. Dar lucrarea rămâne prevăzută și " +
        "pe N47T-urile de mai târziu, deci 2009 nu e o linie care te scapă " +
        "de grijă - doar una care scade riscul. " +
        "NU te lua după un an sau o lună ca să afli ce motor e. Varianta de " +
        "177 CP a intrat în vânzare în SEPTEMBRIE 2007, iar din primăvara " +
        "lui 2010 au coexistat 184 CP pe versiunea normală și 163 CP pe " +
        "EfficientDynamics. Nici faceliftul nu ajută. Citește codul de pe " +
        "bloc sau cere-i BMW-ului să-l confirme după seria de șasiu.",
    },
    {
      ce: "clapete de turbulență (swirl flaps) se sfărâmă",
      cand: "peste 150.000 km",
      cost_lei: [500, 3000],
      gravitate: "mare",
      semne: "niciunul până se rup; bucățile ajung în motor și fac pagubă mare",
      intreaba: ["s-au scos sau înlocuit clapetele din galeria de admisie?"],
    },
    {
      ce: "actuatorul turbinei cu geometrie variabilă se gripează",
      cand: "peste 150.000 km, mai des pe mașini de oraș",
      cost_lei: [1200, 5000],
      gravitate: "medie",
      semne: "intrare în avarie, pierdere de putere",
      intreaba: ["a intrat vreodată în avarie?"],
    },
    {
      ce: "pompa de înaltă presiune",
      cand: "oricând",
      cost_lei: [2500, 7000],
      gravitate: "mare",
      semne: "pornire grea, pierdere de putere",
      intreaba: ["s-a schimbat pompa de înaltă presiune?"],
      nota:
        "Când cedează, poate contamina cu așchii tot circuitul de " +
        "combustibil - și atunci nu se schimbă doar pompa, ci și " +
        "injectoarele și conductele. De aia intervalul de cost e larg.",
    },
    {
      ce: "supapa de ventilație a carterului (CCV) se înfundă",
      cand: "peste 120.000 km",
      cost_lei: [500, 1400],
      gravitate: "medie",
      semne: "scurgeri de ulei, presiune în carter",
      intreaba: [],
      nota: "Nefăcută la timp, presiunea împinge uleiul prin garnituri și poate strica turbina.",
    },
    {
      ce: "garnituri de capac culbutori și de carcasă a filtrului de ulei",
      cand: "peste 120.000 km",
      cost_lei: [1200, 3000],
      gravitate: "mica",
      semne: "miros de ars, ulei prelins pe galeria de evacuare",
      intreaba: [],
    },
    {
      ce: "modulul de bujii incandescente",
      cand: "oricând",
      cost_lei: [500, 1300],
      gravitate: "mica",
      semne: "pornire grea pe frig, probleme la regenerarea filtrului de particule",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "bmw-b47",
  nume: "BMW B47 2.0d",
  verificat: false,
  // Din 2014-2015, în funcție de model. Se suprapune intenționat cu N47.
  potrivire: { marci: ["bmw"], combustibil: "diesel", cc: [1950, 2010], ani: [2014, 2022] },
  modele: ["Seria 1 F20/F40", "Seria 2", "Seria 3 F30/G20", "Seria 5 F10/G30", "X1", "X3"],
  bun:
    "Succesorul lui N47 și motivul principal pentru care merită să cauți un " +
    "exemplar mai nou: lanțul și admisia au fost reproiectate, iar problema " +
    "de lanț a lui N47 NU s-a repetat. Blocul e solid; ce costă la el e " +
    "sistemul de emisii din jurul lui. " +
    "Despre lanț, ca să fie limpede: NU a fost mutat în fața motorului. A " +
    "rămas pe partea ambreiajului, la capătul dinspre cutie, exact ca la " +
    "N47 - ce s-a schimbat sunt piesele, nu poziția. Deci dacă vreodată e " +
    "de făcut, tot se scoate cutia. Vestea bună e că, spre deosebire de " +
    "N47, cedarea pur și simplu nu s-a repetat.",
  probleme: [
    {
      ce: "răcitorul EGR crapă intern - RECHEMARE, risc de incendiu",
      cand: "oricând; rechemarea s-a extins de mai multe ori între 2018 și 2024",
      cost_lei: [0, 4000],
      gravitate: "mare",
      semne: "pierdere de antigel fără pată vizibilă",
      intreaba: [
        "s-a făcut rechemarea de răcitor EGR? în câte runde a fost inclusă mașina?",
      ],
      nota:
        "Cea mai importantă verificare de pe orice B47. Se repară GRATUIT, " +
        "și există o garanție extinsă de 15 ANI de la prima înmatriculare " +
        "special pentru piesa asta - deci chiar și o mașină veche mai poate " +
        "fi acoperită. Rechemarea s-a reluat cu piese actualizate, deci o " +
        "mașină rezolvată într-o rundă veche poate avea nevoie din nou. " +
        "Întreabă în CÂTE runde a fost inclusă, nu doar dacă s-a făcut.",
    },
    {
      ce: "electromotorul se poate supraîncălzi - DOUĂ rechemări diferite",
      cand: "pe ferestre de producție specifice, se verifică pe VIN",
      cost_lei: [0, 0],
      gravitate: "mare",
      semne: "niciunul; e risc de incendiu, nu defect de funcționare",
      intreaba: ["s-au verificat rechemările de electromotor? sunt două, nu una"],
      nota:
        "Sunt DOUĂ acțiuni separate, iar o mașină poate intra sub una, sub " +
        "alta, sub amândouă sau sub niciuna: una pentru pătrundere de apă și " +
        "coroziune, alta pentru uzura contactului magnetic din releu. Ambele " +
        "sunt din 2025-2026, deci foarte recente - multe mașini n-au fost " +
        "încă duse. Se înlocuiește gratuit.",
    },
    {
      ce: "filtrul de particule se înfundă la drumuri scurte",
      cand: "dacă mașina face numai oraș",
      cost_lei: [800, 6000],
      gravitate: "mare",
      semne: "martor aprins, intrare în avarie; nivel de ulei PESTE maxim pe jojă",
      intreaba: ["mașina face drum lung sau numai oraș?"],
      nota:
        "Verifică joja: un nivel de ulei peste maxim înseamnă motorină " +
        "ajunsă în ulei, de la regenerări nereușite. Miros de motorină pe " +
        "jojă e semnal serios, nu o scăpare de la schimbul de ulei.",
    },
    {
      ce: "sistemul AdBlue: senzori de NOx, pompă, modul de dozare",
      cand: "oricând",
      cost_lei: [1400, 5500],
      gravitate: "medie",
      semne:
        "avertismente de AdBlue, apoi o numărătoare inversă după care mașina " +
        "pur și simplu nu mai pornește",
      intreaba: ["ai avut vreodată erori de AdBlue?"],
    },
    {
      ce: "pompa de apă și carcasa de termostat",
      cand: "de obicei între 80.000 și 120.000 km",
      cost_lei: [1800, 3500],
      gravitate: "medie",
      semne: "pierdere de antigel, temperatură instabilă",
      intreaba: ["s-a schimbat pompa de apă?"],
    },
    {
      ce: "actuatorul de turbină se gripează de la calamină",
      cand: "peste 120.000 km",
      cost_lei: [1400, 7000],
      gravitate: "medie",
      semne: "pierdere de presiune, intrare în avarie",
      intreaba: ["a intrat vreodată în avarie?"],
    },
    {
      ce: "garnitura carcasei filtrului de ulei",
      cand: "peste 100.000 km",
      cost_lei: [1000, 2200],
      gravitate: "mica",
      semne: "ulei prelins în jurul carcasei filtrului",
      intreaba: [],
    },
    {
      ce: "întinzător de lanț (serie revizuită ulterior)",
      cand: "oricând, pe exemplarele cu întinzătorul vechi",
      cost_lei: [3000, 7000],
      gravitate: "medie",
      semne: "zgomot la pornirea la rece",
      intreaba: ["face zgomot la pornire dimineața?"],
      nota:
        "Riscul e mult mai mic decât la N47, dar nu e zero: producătorul a " +
        "scos un întinzător revizuit. Un zăngănit la rece pe un B47 tot merită " +
        "verificat, nu ignorat.",
    },
  ],
});

/* Comun ambelor motoare 2.0d de la BMW */
olxmfRegisterEngine({
  id: "bmw-20d-egr",
  nume: "BMW 2.0d - răcitor EGR (rechemare cu risc de incendiu)",
  verificat: false,
  // Din AUGUST 2010, nu din 2011 - si pe perioade diferite de la un model
  // la altul. Cu intervalul pornit din 2011 pierdeam exact primele masini.
  potrivire: { marci: ["bmw"], combustibil: "diesel", cc: [1550, 2010], ani: [2010, 2018] },
  modele: ["Seria 1", "Seria 3", "Seria 5", "X1", "X3"],
  probleme: [
    {
      ce: "răcitorul EGR crapă - rechemare pentru RISC DE INCENDIU",
      cand: "oricând",
      cost_lei: [0, 4000],
      gravitate: "mare",
      semne: "pierdere de antigel fără pată vizibilă",
      intreaba: [
        "s-a făcut rechemarea pentru răcitorul EGR? cere-mi confirmarea de la BMW",
      ],
      nota:
        "Se face gratuit în rechemare, DAR se aplică după seria de șasiu, nu " +
        "la toate mașinile. Nu cumpăra fără confirmare de la BMW că s-a făcut. " +
        "Rechemarea a fost extinsă de mai multe ori din 2018 încoace.",
    },
    {
      ce: "filtru de particule înfundat",
      cand: "peste 150.000 km pe traseu urban scurt",
      cost_lei: [1200, 5000],
      gravitate: "medie",
      semne: "regenerări dese, martor aprins, consum crescut",
      intreaba: ["mașina a mers mai mult prin oraș sau pe autostradă?"],
    },
    {
      ce: "valva EGR se încarcă cu calamină",
      cand: "peste 120.000 km",
      cost_lei: [800, 2200],
      gravitate: "mica",
      semne: "ralanti neregulat, putere redusă",
      intreaba: [],
    },
  ],
});

/* ---------------- FORD / PSA ---------------- */

olxmfRegisterEngine({
  id: "psa-16-diesel",
  nume: "1.6 diesel PSA (Ford TDCi / Peugeot-Citroën HDi)",
  verificat: false,
  potrivire: {
    marci: ["ford", "peugeot", "citroen", "volvo", "mini"],
    combustibil: "diesel",
    cc: [1550, 1620],
    ani: [2004, 2016],
  },
  modele: ["Focus 2/3", "Fiesta", "C-Max", "308", "3008", "C4", "V40", "Mini Cooper D"],
  probleme: [
    {
      ce: "conducta de ulei către turbină se înfundă",
      cand: "peste 120.000 km, mai ales fără schimburi de ulei la timp",
      cost_lei: [3000, 5000],
      gravitate: "mare",
      semne: "pierdere de putere, fum, zgomot de turbină",
      intreaba: [
        "s-a schimbat turbina sau conducta de ulei de la turbină?",
        "la câți km se face schimbul de ulei?",
        "ai istoricul de service?",
      ],
      nota:
        "Se repară ieftin dacă se prinde la timp (curățat conducta), " +
        "scump dacă a murit turbina. Istoricul de ulei e tot ce contează aici.",
    },
    {
      ce: "filtru de particule",
      cand: "peste 150.000 km pe traseu urban",
      cost_lei: [2500, 5000],
      gravitate: "medie",
      semne: "martor aprins, regenerări dese",
      intreaba: ["a mers mai mult prin oraș?"],
    },
  ],
});

/* ---------------- RENAULT / DACIA ---------------- */

olxmfRegisterEngine({
  id: "renault-15-dci",
  nume: "Renault / Dacia 1.5 dCi",
  verificat: false,
  potrivire: {
    marci: ["renault", "dacia", "nissan"],
    combustibil: "diesel",
    cc: [1450, 1520],
    // Se oprește în 2017: de la 2018 preia renault-15-bluedci, care are
    // AdBlue și defectele lui. Altfel un Duster 2019 primea două seturi de
    // avertizări suprapuse.
    ani: [2001, 2017],
  },
  modele: ["Logan", "Logan MCV", "Sandero", "Duster", "Clio", "Megane", "Captur", "Qashqai", "Kangoo"],
  bun:
    "Peste 10 milioane de bucăți produse, în toată gama Renault-Nissan-Dacia. " +
    "Mecanic e dovedit și trece lejer de 250.000 km dacă i se schimbă uleiul " +
    "la timp. Aproape toate defectele de mai jos vin din întreținere sărită " +
    "sau din drumuri numai scurte, nu din construcție.",
  probleme: [
    {
      ce: "CUREA de distribuție, nu lanț - la 90.000 km sau 5 ani",
      cand: "la fiecare 90.000 km sau 5 ani, care vine prima",
      cost_lei: [1200, 2500],
      gravitate: "mare",
      semne: "niciunul. Nu dă absolut niciun semn dinainte",
      intreaba: [
        "când s-a schimbat cureaua de distribuție și pompa de apă? ai factura?",
      ],
      nota:
        "Cel mai important lucru de pe pagina asta. Multă lume presupune că " +
        "un diesel modern are lanț pe viață - K9K NU are. Și e motor cu " +
        "interferență: dacă sare cureaua, pistoanele lovesc supapele și " +
        "reparația costă de câteva ori mai mult decât cureaua. Fără factură, " +
        "pune costul în ofertă și schimb-o imediat.",
    },
    {
      ce: "injectoare (Delphi, sensibile la calitatea motorinei)",
      cand: "între 150.000 și 200.000 km",
      cost_lei: [1500, 5000],
      gravitate: "medie",
      semne: "pornire grea, bătaie la rece, mers neregulat la ralanti, consum crescut",
      intreaba: ["s-au schimbat injectoarele? ai factura?", "de unde alimentezi de obicei?"],
    },
    {
      ce: "turbină, de la conducta de ulei înfundată",
      cand: "între 120.000 și 180.000 km",
      cost_lei: [2500, 6000],
      gravitate: "mare",
      semne: "fum albastru, pierdere de putere, fluierat",
      intreaba: ["s-a schimbat turbina? s-a curățat conducta de ulei?"],
      nota:
        "Cauza nu e turbina, ci conducta de ulei care o hrănește. Cine " +
        "schimbă turbina fără să curețe conducta o strică pe a doua la fel.",
    },
    {
      ce: "valva EGR și calamină în galeria de admisie",
      cand: "peste 120.000 km, mai ales pe mașini de oraș",
      cost_lei: [400, 1800],
      gravitate: "medie",
      semne: "ralanti neregulat, fum, mesaj de anti-poluare",
      intreaba: ["s-a curățat sau schimbat EGR-ul?"],
    },
    {
      ce: "clapetele de turbulență din galerie se gripează sau se rup",
      cand: "peste 120.000 km",
      cost_lei: [500, 2200],
      gravitate: "medie",
      semne: "pierdere de putere, martor de motor",
      intreaba: [],
      nota:
        "Dacă ai un tester OBD ieftin, codurile P2004 și P2005 sunt exact " +
        "astea, iar P0401 e EGR-ul. Sunt printre cele mai frecvente coduri " +
        "de pe motorul ăsta și sunt argument bun la negociat.",
    },
    {
      ce: "filtrul de particule se înfundă (pe variantele care îl au)",
      cand: "de la Euro 5 încolo, dacă mașina face numai oraș",
      cost_lei: [1200, 4000],
      gravitate: "medie",
      semne: "martor de particule, intrare în avarie",
      intreaba: ["mașina face drumuri scurte sau drum lung?"],
    },
    {
      ce: "alternator și baterie cu viață scurtă",
      cand: "oricând, mai ales pe mașini de drumuri scurte",
      cost_lei: [500, 1600],
      gravitate: "mica",
      semne: "baterie care se descarcă, martor de încărcare",
      intreaba: [],
    },
  ],
});

/* ---------------- MERCEDES ---------------- */

olxmfRegisterEngine({
  id: "mb-om651",
  nume: "Mercedes OM651 2.1 CDI",
  verificat: false,
  potrivire: {
    marci: ["mercedes", "mercedesbenz"],
    combustibil: "diesel",
    cc: [2100, 2200],
    // Pe autoturisme s-a oprit prin 2016, dar pe Vito si Sprinter a mers
    // pana spre 2019 - un Vito 114 CDI din 2018 ramanea fara motorul lui.
    ani: [2008, 2019],
  },
  modele: ["C W204/W205", "E W212", "GLK", "GLA", "Sprinter", "Vito"],
  probleme: [
    {
      ce: "injectoare (mai ales pe primele serii)",
      cand: "peste 150.000 km",
      cost_lei: [4000, 8000],
      gravitate: "mare",
      semne: "pornire grea, zgomot de diesel accentuat, mers neregulat",
      intreaba: ["s-au schimbat injectoarele? ai facturi?"],
    },
    {
      ce: "lanț de distribuție pe primele serii",
      cand: "sub 150.000 km pe exemplarele afectate",
      cost_lei: [4000, 7000],
      gravitate: "medie",
      semne: "zgomot la pornire la rece",
      intreaba: ["s-a intervenit la lanțul de distribuție?"],
    },
  ],
});

/* ---------------- VAG, generația nouă ---------------- */

olxmfRegisterEngine({
  id: "vag-tsi-ea211",
  nume: "VAG 1.0 / 1.2 / 1.4 TSI (EA211)",
  verificat: false,
  potrivire: { marci: VAG, combustibil: "benzina", cc: [950, 1420], ani: [2012, 2024] },
  modele: [
    "Golf 7", "Golf 8", "Leon Mk3", "Octavia 3", "A3 8V",
    "Polo 6", "Ibiza 5", "Fabia 3", "T-Cross", "Scala",
  ],
  bun:
    "Generația care a rezolvat problema de lanț a lui EA111: EA211 trece " +
    "pe CUREA, iar VW nu-i dă niciun interval fix de schimbare - prima " +
    "inspecție e prevăzută abia la 240.000 km, apoi din 30.000 în 30.000 " +
    "km. Dacă alegi între un 1.4 TSI de 2011 și unul de 2014, diferența " +
    "asta e mai importantă decât kilometrajul.",
  probleme: [
    {
      ce: "actuator de wastegate gripat la turbo",
      cand: "mai ales pe mașinile care au mers doar distanțe scurte",
      cost_lei: [800, 2500],
      gravitate: "medie",
      semne: "martor EPC, intrare în avarie, putere care pică brusc",
      intreaba: ["s-a aprins vreodată martorul EPC?"],
      nota:
        "Cel mai frecvent defect al familiei. Se gripează de la calamină, " +
        "deci o mașină care a făcut și drum lung e într-o formă mai bună " +
        "decât una de oraș cu jumătate din kilometri.",
    },
    {
      ce: "șuruburile de la roata de distribuție a axei cu came se slăbesc",
      cand: "fabricație decembrie 2013 - martie 2015",
      cost_lei: [2000, 7000],
      gravitate: "mare",
      semne: "de cele mai multe ori niciunul, până sare cureaua",
      intreaba: [
        "s-a făcut campania 15H2? verifică la reprezentanță cu seria de șasiu",
      ],
      nota:
        "E cea mai serioasă de pe motorul ăsta, tocmai fiindcă nu dă semne: " +
        "dacă se slăbesc, cureaua sare și motorul se distruge. Există " +
        "campania 15H2 pentru fereastra decembrie 2013 - martie 2015. Un " +
        "telefon la reprezentanță cu VIN-ul îți spune dacă se aplică și " +
        "dacă s-a făcut. Merită făcut ÎNAINTE să te duci la mașină.",
    },
    {
      ce: "carcasa de termostat și pompa de apă, din plastic, pierd antigel",
      cand: "peste 80.000 km",
      cost_lei: [1500, 3500],
      gravitate: "medie",
      semne:
        "antigel care scade încet, fără baltă; miros dulceag în " +
        "compartimentul motor; urme în dreapta motorului",
      intreaba: ["s-a schimbat pompa de apă sau carcasa de termostat?"],
    },
    {
      ce: "depuneri de calamină pe supapele de admisie",
      cand: "peste 80.000 km",
      cost_lei: [600, 1200],
      gravitate: "mica",
      semne: "ralanti neregulat, pornire mai grea, pierdere ușoară de putere",
      intreaba: ["s-a făcut vreodată curățare la admisie?"],
      nota: "Inerent injecției directe: benzina nu mai spală supapele. Se curăță, nu se repară.",
    },
    {
      ce: "supapa de ventilație a carterului (PCV) se rupe",
      cand: "peste 100.000 km",
      cost_lei: [700, 1800],
      gravitate: "mica",
      semne: "fluierat din compartimentul motor, consum de ulei, martor de motor",
      intreaba: [],
    },
    {
      ce: "bobine de aprindere",
      cand: "oricând",
      cost_lei: [350, 900],
      gravitate: "mica",
      semne: "rateuri, mers neregulat, martor de motor",
      intreaba: [],
    },
  ],
});

/* ---------------- Cutii ----------------
   Nu sunt motoare, dar strică la fel de scump și apar în titluri
   ("DSG", "DSG7", "automat"), deci le putem prinde. */

olxmfRegisterEngine({
  id: "vag-dq200",
  nume: "Cutie DSG 7 trepte, ambreiaj uscat (DQ200)",
  verificat: false,
  potrivire: { marci: VAG, cutie: "dsg", cc: [900, 1700], ani: [2008, 2021] },
  modele: ["Golf 6/7", "Leon Mk2/Mk3", "Octavia 2/3", "A3", "Polo", "Ibiza"],
  probleme: [
    {
      ce: "mecatronica cutiei DSG",
      cand: "oricând peste 80.000 km",
      cost_lei: [1000, 4000],
      gravitate: "mare",
      semne:
        "smucituri la treptele 1-2, ezitare la pornirea din loc, " +
        "uneori martor de cutie aprins",
      intreaba: [
        "s-a schimbat mecatronica? ai factura?",
        "s-a făcut schimbul de ulei la cutie? (la ~60.000 km)",
        "pot să conduc prin trafic, cu opriri dese?",
      ],
      nota:
        "Cea mai frecventă reclamație la mașinile VAG mici cu automată. " +
        "Aceeași mașină cu cutie manuală e considerabil mai liniștită. " +
        "În 2013 a existat și o acțiune de service (34F6) prin care s-a " +
        "schimbat uleiul de cutie și software-ul, fiindcă depunerile " +
        "conductoare puteau produce un scurtcircuit - merită întrebat dacă " +
        "s-a făcut, pe exemplarele care se calificau.",
    },
  ],
});
