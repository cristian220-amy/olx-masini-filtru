/* =========================================================
   motoare/date-22.js - Mercedes: motoarele și cutiile
   ---------------------------------------------------------
   Până acum aveam DOUĂ motoare Mercedes (OM646, OM651) și zero
   caroserii. Lotul ăsta adaugă restul motoarelor de volum, cele două
   cutii automate care se găsesc pe aproape tot ce e Mercedes din
   2000 încoace, și blocatorul electronic de volan.

   Trei observații care se repetă la Mercedes și nu există la VAG
   sau la BMW:

   1. La benzină, marca NU scrie nimic în nume. C180, E200, A180 -
      niciun indiciu. Diesel-ul are întotdeauna "CDI" sau "d". Deci
      lipsa lor e ea însăși informația, și de aia a trebuit o regulă
      separată în motorul de potrivire.

   2. CUTIA e mai des motivul de factură mare decât motorul. Placa de
      contacte de la 722.6 și 722.9 e o piesă de câteva sute de lei
      care lasă mașina în avarie și costă mii la schimbat.

   3. Blocatorul electronic de volan (ESL) nu e defect de motor, de
      cutie sau de electronică de lux. E o piesă mică, de pe mașini
      normale, care pur și simplu se uzează după 8-13 ani și te lasă
      în parcare. Nu are rechemare - deci nimeni nu te anunță.
   ========================================================= */

const MB = ["mercedes", "mercedesbenz"];

olxmfRegisterEngine({
  id: "mb-om642",
  nume: "Mercedes OM642 3.0 V6 CDI",
  verificat: false,
  potrivire: { marci: MB, combustibil: "diesel", cc: [2950, 3050], ani: [2005, 2019] },
  modele: [
    "E320 CDI / E350 CDI (W211, W212)", "ML 280/300/320/350 CDI (W164, W166)",
    "GL", "R-Class", "S350 CDI", "C320 CDI", "Sprinter", "Vito 3.0",
    "Viano", "GLE", "Jeep Grand Cherokee 3.0 CRD",
  ],
  bun:
    "Ca motor, e dintre cei mai rezistenți diesel pe care i-a făcut " +
    "Mercedes: exemplare peste 300.000 km sunt obișnuite, nu " +
    "excepții. Se găsește pe foarte multe mașini, inclusiv pe " +
    "Sprinter și pe Jeep Grand Cherokee, deci piesele și oamenii " +
    "care știu să-l repare există peste tot.",
  probleme: [
    {
      ce: "garniturile de la răcitorul de ulei, din V-ul motorului",
      cand: "aproape sigur pe exemplarele dinainte de 2010",
      cost_lei: [3000, 6500],
      gravitate: "mare",
      semne:
        "ulei adunat în V-ul motorului, pe cablaj, sub galeria de " +
        "admisie; miros de ulei ars",
      intreaba: ["s-au schimbat garniturile de la răcitorul de ulei?"],
      nota:
        "Defectul emblematic al motorului. Garniturile originale " +
        "(inelele portocalii) se întăresc de la căldură și cedează. " +
        "Piesele costă câteva sute de lei; manopera e restul, fiindcă " +
        "se desface galeria de admisie ca să ajungi. " +
        "VERIFICARE GRATUITĂ: deschizi capota și te uiți ADÂNC între " +
        "cele două bănci de cilindri, pe cablajul de sub admisie. " +
        "Acolo se vede, nu pe deasupra motorului.",
    },
    {
      ce: "garniturile de cupru de sub injectoare cedează (\"moartea neagră\")",
      cand: "peste 150.000 km",
      cost_lei: [600, 5000],
      gravitate: "mare",
      semne:
        "depunere neagră, ca o smoală tare, în jurul injectoarelor; " +
        "pocnet sec la ralanti; miros de gaze arse în compartimentul motor",
      intreaba: ["s-au schimbat vreodată garniturile de la injectoare?"],
      nota:
        "Gazele de ardere scapă pe lângă șaiba de cupru și carbonizează " +
        "tot în jur. Prins devreme, e o reparație ieftină. Lăsat, " +
        "injectorul se \"lipește\" în chiulasă și extragerea lui poate " +
        "strica chiulasa. " +
        "VERIFICARE GRATUITĂ: ridici capacul de motor și te uiți în " +
        "jurul fiecărui injector. Curat = în regulă. Smoală neagră = " +
        "negociezi sau pleci.",
    },
    {
      ce: "tijele clapetelor din galeria de admisie se rup",
      cand: "peste 120.000 km",
      cost_lei: [2000, 6000],
      gravitate: "medie",
      semne: "martor de motor, putere mai mică, mers neregulat",
      intreaba: [],
      nota:
        "Brațele de plastic se sfărâmă de la cicluri de căldură. " +
        "Ieftin dacă se prinde la timp, scump dacă ajunge o bucată în " +
        "motor. Se vede doar la citirea de erori.",
    },
    {
      ce: "actuatorul de turbină se gripează de la calamină",
      cand: "peste 150.000 km",
      cost_lei: [1200, 5000],
      gravitate: "medie",
      semne: "intrare în avarie, putere pierdută brusc, martor de motor",
      intreaba: [],
    },
    {
      ce: "bujiile incandescente se gripează în chiulasa de aluminiu",
      cand: "de la vârstă și coroziune",
      cost_lei: [700, 2800],
      gravitate: "medie",
      semne: "pornire grea la rece, fum alb la pornire, martor de bujii",
      intreaba: [],
      nota:
        "Piesa costă zeci de lei. Problema e că se poate RUPE la " +
        "scoatere, iar atunci se scoate chiulasa. De aia o schimbare " +
        "de bujii pe motorul ăsta nu e niciodată \"o nimica toată\".",
    },
  ],
});

