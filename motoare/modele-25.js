/* =========================================================
   motoare/modele-25.js - Mercedes B-Class W246, GLA X156,
                          Vito / V-Class W447
   ---------------------------------------------------------
   Cu lotul ăsta, familia de compacte Mercedes e completă: A-Class
   W176, B-Class W246, CLA C117 și GLA X156 sunt aceeași mașină pe
   dedesubt, cu patru caroserii diferite. Același motor M270, aceeași
   cutie 7G-DCT, aceleași riscuri.

   Merită spus limpede, fiindcă schimbă cum se caută: dacă ai găsit
   un B200 prea scump, un A200 sau un CLA 200 de aceeași vârstă îți
   dau exact aceeași mecanică.

   Și W447, care e a doua generație de Vito - plus V-Class, care e
   același vehicul cu scaune și geamuri.
   ========================================================= */

olxmfRegisterModel({
  id: "mb-w246",
  nume: "Mercedes-Benz B-Class W246",
  verificat: false,
  potrivire: { marca: "mercedes-benz", model: "clasa b", ani: [2011, 2019] },

  rezumat:
    "Monovolum compact, pe aceeași platformă cu A-Class W176, CLA și " +
    "GLA. Mai spațios și cu poziție de șofat mai înaltă decât A-Class, " +
    "de aia se vinde bine la familii și la oameni mai în vârstă. Se " +
    "cumpără cu 10.600-15.300 de euro.",

  ce_conteaza:
    "MANUALĂ SAU 7G-DCT, ca la toată familia. Și un lucru în plus " +
    "care contează la alegere: B-Class NU are infiltrația prin " +
    "grilele din bara spate pe care o are A-Class W176. Dacă alegi " +
    "între cele două, ăsta e un punct real în favoarea lui B.",

  verdict: {
    cumpara_daca:
      "e cu manuală, sau cu DCT și schimburi de ulei de cutie documentate",
    evita_daca: "e DCT de oraș, din 2011-2014, fără istoric",
  },

  intretinere: { anual_lei: [2800, 5500], la_km: 15000 },

  probleme: [
    {
      ce: "releul principal cedează și mașina rămâne complet fără curent",
      cand: "oricând",
      cost_lei: [500, 1400],
      gravitate: "medie",
      semne: "mașina se oprește complet, fără niciun semn dinainte",
      intreaba: [],
      nota:
        "Piesa e ieftină și stă sub podea, lângă schimbătorul de " +
        "viteze. Merită știut, fiindcă simptomul - mașină complet " +
        "moartă - trimite gândul la baterie sau la alternator, și " +
        "oamenii plătesc degeaba pentru amândouă.",
    },
    {
      ce: "frâna de mână electrică se blochează",
      cand: "de la vârstă",
      cost_lei: [1000, 2500],
      gravitate: "medie",
      semne: "avertizare pe bord, frâna rămâne trasă",
      intreaba: [],
    },
    {
      ce: "garnitura capacului de culbutori pierde ulei pe galeria de evacuare",
      cand: "peste 80.000-120.000 km",
      cost_lei: [700, 1600],
      gravitate: "mica",
      semne: "miros de ulei ars",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă: manuală sau DCT",
      cum: "Cea mai mare diferență de risc dintre două exemplare la același preț.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Întreabă la câți km se face schimbul de ulei",
      cum:
        "Mercedes dă până la 25.000 km. Exemplarele întreținute la " +
        "10.000-15.000 ajung mult mai sănătoase. Îți spune ce fel de " +
        "proprietar a avut mașina.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Verifică pe VIN limitatorul de curent de pornire",
      cum:
        "Se poate supraîncălzi - risc de incendiu. Fabricație " +
        "februarie 2014 - februarie 2017.",
    },
    {
      faza: "La mașină",
      ce: "Pornire la RECE, ascultă 3 secunde",
      cum: "Zornăit peste 2-3 secunde = întinzător de lanț. Du-te dimineața.",
    },
    {
      faza: "În probă",
      ce: "Urmărește acul de temperatură",
      cum:
        "Trebuie să urce și să stea. Dacă rămâne rece sau oscilează, " +
        "e carcasa de termostat.",
    },
    {
      faza: "În probă",
      ce: "Dacă e DCT, 10 minute prin trafic de mers-oprit",
      cum: "Smucituri la plecare, vibrații la 20-40 km/h, ezitare.",
    },
  ],

  rechemari: [
    {
      ce: "Airbagul șoferului se poate declanșa de la descărcare electrostatică",
      ani: "fabricație noiembrie 2011 - iulie 2017",
      gravitate: "critica",
    },
    {
      ce: "Limitatorul de curent de pornire se supraîncălzește - risc de incendiu",
      ani: "fabricație februarie 2014 - februarie 2017",
      gravitate: "critica",
    },
    {
      ce: "Furtunul de vacuum al servofrânei cedează",
      ani: "fabricație aprilie 2011 - aprilie 2013; campanie britanică",
      gravitate: "critica",
    },
    {
      ce: "Îmbinarea axului de direcție (4692030)",
      ani: "fabricație 30 noiembrie 2016 - 14 iulie 2017",
      gravitate: "critica",
    },
    {
      ce: "Sistemul de recunoaștere a ocupantului de pe scaunul pasagerului (9190204)",
      ani: "fabricație 28 august 2014 - 2 noiembrie 2017",
      gravitate: "importanta",
    },
  ],
});

