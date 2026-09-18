/* =========================================================
   motoare/modele-8.js - Skoda Octavia, generațiile 1-4
   ---------------------------------------------------------
   Octavia e, după Golf, cea mai vândută mașină de pe OLX - și pe partea
   de break n-are concurență reală la raportul spațiu/preț.

   O observație care se repetă: la Octavia, faceliftul schimbă MOTORUL,
   nu doar farurile. La Mk2 RS, exemplarele de dinainte de 2008 au
   curea, cele de după au lanț. Sunt două mașini diferite cu același
   nume și aceeași putere.
   ========================================================= */

olxmfRegisterModel({
  id: "skoda-octavia-mk1",
  nume: "Skoda Octavia Mk1",
  verificat: false,
  potrivire: { marca: "skoda", model: "octavia", ani: [1996, 2010] },

  rezumat:
    "Construită pe aceeași platformă cu Golf 4 și Leon 1, cu motoare VAG " +
    "clasice și piese ieftine peste tot. La 20+ ani, mecanica e cea mai " +
    "mică grijă: conteaza tabla, cauciucul îmbătrânit și dacă i s-a " +
    "schimbat uleiul cum trebuie.",

  ce_conteaza:
    "Furtunul de vacuum al servofrânei crapă de bătrânețe la toate " +
    "exemplarele - a existat și o acțiune pentru el. Se verifică oricum, " +
    "indiferent ce zice istoricul.",

  verdict: {
    cumpara_daca: "are acte de ulei și de curea de distribuție, iar tabla e sănătoasă",
    evita_daca: "nu are niciun act de întreținere - pe un motor turbo de vârsta asta, aia e loterie curată",
  },

  intretinere: { anual_lei: [2200, 4000], la_km: 15000 },

  probleme: [
    {
      ce: "furtunul de vacuum al servofrânei crapă",
      cand: "la toate, e defect de vârstă",
      cost_lei: [200, 900],
      gravitate: "mare",
      semne: "pedala de frână devine tare, frânare slabă",
      intreaba: [],
      nota: "Se verifică la orice exemplar, chiar dacă acțiunea de service apare ca făcută.",
    },
    {
      ce: "macarale de geam și închidere centralizată",
      cand: "oricând",
      cost_lei: [250, 900],
      gravitate: "mica",
      semne: "geam care cade în ușă, centralizată capricioasă",
      intreaba: [],
    },
    {
      ce: "bielete și bucșe de brațe",
      cand: "peste 120.000 km",
      cost_lei: [500, 1500],
      gravitate: "mica",
      semne: "pocnituri peste denivelări, direcție imprecisă",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "La mașină",
      ce: "Scoate bușonul de ulei și uită-te pe dedesubt",
      cum:
        "Depunere maro, groasă, ca un nămol, înseamnă că uleiul s-a " +
        "schimbat rar sau cu ce nu trebuie. Pe motoarele turbo, nămolul " +
        "omoară turbina. Zece secunde, cea mai bună verificare de pe mașină.",
    },
    {
      faza: "La mașină",
      ce: "Apasă pedala de frână cu motorul pornit, apoi oprit",
      cum: "Pedală tare sau frânare slabă = furtun de vacuum crăpat la servofrână.",
    },
    {
      faza: "În probă",
      ce: "Ascultă zornăit metalic la ralanti, apoi apasă ambreiajul",
      cum: "Dacă zgomotul dispare când apeși, e volanta bimasă.",
    },
  ],

  rechemari: [
    {
      ce: "Furtunul de vacuum al servofrânei se poate fisura",
      ani: "fabricație 1996-2004",
      gravitate: "critica",
    },
    {
      ce: "Conector de cablaj pentru airbagurile laterale, montat greșit",
      ani: "perioade selectate de producție",
      gravitate: "critica",
    },
  ],
});

