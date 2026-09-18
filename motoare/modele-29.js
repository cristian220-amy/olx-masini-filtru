/* =========================================================
   motoare/modele-29.js - BMW Seria 6 E63, X6 E71, Z4 E85
   ---------------------------------------------------------
   Cu lotul ăsta se rezolvă și un bug tăcut: aveam de mult caroseria
   Z4 E89 scrisă, dar catalogul de modele din content.js n-avea deloc
   "Z4" în lista BMW. Deci nu s-a potrivit niciodată cu nimic.

   E acelaşi tip de greșeală ca la Mercedes, unde catalogul căuta
   "Clasa C" într-un titlu care scrie "C 220 CDI": datele existau,
   dar nu ajungeau niciodată la ele. De aia auditul care se uită la
   COMPORTAMENT, nu la lista noastră, prinde lucruri pe care
   recitirea nu le prinde.
   ========================================================= */

olxmfRegisterModel({
  id: "bmw-e63",
  nume: "BMW Seria 6 E63/E64",
  verificat: false,
  potrivire: { marca: "bmw", model: "seria 6", ani: [2003, 2010] },

  rezumat:
    "Coupé mare de drum lung, cu V8 aspirat. Se cumpără cu " +
    "10.500-16.000 de euro. Arată bine, merge liniștit, iar motorul " +
    "poate trece de 200.000 km - dar are o listă de scurgeri care se " +
    "repetă pe aproape toate exemplarele.",

  ce_conteaza:
    "Pe motorul ăsta, scurgerile NU sunt semn de proprietar neglijent, " +
    "sunt slăbiciuni de construcție. Conducta de antigel dintre bănci " +
    "cedează de obicei între 80.000 și 130.000 km, indiferent cât de " +
    "bine a fost întreținută mașina. Întrebarea nu e dacă a curs, ci " +
    "dacă s-a reparat deja.",

  verdict: {
    cumpara_daca:
      "are documentate reparațiile clasice - conducta de antigel, " +
      "suportul de alternator, capacele de culbutori",
    evita_daca: "vezi fum albastru după ce a stat la ralanti câteva minute",
  },

  intretinere: { anual_lei: [4500, 8500], la_km: 15000 },

  probleme: [
    {
      ce: "mecatronica cutiei ZF 6HP26 se uzează",
      cand: "peste 150.000 km fără schimb de ulei",
      cost_lei: [3500, 9000],
      gravitate: "mare",
      semne: "schimburi neregulate, pierdere de presiune, avarie",
      intreaba: ["s-a schimbat uleiul de cutie?"],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Verifică pe VIN rechemarea de cablu de baterie",
      cum:
        "O legătură defectuoasă poate produce incendiu în portbagaj. " +
        "Acoperă toată producția, iunie 2003 - iulie 2010. Dacă simți " +
        "miros de plastic ars dinspre spate, scoate mașina afară " +
        "imediat.",
    },
    {
      faza: "La mașină",
      ce: "Uită-te pe dedesubt după ulei",
      cum:
        "Zona din spatele alternatorului, jos, și liniile capacelor de " +
        "culbutori. Sunt cele două scurgeri clasice.",
    },
    {
      faza: "La mașină",
      ce: "Nivelul de antigel și zona capacului de distribuție",
      cum:
        "Antigel scăzut, miros dulceag sau urme în față înseamnă " +
        "conducta dintre bănci. 4.000-10.000 de lei.",
    },
    {
      faza: "În probă",
      ce: "După drum: ralanti 3-5 minute, apoi ambalează ferm",
      cum:
        "Fum albastru = semeringuri de supapă. E cea mai scumpă " +
        "reparație a motorului și se vede în câteva secunde.",
    },
  ],

  rechemari: [
    {
      ce: "Legătura cablului de baterie - risc de incendiu în portbagaj",
      ani: "toată producția, iunie 2003 - iulie 2010",
      gravitate: "critica",
    },
    { ce: "Airbaguri Takata", ani: "se stabilește pe VIN", gravitate: "critica" },
  ],
});

