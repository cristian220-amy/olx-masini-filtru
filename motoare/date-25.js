/* =========================================================
   motoare/date-25.js - cele trei motoare 1.6 pe benzină care lipseau
   ---------------------------------------------------------
   Toate trei au ieșit la iveală dintr-un audit de comportament: am
   rulat 2.004 combinații de marcă, an, combustibil și cilindree și am
   căutat unde extensia TACE. Găurile astea nu se văd citind lista
   noastră - se văd doar întrebând "ce e pe piață și nu prinde nimic".

   Nu erau motoare exotice. Erau exact cele de pe mașinile care se
   caută cel mai mult la noi: Logan, Sandero, Duster pe benzină, și
   Golf 7 / Octavia 3 de 1.6.

   Datele de mai jos au fost căutate pe surse independente înainte de
   a fi scrise, nu scrise din memorie.
   ========================================================= */

olxmfRegisterEngine({
  id: "dacia-16-mpi",
  nume: "Renault / Dacia 1.6 MPI (K7M 8 supape / K4M 16 supape)",
  verificat: false,
  potrivire: {
    marci: ["dacia", "renault", "nissan"],
    combustibil: "benzina",
    cc: [1550, 1620],
    ani: [2004, 2020],
  },
  modele: [
    "Logan 1 și 2", "Sandero 1 și 2", "Duster 1 și 2", "Logan MCV",
    "Dokker", "Lodgy", "Clio 3", "Megane 2",
  ],
  bun:
    "Motorul de bază al Daciei pe benzină, mai bine de cincisprezece " +
    "ani. Aspirat, fără turbină, fără injecție directă, cu piese " +
    "ieftine și mecanici care îl știu în orice oraș. Dacă i se schimbă " +
    "cureaua la timp, e printre cele mai puțin pretențioase motoare de " +
    "pe piață.",
  probleme: [
    {
      ce: "cureaua de distribuție - motor CU interferență",
      cand: "la 90.000-120.000 km SAU la 5-6 ani, care vine prima",
      cost_lei: [900, 1800],
      gravitate: "mare",
      semne: "niciunul. Nu dă absolut niciun semn înainte să se rupă.",
      intreaba: [
        "când s-a schimbat cureaua de distribuție? ai factura?",
        "s-a schimbat și pompa de apă odată cu ea?",
      ],
      nota:
        "ATENȚIE la partea cu ANII, nu doar kilometrii: cauciucul " +
        "îmbătrânește și pe o mașină care stă. O Dacia cu 60.000 km dar " +
        "de opt ani are nevoie de curea la fel ca una cu 120.000. " +
        "Foarte mulți proprietari se uită doar la kilometraj. " +
        "Dacă se rupe, supapele lovesc pistoanele și motorul se " +
        "distruge - pe o mașină de 4.000 de euro, asta înseamnă gata.",
    },
    {
      ce: "rola întinzătoare de la distribuție cedează (exemplarele dinainte de 2012)",
      cand: "mai devreme decât cureaua în sine",
      cost_lei: [900, 1800],
      gravitate: "mare",
      semne: "vâjâit sau scârțâit dinspre curea, mai ales la rece",
      intreaba: ["s-a schimbat kitul complet, cu role, sau doar cureaua?"],
      nota:
        "Contează cum s-a făcut treaba: dacă s-a schimbat DOAR cureaua, " +
        "fără role și fără pompă de apă, economia aia se plătește peste " +
        "doi ani. Întreabă ce a cuprins kitul.",
    },
    {
      ce: "bobinele de aprindere se uzează",
      cand: "de obicei peste 80.000 km",
      cost_lei: [250, 900],
      gravitate: "mica",
      semne:
        "rateuri sub sarcină (la deal, la depășire), mers sacadat, " +
        "consum mai mare, martor de motor intermitent",
      intreaba: [],
      nota:
        "Izolația cedează de la căldură și vibrații. Ieftin și clasic - " +
        "nu e motiv de refuzat mașina, e motiv de negociat câteva sute " +
        "de lei.",
    },
    {
      ce: "clapeta de accelerație se umple de calamină",
      cand: "peste 100.000 km",
      cost_lei: [200, 600],
      gravitate: "mica",
      semne: "ralanti instabil, motorul se stinge la oprire în trafic",
      intreaba: [],
      nota:
        "De cele mai multe ori se rezolvă cu o curățare, nu cu o piesă " +
        "nouă. Merită știut înainte să accepți o ofertă de clapetă nouă.",
    },
    {
      ce: "carcasa de termostat pierde antigel",
      cand: "de la vârstă",
      cost_lei: [300, 900],
      gravitate: "medie",
      semne: "antigel care scade, urme uscate pe motor, temperatură instabilă",
      intreaba: [],
    },
    {
      ce: "sonda lambda îmbătrânește",
      cand: "peste 120.000 km",
      cost_lei: [300, 800],
      gravitate: "mica",
      semne: "consum crescut fără altă explicație, martor de motor",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "dacia-10-sce",
  nume: "Renault / Dacia 1.0 SCe (B4D, 3 cilindri ASPIRAT)",
  verificat: false,
  potrivire: {
    marci: ["dacia", "renault"],
    combustibil: "benzina",
    cc: [950, 1010],
    ani: [2017, 2025],
    gpl: false,
    // SCe e ASPIRAT, TCe e turbo - aceeași capacitate, același an, același
    // combustibil. Singurul lucru care le separă e sigla din titlu, deci
    // nu pretindem că e SCe decât dacă chiar scrie.
    titluDa: /\bsce\b/i,
  },
  modele: ["Sandero 2 și 3", "Logan 2 și 3", "Duster 2 (versiunea de bază)", "Twingo"],
  bun:
    "Versiunea fără turbină a motorului de 1.0. E mai lent decât TCe, " +
    "dar exact de aia are mai puține de stricat: fără turbină, fără " +
    "actuator care se gripează, fără intercooler. Pentru cine merge " +
    "prin oraș și vrea cheltuieli mici, lipsa turbinei e un avantaj, " +
    "nu un compromis.",
  probleme: [
    {
      ce: "cureaua de distribuție - motor CU interferență",
      cand: "la 120.000 km sau 6 ani, care vine prima",
      cost_lei: [900, 1800],
      gravitate: "mare",
      semne: "niciunul",
      intreaba: ["când s-a schimbat cureaua? ai factura?"],
      nota:
        "Aceeași regulă ca la 1.6: contează și ANII, nu doar " +
        "kilometrii. Dacă se rupe, supapele lovesc pistoanele.",
    },
    {
      ce: "bobinele de aprindere se uzează",
      cand: "peste 80.000 km",
      cost_lei: [250, 800],
      gravitate: "mica",
      semne: "rateuri sub sarcină, mers sacadat, martor de motor",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "vag-16-mpi-cwva",
  nume: "VAG 1.6 MPI (CWVA / CWVB, injecție în galerie)",
  verificat: false,
  potrivire: {
    marci: VAG,
    combustibil: "benzina",
    cc: [1550, 1620],
    ani: [2012, 2022],
  },
  modele: [
    "Golf 7", "Octavia 3", "Rapid", "Toledo", "Polo sedan", "Jetta", "Yeti",
  ],
  bun:
    "Motorul simplu al gamei: aspirat, cu injecție în GALERIE, nu " +
    "directă. Diferența asta contează mai mult decât pare - fără " +
    "injecție directă, supapele se spală cu benzină, deci calamina, " +
    "corvoada tuturor TSI-urilor, aproape nu există aici. Nu e rapid, " +
    "dar e printre cele mai liniștite motoare moderne din gama VAG.",
  probleme: [
    {
      ce: "consumă ulei între schimburi",
      cand: "pe unele exemplare, de la început",
      cost_lei: [0, 1200],
      gravitate: "medie",
      semne: "trebuie completat ulei între revizii",
      intreaba: [
        "cât ulei completează între schimburi?",
        "s-a făcut vreodată un test de consum de ulei?",
      ],
      nota:
        "E cea mai reclamată chestiune la motorul ăsta. Pe unele " +
        "exemplare consumul e vizibil chiar de nou. Întrebarea merită " +
        "pusă direct, fiindcă răspunsul îl știe orice proprietar care " +
        "a ținut mașina mai mult de un an.",
    },
    {
      ce: "cureaua de distribuție - motor CU interferență",
      cand: "interval de 120.000 km, dar se verifică din 60.000 în 60.000",
      cost_lei: [1200, 2200],
      gravitate: "mare",
      semne: "niciunul",
      intreaba: ["când s-a schimbat cureaua? ai factura?"],
      nota:
        "Intervalul oficial e 120.000 km, dar recomandarea din service " +
        "e să fie CONTROLATĂ mult mai des, la fiecare 60.000. Dacă se " +
        "rupe, supapele se îndoaie.",
    },
    {
      ce: "scurgeri de ulei în zona distribuției",
      cand: "rar",
      cost_lei: [500, 2000],
      gravitate: "mica",
      semne: "urme de ulei în zona curelei de distribuție",
      intreaba: [],
      nota:
        "Se raportează rar, iar pe mașinile încă în garanție se rezolva " +
        "acolo. Îl scriem ca să știi că există, nu ca să te sperie.",
    },
  ],
});