olxmfRegisterModel({
  id: "skoda-octavia-mk2",
  nume: "Skoda Octavia Mk2",
  verificat: false,
  potrivire: { marca: "skoda", model: "octavia", ani: [2004, 2013] },

  rezumat:
    "Platforma PQ35, aceeași cu Golf 5/6 și Leon 2. Spațiu de clasă " +
    "superioară la preț de compactă, iar breakul rămâne unul dintre cele " +
    "mai practice lucruri care se vând pe OLX. Mecanic e o generație " +
    "solidă, cu condiția să știi exact ce motor ai sub capotă.",

  ce_conteaza:
    "FACELIFTUL DIN 2008 SCHIMBĂ MOTORUL, nu doar farurile. La versiunile " +
    "de 2.0 benzină, exemplarele de dinainte au EA113 cu CUREA, cele de " +
    "după au EA888 cu LANȚ. Aceeași putere, același nume, dar liste de " +
    "griji complet diferite. Codul de motor e pe eticheta de pe capacul " +
    "de distribuție sau în cartea de service.",

  verdict: {
    cumpara_daca:
      "știi codul de motor și ai dovada verificării potrivite pentru el - " +
      "tachet la EA113, întinzător de lanț la EA888",
    evita_daca: "zăngăne la pornirea la rece, sau are rugină pe hayon și praguri",
  },

  intretinere: { anual_lei: [2800, 5000], la_km: 15000 },

  probleme: [
    {
      ce: "rugină pe hayon, praguri și aripi",
      cand: "mai ales pe exemplarele de dinainte de 2008",
      cost_lei: [900, 4500],
      gravitate: "medie",
      semne: "vopsea umflată; rugina pornește din interior spre exterior",
      intreaba: ["s-a sudat sau vopsit ceva?"],
    },
    {
      ce: "volantă bimasă, mai ales pe versiunile puternice",
      cand: "peste 120.000 km",
      cost_lei: [2500, 5500],
      gravitate: "medie",
      semne: "zornăit la ralanti care dispare la apăsarea ambreiajului, vibrații la plecare",
      intreaba: ["s-a schimbat ambreiajul și volanta?"],
      nota: "Cuplul mare de pe versiunile de 170 CP o uzează vizibil mai repede decât pe un 1.9.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă codul de motor, nu doar capacitatea",
      cum:
        "La 2.0 benzină: BWA înseamnă EA113 cu curea și grija e tachetul " +
        "pompei de înaltă presiune; CCZA înseamnă EA888 cu lanț și grija e " +
        "întinzătorul. La 2.0 diesel: BMN e pompe-duze, CEGA e common-rail " +
        "de după 2008 și e varianta mai liniștită.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Dacă e diesel BMN, verifică acțiunea de injectoare pe VIN",
      cum:
        "A existat o acțiune pentru injectoarele piezo de pe motoarele PD " +
        "de 170 CP, dar nu a fost o singură campanie europeană: în Marea " +
        "Britanie a fost înregistrată fără cod, în Cehia sub alt cod, iar " +
        "acoperirea diferă de la o țară la alta. Singurul răspuns real vine " +
        "dintr-o verificare pe VIN, în țara primei înmatriculări.",
    },
    {
      faza: "La mașină",
      ce: "Pornește-l complet rece (doar la EA888 / CCZA)",
      cum:
        "Orice zăngănit care ține mai mult de o secundă înseamnă întinzător " +
        "uzat. Atenție: lipsa zgomotului NU garantează că e bun - de aia " +
        "contează și actele, nu doar urechea.",
    },
    {
      faza: "La mașină",
      ce: "Ridică mocheta din portbagaj și verifică marginea hayonului",
      cum: "Rugina pornește dinăuntru, deci se vede afară abia târziu.",
    },
    {
      faza: "În probă",
      ce: "Dacă e diesel, citește încărcarea filtrului de particule cu un tester",
      cum:
        "Nivel mare de funingine sau regenerări foarte dese înseamnă mașină " +
        "de drumuri scurte. Codul P2015 înseamnă clapetele din galerie.",
    },
  ],

  rechemari: [
    { ce: "Airbaguri Takata", ani: "diverse date de producție 2004-2013", gravitate: "critica",
      nota: "Cea mai răspândită de pe generația asta." },
    {
      ce: "Pierdere de tracțiune la cutia DSG de 6 trepte - alerta europeană 1507/09",
      ani: "fabricație septembrie 2008 - august 2009",
      gravitate: "critica",
      nota: "Numai pe exemplarele cu DSG de șase trepte. Software de calculator de cutie.",
    },
    {
      ce: "Calculatorul de ABS/ESP - campania 45F4",
      ani: "exemplare selectate, fereastră 2008-2010 care diferă de la o piață la alta",
      gravitate: "critica",
      nota: "Nu se aplică la toate. Se verifică pe VIN.",
    },
  ],
});