olxmfRegisterModel({
  id: "bmw-x6-e71",
  nume: "BMW X6 E71",
  verificat: false,
  potrivire: { marca: "bmw", model: "x6", ani: [2008, 2015] },

  rezumat:
    "SUV-coupé pe platforma lui X5 E70, cu linie mai joasă și " +
    "suspensie mai fermă. Se cumpără cu 12.700-17.000 de euro. Motorul " +
    "diesel de trei litri e printre cele mai durabile de la BMW; " +
    "greutatea și electronica din jurul lui sunt partea scumpă.",

  ce_conteaza:
    "LANȚUL DE DISTRIBUȚIE E ÎN SPATELE MOTORULUI. Ca să ajungi la el " +
    "se scoate motorul sau cutia. De aia zgomotul de la pornirea la " +
    "rece e cea mai importantă probă de pe mașina asta - și e " +
    "gratuită, dacă te duci dimineața.",

  verdict: {
    cumpara_daca:
      "nu zornăie la rece, are istoric de ulei la 10.000-15.000 km și " +
      "a mers regulat pe drum lung",
    evita_daca:
      "a făcut numai drumuri scurte - la un diesel cu DPF și clapete " +
      "de turbulență, ăsta e cel mai prost mod de folosire",
  },

  intretinere: { anual_lei: [4500, 9000], la_km: 15000 },

  probleme: [
    {
      ce: "actuatorul cutiei de transfer se strică (roți dințate de plastic)",
      cand: "peste 150.000 km",
      cost_lei: [1200, 5000],
      gravitate: "medie",
      semne: "avertizare de transmisie, scrâșnet la manevre lente",
      intreaba: [],
      nota:
        "Verificare gratuită: în parcare, la pas, cu volanul la capăt, " +
        "faci cercuri în ambele sensuri și asculți.",
    },
    {
      ce: "actuatorul frânei de mână electrice se strică",
      cand: "de la vârstă - roțile dințate din interior se mănâncă",
      cost_lei: [1500, 4000],
      gravitate: "medie",
      semne: "scrâșnit când tragi frâna de mână, avertizare pe bord",
      intreaba: [],
      nota: "Trage și eliberează frâna de mână de câteva ori la vizionare.",
    },
    {
      ce: "pernele de suspensie pneumatică pierd",
      cand: "peste 120.000 km, pe exemplarele care o au",
      cost_lei: [3000, 8000],
      gravitate: "medie",
      semne: "mașina lăsată într-un colț dimineața",
      intreaba: ["are suspensie pneumatică sau arcuri?"],
    },
  ],

  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Cere să vezi mașina dimineața, la motor rece",
      cum:
        "Un zornăit în primele 10-30 de secunde înseamnă lanț întins, " +
        "iar lanțul e în SPATELE motorului. E proba care decide.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Întreabă la câți km se face schimbul de ulei",
      cum:
        "BMW a recomandat mult timp 25.000 km. Exemplarele întreținute " +
        "la 10.000-15.000 ajung mult mai sănătoase - și se vede fix în " +
        "starea lanțului.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Verifică pe VIN rechemarea Takata",
      cum: "Acoperă toată producția 2008-2014. E siguranță.",
    },
    {
      faza: "La mașină",
      ce: "Trage și eliberează frâna de mână de câteva ori",
      cum: "Scrâșnitul înseamnă actuator pe ducă.",
    },
    {
      faza: "În probă",
      ce: "Cercuri lente în parcare, cu volanul la capăt",
      cum: "Testul de cutie de transfer. Gratuit.",
    },
    {
      faza: "În probă",
      ce: "Cere o citire de erori pentru clapetele de turbulență",
      cum:
        "Sunt de plastic și, dacă se rup, bucățile pot ajunge în motor. " +
        "Mulți proprietari le blochează preventiv - dacă s-a făcut, e " +
        "un plus.",
    },
  ],

  rechemari: [
    {
      ce: "Airbaguri Takata",
      ani: "toată producția 2008-2014",
      gravitate: "critica",
    },
    {
      ce: "Rezistența de încălzire a filtrului de motorină se poate supraîncălzi",
      ani: "versiunile diesel",
      gravitate: "critica",
    },
  ],
});

