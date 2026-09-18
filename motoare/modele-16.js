/* =========================================================
   motoare/modele-16.js - Audi Q3 8U, A1 8X, A3 8L, A4 B9
   ---------------------------------------------------------
   Cu astea, Audi are treisprezece caroserii și e complet: de la A1 la
   A6, de la 1996 la 2024.

   Se repetă o observație care merită spusă direct: la Audi, mai mult
   decât la BMW, CUTIA decide riscul. Aceeași mașină, același motor,
   dar cu multitronic, cu S-tronic uscat sau cu manuală înseamnă trei
   bugete complet diferite.
   ========================================================= */

olxmfRegisterModel({
  id: "audi-q3-8u",
  nume: "Audi Q3 8U",
  verificat: false,
  potrivire: { marca: "audi", model: "q3", ani: [2011, 2018] },

  rezumat:
    "Primul SUV compact Audi, pe aceeași platformă cu Tiguan 1. " +
    "Construcție bună, quattro pe bază de Haldex și motoare cunoscute " +
    "din toată gama. Problemele nu vin din mașină, ci din cum e folosită: " +
    "un SUV mic ajunge de obicei să facă drumuri scurte, iar asta e fix " +
    "ce nu suportă un diesel modern.",

  ce_conteaza:
    "FACELIFTUL DIN 2015 schimbă motorul: înainte e EA189, adică exact " +
    "motorul din Dieselgate; după, e EA288, cu AdBlue și fără povestea " +
    "aia. Schimbarea s-a făcut ÎN CURSUL lui 2015, deci anul singur nu-ți " +
    "spune - trebuie codul de motor sau seria de șasiu.",

  verdict: {
    cumpara_daca:
      "e un facelift cu EA288, a făcut și drum lung, iar dacă e quattro " +
      "are uleiul de Haldex schimbat",
    evita_daca:
      "e EA189 la care actualizarea de emisii n-a fost făcută, sau a trăit " +
      "numai în oraș",
  },

  intretinere: { anual_lei: [3000, 5500], la_km: 15000 },

  probleme: [],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Află ce motor are: EA189 sau EA288",
      cum:
        "Schimbarea s-a făcut în cursul lui 2015, odată cu faceliftul - " +
        "deci un exemplar din 2015 poate fi oricare dintre ele. Cere codul " +
        "de motor sau verifică pe seria de șasiu.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Verifică pe VIN rechemarea de frână de mână electrică",
      cum:
        "Pe exemplarele fabricate iunie 2014 - noiembrie 2016 a existat o " +
        "rechemare: frâna de mână electrică putea lăsa stopurile stinse. E " +
        "chestiune de siguranță, nu de confort.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Dacă e quattro, întreabă de uleiul de Haldex",
      cum:
        "Se schimbă la circa 60.000 km. Dacă n-a fost făcut niciodată, " +
        "mașina poate fi deja doar cu tracțiune față fără să-ți spună " +
        "nimeni - Haldex-ul nu aprinde niciun martor când moare.",
    },
    {
      faza: "La mașină",
      ce: "Cere o citire a filtrului de particule",
      cum:
        "Încărcare mare de funingine sau regenerări nereușite = mașină de " +
        "oraș. La un SUV mic folosit la școală și la magazin, ăsta e " +
        "scenariul cel mai probabil.",
    },
    {
      faza: "În probă",
      ce: "Ascultă la ralanti, apoi apasă ambreiajul (la manuală)",
      cum: "Zornăit care dispare la apăsare = volantă bimasă.",
    },
  ],

  rechemari: [
    {
      ce: "Actualizare de emisii pe motoarele EA189 (Dieselgate)",
      ani: "exemplarele pre-facelift; se stabilește pe VIN",
      gravitate: "critica",
      nota: "Contează și legal, și la revânzare. Verifică, nu presupune.",
    },
    {
      ce: "Frâna de mână electrică poate lăsa stopurile stinse",
      ani: "fabricație iunie 2014 - noiembrie 2016",
      gravitate: "critica",
    },
    { ce: "Airbaguri Takata", ani: "se stabilește pe VIN", gravitate: "critica" },
  ],
});

