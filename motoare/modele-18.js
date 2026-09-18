/* =========================================================
   motoare/modele-18.js - Audi Q7 4L și 4M, Q8, A6 C5
   ---------------------------------------------------------
   Cu astea, Audi are șaptesprezece caroserii și nu mai lipsește nimic
   din ce se vinde efectiv pe OLX România.

   Tema comună a SUV-urilor mari de la Audi: motorul V6 e solid, dar
   tot ce e în jurul lui - suspensie pneumatică, emisii, generator de
   48V - costă de categoria mașinii noi, nu a prețului la care o iei.
   ========================================================= */

olxmfRegisterModel({
  id: "audi-q7-4l",
  nume: "Audi Q7 4L (prima generație)",
  verificat: false,
  potrivire: { marca: "audi", model: "q7", ani: [2006, 2015] },

  rezumat:
    "SUV mare cu șapte locuri, pe aceeași platformă cu Touareg și " +
    "Cayenne. Blocul V6 diesel e durabil și trece de 300.000 km. Dar e " +
    "o mașină de 2,4 tone, complicată, iar la vârsta asta fiecare sistem " +
    "din jurul motorului cere atenție și bani.",

  ce_conteaza:
    "Prețul mic de achiziție e înșelător. Suspensia pneumatică, sistemul " +
    "AdBlue și scurgerile din valea dintre bancurile de cilindri sunt " +
    "toate probleme documentate, iar fiecare costă mii de lei. Cumperi " +
    "ieftin, întreții scump - și asta trebuie acceptat dinainte.",

  verdict: {
    cumpara_daca:
      "are istoric complet, lucrări recente la suspensia pneumatică și a " +
      "făcut drum lung, nu oraș",
    evita_daca:
      "se lasă peste noapte, n-ai putut verifica valea motorului, sau " +
      "nu-ți permiți o reparație de patru cifre fără să te doară",
  },

  intretinere: { anual_lei: [5000, 9500], la_km: 15000 },

  probleme: [
    {
      ce: "suspensia pneumatică: perne și compresor",
      cand: "de la 80.000 km în sus",
      cost_lei: [2800, 10000],
      gravitate: "mare",
      semne: "un colț lăsat dimineața; compresorul care lucrează tot timpul",
      intreaba: ["s-au schimbat pernele de aer sau compresorul?"],
      nota:
        "Un compresor care merge încontinuu înseamnă că undeva pierde. " +
        "Lasă mașina peste noapte și vino dimineața - e singurul test real.",
    },
    {
      ce: "supapa de antigel și garnitura răcitorului de ulei, din VALEA motorului",
      cand: "peste 150.000 km",
      cost_lei: [1800, 5500],
      gravitate: "medie",
      semne: "antigel sau ulei care se adună între bancurile de cilindri, fără să picure vizibil",
      intreaba: [],
      nota:
        "Scurgerea e ASCUNSĂ: se strânge în vale, nu curge pe jos. De aia " +
        "trebuie să te uiți acolo cu lanterna, nu doar sub mașină.",
    },
    {
      ce: "stopurile cu LED se sting bucată cu bucată",
      cand: "oricând",
      cost_lei: [1000, 2500],
      gravitate: "mica",
      semne: "segmente stinse în stop",
      intreaba: [],
      nota: "Nu se repară pe bucăți - se schimbă tot blocul optic.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Dacă e din 2012-2014, întreabă de rechemarea la servofrână",
      cum:
        "Pe exemplarele de 3.0 TDI din fereastra aia, uleiul putea ajunge " +
        "la servofrână și reducea asistența la frânare. E chestiune de " +
        "siguranță, se verifică pe VIN.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Cere pe VIN și acțiunea de EGR din 2024",
      cum:
        "E recentă - din noiembrie 2024 - și acoperă Q7-uri din 2010 până " +
        "în 2017, pe ambele generații. Fiind nouă, multe mașini n-au fost " +
        "încă duse.",
    },
    {
      faza: "La mașină",
      ce: "Uită-te cu lanterna în valea dintre bancurile de cilindri",
      cum:
        "Cauți urme albe sau verzui de antigel și ulei adunat acolo. E " +
        "zona în care scurgerile se ascund pe motorul ăsta.",
    },
    {
      faza: "La mașină",
      ce: "Lasă-l peste noapte și verifică dimineața toate patru colțurile",
      cum: "Orice colț mai jos = pernă de aer care pierde. E cea mai scumpă surpriză de pe mașină.",
    },
    {
      faza: "În probă",
      ce: "Pornește-l complet rece și ascultă 30 de secunde",
      cum: "Zăngănit metalic = întinzător de lanț. La V6, lanțul e în spate: se scoate motorul.",
    },
  ],

  rechemari: [
    {
      ce: "Uleiul poate ajunge la servofrână și reduce asistența de frânare",
      ani: "3.0 TDI fabricate 2012-2014",
      gravitate: "critica",
    },
    {
      ce: "Corectarea ferestrei termice de EGR",
      ani: "acțiune germană din noiembrie 2024, Q7 fabricate 2010-2017, pe ambele generații",
      gravitate: "normala",
      nota: "Fiind recentă, multe exemplare n-au fost încă prezentate. Se confirmă pe VIN.",
    },
    {
      ce: "Actualizare de software pentru emisii",
      ani: "anumite variante Euro 6, fabricate 2011-2015",
      gravitate: "normala",
    },
    { ce: "Airbaguri Takata", ani: "fabricație 2006-2015", gravitate: "critica" },
  ],
});

