/* =========================================================
   motoare/date-19.js - ultimele motoare Audi + generatorul de 48V
   ---------------------------------------------------------
   Cu lotul ăsta se închide partea de motoare Audi: 4.2 FSI V8 aspirat,
   2.5 TFSI cu cinci cilindri, 2.5 TDI V6 cel vechi - plus generatorul
   de 48V, care nu e motor, dar e piesa care lasă în drum mașinile
   moderne mari de la Audi.

   Se repetă, a treia oară în tot proiectul, același tip de capcană:
   o acoperire de garanție citată peste tot pe internet care e de fapt
   dintr-un proces AMERICAN și nu se aplică unei mașini europene.
   ========================================================= */

olxmfRegisterEngine({
  id: "vag-42-fsi-v8",
  nume: "Audi 4.2 FSI V8 aspirat",
  verificat: false,
  potrivire: { marci: VAG, combustibil: "benzina", cc: [4100, 4250], ani: [2006, 2015] },
  modele: ["S5 B8 coupé", "RS4 B7/B8", "RS5 B8", "A8 D3/D4", "Q7 4L", "A6 C6"],
  bun:
    "V8 aspirat care urcă până la 7.000 rpm, fără turbină și fără " +
    "niciunul dintre defectele ei. Față de 4.2-ul mai vechi de pe B6 și " +
    "B7, problema de lanț e mult atenuată. Exemplare peste 150.000 km " +
    "fără nimic desfăcut sunt obișnuite.",
  probleme: [
    {
      ce: "depuneri de calamină pe supapele de admisie",
      cand: "inevitabil, e injecție directă",
      cost_lei: [2000, 3500],
      gravitate: "medie",
      semne: "ezitare la accelerație ușoară, ralanti neregulat la cald, putere mai mică",
      intreaba: ["când s-a făcut ultima curățare la admisie?"],
      nota:
        "Nu e o defecțiune, e o consecință a construcției: benzina intră " +
        "direct în cilindru și nu mai spală supapele. Se curăță periodic. " +
        "Un exemplar la care nu s-a făcut niciodată o are garantat.",
    },
    {
      ce: "întinzătoarele de lanț de distribuție",
      cand: "peste 120.000 km",
      cost_lei: [9000, 16000],
      gravitate: "mare",
      semne:
        "zăngănit la pornirea la rece. 1-3 secunde înseamnă uzură, dar nu " +
        "pericol imediat; peste 5 secunde, sau care se înrăutățește, " +
        "înseamnă că trebuie făcut",
      intreaba: ["s-a schimbat vreun întinzător de lanț? ai factura?"],
      nota:
        "Mult mai blând decât la 4.2-ul de pe B6 și B7, unde era un " +
        "coșmar. Dar rămâne cea mai scumpă reparație de pe motor, fiindcă " +
        "se ajunge greu la lanț.",
    },
    {
      ce: "plasticele din sistemul de răcire și termostatul",
      cand: "peste 120.000 km",
      cost_lei: [1400, 4500],
      gravitate: "medie",
      semne: "pierdere de antigel; termostat blocat, cu risc de supraîncălzire",
      intreaba: ["s-a schimbat termostatul sau pompa de apă?"],
    },
    {
      ce: "tampoanele hidraulice de motor cedează sub greutatea V8-ului",
      cand: "peste 100.000 km",
      cost_lei: [1400, 2800],
      gravitate: "medie",
      semne: "vibrații clare în habitaclu; urmă uleioasă neagră sub tampon",
      intreaba: [],
      nota:
        "Se testează simplu, cu motorul pornit: treci din D în R. O " +
        "bufnitură puternică înseamnă tampon cedat.",
    },
    {
      ce: "ambreiajul, pe variantele cu MANUALĂ",
      cand: "de multe ori deja la 60.000-80.000 km",
      cost_lei: [5000, 9000],
      gravitate: "mare",
      semne: "patinare la accelerație în treaptă mare",
      intreaba: ["s-a schimbat ambreiajul? la ce kilometraj?"],
      nota:
        "Cuplul V8-ului îl mănâncă mult mai repede decât te-ai aștepta. " +
        "Pe generația asta, varianta cu automată e de fapt cea mai " +
        "liniștită - invers față de cum e la majoritatea mașinilor.",
    },
    {
      ce: "solenoidul pompei de înaltă presiune se uzează",
      cand: "oricând",
      cost_lei: [2800, 6000],
      gravitate: "medie",
      semne: "erori de presiune de combustibil, martor EPC aprins",
      intreaba: [],
    },
    {
      ce: "garnituri de carcasă de filtru de ulei și de capac culbutori",
      cand: "peste 120.000 km",
      cost_lei: [1000, 3000],
      gravitate: "mica",
      semne: "ulei prelins care se împrăștie pe tot blocul",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "vag-25-tfsi-5cil",
  nume: "Audi 2.5 TFSI, 5 cilindri (EA855)",
  verificat: false,
  potrivire: { marci: VAG, combustibil: "benzina", cc: [2400, 2520], ani: [2009, 2024] },
  modele: ["RS3 8V/8Y", "TT RS 8J/8S", "RS Q3"],
  bun:
    "Unul dintre cele mai solide motoare de performanță din grup - " +
    "exemplare peste 200.000 km fără cedări majore de motor există. " +
    "Varianta de facelift, de 400 CP, e cea mai bună: bloc de aluminiu " +
    "mai ușor și injecție dublă, deci și mai puțină calamină.",
  probleme: [
    {
      ce: "mecatronica și ambreiajele cutiei DQ500",
      cand: "dacă uleiul nu se schimbă la interval",
      cost_lei: [5500, 12000],
      gravitate: "mare",
      semne: "schimbări dure, ezitare la cuplare, intrare în avarie",
      intreaba: ["s-a schimbat uleiul de cutie? la ce kilometraj?"],
      nota:
        "Cutia e făcută pentru cuplul ăsta și rezistă bine - dar uleiul " +
        "NU e pe viață. Producătorul publică un schimb recurent în jur de " +
        "60.000 km. Un exemplar fără niciun schimb documentat e risc real, " +
        "indiferent cât de bine sună motorul.",
    },
    {
      ce: "pompa de Haldex se blochează - și o face în TĂCERE",
      cand: "când filtrul se umple cu reziduuri de ambreiaj",
      cost_lei: [2800, 7000],
      gravitate: "mare",
      semne:
        "niciun martor, niciun mesaj. Mașina merge la fel, doar că nu mai " +
        "trage în spate - o vezi doar patinând cu roțile din față",
      intreaba: ["s-a schimbat uleiul și filtrul de Haldex? la ce km?"],
      nota:
        "Se testează gratuit: pe umed sau pe pietriș, accelerează apăsat " +
        "din loc. Dacă patinează doar roțile din față, pompa e moartă - " +
        "și n-o să-ți spună niciun bec de pe bord.",
    },
    {
      ce: "depuneri de calamină pe supapele de admisie",
      cand: "mai ales pe exemplarele dinainte de facelift",
      cost_lei: [2000, 4500],
      gravitate: "medie",
      semne: "ezitare la accelerație ușoară, ralanti neregulat la cald",
      intreaba: ["s-a făcut vreodată curățare la admisie?"],
      nota: "Varianta de după facelift are și injecție în poartă, deci se încarcă mult mai încet.",
    },
    {
      ce: "amortizoarele cu control magnetic curg",
      cand: "de obicei între 50.000 și 80.000 km",
      cost_lei: [5000, 12000],
      gravitate: "mare",
      semne: "urme de ulei pe corpul amortizorului; suspensie care se simte moale",
      intreaba: ["are suspensie cu control magnetic? s-a schimbat vreun amortizor?"],
      nota: "Întreabă ÎNAINTE de drum dacă le are - schimbă complet bugetul de risc.",
    },
    {
      ce: "pompa de alimentare din rezervor (exemplarele de început)",
      cand: "mai ales fabricație 2015-2017",
      cost_lei: [1400, 2500],
      gravitate: "medie",
      semne: "motorul se taie la viteză mică sau refuză să pornească",
      intreaba: ["s-a făcut acțiunea pentru pompa de alimentare?"],
      nota: "A existat o acțiune pentru asta. Merită întrebată explicit - se poate opri în mers.",
    },
    {
      ce: "flanșele superioare de amortizor spate",
      cand: "mai devreme decât ar trebui, pe exemplarele de început",
      cost_lei: [1000, 2500],
      gravitate: "mica",
      semne: "pocnituri din spate peste denivelări",
      intreaba: [],
    },
    {
      ce: "cutia unghiulară de transmisie pierde ulei sau are rulmenți uzați",
      cand: "mai ales pe mașini modificate sau pornite des în forță",
      cost_lei: [1800, 7000],
      gravitate: "medie",
      semne: "vuiet care crește cu viteza, urme de ulei",
      intreaba: ["s-a umblat la motor? a fost folosită la accelerări repetate din loc?"],
    },
  ],
});

olxmfRegisterEngine({
  id: "vag-25-tdi-v6",
  nume: "VAG 2.5 TDI V6 (generația veche)",
  verificat: false,
  potrivire: { marci: VAG, combustibil: "diesel", cc: [2450, 2520], ani: [1997, 2006] },
  modele: ["A6 C5", "A4 B6", "A8 D2", "Passat B5", "Skoda Superb 1"],
  probleme: [
    {
      ce: "axa cu came și culbutorii se uzează (motoarele de dinainte de 2002)",
      cand: "pe codurile de motor de prima generație",
      cost_lei: [5000, 9000],
      gravitate: "mare",
      semne:
        "ticăit persistent din capul motorului, la pornirea la rece, " +
        "dinspre unul sau ambele bancuri de cilindri",
      intreaba: ["ce cod de motor are? s-a umblat vreodată la axele cu came?"],
      nota:
        "E cea mai importantă verificare de pe motorul ăsta și e gratuită: " +
        "pornește-l rece și ascultă sus. Exemplarele de după 2002 au " +
        "problema mult atenuată, deci codul de motor contează mai mult " +
        "decât kilometrajul.",
    },
    {
      ce: "calculatorul de pe pompa de injecție cedează",
      cand: "oricând",
      cost_lei: [2800, 5500],
      gravitate: "mare",
      semne: "nu mai pornește deloc, sau intră în avarie fără avertisment",
      intreaba: ["a rămas vreodată în pană fără să pornească?"],
      nota:
        "E o piesă electronică montată pe pompă. Se poate repara la un " +
        "specialist, mai ieftin decât o pompă nouă - dar trebuie să știi " +
        "că există, altfel ți se vinde o pompă întreagă.",
    },
    {
      ce: "paletele turbinei cu geometrie variabilă se gripează",
      cand: "peste 150.000 km",
      cost_lei: [1400, 4500],
      gravitate: "medie",
      semne: "presiune prea mare sau prea mică, intrare în avarie",
      intreaba: ["a intrat vreodată în avarie?"],
    },
    {
      ce: "cutia multitronic cedează sub cuplul V6-ului",
      cand: "pe exemplarele care o au",
      cost_lei: [7000, 14000],
      gravitate: "mare",
      semne: "trepidații la accelerație la viteză mică, apoi patinare",
      intreaba: ["ce cutie are: manuală, Tiptronic sau multitronic?"],
      nota:
        "Asta e întrebarea decisivă de pe mașina asta. Cuplul motorului " +
        "depășește ce duce variatorul confortabil. Manuala sau Tiptronic " +
        "sunt net preferabile - la un preț unde reparația de cutie " +
        "depășește de câteva ori valoarea mașinii.",
    },
    {
      ce: "apă în habitaclu care distruge calculatorul de confort",
      cand: "oricând, de la scurgerile înfundate de sub parbriz",
      cost_lei: [1000, 2500],
      gravitate: "medie",
      semne: "mochetă umedă pe partea pasagerului; defecte electrice aparent fără legătură",
      intreaba: [],
      nota:
        "Extrem de frecvent pe mașina asta. Ridică mocheta din dreapta " +
        "față și pipăie - e o verificare de zece secunde care explică " +
        "jumătate din defectele electrice.",
    },
    {
      ce: "blocul de lumini se supraîncălzește - RISC DE INCENDIU",
      cand: "pe exemplarele cu faruri cu halogen",
      cost_lei: [350, 1000],
      gravitate: "mare",
      semne: "contactul din spatele butonului de lumini se topește sau face scurt",
      intreaba: ["s-au făcut rechemările pentru blocul de lumini? sunt DOUĂ"],
      nota:
        "Sunt două rechemări separate pentru asta, iar la vârsta mașinii " +
        "multe exemplare n-au fost niciodată duse. E risc de incendiu, nu " +
        "o pană de lumini.",
    },
    {
      ce: "brațele de suspensie față și șuruburile lor de aluminiu",
      cand: "peste 150.000 km",
      cost_lei: [1800, 3500],
      gravitate: "medie",
      semne: "pocnituri peste denivelări, direcție imprecisă",
      intreaba: [],
      nota: "Șuruburile de aluminiu se corodează și se gripează, ceea ce scumpește manopera peste piese.",
    },
    {
      ce: "pixeli lipsă pe afișajul din bord",
      cand: "la vârsta asta, aproape la toate",
      cost_lei: [350, 1000],
      gravitate: "mica",
      semne: "rânduri de puncte stinse pe ecranul roșu din mijloc",
      intreaba: [],
      nota: "Se repară la un electronist. Enervant, nu grav - dar ascunde mesaje de avertizare.",
    },
  ],
});

olxmfRegisterEngine({
  id: "vag-bsg-48v",
  nume: "Generator-demaror de 48V (sistem hibrid ușor Audi)",
  verificat: false,
  // Sistemul de 48V e pe V6 și V8, nu pe motoarele mici. Fără limita
  // asta, orice VAG de după 2018 - inclusiv un Golf 1.5 TSI sau un
  // A1 25 TFSI - primea avertizarea despre o piesă pe care n-o are.
  // Mașinile cu 2.0 au hibrid ușor de 12V, care e altceva și e tratat
  // la nivel de model (A5 B9, A6 C8).
  potrivire: { marci: VAG, cc: [2900, 4200], ani: [2018, 2025] },
  modele: ["Q7 4M (45/50 TDI)", "Q8 4M", "A6 C8", "A7 C8", "A8 D5", "Touareg CR"],
  probleme: [
    {
      ce: "tranzistoarele de putere din generator se supraîncălzesc și cedează",
      cand: "oricând",
      cost_lei: [3000, 10000],
      gravitate: "mare",
      semne:
        "avertismente de sistem electric, de alternator sau de start-stop; " +
        "la limită, descarcă și bateria de 48V, și pe cea de 12V, și te " +
        "lasă în drum",
      intreaba: [
        "s-a schimbat vreodată generatorul-demaror?",
        "a existat vreo campanie pe seria de șasiu pentru el?",
      ],
      nota:
        "Piesa care lasă în pană mașinile astea, și n-are nicio legătură " +
        "cu motorul. Există o campanie de service - merită întrebat la " +
        "reprezentanță dacă exemplarul se califică. " +
        "ATENȚIE la un mit care circulă peste tot: acoperirea de circa " +
        "zece ani pentru piesa asta vine dintr-un proces colectiv " +
        "AMERICAN, limitat la mașini cumpărate în Statele Unite. Pe o " +
        "mașină europeană NU se aplică - aici există doar campania de " +
        "service, care e altceva. Deci nu te baza pe ea când calculezi " +
        "riscul.",
    },
  ],
});
