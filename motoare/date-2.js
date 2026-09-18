/* =========================================================
   motoare/date-2.js - al doilea lot
   ---------------------------------------------------------
   Aceleași reguli ca în date.js: costuri pentru România, manoperă
   inclusă, "verificat: false" până se uită un om peste ele.

   Lotul ăsta are intenționat și motoare BUNE, nu doar rele. Dacă
   fiecare anunț primește avertizare roșie, omul le ignoră pe toate
   după o săptămână - verdele face roșul credibil. Și e corect: cineva
   care vede 280.000 km pe un 1.9 TDI se sperie degeaba, ăla e un motor
   făcut să-i ducă.
   ========================================================= */

/* ---------------- Motoarele bune ---------------- */

olxmfRegisterEngine({
  id: "vag-19-tdi-pd",
  nume: "VAG 1.9 TDI pompe-duze",
  verificat: false,
  potrivire: { marci: VAG, combustibil: "diesel", cc: [1850, 1930], ani: [1998, 2010] },
  modele: ["Golf 4/5", "Passat B5/B6", "Octavia 1/2", "A3 8L/8P", "Leon 1/2", "Fabia"],
  bun:
    "Unul dintre cele mai rezistente diesel-uri făcute vreodată. Majoritatea " +
    "n-au filtru de particule, deci nu au nici problemele lui. Peste 300.000 km " +
    "e normal, nu alarmant: la motorul ăsta contează istoricul de întreținere " +
    "mult mai mult decât cifra de pe bord.",
  probleme: [
    {
      ce: "geometria variabilă a turbinei se gripează",
      cand: "peste 200.000 km, mai ales pe mașini de oraș",
      cost_lei: [1200, 3000],
      gravitate: "medie",
      semne: "pierdere de putere la accelerare, intrare în avarie, fum negru",
      intreaba: ["s-a curățat sau schimbat turbina?"],
    },
    {
      ce: "curea de distribuție",
      cand: "la fiecare ~120.000 km; dacă sare, îndoaie supapele",
      cost_lei: [900, 1800],
      gravitate: "medie",
      semne: "nu dă niciun semn dinainte, de asta contează doar factura",
      intreaba: ["când s-a schimbat cureaua de distribuție? ai factura?"],
    },
  ],
});

