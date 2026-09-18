/* =========================================================
   motoare/date-6.js - N52 și N47S1
   ---------------------------------------------------------
   N52 lipsea complet, deși e sub capota la foarte multe BMW-uri de pe
   piața second: 125i, 325i, 330i, 523i, 525i, 530i, Z4, X3. Și e unul
   dintre motoarele BUNE - aspirat, injecție în poartă, fără turbo, fără
   pompă de înaltă presiune. Defectele lui sunt previzibile și de vârstă,
   nu catastrofale.

   Iar N47S1 e varianta bi-turbo secvențial din 123d: același bloc N47,
   deci același risc de lanț, dar cu hardware în plus care se strică.
   ========================================================= */

olxmfRegisterEngine({
  id: "bmw-n52",
  nume: "BMW N52 2.5 / 3.0 benzină aspirat (6 cilindri)",
  verificat: false,
  potrivire: {
    marci: ["bmw"],
    combustibil: "benzina",
    cc: [2450, 3010],
    ani: [2004, 2013],
    // Reversul regulii de la N55: orice poarta sigla 35i sau M nu e N52.
    titluNu: /\bm?[1-8]?35\s?i\b|\bm\s?[24]\b/i,
  },
  modele: ["Seria 1 125i/130i", "Seria 3 E90 325i/330i", "Seria 5 E60 523i/525i/530i", "Z4", "X3"],
  bun:
    "Unul dintre cele mai bune motoare moderne de la BMW: aspirat, cu " +
    "injecție în poartă, fără turbo și fără pompă de înaltă presiune. " +
    "Nu are niciunul dintre defectele scumpe ale motoarelor turbo din " +
    "aceeași perioadă. Ce cedează la el sunt garnituri și pompe - " +
    "previzibil, nu catastrofal.",
  probleme: [
    {
      ce: "pompă de apă electrică",
      cand: "aproape toate până la 200.000 km, unele mai devreme de 150.000",
      cost_lei: [2000, 4000],
      gravitate: "medie",
      semne:
        "dă puține semne dinainte; caută urme de antigel în jurul pompei " +
        "și al carcasei de termostat",
      intreaba: ["s-a schimbat pompa de apă? la ce km?"],
      nota:
        "Dacă mașina are peste 100.000 km pe pompa originală, pune costul " +
        "în ofertă. Nu e o întrebare de dacă, ci de când.",
    },
    {
      ce: "garnituri de capac culbutori și motoraș Valvetronic",
      cand: "peste 120.000 km",
      cost_lei: [1200, 2800],
      gravitate: "medie",
      semne:
        "ulei pe partea de evacuare a blocului; scoate o bobină și uită-te " +
        "dacă e ulei în locașul bujiei",
      intreaba: ["s-a schimbat garnitura de capac culbutori?"],
    },
    {
      ce: "senzor de arbore excentric (Valvetronic)",
      cand: "oricând, se îmbibă cu ulei",
      cost_lei: [1200, 2200],
      gravitate: "mica",
      semne: "ralanti neregulat, intrare în avarie",
      intreaba: [],
    },
    {
      ce: "solenoizi VANOS înfundați",
      cand: "peste 120.000 km",
      cost_lei: [600, 2000],
      gravitate: "mica",
      semne:
        "zăngănit scurt, 1-2 secunde, la pornirea la rece. Unul de 5+ " +
        "secunde înseamnă altceva, mai adânc",
      intreaba: ["face vreun zgomot scurt la pornirea de dimineață?"],
    },
    {
      ce: "carcasa filtrului de ulei și baia de ulei transpiră",
      cand: "peste 150.000 km",
      cost_lei: [1000, 2500],
      gravitate: "mica",
      semne: "ulei care picură pe cureaua de accesorii și pe suporții de motor",
      intreaba: [],
    },
    {
      ce: "clapeta DISA din galeria de admisie",
      cand: "peste 120.000 km",
      cost_lei: [1200, 3000],
      gravitate: "medie",
      semne: "zgomot de zornăit din admisie, pierdere de cuplu la turație medie",
      intreaba: [],
      nota: "Dacă se rupe și ajunge în motor, paguba e mult mai mare decât piesa.",
    },
    {
      ce: "blocatorul electronic de volan (ELV) se gripează",
      cand: "oricând",
      cost_lei: [900, 2500],
      gravitate: "medie",
      semne: "mașina pur și simplu nu mai pornește, cu mesaj de coloană de direcție",
      intreaba: ["ți-a dat vreodată eroare la blocatorul de volan?"],
      nota: "Te lasă în parcare fără avertisment. Verifică pornind și oprind de câteva ori.",
    },
  ],
});

