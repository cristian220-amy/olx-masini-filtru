/* =========================================================
   motoare/date-12.js - ultimele motoare BMW care lipseau
   ---------------------------------------------------------
   Lotul ăsta închide partea de motoare BMW: M54 (E46 și E39),
   N54 (335i/135i), N53 (șase cilindri cu injecție directă),
   N57 (3.0d modern) și B58 (340i, M140i). Plus cutia ZF 8HP.

   Se repetă o temă în toate paginile de BMW, și merită spusă o dată:
   la BMW, MOTORUL nu se schimbă odată cu faceliftul. La 325i E90,
   trecerea de la N52 la N53 s-a făcut în martie 2007, iar faceliftul
   în septembrie 2008. La 330d, M57N2 pana in 2008, N57 dupa. La 320i
   E46, M52TU pana in august 2000 si M54 din septembrie - deci exista
   masini pre-facelift care au deja motorul nou.

   De aia, la BMW, prima intrebare e mereu codul de motor.
   ========================================================= */

olxmfRegisterEngine({
  id: "bmw-m54",
  nume: "BMW M52TU / M54 benzină aspirat (6 cilindri)",
  verificat: false,
  potrivire: { marci: ["bmw"], combustibil: "benzina", cc: [1950, 3010], ani: [1998, 2006] },
  modele: ["Seria 3 E46 (320i/325i/330i)", "Seria 5 E39 (520i/525i/530i)", "X3 E83", "Z4 E85"],
  bun:
    "Printre cele mai durabile motoare făcute de BMW: peste 300.000 km e " +
    "obișnuit, nu excepție. La vârsta asta, riscul nu vine din construcție, " +
    "ci din plasticul îmbătrânit din jurul motorului. Un exemplar cu " +
    "sistemul de răcire refăcut e o mașină liniștită.",
  probleme: [
    {
      ce: "plasticul din sistemul de răcire devine casant",
      cand: "la toate, e defect de vârstă",
      cost_lei: [1400, 3500],
      gravitate: "mare",
      semne:
        "vas de expansiune crăpat, urme de antigel în jurul termostatului, " +
        "paleta pompei de apă se sfărâmă",
      intreaba: ["s-a refăcut sistemul de răcire? ce piese s-au schimbat?"],
      nota:
        "Cea mai importantă verificare de pe motorul ăsta. Strânge vasul de " +
        "expansiune și furtunurile cu mâna: dacă sunt tari și casante, sunt " +
        "originale. O supraîncălzire pe un motor de aluminiu costă mai mult " +
        "decât toată răcirea refăcută preventiv.",
    },
    {
      ce: "clapeta DISA din galeria de admisie",
      cand: "peste 150.000 km",
      cost_lei: [700, 15000],
      gravitate: "mare",
      semne: "zornăit sau ticăit dinspre galeria de admisie, la ralanti",
      intreaba: ["s-a schimbat sau reparat clapeta DISA?"],
      nota:
        "Aici e diferența dintre 700 și 15.000 de lei: dacă știftul din " +
        "interior se desprinde și e înghițit de motor, nu mai repari " +
        "clapeta, repari motorul. Se schimbă preventiv, e ieftin.",
    },
    {
      ce: "garniturile de VANOS se întăresc",
      cand: "aproape sigur, la vârsta asta",
      cost_lei: [700, 1800],
      gravitate: "medie",
      semne:
        "gol de putere sub 3.000 rpm, ralanti neregulat. Accelerează din " +
        "turație mică, în treaptă mare: puterea trebuie să crească uniform",
      intreaba: [],
      nota: "Nu e o chestiune de dacă, ci de când. Piesele costă puțin, manopera e treaba.",
    },
    {
      ce: "scurgeri de ulei: capac culbutori, carcasă filtru, baie de ulei",
      cand: "la vârsta asta, garantat",
      cost_lei: [500, 2200],
      gravitate: "mica",
      semne: "miros de ars după oprire, ulei care ajunge pe galeria de evacuare",
      intreaba: [],
    },
    {
      ce: "supapa de ventilație a carterului (CCV)",
      cand: "peste 150.000 km",
      cost_lei: [700, 1600],
      gravitate: "medie",
      semne: "presiune în carter, consum de ulei crescut, garnituri împinse afară",
      intreaba: [],
    },
    {
      ce: "uzura cămășilor pe blocurile M52B20 timpurii (Nikasil)",
      cand: "pe blocuri europene fabricate până la începutul lui 1998",
      cost_lei: [5000, 12000],
      gravitate: "mare",
      semne: "compresie scăzută, pornire grea, mers neregulat, consum de ulei",
      intreaba: ["ce an de fabricație are blocul? s-a umblat vreodată la motor?"],
      nota:
        "Acoperirea cămășilor folosită pe blocurile europene de până la " +
        "începutul lui 1998 era atacată de benzina cu sulf mult. Nu " +
        "afectează motoarele de după, deci contează anul blocului, nu al " +
        "mașinii. Pe un exemplar din 1996-1997, merită un test de compresie.",
    },
    {
      ce: "cutia automată ZF 5HP19, pe exemplarele care o au",
      cand: "oricând",
      cost_lei: [1800, 8000],
      gravitate: "mare",
      semne: "întârziere la ieșirea din parcare, pierderea treptei de marșarier",
      intreaba: ["s-a schimbat uleiul de cutie?"],
      nota: "Varianta cu manuală e net mai liniștită pe generația asta.",
    },
  ],
});

