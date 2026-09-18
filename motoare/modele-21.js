/* =========================================================
   motoare/modele-21.js - Audi A8 D3, A8 D4, A8 D5, Q3 F3
   ---------------------------------------------------------
   Ultimele patru caroserii Audi. Cu ele, marca e acoperită complet
   pentru piața românească: treizeci și nouă de caroserii, de la un
   A4 B5 de 1.700 de euro până la un A8 D5 de 57.000.

   A8-urile au un lucru în comun pe care nu-l are nicio altă mașină
   din proiect: SUSPENSIA PNEUMATICĂ e standard, nu opțiune. Nu poți
   cumpăra un A8 fără ea și nu poți evita reparația. Pe un exemplar
   de 6.000 de euro, o punte de perne noi poate costa jumătate din
   mașină.
   ========================================================= */

olxmfRegisterModel({
  id: "audi-a8-d3",
  nume: "Audi A8 D3",
  verificat: false,
  potrivire: { marca: "audi", model: "a8", ani: [2002, 2010] },

  rezumat:
    "Limuzină de lux cu caroserie de ALUMINIU, ceea ce înseamnă că " +
    "rugina structurală, marele dușman al mașinilor vechi la noi, " +
    "practic nu există. Se cumpără azi cu 6.000-9.000 de euro. Prețul " +
    "ăsta e capcana: mașina costă cât un Logan nou, dar se repară ca o " +
    "mașină de 100.000 de euro.",

  ce_conteaza:
    "SUSPENSIA PNEUMATICĂ E PE TOATE, nu e opțiune. La vârsta asta, " +
    "pernele crapă și compresorul moare încercând să compenseze. Nu e " +
    "\"dacă\", e \"când\" - și pe multe exemplare e deja. Calculează-o " +
    "în preț din prima zi, nu ca surpriză.",

  verdict: {
    cumpara_daca:
      "suspensia e sănătoasă sau deja refăcută, ai dovada schimbului de " +
      "ulei la cutie, iar la rece motorul nu zornăie",
    evita_daca:
      "stă strâmb dimineața, sau vânzătorul zice \"trebuie doar " +
      "completat gaz\" - suspensia pneumatică nu se completează",
  },

  intretinere: { anual_lei: [6000, 11000], la_km: 15000 },

  probleme: [
    {
      ce: "pernele de suspensie pierd, apoi moare compresorul WABCO",
      cand: "peste 150.000 km sau, pur și simplu, de la vârstă",
      cost_lei: [3500, 16000],
      gravitate: "mare",
      semne:
        "mașina lăsată pe o parte sau în față dimineața; compresorul " +
        "care merge mult; avertizare de suspensie pe bord",
      intreaba: ["s-a schimbat vreo pernă? dar compresorul?"],
      nota:
        "Ordinea contează: întâi crapă o pernă, apoi compresorul se " +
        "arde încercând să țină mașina sus. Dacă o repari la timp, " +
        "plătești o pernă. Dacă aștepți, plătești și compresorul.",
    },
    {
      ce: "apa intră în habitaclu prin canalele de scurgere înfundate",
      cand: "oricând, mai ales dacă a stat sub copaci",
      cost_lei: [700, 9000],
      gravitate: "mare",
      semne: "mochetă umedă, miros de mucegai, electronică ce se poartă ciudat",
      intreaba: [],
      nota:
        "Verificare gratuită: ridici mocheta din față și din spate și " +
        "pipăi izolația de dedesubt. Pe mașina asta, apa ajunge la " +
        "calculatoare, iar de acolo pornesc defecte electrice care par " +
        "fără nicio legătură între ele.",
    },
    {
      ce: "cutia ZF 6HP: blocul de supape se uzează dacă nu s-a schimbat uleiul",
      cand: "peste 150.000 km fără schimb de ulei",
      cost_lei: [6000, 16000],
      gravitate: "mare",
      semne: "schimburi dure, ezitare, alunecare între trepte",
      intreaba: ["când s-a schimbat uleiul de cutie?"],
      nota:
        "Se spunea multă vreme că uleiul e \"pe viață\". Nu e. Cutia " +
        "ține foarte mult DACĂ i se schimbă, și se distruge dacă nu.",
    },
    {
      ce: "mecanismul ecranului rabatabil de MMI se rupe",
      cand: "de la vârstă - roțile dințate de plastic",
      cost_lei: [400, 2000],
      gravitate: "mica",
      semne: "ecranul se blochează, se mișcă smucit sau nu mai iese",
      intreaba: [],
      nota: "Mic și tipic. Probează-l de câteva ori la vizionare.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Cere să vezi mașina DIMINEAȚA, după ce a stat peste noapte",
      cum:
        "E singura probă care contează cu adevărat pe mașina asta, și " +
        "se face din două lucruri deodată: suspensia lăsată pe o parte " +
        "și zornăitul de lanț la pornirea la rece. Un vânzător care " +
        "insistă să vii după-amiaza, cu mașina deja pornită, îți spune " +
        "ceva.",
    },
    {
      faza: "La mașină",
      ce: "Uită-te la înălțimea celor patru colțuri",
      cum:
        "Pe teren plat, toate patru trebuie să fie la fel. Apoi ridici " +
        "și cobori suspensia din buton și urmărești dacă fiecare colț " +
        "răspunde la fel.",
    },
    {
      faza: "La mașină",
      ce: "La 4.2 TDI: pornire la rece, ascultă 30 de secunde",
      cum:
        "Zornăit metalic = lanț de distribuție. E în SPATELE motorului, " +
        "deci se scoate motorul. 9.000-20.000 de lei pe o mașină care " +
        "face 30.000.",
    },
    {
      faza: "La mașină",
      ce: "Ridică mocheta din față și din spate",
      cum: "Umezeală sub ea = scurgeri înfundate și, mai devreme sau mai târziu, calculatoare stricate.",
    },
    {
      faza: "În probă",
      ce: "Ascultă turbinele la accelerație",
      cum:
        "Trebuie să urce curat. Fluierat ascuțit sau sunet metalic = " +
        "turbine pe ducă. Sunt două, deci și prețul e dublu.",
    },
  ],

  rechemari: [
    {
      ce: "Actualizare de software de emisii (23X6)",
      ani: "4.2 TDI Euro 5 și Euro 6, fabricație 2009-2014",
      gravitate: "critica",
    },
    { ce: "Airbaguri Takata", ani: "se stabilește pe VIN", gravitate: "critica" },
  ],
});

