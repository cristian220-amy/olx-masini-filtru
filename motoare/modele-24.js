/* =========================================================
   motoare/modele-24.js - Mercedes C-Class W205, E-Class W213,
                          GLC X253, CLA C117
   ---------------------------------------------------------
   Cele patru mașini moderne de volum de la Mercedes. Cu ele, marca
   acoperă tot ce se vinde des la noi din 2013 încoace.

   Firul comun: la generația asta, ANUL DE FABRICAȚIE decide ce motor
   ai sub capotă mai mult decât orice altceva. W205 trece de la M274
   la M264 în iulie 2020. GLC trece de la OM651 la OM654 la mijlocul
   lui 2019. E-Class trece de la M274 la M264 la mijlocul lui 2019.
   Aceeași mașină, același nume pe portbagaj, alt motor și alte
   riscuri.
   ========================================================= */

olxmfRegisterModel({
  id: "mb-w205",
  nume: "Mercedes-Benz C-Class W205",
  verificat: false,
  potrivire: { marca: "mercedes-benz", model: "clasa c", ani: [2014, 2021] },

  rezumat:
    "Generația care a adus construcția din aluminiu și un salt real de " +
    "calitate. Se cumpără cu 15.500-20.000 de euro pe benzină. Față de " +
    "W204, rugina de la puntea spate și blocatorul de volan nu mai " +
    "sunt poveste - dar apar alte lucruri.",

  ce_conteaza:
    "CE CILINDREE ARE, nu ce scrie pe portbagaj. Versiunea de 2.0 " +
    "benzină din 2015-2017 are un defect de bolț de piston care poate " +
    "însemna motor refăcut. Versiunea de 1.6 (C180) NU îl are. " +
    "Aceeași mașină, aceeași familie de motoare, riscuri complet " +
    "diferite. Iar din iulie 2020, C180 trece pe alt motor (M264) " +
    "care nu are problema deloc.",

  verdict: {
    cumpara_daca:
      "e C180 cu 1.6, sau un exemplar de după iulie 2020, cu arcuri " +
      "normale în loc de AIRMATIC și istoric complet",
    evita_daca:
      "e 2.0 benzină din 2015-2017 fără nicio hârtie despre motor, sau " +
      "are AIRMATIC pe care n-a umblat nimeni",
  },

  intretinere: { anual_lei: [3200, 6500], la_km: 15000 },

  probleme: [
    {
      ce: "caseta de direcție electrică cedează",
      cand: "peste 100.000 km",
      cost_lei: [6000, 13000],
      gravitate: "mare",
      semne:
        "clicuri, scrâșnet sau geamăt când rotești volanul; direcție " +
        "care devine grea brusc",
      intreaba: ["s-a umblat vreodată la caseta de direcție?"],
      nota:
        "VERIFICARE GRATUITĂ: cu mașina aproape oprită, rotești volanul " +
        "de la un capăt la altul, de câteva ori, cu geamul deschis. " +
        "Orice clicăit sau scrâșnet dinspre casetă e semn. E una dintre " +
        "cele mai scumpe reparații de pe mașina asta.",
    },
    {
      ce: "pernele de suspensie AIRMATIC pierd (pe exemplarele care o au)",
      cand: "de obicei după 5 ani sau 60.000 km",
      cost_lei: [4000, 14000],
      gravitate: "mare",
      semne: "mașina lăsată într-un colț, compresor care merge mult",
      intreaba: ["are AIRMATIC sau arcuri normale?"],
      nota:
        "E OPȚIUNE, nu standard. Un exemplar pe arcuri normale scoate " +
        "din calcul o cheltuială mare. Merită întrebat prin mesaj.",
    },
    {
      ce: "ecranul COMAND îngheață sau se face albastru",
      cand: "oricând",
      cost_lei: [1000, 5000],
      gravitate: "mica",
      semne: "ecran negru, blocat, sau albastru în timpul mersului",
      intreaba: [],
      nota: "Cea mai reclamată neplăcere a mașinii. Probează-l lung, nu cinci minute.",
    },
    {
      ce: "trapa panoramică zornăie",
      cand: "peste denivelări, mai ales pe frig",
      cost_lei: [700, 2800],
      gravitate: "mica",
      semne: "zgomot din plafon la mersul pe drum prost",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă cilindreea exactă și luna de fabricație",
      cum:
        "1.6 sau 2.0? Înainte sau după iulie 2020? Sunt două întrebări " +
        "prin mesaj care schimbă complet riscul, și pe care majoritatea " +
        "cumpărătorilor nu le pun.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Verifică pe VIN rechemarea de alternator",
      cum:
        "Diodele redresorului se pot scurtcircuita și supraîncălzi " +
        "statorul - risc de incendiu. Acoperă fabricație martie 2014 - " +
        "februarie 2018, rechemată în ianuarie 2021. E prima de " +
        "verificat.",
    },
    {
      faza: "La mașină",
      ce: "Rotește volanul de la un capăt la altul, aproape pe loc",
      cum:
        "Cu geamul deschis, ca să auzi. Clicuri sau scrâșnet = caseta " +
        "de direcție. 6.000-13.000 de lei.",
    },
    {
      faza: "La mașină",
      ce: "Pornire la RECE, ascultă primele 3 secunde",
      cum: "Zornăit metalic peste 2-3 secunde = lanț de distribuție.",
    },
    {
      faza: "În probă",
      ce: "Urmărește acul de temperatură tot drumul",
      cum:
        "Trebuie să urce și să STEA la 80-90 de grade. Oscilații, sau " +
        "motor care nu se încălzește niciodată, înseamnă termostat.",
    },
    {
      faza: "În probă",
      ce: "Cere o citire de erori, caută codul P052E",
      cum:
        "E codul supapei de ventilație a carterului. Se șterge ușor " +
        "înainte de vânzare, dar reapare.",
    },
  ],

  rechemari: [
    {
      ce: "Diodele alternatorului se pot scurtcircuita - risc de incendiu",
      ani: "fabricație martie 2014 - februarie 2018, rechemare din ianuarie 2021",
      gravitate: "critica",
    },
    {
      ce: "Împământarea spiralei de sub volan - airbagul se poate declanșa singur",
      ani: "fabricație 2014-2017",
      gravitate: "critica",
    },
    {
      ce: "Pretensionatoarele centurilor față pot să nu se declanșeze la impact",
      ani: "fabricație iunie 2016 - martie 2017",
      gravitate: "critica",
    },
    {
      ce: "Șuruburile de aluminiu de la caseta de direcție se corodează",
      ani: "fabricație 2014-2017",
      gravitate: "critica",
    },
    {
      ce: "Cablajul de la cutia de sigurațe se freacă și poate scurtcircuita (R/2018/254)",
      ani: "fabricație octombrie 2014 - aprilie 2018",
      gravitate: "importanta",
    },
  ],
});