olxmfRegisterModel({
  id: "mb-gla-x156",
  nume: "Mercedes-Benz GLA X156",
  verificat: false,
  potrivire: { marca: "mercedes-benz", model: "gla", ani: [2013, 2020] },

  rezumat:
    "Primul crossover compact de la Mercedes, pe aceeași platformă cu " +
    "A-Class, B-Class și CLA. Practic e un A-Class ridicat. Se cumpără " +
    "cu 13.400-17.500 de euro.",

  ce_conteaza:
    "Pe versiunea DIESEL, cutia cu dublu ambreiaj se uzează mai " +
    "repede decât pe benzină, fiindcă un diesel are cuplu mai mare de " +
    "jos. Se manifestă de pe la 70.000 km, adică devreme. Varianta cu " +
    "manuală elimină riscul complet.",

  verdict: {
    cumpara_daca:
      "e cu manuală, a mers și pe drum lung, și nu zornăie la rece",
    evita_daca:
      "e diesel cu DCT, de oraș, fără schimburi de ulei de cutie " +
      "documentate - acolo se adună două riscuri deodată",
  },

  intretinere: { anual_lei: [3000, 6000], la_km: 15000 },

  probleme: [
    {
      ce: "garniturile de la carcasa de filtru și răcitor de ulei pierd",
      cand: "de la vârstă, când se întăresc",
      cost_lei: [1400, 2800],
      gravitate: "medie",
      semne: "urme de ulei pe lateralul motorului, miros de ulei ars",
      intreaba: [],
    },
    {
      ce: "hayonul electric nu mai funcționează",
      cand: "de la vârstă",
      cost_lei: [1000, 2500],
      gravitate: "mica",
      semne: "nu se mai deschide sau închide automat",
      intreaba: [],
      nota: "Probează-l de câteva ori la vizionare.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă: manuală sau DCT",
      cum:
        "Pe diesel, diferența e mai mare decât pe benzină: ambreiajele " +
        "se uzează de pe la 70.000 km.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Dacă e fabricat în 2014, verifică pe VIN campania de întinzător",
      cum:
        "Inelul de etanșare de la întinzătorul de lanț pierde ulei - " +
        "poate ajunge risc de incendiu. Acoperă fabricație februarie - " +
        "noiembrie 2014. E cea mai importantă de pe mașina asta.",
    },
    {
      faza: "La mașină",
      ce: "Pornire la RECE - verificarea numărul unu",
      cum:
        "Motorul trebuie să fi stat peste noapte. Zornăit metalic peste " +
        "2-3 secunde = lanț întins. Peste 5 secunde, pleacă. Pe OM651 " +
        "lanțul e în SPATELE motorului, deci manopera e mare.",
    },
    {
      faza: "La mașină",
      ce: "Ridică capacul de motor și uită-te în jurul injectoarelor",
      cum:
        "Depuneri negre crustoase = garniturile de cupru cedate. " +
        "Prinse devreme sunt ieftine, lăsate sunt scumpe.",
    },
    {
      faza: "În probă",
      ce: "Dacă e DCT, manevre lente într-o parcare",
      cum:
        "Bagi înainte și înapoi de mai multe ori, pornești lin din " +
        "prima. Cauți tremurat, pocnituri sau ezitare.",
    },
  ],

  rechemari: [
    {
      ce: "Inelul de etanșare de la întinzătorul de lanț pierde ulei",
      ani: "fabricație februarie - noiembrie 2014",
      gravitate: "critica",
      nota: "Pierderea de ulei poate ajunge, în cazuri extreme, risc de incendiu.",
    },
    {
      ce: "Împământarea de airbag - declanșare de la descărcare electrostatică",
      ani: "fabricație 2014-2015",
      gravitate: "critica",
    },
    {
      ce: "Alezajul cruciei de la axul de direcție",
      ani: "fabricație din 2016, deci doar exemplarele redenumite GLA 200 d",
      gravitate: "critica",
    },
  ],
});