olxmfRegisterModel({
  id: "skoda-octavia-mk3",
  nume: "Skoda Octavia Mk3",
  verificat: false,
  potrivire: { marca: "skoda", model: "octavia", ani: [2013, 2020] },

  rezumat:
    "Trecerea pe platforma MQB a adus motoare mai bune și o mașină " +
    "vizibil mai rafinată, fără să piardă spațiul. E, probabil, cea mai " +
    "echilibrată generație de Octavia de pe piața second: destul de nouă " +
    "cât să aibă motoare corecte, destul de veche cât să nu aibă " +
    "problemele de software ale lui Mk4.",

  ce_conteaza:
    "Cutia decide cel mai mult. DQ200, cea uscată de 7 trepte, are cel " +
    "mai prost istoric; DQ250, cea udă de 6 trepte, e net mai liniștită; " +
    "manuala n-are niciuna dintre griji. Pe orice DSG, cere factura de " +
    "schimb de ulei de cutie.",

  verdict: {
    cumpara_daca: "are manuală sau DQ250 cu ulei schimbat documentat, iar pompa de apă e făcută sau bugetată",
    evita_daca: "are DQ200 cu istoric de smucituri, sau trapă panoramică cu urme de infiltrații",
  },

  intretinere: { anual_lei: [3000, 5500], la_km: 15000 },

  probleme: [
    {
      ce: "trapa panoramică: se înfundă tuburile de scurgere și cedează motorașul",
      cand: "oricând, pe exemplarele care o au",
      cost_lei: [900, 3500],
      gravitate: "medie",
      semne: "pete pe plafonieră, mochetă umedă, trapă care se mișcă greu",
      intreaba: ["s-au curățat vreodată scurgerile de la trapă?"],
      nota:
        "Apa care intră pe aici ajunge la module electronice și produce " +
        "defecte care par fără legătură. Dacă exemplarul are trapă, " +
        "verificarea nu e opțională.",
    },
  ],

  checklist: [
    {
      faza: "La mașină",
      ce: "Caută urme de antigel sub mașină, în zona termostatului",
      cum:
        "Pompa de apă și carcasa de termostat sunt din plastic și crapă " +
        "între 60.000 și 100.000 km. E cel mai frecvent defect al " +
        "motoarelor de pe generația asta.",
    },
    {
      faza: "La mașină",
      ce: "Dacă are trapă panoramică, pipăie plafoniera pe margini",
      cum: "Umezeală sau pete = scurgeri înfundate. Verifică și mocheta sub picioare, în față.",
    },
    {
      faza: "La mașină",
      ce: "Dacă e RS de 2013-2016, citește codul turbinei",
      cum:
        "Codurile care se termină în 702N sunt seria veche, predispusă la " +
        "cedare. 722 sau mai nou e varianta revizuită. E o verificare rară " +
        "tocmai fiindcă e concretă - se vede direct pe piesă.",
    },
    {
      faza: "În probă",
      ce: "Dacă e DSG, condu-l 10 minute prin trafic cu opriri dese",
      cum:
        "Smucituri, ezitare la plecare sau pocnituri dinspre diferențial " +
        "înseamnă mecatronică. Și cere factura de ulei de cutie: la 60.000 " +
        "km pentru cea de 6 trepte, 120.000 pentru cea de 7.",
    },
  ],

  rechemari: [
    { ce: "Airbaguri Takata", ani: "airbagurile Skoda afectate ajung până în 2018 - se verifică pe VIN", gravitate: "critica" },
    { ce: "Carcasa rulmentului de roată spate", ani: "fabricație august 2017", gravitate: "critica" },
    {
      ce: "Ghidajul tetierei de pe bancheta spate, sudat insuficient - campania 72I3",
      ani: "fabricație mai - august 2018",
      gravitate: "normala",
    },
    { ce: "Inelul de siguranță al fuliei de la sistemul de direcție", ani: "fabricație 2019", gravitate: "critica" },
  ],
});