olxmfRegisterModel({
  id: "mb-w213",
  nume: "Mercedes-Benz E-Class W213",
  verificat: false,
  potrivire: { marca: "mercedes-benz", model: "clasa e", ani: [2016, 2024] },

  rezumat:
    "Una dintre cele mai avansate limuzine executive făcute de " +
    "Mercedes. Se cumpără cu 21.500-30.000 de euro. Mecanic e o mașină " +
    "cuminte: motoarele sunt mature, cutia e solidă, iar rechemările " +
    "sunt puține față de generațiile dinainte.",

  ce_conteaza:
    "FACELIFTUL A VENIT ÎN VARA LUI 2020, nu în 2019 cum se scrie pe " +
    "internet. Dar schimbarea de motor s-a făcut mai devreme, pe la " +
    "mijlocul lui 2019: E200 trece de la M274 la M264 cu sistem de " +
    "48V. Deci un exemplar din 2019 poate fi oricare dintre ele, iar " +
    "anul din anunț nu-ți spune.",

  verdict: {
    cumpara_daca:
      "are istoric complet, uleiul de cutie schimbat, și temperatura " +
      "stabilă la probă",
    evita_daca:
      "e cu tracțiune integrală din 2019-2021 și nu s-a făcut campania " +
      "de cablaj de cutie",
  },

  intretinere: { anual_lei: [3500, 7000], la_km: 15000 },

  probleme: [
    {
      ce: "pernele de suspensie AIRMATIC pierd (pe exemplarele care o au)",
      cand: "de la vârstă",
      cost_lei: [4000, 11000],
      gravitate: "mare",
      semne: "mașina lăsată într-un colț dimineața",
      intreaba: ["are AIRMATIC sau arcuri normale?"],
      nota: "Opțiune, nu standard. Merită întrebat înainte să te deplasezi.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă luna de fabricație, nu doar anul",
      cum:
        "Schimbarea de motor s-a făcut la mijlocul lui 2019, iar " +
        "faceliftul abia în vara lui 2020. Un exemplar din 2019 poate " +
        "avea oricare dintre cele două motoare.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Dacă e 4MATIC din 2019-2021, verifică pe VIN campania de cablaj",
      cum:
        "Cablajul de cutie e trecut prea aproape de arborele cardanic " +
        "(KBA 11970). Acoperă E-Class și GLC cu tracțiune integrală " +
        "fabricate 2019-2021.",
    },
    {
      faza: "La mașină",
      ce: "Verifică uleiul de cutie - dar nu după culoare",
      cum:
        "9G-Tronic folosește ulei AURIU, nu roșu. Deci îl judeci după " +
        "cât e de limpede și dacă miroase a ars, nu după culoare. " +
        "Detaliul ăsta păcălește mulți oameni.",
    },
    {
      faza: "În probă",
      ce: "Urmărește acul de temperatură",
      cum: "Trebuie să ajungă la 80-90 de grade și să stea acolo.",
    },
    {
      faza: "În probă",
      ce: "Cere să se verifice conectorii senzorilor de ax cu came",
      cum:
        "Ulei pe ei înseamnă electrovalve care se duc. Începe mic și " +
        "ajunge cablaj schimbat.",
    },
  ],

  rechemari: [
    {
      ce: "Cablajul de cutie, trecut prea aproape de cardan (KBA 11970)",
      ani: "4MATIC fabricate 2019-2021",
      gravitate: "importanta",
    },
  ],
});