olxmfRegisterEngine({
  id: "bmw-m57",
  nume: "BMW M57 3.0d",
  verificat: false,
  potrivire: { marci: ["bmw"], combustibil: "diesel", cc: [2900, 3010], ani: [1998, 2011] },
  modele: ["Seria 3 E46/E90", "Seria 5 E39/E60", "Seria 7 E65", "X5 E53/E70", "X3 E83"],
  bun:
    "Are o reputație foarte bună, e considerat printre cele mai solide " +
    "diesel-uri BMW. Spre deosebire de N47, lanțul de distribuție e " +
    "dimensionat pentru viața motorului. 300.000+ km cu întreținere corectă " +
    "e obișnuit, nu excepție.",
  probleme: [
    {
      ce: "clapete de turbulență în galeria de admisie",
      cand: "peste 150.000 km, pe variantele care le au",
      cost_lei: [1500, 4000],
      gravitate: "medie",
      semne: "niciunul dinainte; dacă o bucată e înghițită, paguba e totală",
      intreaba: ["s-au blindat sau scos clapetele din galeria de admisie?"],
      nota:
        "E cea mai importantă întrebare de pe orice mașină cu M57 și, în " +
        "același timp, cea mai ieftină de rezolvat: dopurile costă câteva " +
        "sute de lei, iar un motor înlocuit costă zeci de mii. Dacă " +
        "clapetele originale sunt încă montate, pune blindarea ca prima " +
        "cheltuială după cumpărare, nu ca opțiune. " +
        "ATENȚIE, nu toate exemplarele le au: pe E46, variantele " +
        "pre-facelift cu cutie MANUALĂ nu au clapete deloc. Cele de " +
        "facelift și TOATE cele cu automată au. Deci prima întrebare e " +
        "dacă mașina are clapete, nu doar dacă s-au blindat.",
    },
    {
      ce: "turbina",
      cand: "peste 200.000 km",
      cost_lei: [3500, 8000],
      gravitate: "mare",
      semne: "fum, pierdere de putere, fluierat",
      intreaba: ["s-a schimbat turbina?"],
    },
    {
      ce: "filtrul de particule se înfundă (pe exemplarele care îl au)",
      cand: "dacă mașina face numai drumuri scurte",
      cost_lei: [1500, 5000],
      gravitate: "medie",
      semne: "regenerări dese, martor aprins",
      intreaba: ["mașina face drum lung sau numai oraș?"],
      nota: "Un termostat obosit agravează problema: motorul nu ajunge la temperatura de regenerare.",
    },
    {
      ce: "galeria de evacuare crapă",
      cand: "de la ciclurile de încălzire, mai des pe varianta de 204 CP",
      cost_lei: [2000, 4500],
      gravitate: "medie",
      semne:
        "șuierat la pornirea la rece, care se estompează când se încălzește; " +
        "urme de funingine în jurul îmbinării cu turbina",
      intreaba: ["s-a schimbat galeria de evacuare? e cea din fontă?"],
      nota:
        "E un defect de construcție al galeriei de inox, nu ghinion. " +
        "Există variante de schimb din fontă, care rezolvă definitiv - " +
        "dacă vânzătorul zice că s-a montat una, e un plus real.",
    },
    {
      ce: "injectoarele se gripează ÎN chiulasă",
      cand: "peste 200.000 km",
      cost_lei: [1800, 7000],
      gravitate: "mare",
      semne: "pornire grea, mers neregulat - dar problema apare abia la scos",
      intreaba: ["s-au schimbat vreodată injectoarele?"],
      nota:
        "Aici nu piesa e scumpă, ci scosul ei: calamina le lipește de " +
        "chiulasă, iar un injector rupt la extragere transformă o lucrare " +
        "de câteva sute de lei într-una de mii. De aia intervalul e atât " +
        "de larg.",
    },
    {
      ce: "fulia amortizor de vibrații de pe vibrochen",
      cand: "peste 150.000 km",
      cost_lei: [1000, 2500],
      gravitate: "medie",
      semne: "vibrații; cauciucul din fulie crapă circular și se vede cu ochiul liber",
      intreaba: [],
      nota: "Dacă cedează, rupe cureaua de accesorii și te lasă în drum.",
    },
    {
      ce: "cutia automată GM 5L40-E, pe exemplarele vechi care o au",
      cand: "oricând",
      cost_lei: [5000, 9000],
      gravitate: "mare",
      semne: "schimbări dure, ezitare, pierdere de trepte",
      intreaba: ["s-a schimbat uleiul de cutie? s-a reparat vreodată cutia?"],
      nota:
        "Cutia asta e sub-dimensionată pentru cuplul lui M57 și se uzează " +
        "mai repede decât ar trebui. Pe generațiile vechi, varianta cu " +
        "manuală e clar cea mai deșteaptă alegere.",
    },
    {
      ce: "garnituri de capac culbutori și de carcasă a filtrului de ulei",
      cand: "peste 150.000 km",
      cost_lei: [1200, 3000],
      gravitate: "mica",
      semne: "miros de ars, ulei prelins pe galeria de evacuare",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "mb-om646",
  nume: "Mercedes OM646 2.2 CDI",
  verificat: false,
  potrivire: {
    marci: ["mercedes", "mercedesbenz"],
    combustibil: "diesel",
    cc: [2100, 2200],
    ani: [2002, 2009],
  },
  modele: ["C W203/W204", "E W211", "Sprinter", "Vito", "Viano"],
  bun:
    "Generația de dinaintea lui OM651 și, în general, cea mai liniștită. " +
    "Nu are problemele de injectoare care au făcut faima succesorului.",
  probleme: [
    {
      ce: "senzori și clapeta de admisie",
      cand: "peste 200.000 km",
      cost_lei: [800, 2000],
      gravitate: "mica",
      semne: "mers neregulat, martor de motor aprins",
      intreaba: [],
    },
  ],
});

/* ---------------- De care să te ferești ---------------- */

olxmfRegisterEngine({
  id: "ford-10-ecoboost",
  nume: "Ford 1.0 EcoBoost",
  verificat: false,
  potrivire: { marci: ["ford"], combustibil: "benzina", cc: [950, 1010], ani: [2012, 2022] },
  modele: ["Fiesta", "Focus", "EcoSport", "B-Max", "Puma", "Mondeo"],
  probleme: [
    {
      ce: "curea de distribuție care merge ÎN BAIA DE ULEI",
      cand: "peste 100.000 km sau 7-10 ani, oricare vine prima",
      cost_lei: [4000, 12000],
      gravitate: "mare",
      semne:
        "de obicei niciunul până cedează: bucățile de cauciuc desprinse " +
        "înfundă sorbul pompei de ulei, iar motorul rămâne fără presiune",
      intreaba: [
        "s-a schimbat cureaua de distribuție? ai factura?",
        "la câți km se face schimbul de ulei și cu ce ulei?",
      ],
      nota:
        "Cel mai prost înțeles defect de pe piață: cureaua nu e în față, e " +
        "în ulei. Când se degradează nu rupe doar distribuția, ci înfundă " +
        "circuitul de ulei și poate omorî motorul. Un 1.0 EcoBoost ieftin " +
        "fără factură de curea nu e chilipir.",
    },
    {
      ce: "supraîncălzire de la circuitul de răcire (seriile vechi)",
      cand: "mai ales 2012-2015",
      cost_lei: [2000, 8000],
      gravitate: "mare",
      semne: "temperatură care urcă, antigel care scade fără pată vizibilă",
      intreaba: ["s-a supraîncălzit vreodată? s-a umblat la chiulasă?"],
    },
  ],
});

olxmfRegisterEngine({
  id: "bmw-n20",
  nume: "BMW N20 2.0 benzină turbo",
  verificat: false,
  potrivire: { marci: ["bmw"], combustibil: "benzina", cc: [1950, 2010], ani: [2011, 2017] },
  modele: ["Seria 3 F30 (320i/328i)", "Seria 5 F10 (520i/528i)", "X1", "X3"],
  probleme: [
    {
      ce: "ghidajele de plastic ale lanțului se sfărâmă (exemplarele dinainte de mijlocul lui 2015)",
      cand: "de la 100.000 km",
      cost_lei: [5000, 11000],
      gravitate: "mare",
      semne:
        "primul semn NU e zăngănitul, ci un FLUIERAT sau un vuiet subțire " +
        "dinspre fața motorului, pe la 1.500-2.500 rpm, sub sarcină mică - " +
        "lumea îl compară cu o freză de dentist. Urcă și coboară odată cu " +
        "turația. Zăngănitul la rece vine mai târziu, când e deja avansat",
      intreaba: [
        "s-a schimbat lanțul de distribuție și ghidajele? ai factura?",
        "pot să-l pornesc eu, cu motorul rece?",
      ],
      nota:
        "Fluieratul la 1.500-2.500 rpm e cea mai bună verificare de pe " +
        "motorul ăsta, fiindcă apare cu mult înainte de orice altceva. " +
        "Ascultă-l în probă, cu geamurile închise. " +
        "Exemplarele de după mijlocul lui 2015 au piese revizuite și " +
        "problema e mult mai rară. A existat și un program de bunăvoință " +
        "al producătorului, nu o rechemare formală - deci nu te aștepta " +
        "să-l mai prinzi, dar întreabă dacă s-a lucrat.",
    },
    {
      ce: "garnitura carcasei filtrului de ulei",
      cand: "peste 100.000 km",
      cost_lei: [700, 1800],
      gravitate: "mica",
      semne: "scurgeri de ulei pe lateralul motorului",
      intreaba: [],
    },
    {
      ce: "zornăit de la supapa de descărcare a turbinei",
      cand: "peste 80.000 km",
      cost_lei: [600, 4500],
      gravitate: "medie",
      semne: "bâzâit metalic la sarcină mică, ca un zornăit de tablă subțire",
      intreaba: [],
    },
    {
      ce: "pompa de înaltă presiune",
      cand: "peste 120.000 km",
      cost_lei: [1800, 3000],
      gravitate: "medie",
      semne: "pornire grea, ralanti neregulat, putere redusă",
      intreaba: [],
    },
    {
      ce: "pompă de apă și carcasă de termostat",
      cand: "peste 100.000 km",
      cost_lei: [1500, 2500],
      gravitate: "medie",
      semne: "pierdere de antigel, risc de supraîncălzire",
      intreaba: ["s-a schimbat pompa de apă?"],
    },
  ],
});

olxmfRegisterEngine({
  id: "bmw-n46",
  nume: "BMW N42 / N46 2.0 benzină aspirat",
  verificat: false,
  potrivire: { marci: ["bmw"], combustibil: "benzina", cc: [1750, 2010], ani: [2001, 2011] },
  modele: ["Seria 1 E87", "Seria 3 E46/E90", "Z4"],
  probleme: [
    {
      ce: "ghidajele lanțului de distribuție",
      cand: "peste 150.000 km",
      cost_lei: [3000, 6000],
      gravitate: "mare",
      semne: "zgomot de lanț la rece, dinspre partea din față a motorului",
      intreaba: ["s-a schimbat lanțul împreună cu ghidajele?"],
    },
    {
      ce: "consum de ulei prin semeringurile de supapă",
      cand: "peste 150.000 km",
      cost_lei: [2000, 5000],
      gravitate: "medie",
      semne: "fum albăstrui la pornire sau când ridici piciorul de pe accelerație",
      intreaba: ["cât ulei consumă la 1.000 km?"],
    },
    {
      ce: "motorașul Valvetronic și senzorul de ax excentric",
      cand: "oricând",
      cost_lei: [800, 4500],
      gravitate: "medie",
      semne: "ralanti neregulat, putere redusă, martor de motor",
      intreaba: [],
      nota:
        "Valvetronic e chiar specificul motorului ăsta: reglează cursa " +
        "supapelor în loc de clapeta de accelerație. Succesorul lui, N43, " +
        "renunță la el complet și pune injecție directă - deci cele două " +
        "motoare au liste de griji care nu se suprapun deloc.",
    },
    {
      ce: "sistemul de răcire: vas de expansiune crăpat, termostat, pompă cu paletă de plastic",
      cand: "peste 120.000 km",
      cost_lei: [700, 2500],
      gravitate: "medie",
      semne: "pierdere de antigel, temperatură instabilă",
      intreaba: ["s-a schimbat pompa de apă sau termostatul?"],
    },
    {
      ce: "solenoizi VANOS înfundați",
      cand: "peste 120.000 km",
      cost_lei: [400, 1400],
      gravitate: "mica",
      semne: "ralanti neregulat, putere redusă",
      intreaba: [],
    },
    {
      ce: "garnitura capacului de culbutori",
      cand: "peste 120.000 km",
      cost_lei: [700, 2000],
      gravitate: "mica",
      semne: "ulei scurs pe galeria de evacuare, miros de ars; ulei în locașul bujiei",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "renault-12-tce",
  nume: "Renault 1.2 TCe",
  verificat: false,
  potrivire: {
    marci: ["renault", "dacia", "nissan"],
    combustibil: "benzina",
    cc: [1150, 1230],
    ani: [2007, 2018],
  },
  modele: ["Megane 3", "Clio 4", "Captur", "Scenic", "Kadjar"],
  probleme: [
    {
      ce: "consum mare de ulei, uneori până la gripare",
      cand: "peste 80.000 km",
      cost_lei: [6000, 14000],
      gravitate: "mare",
      semne: "consumă ulei fără fum vizibil; dacă rămâne fără, motorul se duce",
      intreaba: [
        "cât ulei consumă la 1.000 km?",
        "s-a umblat vreodată la motor?",
      ],
      nota:
        "Motorul cu cea mai proastă reputație din gama Renault modernă. " +
        "Verifică nivelul de ulei chiar la vizionare, nu doar în timpul probei.",
    },
  ],
});

olxmfRegisterEngine({
  id: "opel-17-cdti",
  nume: "Opel 1.7 CDTi",
  verificat: false,
  potrivire: { marci: ["opel"], combustibil: "diesel", cc: [1650, 1720], ani: [2003, 2015] },
  modele: ["Astra H/J", "Corsa D", "Meriva", "Zafira B"],
  probleme: [
    {
      ce: "valva EGR se înfundă",
      cand: "peste 120.000 km, mai ales pe mașini de oraș",
      cost_lei: [800, 2000],
      gravitate: "medie",
      semne: "mers neregulat, martor de motor, putere redusă",
      intreaba: ["s-a curățat sau schimbat EGR-ul?"],
    },
    {
      ce: "turbină",
      cand: "peste 180.000 km",
      cost_lei: [2000, 4500],
      gravitate: "medie",
      semne: "fum, pierdere de putere, zgomot ca de sirenă",
      intreaba: ["s-a schimbat turbina?"],
    },
  ],
});