olxmfRegisterModel({
  id: "audi-q7-4m",
  nume: "Audi Q7 4M",
  verificat: false,
  potrivire: { marca: "audi", model: "q7", ani: [2015, 2025] },

  rezumat:
    "Cu 300 kg mai ușoară decât generația dinainte și mai bună aproape " +
    "peste tot. Motorul V6 diesel rămâne solid. Ce s-a adăugat însă e " +
    "sistemul hibrid ușor de 48V - iar generatorul lui e o piesă care " +
    "lasă mașina în drum.",

  ce_conteaza:
    "Generatorul-demaror de 48V e punctul slab documentat al generației. " +
    "Când cedează, descarcă ambele baterii și te oprește. Există o " +
    "campanie de service - dar ATENȚIE, acoperirea de zece ani care se " +
    "citează peste tot e dintr-un proces AMERICAN și nu se aplică unei " +
    "mașini europene.",

  verdict: {
    cumpara_daca:
      "campania de generator-demaror e confirmată pe VIN, valea motorului " +
      "e uscată și a făcut drum lung",
    evita_daca:
      "e din fereastra noiembrie 2019 - aprilie 2021 fără rechemarea de " +
      "punte spate făcută, sau are avertismente de sistem electric",
  },

  intretinere: { anual_lei: [4500, 8500], la_km: 15000 },

  probleme: [
    {
      ce: "bucșele hidraulice ale brațelor inferioare din față",
      cand: "peste 100.000 km",
      cost_lei: [1800, 4500],
      gravitate: "medie",
      semne: "pocnituri peste denivelări, uzură neuniformă a cauciucurilor",
      intreaba: [],
    },
    {
      ce: "supapa de antigel și garnitura răcitorului de ulei, din valea motorului",
      cand: "peste 120.000 km",
      cost_lei: [1800, 5500],
      gravitate: "medie",
      semne: "antigel sau ulei adunat între bancurile de cilindri",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Cere pe VIN rechemarea de punte spate",
      cum:
        "Pe exemplarele fabricate 7 noiembrie 2019 - 16 aprilie 2021, " +
        "geometria punții spate a fost reglată greșit din fabrică, iar " +
        "consecința e pierderea BRUSCĂ de presiune într-o anvelopă. E cea " +
        "mai serioasă chestie de pe generația asta.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Întreabă de campania de generator-demaror de 48V",
      cum:
        "E piesa care lasă mașina în drum. Întreabă dacă exemplarul se " +
        "califică pentru campanie - și nu te baza pe acoperirea de zece " +
        "ani de pe internet, care e americană.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Dacă e fabricată ianuarie 2015 - februarie 2019, întreabă de șurubul de coloană",
      cum: "Se putea slăbi, cu risc de pierdere a controlului direcției. Se verifică pe VIN.",
    },
    {
      faza: "La mașină",
      ce: "Pune contactul și caută avertismente de sistem electric sau start-stop",
      cum: "Alea sunt primele semne de generator-demaror pe ducă.",
    },
    {
      faza: "La mașină",
      ce: "Uită-te cu lanterna în valea motorului",
      cum: "Urme albe sau ulei adunat acolo = supapa de antigel sau garnitura răcitorului.",
    },
    {
      faza: "În probă",
      ce: "Cere o citire pentru codurile de clapete de admisie",
      cum: "Sunt cele mai frecvente de pe motor, iar setul de reparație e ieftin. Argument bun la negociat.",
    },
  ],

  rechemari: [
    {
      ce: "Geometrie greșită la puntea spate - risc de pierdere BRUSCĂ a presiunii într-o anvelopă",
      ani: "fabricație 7 noiembrie 2019 - 16 aprilie 2021",
      gravitate: "critica",
    },
    {
      ce: "Șurubul axului de direcție se poate slăbi - risc de pierdere a controlului",
      ani: "fabricație ianuarie 2015 - februarie 2019",
      gravitate: "critica",
    },
    {
      ce: "Baterie de înaltă tensiune, risc de supraîncălzire (KBA 15663R)",
      ani: "doar plug-in hybrid, fabricație 2019-2024",
      gravitate: "critica",
      nota: "Acoperă Q7, A8 și Q8. Se verifică pe VIN înaintea oricărei alte probe.",
    },
    {
      ce: "Campanie de service pentru generatorul-demaror de 48V",
      ani: "se confirmă pe VIN",
      gravitate: "normala",
      nota: "Acoperirea de circa zece ani care circulă pe internet e dintr-un proces american. În Europa există doar campania.",
    },
    {
      ce: "Actualizare de emisii pentru fereastra termică de EGR",
      ani: "exemplare Euro 6 de 3.0 și 4.2 fabricate 2010-2018",
      gravitate: "normala",
      nota: "Doar un Q7 4M de început poate intra aici.",
    },
  ],
});