olxmfRegisterModel({
  id: "mb-glc-x253",
  nume: "Mercedes-Benz GLC X253",
  verificat: false,
  potrivire: { marca: "mercedes-benz", model: "glc", ani: [2015, 2023] },

  rezumat:
    "Urmașul lui GLK și unul dintre cele mai bine vândute modele " +
    "Mercedes. E construit pe platforma lui C-Class W205, deci " +
    "împarte cu el și motoarele, și o parte din probleme. Se cumpără " +
    "cu 23.000-33.000 de euro.",

  ce_conteaza:
    "FACELIFTUL DE LA MIJLOCUL LUI 2019 schimbă motorul diesel: " +
    "înainte e OM651, cel cu lanțul în spatele motorului; după e " +
    "OM654, care rezolvă asta. Un exemplar din 2019 poate fi oricare " +
    "dintre ele. E cea mai importantă întrebare de pus prin mesaj.",

  verdict: {
    cumpara_daca:
      "e facelift cu OM654, a mers și pe drum lung, și nu are istoric " +
      "de senzori de NOx schimbați repetat",
    evita_daca:
      "e OM651 care zornăie la rece, sau a făcut numai oraș - la un " +
      "diesel cu DPF și AdBlue ăsta e cel mai prost scenariu",
  },

  intretinere: { anual_lei: [4000, 7500], la_km: 15000 },

  probleme: [
    {
      ce: "bucșele de la brațele de suspensie față se uzează devreme",
      cand: "de obicei între 50.000 și 80.000 km",
      cost_lei: [2800, 6000],
      gravitate: "medie",
      semne: "pocnituri peste denivelări",
      intreaba: [],
      nota: "Se uzează mai repede decât pe C-Class, din cauza greutății.",
    },
    {
      ce: "caseta de direcție electrică cedează",
      cand: "peste 100.000 km",
      cost_lei: [6500, 13000],
      gravitate: "mare",
      semne: "direcție grea brusc, sau zgomot la rotire",
      intreaba: [],
      nota:
        "Verificare gratuită: rotești volanul de la un capăt la altul, " +
        "aproape pe loc, cu geamul deschis.",
    },
    {
      ce: "apa intră în habitaclu prin sudurile de la peretele despărțitor",
      cand: "pe exemplarele cu suduri defectuoase",
      cost_lei: [1000, 9000],
      gravitate: "mare",
      semne: "mochetă umedă în față, electronică ce se poartă ciudat",
      intreaba: [],
      nota:
        "VERIFICARE GRATUITĂ: ridici mocheta la picioarele șoferului și " +
        "ale pasagerului și pipăi izolația. Apa ajunge la calculatoare, " +
        "iar de acolo pornesc defecte care par fără legătură.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă dacă e OM651 sau OM654",
      cum:
        "Schimbarea s-a făcut la mijlocul lui 2019. Un exemplar din " +
        "2019 poate fi oricare. Cere codul de motor sau luna de " +
        "fabricație.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Verifică pe VIN două campanii",
      cum:
        "Pe OM651 Euro 6b fabricat iunie 2015 - noiembrie 2016 există " +
        "rechemarea obligatorie de emisii - contează legal. Pe OM654 " +
        "facelift există campania de pompă de antigel, care e risc de " +
        "incendiu.",
    },
    {
      faza: "La mașină",
      ce: "Ridică mocheta din față, pe ambele părți",
      cum: "Umezeală sub ea = infiltrații prin peretele despărțitor.",
    },
    {
      faza: "La mașină",
      ce: "Pornire la RECE (doar pe OM651)",
      cum:
        "Zornăit peste 2-3 secunde = lanț întins. Pe motorul ăsta " +
        "lanțul e în SPATE, deci manopera e mare.",
    },
    {
      faza: "La mașină",
      ce: "Uită-te pe bord după orice avertizare de AdBlue",
      cum:
        "Și întreabă dacă s-au schimbat senzori de NOx. De mai multe " +
        "ori = semn prost.",
    },
    {
      faza: "În probă",
      ce: "Treci încet peste praguri de limitare",
      cum: "Pocnituri din față = bucșele de la brațe. Se uzează devreme aici.",
    },
  ],

  rechemari: [
    {
      ce: "Rechemare obligatorie de emisii diesel",
      ani: "GLC 220 d 4MATIC OM651 Euro 6b, fabricație iunie 2015 - noiembrie 2016",
      gravitate: "critica",
      nota: "Contează legal, nu doar tehnic.",
    },
    {
      ce: "Pompa de antigel poate lua foc",
      ani: "exemplare facelift cu OM654, pe serii anume",
      gravitate: "critica",
    },
    {
      ce: "Descărcare electrostatică - airbagul se poate declanșa singur",
      ani: "exemplare 2015-2017",
      gravitate: "critica",
    },
    {
      ce: "Eroare de software la detecția ocupantului, pe unitatea Audio 20",
      ani: "fabricație 1 august 2017 - 11 octombrie 2018",
      gravitate: "importanta",
    },
    {
      ce: "Modulul de apel de urgență (eCall) - eroare de software",
      ani: "exemplare 2016-2021",
      gravitate: "informativa",
    },
  ],
});