olxmfRegisterEngine({
  id: "mb-om648",
  nume: "Mercedes OM648 3.2 CDI, 6 cilindri în linie",
  verificat: false,
  potrivire: { marci: MB, combustibil: "diesel", cc: [3150, 3250], ani: [1999, 2007] },
  modele: ["E320 CDI (W211, W210)", "S320 CDI (W220)", "ML 320 CDI (W163)"],
  bun:
    "Șase cilindri în linie, fără curea, fără filtru de particule pe " +
    "majoritatea exemplarelor. E considerat unul dintre cele mai " +
    "durabile motoare diesel făcute vreodată - există documentat un " +
    "exemplar care a trecut de 700.000 km. Dacă îl găsești într-o " +
    "caroserie sănătoasă, motorul nu e ce te îngrijorează.",
  probleme: [
    {
      ce: "garniturile de cupru de sub injectoare cedează (\"moartea neagră\")",
      cand: "peste 150.000 km",
      cost_lei: [600, 5000],
      gravitate: "mare",
      semne: "depunere neagră tare în jurul injectoarelor, pocnet la ralanti",
      intreaba: ["s-au schimbat garniturile de la injectoare?"],
      nota:
        "Aceeași poveste ca pe V6. Ridici capacul de motor și te uiți " +
        "în jurul fiecărui injector - verificare gratuită, treizeci de " +
        "secunde.",
    },
    {
      ce: "tijele clapetelor din galeria de admisie se uzează",
      cand: "peste 150.000 km",
      cost_lei: [2000, 6000],
      gravitate: "medie",
      semne: "martor de motor, putere mai mică",
      intreaba: [],
    },
    {
      ce: "actuatorul de turbină se gripează",
      cand: "peste 150.000 km",
      cost_lei: [700, 5000],
      gravitate: "medie",
      semne: "avarie, putere pierdută",
      intreaba: [],
    },
    {
      ce: "bujiile incandescente se gripează în chiulasă",
      cand: "de la vârstă",
      cost_lei: [700, 2800],
      gravitate: "medie",
      semne: "pornire grea la rece, fum alb",
      intreaba: [],
      nota: "Se pot rupe la scoatere. Atunci se scoate chiulasa.",
    },
  ],
});