olxmfRegisterModel({
  id: "audi-a8-d4",
  nume: "Audi A8 D4",
  verificat: false,
  potrivire: { marca: "audi", model: "a8", ani: [2010, 2017] },

  rezumat:
    "A doua generație pe aluminiu, cu electronică mult mai modernă " +
    "decât D3 și cutie ZF cu 8 trepte în loc de 6. Se cumpără azi cu " +
    "15.000-26.000 de euro pe V8 diesel, semnificativ mai puțin pe " +
    "3.0 TDI. Aceeași capcană ca la D3: preț de mașină normală, " +
    "reparații de limuzină.",

  ce_conteaza:
    "Suspensia pneumatică e tot standard, iar lanțul de distribuție e " +
    "tot în spatele motorului. Dar față de D3 ai un avantaj real: " +
    "cutia ZF cu 8 trepte e mai rezistentă, iar electronica e mai " +
    "puțin capricioasă. Dacă alegi între un D3 de 8.000 și un D4 de " +
    "16.000, diferența nu e doar de an.",

  verdict: {
    cumpara_daca:
      "are istoric complet la Audi, suspensia e sănătoasă și nu zornăie la rece",
    evita_daca:
      "a făcut numai drumuri scurte - la un V8 diesel cu DPF, ăsta e " +
      "cel mai prost scenariu posibil",
  },

  intretinere: { anual_lei: [6500, 12000], la_km: 15000 },

  probleme: [
    {
      ce: "pernele de suspensie pneumatică pierd",
      cand: "peste 150.000 km",
      cost_lei: [3500, 14000],
      gravitate: "mare",
      semne: "mașina lăsată într-un colț dimineața, avertizare de suspensie",
      intreaba: ["s-a schimbat vreo pernă?"],
      nota:
        "E standard pe toate, deci nu există varianta \"cu arcuri\" la " +
        "care să te retragi. Pe un exemplar de peste 200.000 km, " +
        "consideră-o o cheltuială care urmează.",
    },
    {
      ce: "valva de comandă a antigelului curge spre calculatorul de motor",
      cand: "pe exemplarele din 2010-2013",
      cost_lei: [1500, 5000],
      gravitate: "mare",
      semne: "antigel care scade, erori electrice de motor fără cauză mecanică",
      intreaba: [],
      nota:
        "Campania pentru asta (80B9) e documentată ca acțiune din SUA " +
        "și Canada. Pe o mașină europeană se stabilește pe VIN, nu se " +
        "presupune. Dar defectul în sine există și pe mașinile de aici.",
    },
    {
      ce: "electronica de confort și ecranul de MMI dau erori intermitente",
      cand: "de la vârstă",
      cost_lei: [1000, 5500],
      gravitate: "medie",
      semne: "ecran rabatabil care se blochează, module care răspund când vor",
      intreaba: [],
      nota:
        "Pe o mașină cu atâtea calculatoare, o eroare intermitentă poate " +
        "însemna orice, de la un contact la un modul. De aia proba " +
        "trebuie să fie lungă, nu de cinci minute.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Verifică pe VIN campania 60B6, pentru trapa de sticlă",
      cum:
        "Trapa de sticlă obișnuită se poate sparge singură. Campanie " +
        "europeană, acoperă fabricație martie - iulie 2013. E prima de " +
        "verificat pe un exemplar pre-facelift.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Întreabă de actualizarea de emisii pentru fereastra termică de EGR",
      cum:
        "Ordonată de KBA pentru diesel-urile din 2010-2017. Contează și " +
        "legal, și la revânzare.",
    },
    {
      faza: "La mașină",
      ce: "Dimineața: cele patru colțuri la aceeași înălțime",
      cum: "Plus ridicat și coborât din buton, urmărind dacă răspund egal.",
    },
    {
      faza: "La mașină",
      ce: "La 4.2 TDI: pornire la rece, ascultă lanțul",
      cum: "Zornăit peste două secunde = pregătește 9.000-20.000 de lei.",
    },
    {
      faza: "În probă",
      ce: "Minim 20 de minute, urmărind martorii de DPF și AdBlue",
      cum:
        "Și verifică nivelul de ulei: peste semnul MAXIM înseamnă " +
        "motorină în ulei de la regenerări nereușite, adică mașină de " +
        "oraș.",
    },
  ],

  rechemari: [
    {
      ce: "Trapa de sticlă obișnuită se poate sparge singură (60B6)",
      ani: "fabricație martie - iulie 2013",
      gravitate: "critica",
    },
    {
      ce: "Actualizare de emisii - fereastra termică de EGR",
      ani: "diesel 2010-2017",
      gravitate: "critica",
    },
    {
      ce: "Valva de antigel curge spre calculatorul de motor (80B9)",
      ani: "campanie nord-americană; pentru Europa se stabilește pe VIN",
      gravitate: "importanta",
    },
    { ce: "Airbaguri Takata", ani: "se stabilește pe VIN", gravitate: "critica" },
  ],
});