olxmfRegisterModel({
  id: "mb-cla-c117",
  nume: "Mercedes-Benz CLA C117",
  verificat: false,
  // "Clasa C", "Clasa A" si "Clasa B" contin toate sirul "cla", iar
  // modelul se potriveste pe SUBSIR - deci fara conditia de titlu,
  // caroseria asta aparea pe absolut orice Mercedes.
  potrivire: {
    marca: "mercedes-benz",
    model: "cla",
    ani: [2013, 2019],
    titluDa: /\bcla\b/i,
  },

  rezumat:
    "Coupé cu patru uși pe aceeași platformă cu A-Class W176 și " +
    "B-Class W246. Arată bine și are interior peste clasa lui. Se " +
    "cumpără cu 14.400-19.000 de euro. Mecanic e identic cu frații " +
    "lui, deci riscurile sunt aceleași.",

  ce_conteaza:
    "MANUALĂ SAU 7G-DCT. Cutia cu dublu ambreiaj e cel mai mare risc " +
    "financiar, iar pe CLA se adaugă un lucru în plus: fiind mașina " +
    "\"sportivă\" a gamei, exemplarele sunt de obicei conduse mai " +
    "apăsat decât un B-Class. Aceeași cutie, uzură mai mare.",

  verdict: {
    cumpara_daca:
      "e cu manuală, sau cu DCT dar cu schimburile de ulei de cutie documentate",
    evita_daca:
      "e din 2013-2014 cu DCT, condusă în oraș, fără nicio hârtie",
  },

  intretinere: { anual_lei: [3000, 5800], la_km: 15000 },

  probleme: [
    {
      ce: "garnitura capacului de culbutori pierde ulei pe galeria de evacuare",
      cand: "peste 80.000-120.000 km",
      cost_lei: [700, 1600],
      gravitate: "mica",
      semne: "miros de ulei ars după ce oprești mașina",
      intreaba: [],
      nota:
        "Verificare gratuită: deschizi capota după probă și miroși. " +
        "Ieftin de reparat, dar e motiv de negociat.",
    },
    {
      ce: "depuneri de calamină pe supapele de admisie",
      cand: "se simte peste 100.000 km",
      cost_lei: [1400, 2500],
      gravitate: "medie",
      semne: "ralanti neregulat, ezitare la accelerație",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă: manuală sau DCT",
      cum: "Prima întrebare, prin mesaj, gratis.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Verifică pe VIN limitatorul de curent de pornire",
      cum:
        "Se poate supraîncălzi - risc de incendiu. Acoperă fabricație " +
        "februarie 2014 - februarie 2017.",
    },
    {
      faza: "La mașină",
      ce: "Pornire la RECE, ascultă 3 secunde",
      cum:
        "Cea mai importantă verificare de pe motorul M270. Zornăit " +
        "peste 2-3 secunde = întinzător de lanț, mai ales pe " +
        "exemplarele din 2013-2014.",
    },
    {
      faza: "În probă",
      ce: "Dacă e DCT, minimum 10 minute în trafic",
      cum:
        "Cauți smucituri la plecarea din loc, vibrații la 20-40 km/h, " +
        "ezitare la schimbare. Pe drum deschis nu se vede nimic.",
    },
  ],

  rechemari: [
    {
      ce: "Împământarea de la coloana de direcție - airbagul se poate declanșa singur",
      ani: "fabricație 2013-2017",
      gravitate: "critica",
    },
    {
      ce: "Limitatorul de curent de pornire se supraîncălzește (R/2017/096)",
      ani: "fabricație 1 februarie 2014 - 28 februarie 2017",
      gravitate: "critica",
    },
    {
      ce: "Sudură crăpată la cutia cu dublu ambreiaj (R/2016/124)",
      ani: "exemplare cu DCT fabricate 1 - 30 noiembrie 2015; campanie britanică",
      gravitate: "importanta",
    },
    {
      ce: "Compoziția propulsantului de la airbaguri",
      ani: "fabricație august 2016 - martie 2017",
      gravitate: "critica",
    },
    {
      ce: "Sistemul de recunoaștere a ocupantului de pe scaunul pasagerului (9190204)",
      ani: "fabricație 28 august 2014 - 2 noiembrie 2017",
      gravitate: "importanta",
    },
  ],
});
