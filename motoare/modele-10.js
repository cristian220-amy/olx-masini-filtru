/* =========================================================
   motoare/modele-10.js - BMW Seria 3 E46 și Seria 5 F10
   ---------------------------------------------------------
   E46 e cea mai vândută BMW ieftină de pe OLX România, iar defectul ei
   emblematic n-are nicio legătură cu motorul: podeaua crapă în jurul
   prinderilor punții spate. Un motor perfect într-o caroserie crăpată
   nu valorează nimic - de aia stratul de model contează.
   ========================================================= */

olxmfRegisterModel({
  id: "bmw-seria3-e46",
  nume: "BMW Seria 3 E46",
  verificat: false,
  potrivire: { marca: "bmw", model: "seria 3", ani: [1998, 2006] },

  rezumat:
    "Generația pe care o caută cel mai des cineva care vrea primul BMW: " +
    "tracțiune spate, șase cilindri liniștiți și piese ieftine peste tot. " +
    "Motoarele chiar sunt durabile - 300.000 km e obișnuit. Problema e " +
    "vârsta caroseriei și, în special, un singur loc din podea.",

  ce_conteaza:
    "PODEAUA DIN JURUL PRINDERILOR PUNȚII SPATE crapă. E o slăbiciune de " +
    "construcție documentată, nu ghinion, și nu se vede decât dacă te uiți " +
    "dedesubt, cu mașina ridicată. E singurul defect de pe mașina asta " +
    "care poate transforma un chilipir în fier vechi.",

  verdict: {
    cumpara_daca:
      "podeaua din jurul punții spate e întreagă, sistemul de răcire a " +
      "fost refăcut și ai acte de întreținere",
    evita_daca:
      "n-ai putut să te uiți dedesubt, sau vezi fisuri ori suduri în jurul " +
      "prinderilor punții - acolo se oprește discuția, indiferent cât de " +
      "bine merge motorul",
  },

  intretinere: { anual_lei: [3000, 5500], la_km: 15000 },

  probleme: [
    {
      ce: "podeaua crapă în jurul prinderilor punții spate",
      cand: "pe exemplarele conduse apăsat sau pe drumuri proaste",
      cost_lei: [1800, 8000],
      gravitate: "mare",
      semne:
        "fisuri în tablă în jurul șuruburilor punții spate; uneori suduri " +
        "sau plăci de întărire montate deja",
      intreaba: ["s-a sudat sau întărit podeaua în zona punții spate?"],
      nota:
        "Defectul emblematic al lui E46. Trebuie ridicată mașina ca să-l " +
        "vezi - nu există alt mod. Dacă cineva a întărit deja zona cu plăci, " +
        "e un PLUS, nu un minus: înseamnă că știe mașina.",
    },
    {
      ce: "clipsuri de macara de geam",
      cand: "oricând",
      cost_lei: [350, 1200],
      gravitate: "mica",
      semne: "geamul cade brusc în ușă sau se blochează",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Găsește un service unde s-o poți ridica pe elevator",
      cum:
        "Fără asta nu poți verifica podeaua din jurul punții spate, care e " +
        "singurul defect care anulează afacerea. Merită cei 50 de lei.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Află CODUL de motor, nu anul",
      cum:
        "La 320i: M52TU de 2.0 litri până în august 2000, M54 de 2.2 din " +
        "septembrie. Schimbarea NU coincide cu faceliftul, deci există " +
        "mașini pre-facelift care au deja motorul nou. Cere codul din acte.",
    },
    {
      faza: "La mașină",
      ce: "Uită-te la podea, în jurul prinderilor punții spate",
      cum:
        "Cauți fisuri fine în tablă, în jurul șuruburilor. Curăță cu mâna " +
        "dacă e murdar. Suduri sau plăci de întărire înseamnă că s-a " +
        "reparat - întreabă cine și cere poze de la lucrare.",
    },
    {
      faza: "La mașină",
      ce: "Strânge cu mâna vasul de expansiune și furtunurile",
      cum:
        "Dacă sunt tari și casante, sunt originale de 20 de ani. O " +
        "supraîncălzire pe un bloc de aluminiu costă mai mult decât toată " +
        "răcirea schimbată preventiv.",
    },
    {
      faza: "La mașină",
      ce: "Ascultă la ralanti, lângă galeria de admisie",
      cum: "Zornăit sau ticăit = clapeta DISA. Ieftin de schimbat, scump dacă e înghițită de motor.",
    },
    {
      faza: "În probă",
      ce: "Accelerează din turație mică, în treaptă mare, cu motorul cald",
      cum: "Un gol de putere sub 3.000 rpm înseamnă garnituri de VANOS obosite.",
    },
  ],

  rechemari: [
    {
      ce: "Airbag pasager Takata - campanie mondială BMW",
      ani: "fabricație mai 1999 - august 2006",
      gravitate: "critica",
      nota:
        "ATENȚIE, aici e o capcană: a existat o rechemare ULTERIOARĂ, în " +
        "Marea Britanie, care înlocuiește un airbag Takata montat el însuși " +
        "într-o rechemare mai veche. Deci o mașină la care 's-a făcut " +
        "airbagul' poate avea totuși nevoie de lucrare. Se verifică pe VIN, " +
        "iar înlocuirea e gratuită indiferent de vârstă sau kilometraj.",
    },
    {
      ce: "Contactul de stop",
      ani: "fabricație 16 septembrie - 28 octombrie 1999",
      gravitate: "normala",
      nota:
        "Fereastra e mult mai îngustă decât se scrie de obicei pe internet - " +
        "șase săptămâni de producție, nu ani întregi.",
    },
    {
      ce: "Șurubul cuplajului de coloană de direcție - probabil NU se aplică",
      ani: "se citează des pentru 2001-2003, dar acțiunea documentată privea coroziunea axului inferior pe exemplare 1991-1998",
      gravitate: "normala",
      nota:
        "Cere numărul campaniei înainte să tratezi asta ca pe o lucrare " +
        "neefectuată. Probabil nu are legătură cu un E46.",
    },
  ],
});