olxmfRegisterModel({
  id: "skoda-octavia-mk4",
  nume: "Skoda Octavia Mk4",
  verificat: false,
  potrivire: { marca: "skoda", model: "octavia", ani: [2020, 2024] },

  rezumat:
    "Spațiu aproape de Passat la preț de Golf, cu motoare bune și " +
    "consumuri mici. Problema generației nu e mecanică: e software. " +
    "Aceleași necazuri de multimedia ca la Golf 8, cu care împarte " +
    "platforma - iar în anchetele de fiabilitate a ieșit mai prost decât " +
    "predecesoarea nu din cauza avariilor grave, ci a numărului mare de " +
    "defecte electronice mărunte.",

  ce_conteaza:
    "Anul contează pentru electronică, nu pentru motor. Exemplarele de " +
    "după 2022, cu software actualizat, sunt vizibil mai suportabile zi " +
    "de zi decât cele din 2020-2021.",

  verdict: {
    cumpara_daca: "e din 2022 încolo, cu software la zi, și ai verificat rechemările pe VIN",
    evita_daca: "te enervează repede o multimedia care îngheață, sau faci doar drumuri scurte cu varianta diesel",
  },

  intretinere: { anual_lei: [3000, 5500], la_km: 15000 },

  probleme: [
    {
      ce: "multimedia MIB3: ecran care îngheață, se restartează sau pierde setările",
      cand: "mai ales pe exemplarele 2020-2021",
      cost_lei: [0, 2500],
      gravitate: "medie",
      semne: "ecran negru, reporniri în mers, sunet care dispare, climatizare care nu răspunde",
      intreaba: ["ce versiune de software are? s-au făcut toate actualizările?"],
      nota:
        "Defectul care definește generația. Uneori se rezolvă gratuit prin " +
        "actualizare, alteori a fost nevoie de piese - de aia intervalul " +
        "începe de la zero.",
    },
    {
      ce: "amortizoarele de serie își pierd eficiența mai devreme decât ar trebui",
      cand: "raportat la inspecțiile tehnice germane",
      cost_lei: [1200, 3000],
      gravitate: "mica",
      semne: "mașina se leagănă după denivelare, ține mai prost drumul",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Verifică pe VIN campania de la 4-18 aprilie 2023",
      cum:
        "Prezoanele de roată spate și fuzeta se pot rupe. E o fereastră de " +
        "producție de exact două săptămâni, dar e cea mai serioasă chestie " +
        "mecanică a generației.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Dacă e PHEV (iV), întreabă de rechemarea 93O5",
      cum:
        "Siguranța de înaltă tensiune, risc de incendiu, fabricație " +
        "decembrie 2019 - februarie 2022. Dacă nu s-a făcut, nu e de " +
        "negociat - e motiv de renunțare.",
    },
    {
      faza: "La mașină",
      ce: "Umblă 15 minute prin toată multimedia, nu doar prin meniul principal",
      cum:
        "Bluetooth, CarPlay sau Android Auto, climatizare, radio, navigație. " +
        "Apoi oprește și repornește mașina și vezi cât durează până pornește " +
        "ecranul.",
    },
    {
      faza: "În probă",
      ce: "Dacă e diesel, citește încărcarea filtrului de particule",
      cum:
        "Funingine multă sau regenerări foarte dese = mașină de oraș. " +
        "Verifică și nivelul de AdBlue și dacă există avertismente de SCR.",
    },
  ],

  rechemari: [
    {
      ce: "Prezoanele de roată spate și fuzeta se pot rupe - campania 42N1",
      ani: "fabricație 4-18 aprilie 2023",
      gravitate: "critica",
    },
    {
      ce: "DOAR la PHEV (iV): siguranța de înaltă tensiune, risc de incendiu - rechemarea 93O5",
      ani: "fabricație decembrie 2019 - februarie 2022",
      gravitate: "critica",
      nota: "Singura critică de siguranță a variantei hibride. Nefăcută, e motiv de renunțare.",
    },
    {
      ce: "Covorașul de protecție termică de lângă servofrână, montat greșit - campania 47U5",
      ani: "exemplare cu DSG, fereastră definită de producție",
      gravitate: "critica",
      nota:
        "Sursele o descriu ușor diferit - o dată ca serie limitată cu " +
        "servofrână electromecanică, altă dată ca mașini cu volan pe " +
        "dreapta și DSG. România e volan pe stânga, deci probabil nu se " +
        "aplică - dar se lămurește doar cu VIN-ul, nu cu presupuneri.",
    },
    {
      ce: "Defecțiune la sistemul de apel de urgență eCall",
      ani: "fabricație noiembrie 2019 - mai 2020",
      gravitate: "normala",
    },
    {
      ce: "Capacul compartimentului motor prins insuficient - campania 10H6",
      ani: "2.0 TSI fabricate 2020-2022",
      gravitate: "normala",
    },
  ],
});