olxmfRegisterModel({
  id: "audi-a8-d5",
  nume: "Audi A8 D5",
  verificat: false,
  potrivire: { marca: "audi", model: "a8", ani: [2017, 2026] },

  rezumat:
    "Generația actuală, pe MLB evo. Cea mai rafinată mașină din tot " +
    "proiectul și, în același timp, cea cu cele mai multe straturi de " +
    "complexitate puse unul peste altul: suspensie pneumatică, " +
    "electronică de 48V, două ecrane tactile, iar pe 60 TFSI e și un " +
    "sistem de înaltă tensiune de hibrid plug-in.",

  ce_conteaza:
    "POMPA DE APĂ SE RECUNOAȘTE DUPĂ ȘURUBURI. Pe 55 TFSI și 60 TFSI e, " +
    "motorul e EA839, iar prima variantă de pompă are un defect de " +
    "construcție. Te uiți la fulia pompei și numeri: PATRU șuruburi = " +
    "pompa veche, urmează reparația. ȘASE = e deja rezolvată. E cea " +
    "mai clară verificare gratuită de pe orice mașină din proiect.",

  verdict: {
    cumpara_daca:
      "are pompa de apă cu șase șuruburi, campania 27BQ la generatorul " +
      "de 48V făcută, și suspensia sănătoasă",
    evita_daca:
      "e plug-in hybrid (60 TFSI e) la care rechemarea de baterie de " +
      "înaltă tensiune nu e confirmată ca făcută",
  },

  intretinere: { anual_lei: [6500, 12000], la_km: 15000 },

  probleme: [
    {
      ce: "generatorul-demaror de 48V cedează și oprește mașina",
      cand: "pe exemplarele din 2018-2021",
      cost_lei: [4000, 12000],
      gravitate: "mare",
      semne:
        "avertizări de sistem electric, de start-stop sau de servofrână; " +
        "baterie descărcată fără motiv",
      intreaba: ["s-a făcut campania 27BQ?"],
      nota:
        "Poate opri mașina complet ÎN MERS, nu doar la pornire. Există " +
        "campanie de service și o acoperire extinsă de circa zece ani " +
        "de la punerea în circulație. Se verifică pe VIN, gratuit, " +
        "printr-un telefon.",
    },
    {
      ce: "pernele de suspensie pneumatică crapă",
      cand: "peste 100.000 km",
      cost_lei: [4000, 14000],
      gravitate: "mare",
      semne: "mașina lăsată într-un colț dimineața, ceață de ulei pe amortizor",
      intreaba: [],
      nota:
        "E standard pe toate A8-urile, fără excepție. Uită-te și sub " +
        "mașină, la amortizoare: urme umede înseamnă că pierde deja.",
    },
    {
      ce: "bateria de înaltă tensiune, pe plug-in hybrid (60 TFSI e)",
      cand: "de la degradare sau defect de celulă",
      cost_lei: [14000, 55000],
      gravitate: "mare",
      semne: "autonomie electrică mult sub cea de catalog, erori de sistem hibrid",
      intreaba: [
        "s-a făcut rechemarea de baterie de înaltă tensiune (KBA 15663R)?",
        "câți km electrici arată la baterie plină?",
      ],
      nota:
        "Verificare gratuită: la baterie plină, autonomia afișată " +
        "trebuie să fie peste 35 km (înainte de facelift) sau peste " +
        "45 km (după). Mult sub asta înseamnă baterie degradată. " +
        "ATENȚIE la garanție: cei 8 ani / 160.000 km acoperă DEFECTE de " +
        "componentă, NU pierderea de capacitate. Distincția asta costă " +
        "mulți oameni bani.",
    },
    {
      ce: "cele două ecrane de MMI îngheață sau se restartează",
      cand: "oricând",
      cost_lei: [2000, 9000],
      gravitate: "medie",
      semne: "ecrane negre, buclă de repornire, comenzi care nu răspund",
      intreaba: [],
      nota:
        "Pe mașina asta aproape tot se comandă din ecrane. Dacă pică, " +
        "nu e o neplăcere, e o mașină greu de folosit.",
    },
    {
      ce: "bateria de 12V se descarcă de la module care nu adorm",
      cand: "mai ales dacă mașina stă mai multe zile",
      cost_lei: [700, 1800],
      gravitate: "mica",
      semne: "mașina nu pornește după câteva zile de stat",
      intreaba: [],
      nota:
        "Simptom mic, dar arată câte calculatoare are mașina. Dacă " +
        "vânzătorul ține mașina la încărcător, întreabă de ce.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Cere să verifice pe VIN 27BQ, 42L1 și 42L5",
      cum:
        "27BQ = generatorul de 48V, poate opri mașina în mers. 42L1 = " +
        "piulițele de la puntea spate. 42L5 = realinierea punții după " +
        "42L1; fără ea, anvelopa se uzează anormal și poate pierde " +
        "brusc presiune.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Dacă e 60 TFSI e, verifică rechemarea KBA 15663R",
      cum:
        "Supraîncălzire de baterie de înaltă tensiune, cu risc de " +
        "incendiu, pe Q7, A8 și Q8 din 2019-2024. E prima verificare, " +
        "înaintea oricărei alteia.",
    },
    {
      faza: "La mașină",
      ce: "NUMĂRĂ ȘURUBURILE de la fulia pompei de apă",
      cum:
        "Patru = pompa veche, cu defect de construcție, pune deoparte " +
        "4.000-9.000 de lei. Șase = e deja schimbată cu cea revizuită. " +
        "Treizeci de secunde, zero lei, și îți spune dacă urmează o " +
        "factură.",
    },
    {
      faza: "La mașină",
      ce: "Cele patru colțuri la aceeași înălțime, plus urme de ulei pe amortizoare",
      cum: "Și întoarce-te după probă: dacă un colț a coborât, perna pierde.",
    },
    {
      faza: "La mașină",
      ce: "Dacă e plug-in, bagă-l efectiv în priză",
      cum:
        "Trebuie să înceapă încărcarea fără erori. Verifică și priza de " +
        "încărcare: coroziune sau mecanism de blocare stricat.",
    },
  ],

  rechemari: [
    {
      ce: "Generatorul-demaror de 48V - poate opri mașina în mers (27BQ)",
      ani: "fabricație 2018-2021",
      gravitate: "critica",
    },
    {
      ce: "Baterie de înaltă tensiune, risc de supraîncălzire (KBA 15663R)",
      ani: "plug-in hybrid Q7 / A8 / Q8, fabricație 2019-2024",
      gravitate: "critica",
    },
    {
      ce: "Piulițele brațelor de la puntea spate (42L1) + realinierea punții (42L5)",
      ani: "fabricație 2019-2021",
      gravitate: "critica",
      nota: "Cele două merg împreună; una fără alta nu e completă.",
    },
    {
      ce: "Conectorul calculatorului de motor, fără pin de etanșare (97EV)",
      ani: "fabricație 2019-2021",
      gravitate: "importanta",
    },
    {
      ce: "Amortizor defect",
      ani: "fabricație octombrie - decembrie 2018",
      gravitate: "importanta",
    },
  ],
});