olxmfRegisterEngine({
  id: "mb-m271",
  nume: "Mercedes M271 1.8 Kompressor (benzină)",
  verificat: false,
  // Doar pe platforma cu propulsie spate. Pe A, B, CLA si GLA motorul
  // e M270, deci fara excluderea asta un CLA 200 primea si M271.
  potrivire: {
    marci: MB,
    combustibil: "benzina",
    cc: [1750, 1850],
    ani: [2002, 2015],
    titluNu: /\b(a|b|cla|gla)\s?\d{3}\b|\bclasa\s?[ab]\b/i,
  },
  modele: [
    "C180 / C200 / C230 Kompressor (W203, W204)",
    "E200 Kompressor (W211, W212)", "SLK 200", "CLK 200", "CLC", "SL",
  ],
  bun:
    "Motor de volum, cu piese ieftine și service peste tot. Pe " +
    "variantele cu compresor mecanic, puterea vine de jos, fără " +
    "întârzierea unei turbine.",
  probleme: [
    {
      ce: "lanțul de distribuție se întinde și roțile de ax cu came se uzează",
      cand: "peste 120.000 km",
      cost_lei: [4000, 8500],
      gravitate: "mare",
      semne:
        "zornăit metalic la pornirea la RECE, în primele secunde; dacă " +
        "ține mai mult de o secundă-două, e semn clar",
      intreaba: ["s-a schimbat lanțul de distribuție? ai factura?"],
      nota:
        "Cea mai importantă verificare de pe motorul ăsta, și e " +
        "gratuită: te duci DIMINEAȚA, la mașină care a stat peste " +
        "noapte. Lanțul e simplu (un singur rând), iar roțile " +
        "regulatorului de ax cu came se sapă în canale. Dacă " +
        "vânzătorul a încălzit motorul înainte să ajungi tu, cere să " +
        "te întorci a doua zi.",
    },
    {
      ce: "uleiul intră în cablajul motorului prin electrovalvele de ax cu came",
      cand: "peste 100.000 km",
      cost_lei: [1400, 6500],
      gravitate: "mare",
      semne:
        "erori electrice fără cauză mecanică, ulei pe conectori, mers " +
        "neregulat care apare și dispare",
      intreaba: [],
      nota:
        "Uleiul urcă prin fire, ca pe un fitil, până la calculator. " +
        "Începe ca o scurgere de câțiva zeci de lei și ajunge cablaj " +
        "și calculator schimbate. Verificare gratuită: te uiți la " +
        "conectorii de lângă capacul de culbutori, dacă sunt unsuroși.",
    },
    {
      ce: "rulmenții compresorului mecanic se uzează",
      cand: "peste 150.000 km",
      cost_lei: [2800, 6500],
      gravitate: "medie",
      semne: "vâjâit sau fluierat ascuțit care crește cu turația, la accelerație",
      intreaba: [],
      nota:
        "Doar pe variantele Kompressor. Dacă îl auzi și îl ignori, " +
        "cedează complet.",
    },
    {
      ce: "garnitura capacului de culbutori pierde ulei",
      cand: "peste 80.000-120.000 km",
      cost_lei: [700, 1400],
      gravitate: "mica",
      semne: "miros de ulei ars, urme umede pe lateralul motorului",
      intreaba: [],
    },
  ],
});

