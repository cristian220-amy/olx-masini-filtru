/* =========================================================
   motoare/modele-9.js - BMW Seria 3 E90 și Seria 5 E60
   ---------------------------------------------------------
   Aveam doar F30 pe Seria 3 și nimic pe Seria 5, deși E90 și E60 sunt
   printre cele mai vândute BMW-uri de pe OLX la prețuri accesibile.

   Tema comună a amândurora: motorul nu e ce te costă. La E90 e lanțul
   lui N47, la E60 sunt clapetele lui M57 și electronica îmbătrânită.
   ========================================================= */

olxmfRegisterModel({
  id: "bmw-seria3-e90",
  nume: "BMW Seria 3 E90/E91/E92",
  verificat: false,
  potrivire: { marca: "bmw", model: "seria 3", ani: [2005, 2012] },

  rezumat:
    "Generația care a vândut cel mai bine dintre toate Seriile 3, și cea " +
    "care se găsește acum la prețuri mici. Șasiul e excelent și piesele " +
    "se găsesc oriunde. Ce decide totul e motorul de sub capotă - la " +
    "diesel, diferența dintre M47TU2 și N47 face zeci de mii de lei.",

  ce_conteaza:
    "La 320d: M47TU2 nu are problema de lanț, N47 o are, iar lanțul stă " +
    "în SPATELE motorului, lângă volantă - ca să ajungi la el, se scoate " +
    "motorul. Nu te lua după an sau facelift ca să afli care e: citește " +
    "codul de pe bloc sau cere confirmarea de la BMW pe seria de șasiu.",

  verdict: {
    cumpara_daca:
      "e M47TU2 cu clapetele blindate, sau N47 cu lanț schimbat documentat " +
      "și fără niciun zgomot la pornirea la rece",
    evita_daca:
      "e N47 care zăngăne dimineața, sau n-are niciun act de întreținere - " +
      "pe motorul ăsta, istoricul de ulei contează mai mult decât kilometrajul",
  },

  intretinere: { anual_lei: [3500, 7000], la_km: 15000 },

  probleme: [
    {
      ce: "apă în portbagaj, care corodează modulul de senzori de parcare",
      cand: "oricând",
      cost_lei: [200, 1500],
      gravitate: "mica",
      semne: "umezeală sub mochetă; senzorii de parcare încep să dea rateuri",
      intreaba: [],
      nota: "Intră pe la garniturile de stopuri și pe la grilele de aerisire. Defectele electrice par fără legătură între ele.",
    },
    {
      ce: "ambreiaj și volantă bimasă, pe variantele cu manuală",
      cand: "peste 100.000-150.000 km",
      cost_lei: [2500, 5000],
      gravitate: "medie",
      semne: "vibrații la plecarea din loc, zornăit care dispare la apăsarea ambreiajului",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Află exact ce motor are, nu ce an",
      cum:
        "La 320d: varianta de 177 CP a intrat în vânzare în septembrie " +
        "2007, iar din primăvara lui 2010 au coexistat 184 CP pe versiunea " +
        "normală și 163 CP pe EfficientDynamics. Nu există o lună de " +
        "schimbare curată. Cere codul de motor din acte sau confirmarea de " +
        "la BMW pe VIN.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Cere-i să NU pornească mașina înainte să ajungi",
      cum:
        "La N47, proba la rece e singurul test care contează cu adevărat, " +
        "și e singurul pe care vânzătorul îl poate anula pornind-o " +
        "dimineața. Spune-i explicit.",
    },
    {
      faza: "La mașină",
      ce: "Pornește-l tu, complet rece, și ascultă dinspre SPATELE motorului",
      cum:
        "Zăngănit metalic oriunde între 1 și 30 de secunde înseamnă lanț " +
        "și întinzător uzate. E cea mai scumpă reparație obișnuită de pe " +
        "piață, fiindcă se scoate motorul.",
    },
    {
      faza: "La mașină",
      ce: "Ridică mocheta din portbagaj",
      cum: "Umezeală = infiltrații pe la stopuri sau aerisiri, care mănâncă modulele electronice.",
    },
    {
      faza: "În probă",
      ce: "Accelerează apăsat din turație mică, în treaptă mare",
      cum: "Ezitare sau pierdere bruscă de putere = actuator de turbină gripat.",
    },
    {
      faza: "În probă",
      ce: "Dacă e automată, simte trecerile între trepte",
      cum:
        "Smucituri sau întârziere la cuplare = mecatronică. Și cere " +
        "factura de ulei de cutie: BMW a vândut-o cu ulei 'pe viață', dar " +
        "nu e - se schimbă la 80.000-100.000 km.",
    },
  ],

  rechemari: [
    {
      ce: "Cablul pozitiv de baterie se poate freca - pierdere TOTALĂ de curent în mers",
      ani: "campanie germană din mai 2019, exemplare fabricate martie 2007 - iulie 2011",
      gravitate: "critica",
      nota: "Rămâi fără instalație electrică din mers. Se verifică pe VIN.",
    },
    {
      ce: "Răcitorul EGR cedează intern - risc de incendiu",
      ani: "motoare N47 fabricate din august 2010, pe perioade diferite de la un model la altul",
      gravitate: "critica",
      nota: "Nu acoperă toate N47-urile. Se verifică doar cu seria de șasiu.",
    },
    {
      ce: "Acțiune tehnică pentru lanțul de distribuție, mai amplă decât schimbarea întinzătorului",
      ani: "N47 pe 18d/20d/23d fabricate 1 februarie 2007 - 24 decembrie 2008",
      gravitate: "critica",
    },
    { ce: "Airbaguri Takata", ani: "2005-2011; în special exemplarele cu volan de schimb", gravitate: "critica" },
    {
      ce: "Cablajul motorașului de ventilație se poate supraîncălzi - risc de INCENDIU",
      ani: "fabricație decembrie 2004 - iulie 2011",
      gravitate: "critica",
      nota: "Acoperă aproape toată producția generației. Se verifică pe VIN.",
    },
  ],
});