olxmfRegisterModel({
  id: "bmw-seria5-f10",
  nume: "BMW Seria 5 F10/F11",
  verificat: false,
  potrivire: { marca: "bmw", model: "seria 5", ani: [2010, 2017] },

  rezumat:
    "Limuzină mare, liniștită pe autostradă, cu motoare diesel foarte " +
    "bune - N57-ul de 3.0 din 530d e printre cele mai solide făcute de " +
    "BMW. Ce o face scumpă nu e motorul, ci tot ce e în jurul lui: " +
    "emisii, direcție electrică și, pe break, suspensie pneumatică.",

  ce_conteaza:
    "La 520d, anul decide totul: până în 2015 e N47, cu lanțul în spatele " +
    "motorului; de la faceliftul din 2014-2015 e B47, care NU a repetat " +
    "problema aia. Iar la ORICE F10 diesel, o singură verificare contează " +
    "mai mult decât toate celelalte la un loc: RECHEMAREA DE RĂCITOR EGR, " +
    "care e risc de incendiu. S-a reluat " +
    "în mai multe runde - 2018, 2019, 2021, 2024 - cu piese actualizate, " +
    "deci o mașină rezolvată într-o rundă veche poate avea nevoie din nou. " +
    "Reparația e gratuită la BMW, indiferent de vârstă.",

  verdict: {
    cumpara_daca:
      "e 530d cu rechemarea de răcitor EGR confirmată pe VIN și cu " +
      "istoric de drum lung, nu de oraș",
    evita_daca:
      "e 520d cu N47 și fără dovadă de lanț, sau e break cu suspensie " +
      "pneumatică lăsată în spate",
  },

  intretinere: { anual_lei: [4000, 8000], la_km: 15000 },

  probleme: [
    {
      ce: "suspensia pneumatică spate, DOAR pe break și GT",
      cand: "peste 120.000 km",
      cost_lei: [2800, 6000],
      gravitate: "medie",
      semne: "spatele se lasă peste noapte; compresorul lucrează mult dimineața",
      intreaba: ["are suspensie pneumatică în spate? s-a schimbat ceva la ea?"],
      nota: "Berlina n-are așa ceva. Dacă te uiți la un break, lasă-l peste noapte și vezi dimineața.",
    },
    {
      ce: "apă în habitaclu, pe la garnitura coloanei de direcție",
      cand: "oricând",
      cost_lei: [350, 1600],
      gravitate: "medie",
      semne: "mochetă umedă în fața șoferului, miros de umezeală",
      intreaba: [],
      nota: "Apa ajunge la module electronice și produce defecte care par fără legătură între ele.",
    },
    {
      ce: "motorul de servodirecție electrică",
      cand: "oricând",
      cost_lei: [5000, 11000],
      gravitate: "mare",
      semne: "direcție care devine brusc grea, mesaje de eroare pe bord",
      intreaba: ["a dat vreodată eroare de direcție?"],
      nota: "Una dintre cele mai scumpe reparații de pe mașină și nu ține de motor deloc.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Sună la BMW cu VIN-ul pentru rechemarea de răcitor EGR",
      cum:
        "E cea mai importantă verificare de pe orice F10 diesel, fiindcă e " +
        "risc de incendiu. Întreabă explicit în CÂTE runde a fost inclusă " +
        "mașina și dacă toate s-au făcut - nu doar 'dacă s-a făcut'.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Dacă e fabricată decembrie 2010 - iunie 2011, întreabă de cardan",
      cum:
        "A existat o campanie pentru cuplajul elastic al cardanului, la " +
        "berlinele din fereastra aia: dacă cedează, pierzi tracțiunea în mers.",
    },
    {
      faza: "La mașină",
      ce: "Uită-te la fulia de pe vibrochen, în față",
      cum:
        "Cauciucul din ea crapă circular. Dacă cedează, rupe cureaua de " +
        "accesorii și te lasă în drum. Se vede cu ochiul liber.",
    },
    {
      faza: "La mașină",
      ce: "Caută ulei pe spatele motorului și pe galeria de evacuare",
      cum: "Miros de ars după mers = garnitura capacului de culbutori.",
    },
    {
      faza: "În probă",
      ce: "Rotește volanul complet, în ambele sensuri, la viteză mică",
      cum: "Direcția trebuie să fie uniform de ușoară. Orice zonă mai grea sau mesaj de eroare = servodirecție.",
    },
    {
      faza: "În probă",
      ce: "Accelerează apăsat din turație mică, în treaptă mare",
      cum: "Ezitare sau intrare în avarie = actuator de turbină.",
    },
  ],

  rechemari: [
    {
      ce: "Răcitorul EGR crapă intern - risc de INCENDIU",
      ani: "mai multe runde (2018, 2019, 2021, 2024); campania germană extinsă acoperă motoarele de șase cilindri fabricate din august 2010",
      gravitate: "critica",
      nota:
        "Cea mai serioasă de pe generația asta. Reparația e gratuită " +
        "indiferent de vârstă sau kilometraj. Reluată de mai multe ori cu " +
        "piese noi - întreabă în câte runde a fost inclusă mașina.",
    },
    {
      ce: "Cuplajul elastic al cardanului - pierderea tracțiunii în mers",
      ani: "campanie din 2017, berline fabricate decembrie 2010 - iunie 2011",
      gravitate: "critica",
    },
    {
      ce: "Conectorul pompei de apă electrice - pătrundere de lichid, risc de incendiu",
      ani: "fabricație 2012-2018",
      gravitate: "critica",
    },
    { ce: "Airbaguri Takata", ani: "fabricație 2010-2015", gravitate: "critica" },
    {
      ce: "Campanii care NU se aplică unui 530d european",
      ani: "-",
      gravitate: "normala",
      nota:
        "Se citează des, dar nu au legătură: campania pentru încălzitorul " +
        "de ventilație a carterului acoperă motoare N52 pe BENZINĂ, iar cea " +
        "de pompă de înaltă presiune e o acțiune americană pentru 535d. " +
        "Niciuna nu ajunge la un 530d european.",
    },
  ],
});