olxmfRegisterEngine({
  id: "mb-m111",
  nume: "Mercedes M111 2.0 / 2.3 aspirat (benzină)",
  verificat: false,
  potrivire: { marci: MB, combustibil: "benzina", cc: [1950, 2350], ani: [1992, 2003] },
  modele: ["C180 / C200 / C230 (W202, W203)", "E200 / E230 (W210)", "SLK 200", "CLK 200"],
  bun:
    "Aspirat, fără compresor, fără injecție directă. E dintre cele " +
    "mai liniștite motoare pe benzină de la Mercedes și n-are " +
    "problema de lanț care a făcut faima lui M271. Pe o mașină de " +
    "vârsta asta, motorul chiar nu e ce te îngrijorează - caroseria e.",
  probleme: [
    {
      ce: "garnitura capacului de culbutori pierde ulei",
      cand: "de la vârstă",
      cost_lei: [600, 1300],
      gravitate: "mica",
      semne: "miros de ulei ars, urme umede pe motor",
      intreaba: [],
    },
    {
      ce: "instalația de aer condiționat pierde",
      cand: "de la vârstă",
      cost_lei: [2000, 4000],
      gravitate: "mica",
      semne: "nu mai răcește sau răcește tot mai slab",
      intreaba: [],
      nota: "Probeaz-o la vizionare, indiferent de anotimp.",
    },
  ],
});

olxmfRegisterEngine({
  id: "mb-m270",
  nume: "Mercedes M270 1.6 / 2.0 turbo (benzină)",
  verificat: false,
  // Doar pe compacte: A, B, CLA, GLA. Nu exista pe C sau E.
  potrivire: {
    marci: MB,
    combustibil: "benzina",
    cc: [1550, 2010],
    ani: [2011, 2019],
    titluDa: /\b(a|b|cla|gla)\s?\d{3}\b|\bclasa\s?[ab]\b/i,
  },
  modele: [
    "A180 / A200 / A250 (W176)", "B180 / B200 (W246)",
    "CLA 180 / 200 / 250 (C117)", "GLA 180 / 200 / 250 (X156)",
  ],
  bun:
    "Motorul de bază al mașinilor compacte Mercedes. Bine făcut " +
    "pentru clasa lui, iar exemplare peste 200.000 km nu sunt " +
    "neobișnuite dacă li s-a schimbat uleiul mai des decât spune " +
    "cartea.",
  probleme: [
    {
      ce: "lanțul de distribuție și întinzătorul se uzează",
      cand: "mai ales pe primele serii",
      cost_lei: [3000, 6000],
      gravitate: "mare",
      semne: "zornăit metalic la pornirea la rece, peste 2-3 secunde",
      intreaba: ["s-a umblat la lanțul de distribuție?"],
      nota:
        "Se verifică gratis, dimineața, la motor rece. Un zornăit care " +
        "ține peste 2-3 secunde e motiv de plecat, nu de negociat.",
    },
    {
      ce: "carcasa de termostat, cu element de încălzire, cedează",
      cand: "peste 100.000 km",
      cost_lei: [1400, 2800],
      gravitate: "medie",
      semne:
        "motorul se supraîncălzește, SAU invers - nu mai ajunge " +
        "niciodată la temperatură și consumă mai mult",
      intreaba: [],
      nota:
        "Simptomul care derutează: o mașină care nu se mai încălzește " +
        "pare \"sănătoasă\", dar e tot termostatul.",
    },
    {
      ce: "intervalul de ulei din fabrică e prea lung",
      cand: "pe toată durata de viață",
      cost_lei: [0, 0],
      gravitate: "medie",
      semne: "niciunul direct - se vede peste ani, în uzura lanțului",
      intreaba: ["la câți km s-a făcut schimbul de ulei?"],
      nota:
        "Nu e defect, e o decizie de întreținere care schimbă tot. " +
        "Mercedes dă până la 25.000 km între schimburi. Exemplarele " +
        "la care s-a făcut la 10.000-15.000 km ajung mult mai " +
        "sănătoase la 200.000. Întreabă, e o întrebare gratuită care " +
        "îți spune ce fel de proprietar a avut mașina.",
    },
    {
      ce: "garnitura capacului de culbutori pierde ulei",
      cand: "peste 80.000-120.000 km",
      cost_lei: [700, 1400],
      gravitate: "mica",
      semne: "miros de ulei ars",
      intreaba: [],
    },
  ],
});

/* ===== Cutiile ===== */