olxmfRegisterModel({
  id: "audi-q8-4m",
  nume: "Audi Q8",
  verificat: false,
  potrivire: { marca: "audi", model: "q8", ani: [2018, 2025] },

  rezumat:
    "Vârful gamei de SUV-uri Audi, cu linie de coupé. Aceeași bază cu " +
    "Q7 4M și Touareg, deci aceleași motoare și aceleași griji - plus " +
    "electronica de lux, care aici e mai complicată și mai scumpă.",

  ce_conteaza:
    "Ca la Q7 4M: generatorul de 48V e piesa care oprește mașina. Iar " +
    "pe lângă el, aici apare ceva specific - ecranele duble de " +
    "multimedia, la care regulatorul de tensiune cedează și rămâi fără " +
    "afișaj și fără camera de mers înapoi.",

  verdict: {
    cumpara_daca: "campaniile sunt confirmate pe VIN și mașina a făcut drum lung",
    evita_daca: "faci numai drumuri scurte, sau ecranele dau semne de cedare",
  },

  intretinere: { anual_lei: [5000, 9500], la_km: 15000 },

  probleme: [
    {
      ce: "regulatorul de tensiune al ecranului de multimedia cedează",
      cand: "raportat mai ales pe exemplarele 2021-2022",
      cost_lei: [1800, 9000],
      gravitate: "medie",
      semne: "ecran care se face negru; pierzi și imaginea de la camera de mers înapoi",
      intreaba: ["funcționează amândouă ecranele și camera de mers înapoi?"],
      nota: "E o piesă de hardware, nu software. Testează tot sistemul, inclusiv camera, înainte să cumperi.",
    },
    {
      ce: "presiune scăzută de ulei la ralanti, pe motorul V6 modern",
      cand: "pe măsură ce motorul îmbătrânește",
      cost_lei: [1000, 14000],
      gravitate: "mare",
      semne: "de obicei niciunul vizibil - se vede doar citind presiunea cu testerul",
      intreaba: ["s-a citit vreodată presiunea de ulei la ralanti, la un service?"],
      nota:
        "Pompa de ulei cu debit variabil ajunge la o presiune marginală la " +
        "ralanti. Nu dă niciun semn până când nu strică lagăre sau turbină. " +
        "E o verificare pe care o face doar un specialist cu tester, dar la " +
        "prețul mașinii ăsteia merită.",
    },
    {
      ce: "suspensia pneumatică adaptivă",
      cand: "peste 80.000-120.000 km",
      cost_lei: [5000, 12000],
      gravitate: "mare",
      semne: "mașina se lasă peste noapte, compresorul lucrează lung",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Cere pe VIN campania de generator-demaror și rechemarea de pompă de combustibil",
      cum:
        "Pompa de combustibil are o rechemare pe exemplarele 2019-2021 și " +
        "acoperă cea mai largă parte din producție. Generatorul de 48V are " +
        "campanie separată.",
    },
    {
      faza: "La mașină",
      ce: "Testează AMBELE ecrane și camera de mers înapoi",
      cum:
        "Regulatorul de tensiune al afișajului cedează și te lasă fără " +
        "ecran. E hardware, nu se rezolvă cu o actualizare.",
    },
    {
      faza: "La mașină",
      ce: "Lasă-l peste noapte pe teren plan",
      cum: "Dimineața, orice înclinare sau colț lăsat = pernă de aer.",
    },
    {
      faza: "În probă",
      ce: "Cere o citire de coduri pentru AdBlue și NOx",
      cum:
        "Senzorii de NOx se degradează în evacuarea fierbinte și pot avea " +
        "erori stocate fără ca nimic să apară pe bord.",
    },
  ],

  rechemari: [
    { ce: "Defect la pompa de combustibil", ani: "fabricație 2019-2021", gravitate: "critica" },
    { ce: "Regulatorul de tensiune al ecranului de multimedia", ani: "fabricație 2021-2022", gravitate: "normala" },
    { ce: "Sudură defectă la conducta de ulei de cutie", ani: "fabricație septembrie - decembrie 2019", gravitate: "critica" },
    { ce: "Strângerea șurubului axului de direcție", ani: "serie limitată din 2019", gravitate: "critica" },
    {
      ce: "Campanie de service pentru generatorul-demaror de 48V",
      ani: "se confirmă pe VIN",
      gravitate: "normala",
    },
  ],
});