olxmfRegisterModel({
  id: "audi-a1-8x",
  nume: "Audi A1 8X",
  verificat: false,
  potrivire: { marca: "audi", model: "a1", ani: [2010, 2018] },

  rezumat:
    "Mașină mică premium pe platforma lui Polo. Bine construită și " +
    "economică, dar cu o contradicție de bază pe versiunile diesel: e o " +
    "mașină de oraș cu un motor care are nevoie de drum lung.",

  ce_conteaza:
    "Un diesel mic folosit exclusiv prin oraș își distruge filtrul de " +
    "particule, indiferent cât de bine e întreținut. Dacă tu faci numai " +
    "drumuri scurte, varianta pe benzină e pur și simplu alegerea " +
    "corectă - nu o compromisă.",

  verdict: {
    cumpara_daca: "e pe benzină cu manuală, sau diesel cu istoric real de drum lung",
    evita_daca: "e diesel cu S-tronic uscat și a trăit numai în oraș - acolo se adună două riscuri deodată",
  },

  intretinere: { anual_lei: [2200, 4200], la_km: 15000 },

  probleme: [
    {
      ce: "arcurile de suspensie se corodează și se rup",
      cand: "mai ales unde se împrăștie sare",
      cost_lei: [700, 1800],
      gravitate: "medie",
      semne: "zgomot metalic peste denivelări; mașina stă strâmb",
      intreaba: [],
      nota: "Cele din spate cedează primele. Se văd dacă te uiți la roată.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "La diesel, întreabă ce s-a făcut EXACT la rechemarea de emisii",
      cum:
        "La motoarele de 1.6, reparația n-a fost doar software: s-a montat " +
        "și o piesă fizică în galeria de admisie. Deci întrebarea corectă " +
        "nu e 's-a făcut?', ci 'ce s-a montat?'.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Dacă are S-tronic uscat, întreabă de acțiunea de ulei de cutie",
      cum:
        "Pe exemplarele fabricate mai 2010 - iunie 2013 a existat o " +
        "acțiune de schimbare a uleiului, fiindcă depunerile puteau " +
        "produce scurtcircuit. A fost o acțiune fără cod oficial, deci " +
        "s-ar putea să NU apară într-o verificare standard de rechemări - " +
        "întreab-o explicit.",
    },
    {
      faza: "La mașină",
      ce: "Scoate joja: nivel și miros",
      cum:
        "Nivel peste maxim sau miros de motorină = motorină ajunsă în " +
        "ulei, de la regenerări întrerupte. E semnul clasic al mașinii de " +
        "oraș.",
    },
    {
      faza: "În probă",
      ce: "Dacă are S-tronic, condu-l prin trafic cu opriri dese",
      cum: "Smucituri sau ezitare la plecarea din loc = mecatronică. Varianta uscată e cea cu istoricul prost.",
    },
  ],

  rechemari: [
    {
      ce: "Actualizare de emisii pe EA189 (Dieselgate)",
      ani: "se stabilește pe VIN",
      gravitate: "critica",
      nota:
        "La 1.6 s-a montat și o piesă în galeria de admisie, nu doar " +
        "software. Acoperirea oferită după lucrare e condiționată, " +
        "limitată la 250.000 km și la unsprezece componente - nu e o " +
        "garanție generală.",
    },
    {
      ce: "Schimb de ulei la cutia S-tronic uscată, împotriva depunerilor care pot da scurtcircuit",
      ani: "fabricație 1 mai 2010 - 1 iunie 2013",
      gravitate: "normala",
      nota: "A fost acțiune fără cod oficial, deci poate să nu apară într-o verificare standard.",
    },
    {
      ce: "Aprinzătoare defecte la airbag sau la pretensionarul de centură",
      ani: "fabricație în a doua jumătate a lui 2016, pe VIN",
      gravitate: "critica",
    },
  ],
});

olxmfRegisterModel({
  id: "audi-a3-8l",
  nume: "Audi A3 8L (prima generație)",
  verificat: false,
  potrivire: { marca: "audi", model: "a3", ani: [1996, 2003] },

  rezumat:
    "Prima A3, pe platforma lui Golf 4. Motoarele sunt cunoscute și " +
    "piesele ieftine, dar mașina are între 22 și 29 de ani - deci " +
    "practic fiecare piesă de cauciuc, de plastic sau electrică e la " +
    "capătul vieții. Nu cumperi un model, cumperi un exemplar anume.",

  ce_conteaza:
    "La 1.8T, nămolul din ulei e riscul care chiar omoară motorul, și se " +
    "verifică GRATIS în zece secunde: scoate bușonul de ulei și uită-te " +
    "pe dedesubt. Depunere neagră, ca gudronul, înseamnă că circuitul de " +
    "ulei e la fel - iar de acolo se ajunge la turbină moartă.",

  verdict: {
    cumpara_daca: "bușonul de ulei e curat pe dedesubt și ai factură de curea de distribuție",
    evita_daca: "vezi depuneri negre groase pe bușon - la prețul ăsta, nu merită riscul, mai caută",
  },

  intretinere: { anual_lei: [2000, 4000], la_km: 15000 },

  probleme: [
    {
      ce: "flanșa de antigel din spatele chiulasei, din plastic, crapă",
      cand: "la vârsta asta, aproape sigur",
      cost_lei: [500, 2000],
      gravitate: "medie",
      semne: "pierdere de antigel care pare să vină din spatele motorului",
      intreaba: [],
      nota: "Stă ascunsă în spate, deci scurgerea nu se vede de sus. Piesă ieftină, manoperă mai mare.",
    },
    {
      ce: "cablurile macaralelor de geam se rup",
      cand: "oricând",
      cost_lei: [500, 1200],
      gravitate: "mica",
      semne: "geamul cade în ușă",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "La mașină",
      ce: "Scoate bușonul de ulei și uită-te pe dedesubt, cu lanterna",
      cum:
        "Depunere neagră, groasă, ca gudronul, înseamnă nămol în tot " +
        "circuitul. Pe un motor turbo, nămolul înfundă sorbul și omoară " +
        "turbina. E cea mai bună verificare de pe mașină și durează zece " +
        "secunde.",
    },
    {
      faza: "La mașină",
      ce: "Cere factura de curea de distribuție și codul de motor",
      cum:
        "Intervalul diferă între variante - pe unele coduri e la 120.000 " +
        "km, pe altele spre 180.000. Deci nu te lua după ce ai citit " +
        "despre alt 1.8T.",
    },
    {
      faza: "În probă",
      ce: "Ridică brusc piciorul de pe accelerație, în sarcină",
      cum:
        "Un sunet de fluturare înseamnă supapă de descărcare ruptă. Piesa " +
        "e ieftină, dar arată în general cât de îngrijită a fost mașina.",
    },
  ],

  rechemari: [
    {
      ce: "Furtunul de vacuum al servofrânei",
      ani: "fabricație august 1996 - iunie 1999",
      gravitate: "critica",
    },
    {
      ce: "Mecanismul de accelerație se putea bloca",
      ani: "exemplare 1.8T fabricate decembrie 1997 - iunie 1998",
      gravitate: "critica",
    },
  ],
});