olxmfRegisterEngine({
  id: "mb-722-6",
  nume: "Cutie automată 5G-Tronic (722.6, Mercedes)",
  verificat: false,
  potrivire: {
    marci: MB,
    ani: [1996, 2010],
    titluDa: /\b(automat[ăa]?|tiptronic|5\s?g[-\s]?tronic|g[-\s]?tronic)\b/i,
    // Pe A, B, CLA si GLA cutia automata e 7G-DCT, nu asta.
    titluNu: /\b(a|b|cla|gla)\s?\d{3}\b|\bclasa\s?[ab]\b/i,
  },
  modele: ["W203", "W204 timpuriu", "W211", "W210", "W220", "W164", "Vito W639", "Sprinter"],
  bun:
    "Cutie cu cinci trepte folosită pe aproape tot ce a fost Mercedes " +
    "automat între 1996 și 2010. Ține foarte mult DACĂ i se schimbă " +
    "uleiul - și acolo e toată povestea.",
  probleme: [
    {
      ce: "placa de contacte (conductor plate) din cutie cedează",
      cand: "peste 150.000 km, mai devreme fără schimb de ulei",
      cost_lei: [5000, 10000],
      gravitate: "mare",
      semne:
        "schimburi dure sau întârziate, intrare în avarie, uneori " +
        "mașina nu pornește deloc fără motiv aparent",
      intreaba: ["când s-a schimbat uleiul de cutie? ai factură?"],
      nota:
        "Piesa în sine nu e o avere; manopera și uleiul sunt. Simptomul " +
        "care păcălește: mașina care nu pornește pare problemă de " +
        "baterie sau de contact, dar e senzorul de treaptă din cutie " +
        "care nu mai spune calculatorului că e în P sau N.",
    },
    {
      ce: "corpul de valve se uzează",
      cand: "peste 150.000 km fără schimb de ulei",
      cost_lei: [5000, 10000],
      gravitate: "mare",
      semne: "schimburi bruște, ezitare la cuplare, patinare între trepte",
      intreaba: [],
      nota:
        "S-a spus mult timp că uleiul e \"pe viață\". Nu e. Fără schimb " +
        "la 60.000-80.000 km, cutia se distruge singură.",
    },
  ],
});

olxmfRegisterEngine({
  id: "mb-722-9",
  nume: "Cutie automată 7G-Tronic / 7G-Tronic Plus (722.9, Mercedes)",
  verificat: false,
  potrivire: {
    marci: MB,
    ani: [2004, 2020],
    titluDa: /\b(automat[ăa]?|7\s?g[-\s]?tronic|g[-\s]?tronic)\b/i,
    // Pe A, B, CLA si GLA cutia automata e 7G-DCT, nu asta.
    titluNu: /\b(a|b|cla|gla)\s?\d{3}\b|\bclasa\s?[ab]\b/i,
  },
  modele: ["W204", "W205", "W211 târziu", "W212", "W164", "W166", "GLK", "Sprinter"],
  bun:
    "Șapte trepte, folosită pe aproape tot ce e Mercedes automat cu " +
    "propulsie spate din 2004 încoace. Cutie bună, dar NU e \"pe " +
    "viață\": documentația de service Mercedes cere schimb de ulei la " +
    "125.000 km. E o informație care se pierde de obicei între " +
    "proprietari.",
  probleme: [
    {
      ce: "placa de contacte (conductor plate) cedează",
      cand: "peste 150.000 km, mai ales fără schimb de ulei",
      cost_lei: [2800, 7000],
      gravitate: "mare",
      semne:
        "schimburi smucite, intrare în avarie, treapta care nu se " +
        "cuplează, uneori refuz de pornire",
      intreaba: ["când s-a schimbat uleiul de cutie? Mercedes îl cere la 125.000 km"],
      nota:
        "Cel mai frecvent defect al cutiei. Vestea bună: dacă " +
        "proprietarul poate arăta un schimb de ulei făcut la timp, " +
        "riscul scade mult. Vestea proastă: mulți cred sincer că e " +
        "\"pe viață\", fiindcă așa li s-a spus.",
    },
  ],
});