olxmfRegisterEngine({
  id: "bmw-b48",
  nume: "BMW B48 2.0 benzină turbo",
  verificat: false,
  // Din iulie 2016 în 125i. Ca la diesel, schimbarea nu coincide cu faceliftul.
  potrivire: {
    marci: ["bmw"],
    combustibil: "benzina",
    cc: [1950, 2010],
    ani: [2015, 2024],
    // Reversul regulii de la B38: 116i și 118i sunt de 1.5, niciodată B48.
    titluNu: /\b[1-8]?1[68]\s?i\b|drive\s?1[68]\s?i\b/i,
  },
  modele: ["Seria 1 F20", "Seria 2", "Seria 3 F30/G20", "Seria 5 G30", "X1", "X3"],
  bun:
    "Succesorul lui N20 și motivul să cauți un exemplar mai nou: a " +
    "eliminat cedarea de ghidaje de lanț care definea predecesorul, iar " +
    "lanțul stă pe partea volantei. Ce rămâne sunt plasticele din răcire " +
    "și garniturile - previzibile, nu catastrofale. Uleiul schimbat la " +
    "10.000-12.000 km, nu la intervalul lung din carte, face diferența.",
  probleme: [
    {
      ce: "carcasa filtrului de ulei, din plastic, CRAPĂ",
      cand: "de obicei între 80.000 și 130.000 km",
      cost_lei: [1400, 3500],
      gravitate: "mare",
      semne: "ulei sau antigel prelins în zona carcasei; la limită, antigelul ajunge ÎN ulei",
      intreaba: ["s-a schimbat carcasa filtrului de ulei sau garnitura ei?"],
      nota:
        "Pe mașinile fără jojă - iar generația G20 n-are - verificarea se " +
        "face altfel: scoate bușonul de ulei și uită-te pe dedesubt. O " +
        "depunere ca o cremă maro-deschisă înseamnă antigel amestecat cu " +
        "ulei, de obicei de la carcasa crăpată. Aia e motiv de oprit " +
        "discuția, nu de negociat.",
    },
    {
      ce: "conducta rigidă de aerisire a antigelului se rupe FĂRĂ avertisment",
      cand: "oricând",
      cost_lei: [500, 1400],
      gravitate: "mare",
      semne: "niciunul dinainte; apoi pierzi antigelul repede, în mers",
      intreaba: [],
      nota:
        "Piesă de câteva sute de lei care, dacă cedează pe drum, duce la " +
        "supraîncălzire. Merită schimbată preventiv pe un exemplar cu kilometri.",
    },
    {
      ce: "pompa de apă și modulul electric de gestiune a temperaturii",
      cand: "între 100.000 și 160.000 km",
      cost_lei: [2000, 3500],
      gravitate: "mare",
      semne: "pierdere de antigel, avertisment de temperatură, de multe ori fără preaviz",
      intreaba: ["s-a schimbat pompa de apă?"],
    },
    {
      ce: "garnitura capacului de culbutori",
      cand: "peste 100.000 km",
      cost_lei: [1400, 2500],
      gravitate: "mica",
      semne: "miros de ars; ulei ajuns în locașurile bujiilor",
      intreaba: [],
    },
    {
      ce: "conducta de aer sub presiune, din plastic, crapă",
      cand: "oricând",
      cost_lei: [900, 2200],
      gravitate: "mica",
      semne: "pierdere bruscă de putere și intrare în avarie, ca și cum ar fi cedat turbina",
      intreaba: [],
      nota: "Sperie rău, dar e piesă ieftină. Există variante metalice de schimb.",
    },
    {
      ce: "joc la actuatorul de wastegate",
      cand: "peste 80.000 km",
      cost_lei: [1400, 6000],
      gravitate: "medie",
      semne: "zornăit metalic la turație mică",
      intreaba: [],
    },
    {
      ce: "solenoizi VANOS înfundați cu depuneri de ulei",
      cand: "peste 100.000 km",
      cost_lei: [500, 1600],
      gravitate: "mica",
      semne: "ralanti neregulat, răspuns leneș la accelerație",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "bmw-n47s1",
  nume: "BMW N47S1 2.0d bi-turbo (123d, 204 CP)",
  verificat: false,
  // Aceeași familie N47, deci același risc de lanț - plus hardware în plus.
  potrivire: {
    marci: ["bmw"],
    combustibil: "diesel",
    cc: [1950, 2010],
    ani: [2007, 2013],
    cp: [195, 215],
    // A existat DOAR în 123d. Fără asta, se potrivea cu orice 2.0 diesel
    // de BMW din perioada aia - inclusiv cu un 116d de 116 CP, care n-are
    // nicio legătură cu un bi-turbo de 204.
    titluDa: /\b123\s?d\b/i,
  },
  modele: ["Seria 1 E82/E87/E88 (123d)"],
  probleme: [
    {
      ce: "sistemul de vacuum care comandă cele două turbine",
      cand: "oricând",
      cost_lei: [300, 1800],
      gravitate: "medie",
      semne:
        "pierdere de presiune, intrare în avarie, gol de putere pe la " +
        "3.000-3.500 rpm, la trecerea de la turbina mică la cea mare",
      intreaba: ["a intrat vreodată în avarie? ai simțit vreun gol de putere?"],
      nota:
        "Piese ieftine, dar prost diagnosticate des: multă lume schimbă " +
        "turbina degeaba când de fapt e o supapă de vacuum. Merită insistat " +
        "pe diagnoză înainte de deviz.",
    },
    {
      ce: "una dintre cele două turbine",
      cand: "peste 180.000 km",
      cost_lei: [4000, 9000],
      gravitate: "mare",
      semne: "fluierat, fum, pierdere de presiune",
      intreaba: ["s-a schimbat vreuna dintre turbine?"],
      nota:
        "Un sistem cu două turbine are mai multe puncte de cedare decât " +
        "unul cu una singură. E prețul pentru cei 204 CP.",
    },
    {
      ce: "rulment de pinion la diferențialul spate",
      cand: "peste 150.000 km",
      cost_lei: [1800, 4000],
      gravitate: "medie",
      semne: "zgomot din spate care crește sub sarcină",
      intreaba: ["se aude ceva din spate când accelerezi?"],
      nota: "Cei 400 Nm solicită puntea mai tare decât la un 120d obișnuit.",
    },
    {
      ce: "modulul de ABS/DSC",
      cand: "oricând",
      cost_lei: [900, 4000],
      gravitate: "medie",
      semne: "martoare de ABS și control al tracțiunii aprinse",
      intreaba: [],
    },
  ],
});