olxmfRegisterModel({
  id: "audi-a6-c5",
  nume: "Audi A6 C5",
  verificat: false,
  potrivire: { marca: "audi", model: "a6", ani: [1997, 2005] },

  rezumat:
    "Generația care a schimbat imaginea mărcii, cu o linie care a " +
    "îmbătrânit frumos. La 20-28 de ani însă, ce cumperi nu e un model, " +
    "ci un exemplar anume - și decid istoricul și starea, nu anul.",

  ce_conteaza:
    "Două lucruri, ambele verificabile gratuit: CUTIA (multitronic-ul e " +
    "de evitat, mai ales cu V6-ul diesel) și APA din habitaclu, care " +
    "distruge calculatorul de confort și explică majoritatea defectelor " +
    "electrice de pe mașina asta.",

  verdict: {
    cumpara_daca: "are manuală sau Tiptronic, mochetă uscată și acte de curea de distribuție",
    evita_daca: "are multitronic, sau găsești umezeală sub mocheta din dreapta față",
  },

  intretinere: { anual_lei: [2800, 5500], la_km: 15000 },

  probleme: [
    {
      ce: "apă în habitaclu care distruge calculatorul de confort",
      cand: "oricând, de la scurgerile înfundate de sub parbriz",
      cost_lei: [1000, 2500],
      gravitate: "medie",
      semne: "mochetă umedă pe partea pasagerului; defecte electrice fără nicio legătură între ele",
      intreaba: ["ai avut vreodată umezeală în habitaclu?"],
      nota:
        "Extrem de frecvent aici. Ridică mocheta din dreapta față și " +
        "pipăie. Zece secunde de verificare care explică jumătate din " +
        "ciudățeniile electrice ale mașinii.",
    },
    {
      ce: "blocul de lumini se supraîncălzește - RISC DE INCENDIU",
      cand: "pe exemplarele cu halogen",
      cost_lei: [350, 1000],
      gravitate: "mare",
      semne: "contactul din spatele butonului se topește sau face scurt",
      intreaba: ["s-au făcut rechemările pentru blocul de lumini?"],
      nota: "Sunt DOUĂ rechemări separate, iar la vârsta asta multe mașini n-au fost niciodată duse.",
    },
    {
      ce: "brațele de suspensie față, cu șuruburi de aluminiu gripate",
      cand: "peste 150.000 km",
      cost_lei: [1800, 3500],
      gravitate: "medie",
      semne: "pocnituri peste denivelări, direcție imprecisă",
      intreaba: [],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Întreabă ce cutie are: manuală, Tiptronic sau multitronic",
      cum:
        "Multitronic-ul, mai ales cu V6-ul diesel, e de evitat: o " +
        "reparație de cutie depășește de câteva ori valoarea mașinii.",
    },
    {
      faza: "La mașină",
      ce: "Ridică mocheta din dreapta față și pipăie",
      cum: "Umezeală = scurgeri înfundate sub parbriz. De acolo vin defectele electrice.",
    },
    {
      faza: "La mașină",
      ce: "Apasă butonul de lumini și verifică dacă se încălzește",
      cum: "E risc de incendiu cunoscut, cu două rechemări. Cere confirmare la reprezentanță.",
    },
    {
      faza: "În probă",
      ce: "Pornește-l complet rece și ascultă în capul motorului",
      cum:
        "Ticăit persistent = uzură de axă cu came. E problema principală a " +
        "V6-ului diesel de dinainte de 2002.",
    },
  ],

  rechemari: [
    {
      ce: "Blocul de lumini se poate supraîncălzi - risc de incendiu",
      ani: "exemplare cu halogen, fabricație 1997-2004; există și o a doua acțiune, din 2006",
      gravitate: "critica",
    },
    { ce: "Airbaguri Takata", ani: "fabricație 1997-2000", gravitate: "critica" },
  ],
});