olxmfRegisterModel({
  id: "audi-a4-b9",
  nume: "Audi A4 B9",
  verificat: false,
  potrivire: { marca: "audi", model: "a4", ani: [2015, 2024] },

  rezumat:
    "Considerată cea mai fiabilă generație de A4 de până acum. Motoarele " +
    "EA888 Gen 3 și EA288 sunt amândouă mature, iar cutia S-tronic udă e " +
    "net mai liniștită decât variantele mai vechi. Ce rămâne de urmărit e " +
    "sistemul de răcire, ca la tot grupul.",

  ce_conteaza:
    "Pompa de apă și carcasa de termostat sunt o chestiune de CÂND, nu de " +
    "dacă - de obicei între 60.000 și 100.000 km. Iar pe exemplarele de " +
    "după 2017 există o rechemare de generator-demaror cu risc de " +
    "incendiu, care se verifică pe VIN.",

  verdict: {
    cumpara_daca:
      "răcirea a fost deja făcută sau e bugetată, iar rechemarea de " +
      "generator-demaror e confirmată pe VIN",
    evita_daca: "e din 2016-2018 și zăngăne la pornirea la rece, fără nicio dovadă de lanț",
  },

  intretinere: { anual_lei: [3000, 5800], la_km: 15000 },

  probleme: [
    {
      ce: "bucșele brațelor de suspensie față",
      cand: "peste 80.000-130.000 km",
      cost_lei: [2000, 5000],
      gravitate: "medie",
      semne: "pocnituri peste denivelări, direcție care se simte vagă",
      intreaba: [],
    },
    {
      ce: "tamponul hidraulic de motor pierde lichid",
      cand: "între 60.000 și 100.000 km",
      cost_lei: [1400, 3000],
      gravitate: "mica",
      semne: "vibrații la ralanti care nu erau înainte",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Verifică pe VIN rechemarea de generator-demaror",
      cum:
        "Pe exemplarele fabricate 2017-2020, unitatea se putea " +
        "supraîncălzi - risc de incendiu. E cea mai importantă campanie de " +
        "pe generația asta.",
    },
    {
      faza: "La mașină",
      ce: "Verifică antigelul la rece și caută urme la termostat",
      cum:
        "E cel mai frecvent defect de pe mașină. Dacă n-a fost schimbat, " +
        "pune costul în ofertă. ȘI: acoperirea de opt ani despre care se " +
        "scrie pe internet vine dintr-un proces american - în Europa nu se " +
        "aplică.",
    },
    {
      faza: "La mașină",
      ce: "Dacă e din 2016-2018, pornește-l complet rece",
      cum: "Zăngănit de peste 2-3 secunde = întinzător de lanț. Exemplarele din intervalul ăsta sunt cele expuse.",
    },
    {
      faza: "În probă",
      ce: "Dacă e S-tronic, condu-l 15 minute prin trafic lent",
      cum: "Smucituri între prima și a doua sau ezitare la plecare = uleiul de cutie n-a fost schimbat la 60.000 km.",
    },
  ],

  rechemari: [
    {
      ce: "Generatorul-demaror antrenat prin curea se poate supraîncălzi - risc de incendiu",
      ani: "fabricație 2017-2020, pe VIN",
      gravitate: "critica",
      nota: "Cea mai importantă campanie de pe generația asta.",
    },
    {
      ce: "Aprinzătorul de airbag frontal și de pretensionar se poate degrada",
      ani: "fabricație 2016",
      gravitate: "critica",
    },
    {
      ce: "Pompa de antigel se poate supraîncălzi dacă se blochează cu impurități",
      ani: "exemplare 2016 cu 2.0 TFSI",
      gravitate: "normala",
      nota: "Se rezolvă prin actualizare de software.",
    },
  ],
});
