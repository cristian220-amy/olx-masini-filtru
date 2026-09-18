/* =========================================================
   motoare/modele-23.js - Mercedes A-Class W176, ML W164, Vito W639
   ---------------------------------------------------------
   Cele trei caroserii care completează primul lot Mercedes: o mașină
   mică, un SUV și o utilitară.

   Vito-ul e primul vehicul comercial din tot proiectul. Merită
   spus de ce: la noi se vinde masiv, nimeni nu face extensii pentru
   utilitare, iar cumpărătorul de dubă riscă mai mult decât cel de
   berlină - o dubă de 5.000 de euro cu șasiul putred nu se repară,
   se casează.
   ========================================================= */

olxmfRegisterModel({
  id: "mb-w176",
  nume: "Mercedes-Benz A-Class W176",
  verificat: false,
  potrivire: { marca: "mercedes-benz", model: "clasa a", ani: [2012, 2018] },

  rezumat:
    "Prima A-Class care arată ca o mașină normală, nu ca un monovolum " +
    "înalt. Interior clar peste clasa ei, construcție bună, motoare " +
    "mici turbo. Se cumpără cu 10.000-14.000 de euro.",

  ce_conteaza:
    "MANUALĂ SAU 7G-DCT. Cutia cu dublu ambreiaj e cel mai mare risc " +
    "financiar al mașinii, și se vede DOAR la viteză mică, în trafic. " +
    "Pe drum deschis merge perfect chiar și când are probleme. Dacă " +
    "faci mult oraș, manuala nu e varianta mai slabă - e alegerea " +
    "corectă.",

  verdict: {
    cumpara_daca:
      "e cu manuală, sau cu 7G-DCT dar cu istoric de schimb de ulei la cutie",
    evita_daca:
      "e automată, a trăit numai în oraș, și nu vezi nicio hârtie de " +
      "întreținere la cutie",
  },

  intretinere: { anual_lei: [3000, 5800], la_km: 15000 },

  probleme: [
    {
      ce: "apa intră prin grilele de aerisire din bara spate",
      cand: "oricând, de la garnituri cedate",
      cost_lei: [400, 2200],
      gravitate: "medie",
      semne:
        "mochetă umedă în picioarele din spate, apă sub podeaua " +
        "portbagajului, miros de umezeală",
      intreaba: ["s-a umblat vreodată la infiltrațiile din spate?"],
      nota:
        "Defect tipic al modelului. VERIFICARE GRATUITĂ: pipăi mocheta " +
        "în ambele locuri din spate și ridici podeaua portbagajului. " +
        "Se face în treizeci de secunde și e primul lucru pe care " +
        "trebuie să-l faci la mașina asta.",
    },
    {
      ce: "tampoanele de motor se uzează",
      cand: "peste 100.000 km",
      cost_lei: [900, 1800],
      gravitate: "mica",
      semne: "vibrații mai mari la ralanti, mișcare de motor la ambalare",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă: manuală sau automată",
      cum: "E cea mai importantă întrebare de pe mașina asta, și se pune prin mesaj.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Întreabă la câți km se face schimbul de ulei",
      cum:
        "Mercedes dă intervale lungi. Exemplarele întreținute la " +
        "10.000-15.000 km ajung mult mai sănătoase la 200.000 decât " +
        "cele la 25.000. Îți spune ce fel de proprietar a avut mașina.",
    },
    {
      faza: "La mașină",
      ce: "Pipăi mocheta din spate și ridică podeaua portbagajului",
      cum: "Orice umezeală = grilele de aerisire din bara spate.",
    },
    {
      faza: "La mașină",
      ce: "Pornire la RECE, ascultă primele secunde",
      cum:
        "Zornăit metalic peste 2-3 secunde = întinzător de lanț. Pe " +
        "mașina asta e motiv de plecat, nu de negociat.",
    },
    {
      faza: "În probă",
      ce: "Dacă e automată, minimum 10 minute în trafic de mers-oprit",
      cum:
        "Cauți smucituri la plecarea din loc, vibrații la 20-40 km/h, " +
        "ezitare la schimbarea treptelor. Pe centură nu se vede nimic.",
    },
  ],

  rechemari: [
    {
      ce: "Airbagul șoferului - împământare insuficientă la coloana de direcție",
      ani: "fabricație 2012-2017",
      gravitate: "critica",
      nota: "NU e o campanie de tip Takata, e altceva.",
    },
    {
      ce: "Articulația de direcție - alezaj neconform",
      ani: "fabricație 30 noiembrie 2016 - 14 iulie 2017",
      gravitate: "critica",
    },
    {
      ce: "Sistemul de recunoaștere a ocupantului de pe scaunul pasagerului (9190204)",
      ani: "fabricație 28 august 2014 - 2 noiembrie 2017, pe serii anume",
      gravitate: "importanta",
    },
  ],
});