olxmfRegisterModel({
  id: "mb-vito-w447",
  nume: "Mercedes-Benz Vito / V-Class W447",
  verificat: false,
  potrivire: { marca: "mercedes-benz", model: "vito", ani: [2014, 2025] },

  rezumat:
    "A doua generație de Vito, și baza pentru V-Class - practic " +
    "același vehicul, dar cu scaune, geamuri și interior de mașină de " +
    "familie. V-Class e singurul monovolum de lux de pe piața " +
    "europeană și se vinde cu 54.000-82.000 de euro; un Vito dubă " +
    "costă o fracțiune.",

  ce_conteaza:
    "USILE GLISANTE ELECTRICE, pe exemplarele care le au. Cablurile " +
    "din interior se rup sau se întind, iar roțile dințate de plastic " +
    "se sparg, și ușa se blochează. Se probează gratuit la vizionare " +
    "și mulți oameni uită - pe un vehicul de familie cu copii, o ușă " +
    "blocată nu e un moft.",

  verdict: {
    cumpara_daca:
      "a mers regulat pe drum lung, ușile merg curat, și nu are " +
      "istoric de senzori de NOx schimbați de mai multe ori",
    evita_daca:
      "a făcut numai drumuri scurte - la un diesel mare cu DPF și " +
      "AdBlue, ăsta e cel mai prost mod de folosire",
  },

  intretinere: { anual_lei: [4000, 7500], la_km: 15000 },

  probleme: [
    {
      ce: "ușile glisante electrice se blochează",
      cand: "de la uzură - cabluri rupte și roți dințate sparte",
      cost_lei: [1000, 5000],
      gravitate: "medie",
      semne:
        "ușa se oprește la jumătate, scrâșnește, sau ezită când o " +
        "comanzi",
      intreaba: ["s-a umblat vreodată la ușile glisante?"],
      nota:
        "VERIFICARE GRATUITĂ: deschizi și închizi fiecare ușă electric " +
        "de mai multe ori, și din cheie, și de pe buton, și de la " +
        "mâner. Trebuie să meargă curat de fiecare dată.",
    },
    {
      ce: "pernele de suspensie pneumatică pierd (pe exemplarele care o au)",
      cand: "de la vârstă",
      cost_lei: [3500, 10000],
      gravitate: "medie",
      semne: "vehiculul lăsat într-un colț dimineața",
      intreaba: ["are suspensie pneumatică sau arcuri normale?"],
      nota: "E opțiune. Un exemplar pe arcuri scoate riscul din calcul.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Verifică pe VIN campania de pompă de antigel",
      cum:
        "E risc de INCENDIU și acoperă fabricație de prin noiembrie " +
        "2020 până în noiembrie 2021. Prima verificare, înaintea " +
        "oricărei alteia.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Și campania de conductă de la filtrul de motorină",
      cum:
        "Se freacă și poate pierde motorină. Fabricație iulie 2020 - " +
        "aprilie 2022.",
    },
    {
      faza: "La mașină",
      ce: "Probează fiecare ușă glisantă, de trei ori, din trei locuri",
      cum: "Din cheie, de pe buton, de la mâner. Gratuit și des uitat.",
    },
    {
      faza: "La mașină",
      ce: "Cu motorul CALD, la ralanti, ascultă deasupra motorului",
      cum:
        "Ticăit metalic ritmic care urcă odată cu turația = culbutori " +
        "și came uzate pe OM654. 5.000-12.000 de lei. Exemplarele de " +
        "după 2019 au piese revizuite.",
    },
    {
      faza: "La mașină",
      ce: "Uită-te pe bord după avertizări de AdBlue",
      cum:
        "Și întreabă dacă s-au schimbat senzori de NOx. De mai multe " +
        "ori înseamnă un sistem care dă bătăi de cap.",
    },
    {
      faza: "În probă",
      ce: "Urmărește cum schimbă cutia la viteză mică",
      cum:
        "Smucituri sau ezitare la 9G-Tronic se rezolvă de multe ori cu " +
        "o resetare a adaptărilor, deci ieftin. Merită diagnosticat " +
        "corect înainte de a accepta o ofertă de cutie schimbată.",
    },
  ],

  rechemari: [
    {
      ce: "Pompa de antigel - risc de incendiu",
      ani: "fabricație cel puțin noiembrie 2020 - noiembrie 2021",
      gravitate: "critica",
    },
    {
      ce: "Conducta de scurgere de la filtrul de motorină se freacă și pierde",
      ani: "fabricație iulie 2020 - aprilie 2022",
      gravitate: "critica",
    },
    {
      ce: "Conductele de frână montate greșit - pierdere de lichid",
      ani: "fabricație 28 noiembrie 2018 - 6 mai 2019",
      gravitate: "critica",
    },
    {
      ce: "Tetierele se pot desprinde",
      ani: "fabricație 8 martie - 3 mai 2019 și 9 - 28 octombrie 2019",
      gravitate: "importanta",
    },
    {
      ce: "Capacul de baterie de sub scaun - risc de incendiu",
      ani: "doar exemplarele cu baterie auxiliară sub scaunul dreapta față, până la 4 mai 2019",
      gravitate: "critica",
    },
  ],
});