olxmfRegisterEngine({
  id: "mb-7g-dct",
  nume: "Cutie 7G-DCT (dublu ambreiaj, Mercedes compacte)",
  verificat: false,
  potrivire: {
    marci: MB,
    ani: [2011, 2020],
    // Doua conditii, nu una. Prima versiune cerea doar clasa compacta,
    // deci un "A 180 CDI" cu manuala primea avertizare despre o cutie pe
    // care n-o are. Acum cere UN CUVANT de automat in titlu, iar clasele
    // mari sunt scoase separat - pe un E 220 automat cutia e 7G-Tronic.
    titluDa: /\b(automat[ăa]?|7\s?g[-\s]?dct|dct|dublu\s?ambreiaj)\b/i,
    titluNu: /\b(c|e|s|cls|clk|slk|slc|sl|glc|gle|glk|gls|ml)\s?\d{3}\b|\bclasa\s?[ces]\b|\bvito\b|\bviano\b|\bsprinter\b/i,
  },
  modele: ["A-Class W176", "B-Class W246", "CLA C117", "GLA X156"],
  bun:
    "Cutie cu dublu ambreiaj de pe mașinile compacte Mercedes. " +
    "Schimburi rapide și consum mic când e sănătoasă.",
  probleme: [
    {
      ce: "ambreiajele și mecatronica se uzează",
      cand: "mai ales pe mașinile de oraș și fără schimb de ulei",
      cost_lei: [3000, 10000],
      gravitate: "mare",
      semne:
        "smucituri la plecarea din loc, vibrații la 20-40 km/h, " +
        "ezitare la schimbarea treptelor",
      intreaba: ["când s-a schimbat uleiul de cutie?"],
      nota:
        "Se vede DOAR la viteză mică, în trafic. Pe drum deschis merge " +
        "perfect chiar și când are probleme - de aia proba trebuie să " +
        "includă minimum 10 minute de mers-oprit. " +
        "Varianta cu manuală elimină riscul ăsta complet.",
    },
  ],
});

olxmfRegisterEngine({
  id: "mb-esl",
  nume: "Blocator electronic de volan (ESL, Mercedes)",
  verificat: false,
  // Pe utilitare nu exista, iar pe W203 contactul e de alta constructie.
  potrivire: {
    marci: MB,
    ani: [2007, 2016],
    titluNu: /\bvito\b|\bviano\b|\bsprinter\b|\b(a|b|cla|gla)\s?\d{3}\b|\bclasa\s?[ab]\b/i,
  },
  modele: ["W204", "W212", "W207", "W221", "W164", "GLK", "SLK"],
  bun:
    "Nu e motor și nu e cutie. E o piesă mică din coloana de " +
    "direcție, pe care n-o bagă nimeni în seamă până în ziua în care " +
    "mașina pur și simplu nu mai pornește.",
  probleme: [
    {
      ce: "motorașul blocatorului de volan se uzează și mașina nu mai pornește",
      cand: "de obicei după 8-13 ani, indiferent de kilometri",
      cost_lei: [1200, 4000],
      gravitate: "mare",
      semne:
        "cheia intră dar nu se rotește; sau se rotește și nu se " +
        "întâmplă nimic; clicuri din coloana de direcție; pornește " +
        "abia de a treia-a patra încercare",
      intreaba: ["s-a schimbat blocatorul de volan (ESL)?"],
      nota:
        "Important de știut: NU există rechemare pentru asta. Deci " +
        "nimeni nu te anunță și nimeni nu-l face gratis. Ține de " +
        "vârstă, nu de kilometraj - un exemplar cu 90.000 km și " +
        "doisprezece ani e la fel de expus ca unul cu 300.000. " +
        "VERIFICARE GRATUITĂ: la vizionare, oprește și pornește " +
        "mașina de patru-cinci ori la rând. Trebuie să se blocheze și " +
        "să se deblocheze curat, din prima, fără clicuri.",
    },
  ],
});