olxmfRegisterModel({
  id: "bmw-seria5-e60",
  nume: "BMW Seria 5 E60/E61",
  verificat: false,
  potrivire: { marca: "bmw", model: "seria 5", ani: [2003, 2010] },

  rezumat:
    "Mult confort și putere pentru bani puțini, cu M57-ul de 3.0d printre " +
    "cele mai durabile diesel-uri făcute vreodată - exemplare de peste " +
    "300.000 km sunt obișnuite. Prețul mic de achiziție ascunde însă o " +
    "mașină complexă, cu electronică îmbătrânită și suspensie scumpă.",

  ce_conteaza:
    "La diesel, alegerea motorului decide totul: 530d are M57, care NU " +
    "are problema de lanț; 520d de după 2007 are N47, care o are. " +
    "Șase cilindri, mai mult confort ȘI mai puțin risc - de aia 530d e " +
    "de multe ori alegerea mai deșteaptă decât 520d, chiar dacă bea mai mult.",

  verdict: {
    cumpara_daca:
      "e 530d cu clapetele blindate și cutia cu ulei schimbat - varianta " +
      "cea mai liniștită din toată gama",
    evita_daca:
      "clapetele originale sunt încă montate, cutia n-a fost niciodată " +
      "făcută, sau iDrive-ul dă semne de cedare",
  },

  intretinere: { anual_lei: [4000, 8000], la_km: 15000 },

  probleme: [
    {
      ce: "calculatorul de iDrive (CCC) cedează",
      cand: "oricând, de la ciclurile de căldură",
      cost_lei: [900, 3000],
      gravitate: "medie",
      semne: "ecran negru, reporniri, întârzieri mari la comenzi",
      intreaba: ["funcționează iDrive-ul complet? navigația, radioul, clima?"],
    },
    {
      ce: "cablajul din balamaua capacului de portbagaj se rupe",
      cand: "peste 150.000 km, de la îndoirea repetată",
      cost_lei: [500, 1800],
      gravitate: "mica",
      semne: "stopuri care nu mai merg, portbagaj care nu se descuie",
      intreaba: [],
    },
    {
      ce: "bucșele brațelor de suspensie față crapă",
      cand: "peste 120.000 km",
      cost_lei: [1000, 2200],
      gravitate: "medie",
      semne: "direcție vagă, pocnituri peste denivelări, uzură neuniformă a cauciucurilor",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă dacă s-au blindat clapetele de admisie",
      cum:
        "E cea mai importantă întrebare de pe orice M57. Dopurile costă " +
        "câteva sute de lei; o bucată de clapetă înghițită de motor costă " +
        "zeci de mii. Dacă sunt încă originale, pune blindarea ca prima " +
        "cheltuială după cumpărare.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Întreabă de uleiul de cutie",
      cum:
        "Cutia ZF a fost vândută cu ulei 'pe viață'. Nu e. Fără niciun " +
        "schimb după 100.000 km, pune costul în ofertă - e mult mai ieftin " +
        "decât o mecatronică.",
    },
    {
      faza: "La mașină",
      ce: "Umblă prin tot iDrive-ul, nu doar prin ecranul principal",
      cum: "Pâlpâire, reporniri sau răspuns lent înseamnă calculator pe ducă.",
    },
    {
      faza: "La mașină",
      ce: "Verifică stopurile și descuierea portbagajului",
      cum: "Nu merg = cablaj rupt în balama. Ieftin ca piesă, enervant ca manoperă.",
    },
    {
      faza: "În probă",
      ce: "Simte trecerile între trepte, la cald",
      cum: "Schimbări dure, ezitare sau întârziere la cuplare = mecatronică sau ulei vechi.",
    },
    {
      faza: "În probă",
      ce: "Treci peste denivelări la viteză mică și ascultă în față",
      cum: "Pocnituri = bucșe de brațe. Verifică și uzura cauciucurilor pe interior.",
    },
  ],

  rechemari: [
    {
      ce: "Încălzitorul filtrului de motorină - scurtcircuit, risc de incendiu",
      ani: "fabricație august - noiembrie 2009",
      gravitate: "critica",
    },
    {
      ce: "Încălzitorul filtrului de motorină - pătrundere de umezeală",
      ani: "fabricație august 2008 - iunie 2009",
      gravitate: "critica",
    },
    {
      ce: "Mecanismul clapetelor din galeria de admisie",
      ani: "diesel M57 fabricate 2003-2006",
      gravitate: "critica",
    },
    { ce: "Conexiunea cablului de baterie din portbagaj", ani: "fabricație 2003-2010", gravitate: "normala" },
    { ce: "Airbaguri Takata", ani: "perioade selectate - se verifică pe VIN", gravitate: "critica" },
  ],
});