olxmfRegisterEngine({
  id: "bmw-n54",
  nume: "BMW N54 3.0 benzină bi-turbo (6 cilindri)",
  verificat: false,
  potrivire: {
    marci: ["bmw"],
    combustibil: "benzina",
    cc: [2900, 3010],
    ani: [2006, 2013],
    titluDa: /\bm?[1-8]?35\s?i\b/i,
  },
  modele: ["Seria 3 E90/E92 (335i)", "Seria 1 E82 (135i)", "Seria 5 E60 (535i)", "Z4 E89 (35i)"],
  probleme: [
    {
      ce: "injectoare piezo",
      cand: "oricând",
      cost_lei: [4000, 9000],
      gravitate: "mare",
      semne: "rateuri, mers neregulat, martor de motor",
      intreaba: [
        "ce index au injectoarele? caut 11 sau 12",
        "s-au schimbat toate șase sau doar câteva?",
      ],
      nota:
        "Cea mai concretă verificare de pe motorul ăsta: injectoarele au un " +
        "INDEX, iar de la 11 în sus sunt versiunile bune. Unul mai mic " +
        "înseamnă că trebuie bugetate. " +
        "ȘI O REGULĂ CARE SE RATEAZĂ DES: injectoarele cu index 10 sau " +
        "mai mic au altă calibrare și NU pot fi amestecate cu cele de " +
        "index 11 sau mai mare pe același rând de cilindri. Deci dacă " +
        "vânzătorul zice că a schimbat \"două\", întreabă ce index au " +
        "toate șase, nu doar cele noi. " +
        "Codul piesei actuale e 13538616079. " +
        "(verificat pe surse independente, septembrie 2026)",
    },
    {
      ce: "pompa de înaltă presiune (HPFP)",
      cand: "oricând, fără avertisment",
      cost_lei: [1800, 4000],
      gravitate: "mare",
      semne: "se oprește din mers, pornire lungă sau refuză să pornească",
      intreaba: ["s-a schimbat pompa de înaltă presiune cu versiunea revizuită?"],
      nota:
        "A existat o rechemare formală DOAR în America de Nord. Mașinile " +
        "europene puteau primi reparația din bunăvoință, deci întreabă la " +
        "BMW cu seria de șasiu ce s-a făcut efectiv - nu presupune nimic.",
    },
    {
      ce: "actuatoarele de wastegate și turbinele",
      cand: "peste 120.000 km",
      cost_lei: [2800, 11000],
      gravitate: "mare",
      semne: "zornăit metalic la ralanti, pierdere de presiune",
      intreaba: ["se aude vreun zgomot metalic la ralanti, cu motorul cald?"],
      nota: "Două turbine înseamnă dublu de multe puncte de cedare. E prețul pentru 306 CP.",
    },
    {
      ce: "pompa de apă electrică și termostatul",
      cand: "între 80.000 și 120.000 km",
      cost_lei: [1800, 3500],
      gravitate: "mare",
      semne: "niciunul dinainte - se oprește brusc, iar temperatura urcă rapid",
      intreaba: ["s-a schimbat pompa de apă? la ce km?"],
    },
    {
      ce: "scurgeri de ulei de la carcasa filtrului și capacul culbutorilor",
      cand: "peste 100.000 km",
      cost_lei: [1400, 3500],
      gravitate: "mica",
      semne: "ulei pe lateralul motorului, miros de ars",
      intreaba: [],
    },
    {
      ce: "conducta de aer sub presiune, din plastic, crapă",
      cand: "oricând",
      cost_lei: [500, 1400],
      gravitate: "mica",
      semne: "pierdere bruscă de putere, ca și cum ar fi cedat turbina",
      intreaba: [],
      nota: "Piesă ieftină care sperie rău. Există variante metalice.",
    },
    {
      ce: "calamină pe supapele de admisie",
      cand: "peste 100.000 km",
      cost_lei: [900, 1800],
      gravitate: "mica",
      semne: "pierdere treptată de putere",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "bmw-n53",
  nume: "BMW N53 3.0 benzină cu injecție directă (6 cilindri)",
  verificat: false,
  // Fratele mai mare al lui N43, cu exact aceleași necazuri de injectoare.
  potrivire: {
    marci: ["bmw"],
    combustibil: "benzina",
    cc: [2450, 3010],
    ani: [2007, 2013],
    // N-a fost niciodată în Seria 1: acolo 125i și 130i sunt N52 aspirat.
    titluNu: /\bm?[1-8]?35\s?i\b|\bm\s?[24]\b|\b1[0-9]{2}\s?i\b/i,
  },
  modele: ["Seria 3 E90 (325i/330i)", "Seria 5 E60/F10 (523i/525i/530i)", "Seria 7"],
  probleme: [
    {
      ce: "injectoare piezo care pierd combustibil peste noapte",
      cand: "oricând",
      cost_lei: [4000, 12000],
      gravitate: "mare",
      semne:
        "mers neregulat sau rateuri în primele 30 de secunde de la pornirea " +
        "de dimineață, care se liniștesc pe măsură ce motorul se încălzește",
      intreaba: [
        "are vreun rateu sau mers neregulat la pornirea de dimineață?",
        "s-au schimbat injectoarele? câte?",
      ],
      nota:
        "Defectul care desparte N53 de N52. Un set complet poate costa mai " +
        "mult decât face mașina. De aia proba de dimineață, cu motorul " +
        "complet rece, e obligatorie - la cald nu se vede nimic.",
    },
    {
      ce: "pompa de înaltă presiune",
      cand: "la orice kilometraj",
      cost_lei: [2800, 5000],
      gravitate: "mare",
      semne: "pornire lungă sau refuză să pornească",
      intreaba: ["s-a schimbat pompa de înaltă presiune?"],
    },
    {
      ce: "senzorul de NOx",
      cand: "oricând",
      cost_lei: [1200, 2500],
      gravitate: "medie",
      semne: "consum crescut, coduri de noxe",
      intreaba: [],
    },
    {
      ce: "pompa de apă electrică",
      cand: "între 80.000 și 130.000 km",
      cost_lei: [2000, 4000],
      gravitate: "mare",
      semne: "dă puține semne dinainte; risc de supraîncălzire",
      intreaba: ["s-a schimbat pompa de apă?"],
    },
    {
      ce: "garnitura carcasei filtrului de ulei",
      cand: "peste 80.000 km",
      cost_lei: [1000, 2400],
      gravitate: "mica",
      semne: "ulei pe partea dreaptă a motorului",
      intreaba: [],
    },
    {
      ce: "blocatorul electronic de volan (ELV)",
      cand: "oricând",
      cost_lei: [1000, 3000],
      gravitate: "medie",
      semne: "mașina nu mai pornește deloc, cu mesaj de coloană de direcție",
      intreaba: ["ți-a dat vreodată eroare la blocatorul de volan?"],
      nota: "Te lasă în parcare fără avertisment. Pornește și oprește de câteva ori la vizionare.",
    },
  ],
});

olxmfRegisterEngine({
  id: "bmw-n57",
  nume: "BMW N57 3.0d (6 cilindri)",
  verificat: false,
  potrivire: { marci: ["bmw"], combustibil: "diesel", cc: [2900, 3010], ani: [2008, 2017] },
  modele: ["Seria 3 E90/F30 (330d)", "Seria 5 F10 (530d)", "Seria 7 F01", "X3", "X5", "X6"],
  bun:
    "Succesorul lui M57 și, ca el, unul dintre cele mai bune diesel-uri " +
    "făcute de BMW: 300.000 km cu întreținere corectă e documentat. E " +
    "vizibil mai robust decât patru-cilindrii N47 din 520d. Ce costă la " +
    "el nu e blocul, ci sistemul de emisii din jurul lui.",
  probleme: [
    {
      ce: "răcitorul EGR crapă intern - RECHEMARE pentru risc de incendiu",
      cand: "producție din august 2010 încolo, pe VIN",
      cost_lei: [0, 2500],
      gravitate: "mare",
      semne: "pierdere de antigel fără pată vizibilă",
      intreaba: [
        "s-a făcut rechemarea de răcitor EGR? cere-mi confirmarea de la BMW",
      ],
      nota:
        "Cea mai importantă verificare de pe orice diesel BMW modern. " +
        "Rechemarea s-a reluat în mai multe runde - 2018, 2019, 2021, 2024 - " +
        "cu piese actualizate, deci o mașină rezolvată într-o rundă veche " +
        "poate avea nevoie din nou. Reparația e gratuită indiferent de " +
        "vârstă. Nu cumpăra fără confirmare pe seria de șasiu.",
    },
    {
      ce: "actuatorul turbinei",
      cand: "peste 120.000 km",
      cost_lei: [1800, 5500],
      gravitate: "medie",
      semne: "ezitare sau pierdere bruscă de putere la accelerare în treaptă mare, intrare în avarie",
      intreaba: ["a intrat vreodată în avarie?"],
      nota: "Cel mai frecvent defect raportat, alături de scurgerile de ulei.",
    },
    {
      ce: "lanțul de distribuție se întinde",
      cand: "de obicei peste 200.000 km",
      cost_lei: [8000, 15000],
      gravitate: "mare",
      semne: "zgomot dinspre spatele motorului",
      intreaba: ["s-a schimbat lanțul de distribuție?"],
      nota:
        "Ca la N47, lanțul e în spatele motorului. Diferența e că la N57 " +
        "apare mult mai târziu și mult mai rar - dar când apare, costă la fel.",
    },
    {
      ce: "fulia amortizor de vibrații de pe vibrochen",
      cand: "peste 150.000 km",
      cost_lei: [1400, 2600],
      gravitate: "medie",
      semne: "vibrații la ralanti; cauciucul din fulie crapă circular",
      intreaba: [],
      nota: "Dacă cedează, rupe cureaua de accesorii și te lasă în drum. Se vede cu ochiul liber.",
    },
    {
      ce: "filtrul de particule se înfundă",
      cand: "dacă mașina face numai drumuri scurte",
      cost_lei: [1200, 6000],
      gravitate: "medie",
      semne: "regenerări dese, martor aprins, intrare în avarie",
      intreaba: ["mașina a făcut drum lung sau numai oraș?"],
    },
    {
      ce: "senzori de NOx și sistemul SCR, pe exemplarele cu AdBlue",
      cand: "oricând",
      cost_lei: [1800, 5500],
      gravitate: "medie",
      semne: "avertismente de AdBlue, iar la limită mașina refuză să mai pornească",
      intreaba: ["ai avut vreodată erori de AdBlue?"],
    },
    {
      ce: "clapetele de turbulență din admisie",
      cand: "peste 150.000 km",
      cost_lei: [1800, 4500],
      gravitate: "medie",
      semne: "coduri de eroare, pierdere de putere",
      intreaba: [],
    },
    {
      ce: "scurgeri de ulei de la capacul culbutorilor și carcasa filtrului",
      cand: "peste 120.000 km",
      cost_lei: [1400, 3500],
      gravitate: "mica",
      semne: "miros de ars, ulei pe galeria de evacuare",
      intreaba: [],
    },
    {
      ce: "modulul de bujii incandescente",
      cand: "oricând",
      cost_lei: [700, 1600],
      gravitate: "mica",
      semne: "pornire grea pe frig, probleme la regenerare",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "bmw-b58",
  nume: "BMW B58 3.0 benzină turbo (6 cilindri)",
  verificat: false,
  potrivire: {
    marci: ["bmw"],
    combustibil: "benzina",
    cc: [2900, 3010],
    ani: [2015, 2025],
    // Fără graniță de cuvânt după "drive": în "xDrive40i" urmează cifra
    // direct. Iar "45e" e hibridul plug-in, care are tot B58 sub capotă.
    titluDa: /\bm?[1-8]?40\s?i\b|drive\s?40\s?i\b|drive\s?45\s?e\b|\b[1-8]?45\s?e\b/i,
  },
  modele: ["Seria 1 M140i", "Seria 2 M240i", "Seria 3 340i/G20 M340i", "Seria 4 440i", "Seria 5 540i", "X3 M40i"],
  bun:
    "Considerat unul dintre cele mai bune motoare moderne de la BMW: nu " +
    "are niciun defect catastrofal cunoscut, iar exemplare de peste " +
    "200.000 km există cu blocul neatins. Ce cedează sunt garnituri și " +
    "plastice de răcire - previzibil, nu grav.",
  probleme: [
    {
      ce: "garnitura carcasei filtrului de ulei pierde ANTIGEL, nu doar ulei",
      cand: "de obicei între 80.000 și 120.000 km",
      cost_lei: [1400, 4500],
      gravitate: "mare",
      semne:
        "nivelul de antigel scade încet, fără baltă; depuneri albe, " +
        "cristalizate, în jurul carcasei filtrului de ulei",
      intreaba: [
        "a scăzut vreodată nivelul de antigel?",
        "s-a schimbat garnitura de la carcasa filtrului de ulei?",
      ],
      nota:
        "Slăbiciunea recunoscută a familiei B58 și motivul pentru care " +
        "nivelul de antigel se verifică la orice exemplar. Uleiul și " +
        "antigelul trec unul în celălalt - de aia contează mai mult decât " +
        "o scurgere obișnuită de ulei.",
    },
    {
      ce: "plasticele din sistemul de răcire",
      cand: "peste 100.000 km",
      cost_lei: [1000, 4500],
      gravitate: "medie",
      semne: "vas de expansiune fisurat, furtunuri casante, pierderi mici și repetate",
      intreaba: ["a avut vreodată avertisment de nivel scăzut de antigel?"],
    },
    {
      ce: "membrana de ventilație a carterului, din capacul culbutorilor",
      cand: "peste 100.000 km",
      cost_lei: [1600, 3500],
      gravitate: "medie",
      semne: "fum albăstrui, mers neregulat, consum de ulei",
      intreaba: [],
      nota:
        "Există o prelungire de garanție pentru piesa asta, dar e a BMW " +
        "America de Nord și nu acoperă mașinile europene. Aici o plătești tu.",
    },
    {
      ce: "garniturile de la solenoizii VANOS",
      cand: "peste 80.000 km",
      cost_lei: [700, 1600],
      gravitate: "mica",
      semne: "ralanti neregulat, coduri de distribuție variabilă",
      intreaba: [],
    },
    {
      ce: "joc la actuatorul de wastegate",
      cand: "peste 80.000 km",
      cost_lei: [700, 2600],
      gravitate: "mica",
      semne: "zornăit metalic la ralanti și la accelerație ușoară",
      intreaba: [],
      nota: "Un zgomot ușor îl au multe și e mai mult cosmetic. Unul puternic și constant, nu.",
    },
    {
      ce: "bucșele și rulmenții diferențialului spate",
      cand: "peste 100.000 km",
      cost_lei: [1400, 6000],
      gravitate: "medie",
      semne: "pocnituri la accelerare, sau vuiet care crește cu viteza",
      intreaba: [],
    },
    {
      ce: "clema de prindere a cablului de frână de mână se rupe",
      cand: "oricând",
      cost_lei: [350, 1000],
      gravitate: "mica",
      semne: "zgomot de frecare metalică dinspre tunelul central, la accelerare",
      intreaba: [],
      nota: "Piesă de câțiva lei, dar cablul ajunge să frece pe cardan. Se aude clar în probă.",
    },
  ],
});

olxmfRegisterEngine({
  id: "bmw-zf-8hp",
  nume: "Cutie automată ZF 8HP (8 trepte, BMW)",
  verificat: false,
  potrivire: { marci: ["bmw"], ani: [2011, 2025], cutie: "automata" },
  modele: ["Seria 1 F20", "Seria 3 F30/G20", "Seria 5 F10/G30", "Seria 7", "X3", "X5"],
  bun:
    "Una dintre cele mai bune cutii automate montate pe ceva de serie: " +
    "rapidă, lină și cu reputație foarte solidă. Spre deosebire de " +
    "predecesoarea ZF 6HP, la ea se raportează puține probleme.",
  probleme: [
    {
      ce: "uleiul de cutie, prezentat ca fiind pe viață",
      cand: "recomandat la 80.000-100.000 km",
      cost_lei: [1500, 3000],
      gravitate: "mica",
      semne: "schimbări mai puțin fine sau ezitare, pe măsură ce uleiul îmbătrânește",
      intreaba: ["s-a schimbat uleiul de cutie? la ce kilometraj?"],
      nota:
        "Cutia e solidă, dar mitul de 'ulei pe viață' e același ca la ZF " +
        "6HP. Schimbul costă puțin față de o reparație și e singurul lucru " +
        "care chiar contează la ea.",
    },
  ],
});