olxmfRegisterModel({
  id: "mb-w164",
  nume: "Mercedes-Benz ML W164",
  verificat: false,
  potrivire: { marca: "mercedes-benz", model: "ml", ani: [2005, 2011] },

  rezumat:
    "SUV mare cu tracțiune integrală permanentă, care se cumpără azi " +
    "cu 5.300-8.900 de euro. Motorul V6 diesel e solid și trece de " +
    "300.000 km. Ca la toate mașinile mari și vechi de la Mercedes, " +
    "riscul nu e motorul - e ce e în jurul lui.",

  ce_conteaza:
    "ARE SAU N-ARE SUSPENSIE PNEUMATICĂ (AIRMATIC). E opțiune, nu " +
    "standard, iar diferența de risc între cele două variante e " +
    "enormă. Un exemplar pe arcuri normale îți scoate din calcul o " +
    "cheltuială de 2.800-8.000 de lei care, pe o mașină de peste " +
    "cincisprezece ani, e aproape sigură.",

  verdict: {
    cumpara_daca:
      "e pe arcuri normale, are rechemarea de tulumbă de frână " +
      "confirmată pe VIN, și nu vezi ulei în V-ul motorului",
    evita_daca:
      "stă strâmb dimineața, sau vezi ulei adunat pe cablajul de sub " +
      "galeria de admisie",
  },

  intretinere: { anual_lei: [4500, 8500], la_km: 15000 },

  probleme: [
    {
      ce: "pernele de suspensie AIRMATIC pierd, apoi cedează compresorul",
      cand: "de obicei după 8-10 ani, pe exemplarele care o au",
      cost_lei: [2800, 8000],
      gravitate: "mare",
      semne: "mașina lăsată într-un colț dimineața, compresor care merge mult",
      intreaba: ["are AIRMATIC sau arcuri normale?"],
      nota:
        "Ordinea contează: întâi pierde o pernă, apoi compresorul se " +
        "arde încercând să compenseze. Prinsă la timp, plătești o " +
        "pernă. Lăsată, plătești și compresorul.",
    },
    {
      ce: "lanțul de la cutia de transfer se întinde",
      cand: "peste 150.000 km",
      cost_lei: [1200, 5000],
      gravitate: "medie",
      semne: "clicuri sau pocnituri sub sarcină, la accelerație",
      intreaba: [],
      nota:
        "Se aude, nu se vede. La probă, accelerează din mers, nu doar " +
        "de pe loc.",
    },
    {
      ce: "modulul SAM din spate se udă prin garniturile de stopuri",
      cand: "de la vârstă",
      cost_lei: [1000, 2800],
      gravitate: "medie",
      semne: "defecte electrice în spate, mai multe deodată",
      intreaba: [],
      nota:
        "Verificare gratuită: ridică mocheta din portbagaj și pipăie. " +
        "Umezeală acolo înseamnă că apa a ajuns deja la modul.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Verifică pe VIN rechemarea de tulumbă de frână",
      cum:
        "Carcasa tulumbei de frână se corodează - e siguranță, nu " +
        "confort. Campania britanică R/2022/137 acoperă fabricație " +
        "1 martie 2005 - 4 februarie 2013, dar pe serii anume, nu pe " +
        "tot intervalul. Se confirmă doar pe VIN.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Verifică și rechemarea de senzor de vibrochen",
      cum:
        "Pe motoarele OM642 fabricate 2006-2007, senzorul putea ceda " +
        "și mașina rămânea complet fără putere, fără să mai " +
        "repornească. Rechemare britanică R/2008/149.",
    },
    {
      faza: "La mașină",
      ce: "Uită-te ADÂNC în V-ul motorului, pe cablajul de sub admisie",
      cum:
        "Ulei acolo = garniturile de la răcitorul de ulei. 3.000-6.500 " +
        "de lei, fiindcă se desface galeria ca să ajungi.",
    },
    {
      faza: "La mașină",
      ce: "Ridică capacul de motor și uită-te în jurul injectoarelor",
      cum: "Smoală neagră tare = garniturile de cupru cedate.",
    },
    {
      faza: "La mașină",
      ce: "Dacă are AIRMATIC: vino dimineața, după ce a stat peste noapte",
      cum: "Toate patru colțurile trebuie să fie la aceeași înălțime.",
    },
    {
      faza: "În probă",
      ce: "Accelerează din mers și ascultă dinspre centru",
      cum: "Clicuri sub sarcină = lanțul de la cutia de transfer.",
    },
  ],

  rechemari: [
    {
      ce: "Carcasa tulumbei de frână se corodează",
      ani: "fabricație 1 martie 2005 - 4 februarie 2013, pe serii anume",
      gravitate: "critica",
      nota: "A ajuns doar la o parte din exemplarele din interval. Se confirmă pe VIN.",
    },
    {
      ce: "Senzorul de vibrochen poate ceda - pierdere totală de putere, fără repornire",
      ani: "motoare OM642 fabricate 2006-2007",
      gravitate: "critica",
    },
    {
      ce: "Infiltrații la hayonul electric, cu deteriorarea calculatorului",
      ani: "exemplare din 2009, dacă îl au",
      gravitate: "importanta",
    },
    { ce: "Airbaguri Takata", ani: "se stabilește pe VIN", gravitate: "critica" },
  ],
});