olxmfRegisterModel({
  id: "audi-q3-f3",
  nume: "Audi Q3 F3",
  verificat: false,
  potrivire: { marca: "audi", model: "q3", ani: [2018, 2025] },

  rezumat:
    "A doua generație de Q3, pe MQB-A2 - aceeași platformă cu Tiguan 2 " +
    "și Ateca. Motoare cunoscute, construcție bună, iar interiorul e " +
    "clar peste ce oferă frații lui din grup. Ca risc, e una dintre " +
    "cele mai cuminți mașini din tot proiectul.",

  ce_conteaza:
    "Cutia S-tronic de aici, DQ381, e cu ambreiaj UMED - adică varianta " +
    "bună, nu DQ200-ul uscat de pe mașinile mici. E o diferență reală " +
    "de risc. Există și o actualizare de software pentru ea (campania " +
    "37P3), care rezolvă schimburile dure. Întreabă dacă s-a făcut.",

  verdict: {
    cumpara_daca:
      "a mers regulat și pe distanțe lungi, are istoric complet și " +
      "campania 37P3 aplicată dacă e S-tronic",
    evita_daca:
      "e diesel folosit numai prin oraș pe distanțe sub 15 km - acolo " +
      "DPF-ul și AdBlue-ul se strică unul după altul",
  },

  intretinere: { anual_lei: [3200, 6000], la_km: 15000 },

  probleme: [
    {
      ce: "scurgerile de la trapă se înfundă și intră apă în habitaclu",
      cand: "oricând, mai ales dacă a stat sub copaci",
      cost_lei: [400, 3000],
      gravitate: "medie",
      semne: "mochetă umedă, miros de umezeală, pete pe tapițeria de plafon",
      intreaba: ["are trapă? s-au curățat vreodată scurgerile?"],
      nota:
        "Canalul de plastic se poate și fisura, nu doar înfunda. " +
        "Verificare gratuită: ridici mocheta la picioarele pasagerului " +
        "și pipăi.",
    },
    {
      ce: "scârțâit din suspensia față",
      cand: "peste 60.000 km, mai zgomotos pe frig",
      cost_lei: [700, 2200],
      gravitate: "mica",
      semne: "scârțâit sau pocnituri peste denivelări, mai ales dimineața",
      intreaba: [],
      nota: "Bucșe de braț sau tampoane de amortizor. Ieftin, dar de negociat.",
    },
    {
      ce: "MMI și ceasul digital îngheață sau repornesc",
      cand: "oricând",
      cost_lei: [0, 2200],
      gravitate: "mica",
      semne: "ecran care se blochează sau se restartează în mers",
      intreaba: [],
      nota: "De cele mai multe ori e software. Probează lung, nu cinci minute.",
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Verifică pe VIN rechemarea de la servofrână",
      cum:
        "Șurubul de la axul de presiune al servofrânei se poate slăbi, " +
        "pe fabricație 2019-2021. E siguranță, nu confort. Prima de " +
        "verificat.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Dacă e S-tronic, întreabă de campania 37P3",
      cum:
        "Actualizare de software pentru cutia DQ381, pe 2019-2023. " +
        "Rezolvă schimburile dure și previne erori de cutie.",
    },
    {
      faza: "La mașină",
      ce: "Verifică nivelul de ulei și miroase-l",
      cum:
        "Ulei PESTE semnul maxim sau care miroase a motorină înseamnă " +
        "regenerări de DPF nereușite, adică mașină de oraș. Verificare " +
        "gratuită, în treizeci de secunde.",
    },
    {
      faza: "La mașină",
      ce: "Ridică mocheta din față",
      cum: "Umezeală = scurgeri de trapă înfundate.",
    },
    {
      faza: "În probă",
      ce: "Dacă e S-tronic, fă manevre lente într-o parcare",
      cum:
        "Pornești, oprești, dai cu spatele, de mai multe ori. Cauți " +
        "cuplare bruscă, smucituri sau întârziere. Acolo se vede " +
        "DQ381-ul, nu pe drum deschis.",
    },
  ],

  rechemari: [
    {
      ce: "Șurubul de la axul de presiune al servofrânei se poate slăbi",
      ani: "fabricație 2019-2021",
      gravitate: "critica",
    },
    {
      ce: "Defect de fabricație la airbagul pasagerului",
      ani: "fabricație 2019-2020",
      gravitate: "critica",
    },
    {
      ce: "Sudura de la cadrul spătarului scaunului față",
      ani: "exemplare din 2019-2021",
      gravitate: "critica",
    },
    {
      ce: "Conducta de aerisire a rezervorului, deteriorată la montaj",
      ani: "fabricație 2021-2022",
      gravitate: "importanta",
    },
    {
      ce: "Actualizare de software pentru cutia DQ381 (37P3)",
      ani: "2019-2023",
      gravitate: "normala",
      nota: "Previne schimburile dure și erorile de cutie.",
    },
  ],
});