olxmfRegisterModel({
  id: "bmw-z4-e85",
  nume: "BMW Z4 E85/E86",
  verificat: false,
  potrivire: { marca: "bmw", model: "z4", ani: [2002, 2009] },

  rezumat:
    "Primul Z4, cu motor în linie și propulsie spate. Se cumpără cu " +
    "9.400-13.300 de euro. Motorul e cunoscut și durabil; ce e " +
    "specific mașinii ăsteia e capota de pânză.",

  ce_conteaza:
    "SCURGERILE DE LA CAPOTĂ. Se înfundă, apa nu mai are pe unde ieși, " +
    "se adună în carcasa motorașului de capotă și îl îneacă. Nu e o " +
    "defecțiune bruscă - e o consecință a unei curățări care nu s-a " +
    "făcut. Și se verifică în cinci minute, cu o sticlă de apă.",

  verdict: {
    cumpara_daca:
      "capota se deschide și se închide curat de trei ori la rând, iar " +
      "scurgerile duc apa afară",
    evita_daca:
      "capota se mișcă greu, ezită, sau martorul roșu clipește",
  },

  intretinere: { anual_lei: [3000, 5500], la_km: 15000 },

  probleme: [
    {
      ce: "motorașul de capotă se îneacă din cauza scurgerilor înfundate",
      cand: "oricând, mai ales dacă mașina a stat afară sub copaci",
      cost_lei: [1200, 4500],
      gravitate: "mare",
      semne:
        "capotă care se mișcă încet sau ezită; martor roșu care " +
        "clipește; mochetă umedă în spate",
      intreaba: ["s-au curățat vreodată scurgerile de la capotă?"],
      nota:
        "VERIFICARE GRATUITĂ, și e cea mai importantă de pe mașina " +
        "asta: cu capota deschisă, torni apă în canalele de scurgere " +
        "din spate și te uiți dacă iese aceeași cantitate pe sub " +
        "mașină. Dacă iese puțin sau deloc, motorașul urmează să se " +
        "înece. Curățarea preventivă costă aproape nimic.",
    },
    {
      ce: "arcurile din spate se rup",
      cand: "de la umezeala prinsă în talerul arcului",
      cost_lei: [500, 1400],
      gravitate: "medie",
      semne: "zgomot metalic peste denivelări, mașina stă strâmb",
      intreaba: [],
      nota: "Se văd dacă te apleci la roată. Gratuit.",
    },
    {
      ce: "coloana de direcție asistată electric cedează",
      cand: "oricând",
      cost_lei: [1200, 4500],
      gravitate: "mare",
      semne: "direcția devine BRUSC grea, martor pe bord",
      intreaba: [],
      nota:
        "Nu e o defecțiune de confort: direcția se îngreunează dintr-o " +
        "dată, în mers. Dacă apare martorul la probă, oprește discuția.",
    },
    {
      ce: "blocul de ABS dă erori",
      cand: "de la vârstă",
      cost_lei: [900, 1800],
      gravitate: "medie",
      semne: "martor de ABS și de stabilitate aprinse",
      intreaba: [],
      nota: "De multe ori se repară electronic, nu se schimbă. Întreabă înainte să accepți o piesă nouă.",
    },
  ],

  checklist: [
    {
      faza: "La mașină",
      ce: "Deschide și închide capota de TREI ori la rând",
      cum:
        "Cauți mișcare lentă, ezitare, sau martorul roșu care clipește. " +
        "O capotă care merge greu azi e un motoraș înecat mâine.",
    },
    {
      faza: "La mașină",
      ce: "Toarnă apă în canalele de scurgere de la capotă",
      cum:
        "Cu capota deschisă. Trebuie să iasă aceeași cantitate pe sub " +
        "mașină. Dacă nu, scurgerile sunt înfundate.",
    },
    {
      faza: "La mașină",
      ce: "Verifică vasul de expansiune cu lanterna",
      cum:
        "Crăpături fine albicioase, urme crustoase la îmbinări. Dacă " +
        "piesele par originale, pune deoparte pentru un set complet.",
    },
    {
      faza: "În probă",
      ce: "Urmărește dacă direcția se îngreunează brusc",
      cum: "Ăsta e semnul coloanei de direcție electrice. Nu se negociază.",
    },
    {
      faza: "În probă",
      ce: "Pornire la RECE, ascultă câteva secunde",
      cum: "Zornăit ca de bile într-o cutie = garnituri de VANOS.",
    },
  ],

  rechemari: [
    {
      ce: "Airbaguri Takata",
      ani: "o parte din exemplarele 2003-2008; se stabilește pe VIN",
      gravitate: "critica",
    },
  ],
});