olxmfRegisterModel({
  id: "mb-vito-w639",
  nume: "Mercedes-Benz Vito / Viano W639",
  verificat: false,
  potrivire: { marca: "mercedes-benz", model: "vito", ani: [2003, 2014] },

  rezumat:
    "A doua generație de Vito, mult mai bine făcută decât prima. Se " +
    "găsește ca dubă, ca dubă cu scaune (Mixto) sau ca microbuz " +
    "(Viano). Motorul e OM646, același ca pe C-Class, cu lanț " +
    "dimensionat pentru toată viața motorului. Se cumpără cu " +
    "3.800-7.600 de euro.",

  ce_conteaza:
    "RUGINA STRUCTURALĂ. Pe o utilitară asta nu e cosmetică, e " +
    "criteriul. Majoritatea exemplarelor rămase au ceva, iar cele " +
    "vopsite alb, din țări unde se pune sare pe drum, sunt cele mai " +
    "expuse. O dubă de 5.000 de euro cu șasiul putred nu se repară " +
    "economic - se casează. Dacă nu poți ridica mașina pe elevator, " +
    "nu ai cum să știi ce cumperi.",

  verdict: {
    cumpara_daca:
      "ai văzut-o de dedesubt pe elevator și tabla e sănătoasă, iar " +
      "injectoarele sunt curate",
    evita_daca:
      "nu poți face inspecția pe dedesubt - la o utilitară asta nu e " +
      "un compromis acceptabil",
  },

  intretinere: { anual_lei: [3000, 6000], la_km: 15000 },

  probleme: [
    {
      ce: "rugină structurală: praguri, podea, pasaje de roată, marginile ușilor",
      cand: "pe majoritatea exemplarelor rămase dinainte de 2010",
      cost_lei: [2000, 9000],
      gravitate: "mare",
      semne:
        "tablă care cedează la apăsare, rugină care se cojește, " +
        "umflături sub vopsea",
      intreaba: ["pot să o ridic pe elevator înainte să mă decid?"],
      nota:
        "Se verifică în locurile pe care nu le vezi stând în picioare: " +
        "pragurile de sub ornamentele de plastic, podeaua de sub șina " +
        "ușii glisante, pasajele de roată pe dinăuntru, marginile de " +
        "jos ale ușilor, punctele de prindere ale punților. Rugina " +
        "structurală e motiv de plecat, nu de negociat.",
    },
    {
      ce: "sincronul de treapta întâi se uzează (la manuală)",
      cand: "pe exemplarele folosite comercial, cu mult mers-oprit",
      cost_lei: [1000, 5000],
      gravitate: "medie",
      semne:
        "treapta întâi intră greu de pe loc, mai ales la rece; sau " +
        "sare din treaptă sub sarcină",
      intreaba: [],
      nota:
        "Verificare gratuită la probă: bagi în întâi de mai multe ori " +
        "de pe loc, la rece și apoi la cald. Trebuie să intre curat, " +
        "fără forță.",
    },
    {
      ce: "volanta bimasă și ambreiajul se uzează",
      cand: "de obicei între 100.000 și 180.000 km pe uz comercial",
      cost_lei: [2800, 5000],
      gravitate: "medie",
      semne: "zornăit la ralanti care dispare când apeși ambreiajul, vibrații la pornire",
      intreaba: [],
    },
    {
      ce: "mecanismul de geam se rupe și geamul cade în ușă",
      cand: "de la vârstă - piesa de plastic care ghidează cablul",
      cost_lei: [500, 1400],
      gravitate: "mica",
      semne: "geamul se mișcă strâmb, se blochează sau cade brusc",
      intreaba: [],
      nota: "Probează ambele geamuri, complet jos și complet sus.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă dacă o poți ridica pe elevator",
      cum:
        "La o utilitară de vârsta asta, ăsta nu e un moft. Un refuz e " +
        "el însuși un răspuns.",
    },
    {
      faza: "La mașină",
      ce: "Inspecție completă pe dedesubt",
      cum:
        "Praguri sub ornamente, podea sub șina ușii glisante, pasaje " +
        "pe dinăuntru, marginile de jos ale ușilor, prinderile de " +
        "punte. Exemplarele albe și cele nemetalizate merită atenție " +
        "în plus.",
    },
    {
      faza: "La mașină",
      ce: "Ridică capacul de motor și uită-te în jurul injectoarelor",
      cum:
        "Smoală neagră tare = garniturile de cupru cedate. Curat = " +
        "cineva le-a întreținut.",
    },
    {
      faza: "În probă",
      ce: "Bagă în treapta întâi de mai multe ori, de pe loc",
      cum: "La rece și la cald. Dacă intră greu sau sare, e sincronul.",
    },
    {
      faza: "În probă",
      ce: "Ascultă la ralanti, apoi apasă ambreiajul",
      cum: "Zornăit care dispare la apăsare = volantă bimasă.",
    },
  ],

  rechemari: [
    { ce: "Airbaguri Takata", ani: "se stabilește pe VIN", gravitate: "critica" },
  ],
});
