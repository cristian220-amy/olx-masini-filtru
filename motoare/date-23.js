/* =========================================================
   motoare/date-23.js - Mercedes, generația modernă
   ---------------------------------------------------------
   M274 și OM654 sunt motoarele de pe tot ce a vândut Mercedes între
   2014 și 2022: C-Class W205, E-Class W213, GLC, V-Class. Plus cutia
   9G-Tronic, care vine cu absolut toate.

   O observație care schimbă cum se citește un anunț: NUMĂRUL DIN NUME
   NU MAI ÎNSEAMNĂ CILINDREE la generația asta. Un C 300 d și un
   E 300 d au motor de 2.0, nu de 3.0. Vechiul "CDI" chiar urmărea
   litrii; noul "d" urmărește PUTEREA. Două mașini cu același număr pe
   portbagaj pot avea motoare complet diferite, în funcție de anul de
   fabricație.
   ========================================================= */

olxmfRegisterEngine({
  id: "mb-m274",
  nume: "Mercedes M274 1.6 / 2.0 turbo (benzină)",
  verificat: false,
  // Doar pe propulsie spate. Pe A, B, CLA și GLA motorul e M270.
  potrivire: {
    marci: MB,
    combustibil: "benzina",
    cc: [1550, 2010],
    ani: [2011, 2021],
    titluNu: /\b(a|b|cla|gla)\s?\d{3}\b|\bclasa\s?[ab]\b/i,
  },
  modele: [
    "C180 / C200 / C250 / C300 (W204 târziu, W205)",
    "E200 / E250 (W212 facelift, W213)", "GLC 200 / 250", "SLC", "CLS", "Clasa S",
  ],
  bun:
    "Motor matur, folosit pe toată gama cu propulsie spate. Exemplare " +
    "peste 250.000 km nu sunt neobișnuite dacă li s-a schimbat uleiul " +
    "la timp. Față de M271-ul pe care l-a înlocuit, problema de lanț " +
    "e mult mai rară.",
  probleme: [
    {
      ce: "bolțul de piston cedează (DOAR pe versiunea de 2.0, 2015-2017)",
      cand: "pe 2.0 din anii ăia; versiunea de 1.6 nu are problema",
      cost_lei: [18000, 45000],
      gravitate: "mare",
      semne: "bătaie metalică din motor sub sarcină, ulei consumat brusc",
      intreaba: ["ce cilindree are exact: 1.6 sau 2.0?"],
      nota:
        "Diferența asta merită înțeleasă înainte să te uiți la preț: un " +
        "C180 (1.6) NU are problema, un C300 (2.0) din 2015-2017 o " +
        "poate avea. Sunt aceeași mașină, același motor ca familie, dar " +
        "riscuri complet diferite. Dacă te uiți la două exemplare la " +
        "același preț, ăsta e criteriul.",
    },
    {
      ce: "supapa de ventilație a carterului cedează (cod P052E)",
      cand: "peste 80.000 km",
      cost_lei: [2000, 6000],
      gravitate: "medie",
      semne: "martor de motor, ralanti neregulat, consum de ulei",
      intreaba: ["s-a aprins martorul de motor? ce cod a dat?"],
      nota:
        "Codul P052E e specific și îl poate citi orice tester ieftin. " +
        "Merită cerut o citire de erori chiar dacă bordul e curat - " +
        "multe se șterg înainte de vânzare.",
    },
    {
      ce: "carcasa de termostat cedează",
      cand: "de obicei între 60.000 și 90.000 km",
      cost_lei: [1400, 3500],
      gravitate: "medie",
      semne:
        "temperatura oscilează pe bord, SAU motorul nu mai ajunge " +
        "niciodată la temperatură",
      intreaba: [],
      nota:
        "Verificare gratuită la probă: urmărește acul de temperatură. " +
        "Trebuie să urce și să STEA la 80-90 de grade. Dacă oscilează, " +
        "e termostatul. Un motor care rămâne rece pare sănătos, dar e " +
        "același defect.",
    },
    {
      ce: "electrovalvele de ax cu came se uzează și uleiul urcă în cablaj",
      cand: "mai ales pe exemplarele dinainte de 2019",
      cost_lei: [2000, 6000],
      gravitate: "medie",
      semne: "coduri de distribuție, ulei pe conectorii senzorilor de ax",
      intreaba: [],
      nota:
        "Uleiul urcă prin fire ca pe un fitil. Începe ca o scurgere " +
        "mică și ajunge cablaj schimbat. Se vede uitându-te la " +
        "conectorii de lângă capacul de culbutori.",
    },
    {
      ce: "actuatorul de wastegate se gripează",
      cand: "peste 100.000 km",
      cost_lei: [400, 7000],
      gravitate: "medie",
      semne: "putere pierdută, intrare în avarie",
      intreaba: [],
    },
    {
      ce: "lanțul de distribuție se întinde",
      cand: "peste 80.000 km",
      cost_lei: [3500, 7000],
      gravitate: "mare",
      semne: "zornăit la pornirea la rece, peste 2-3 secunde",
      intreaba: [],
      nota:
        "Mult mai rar decât pe M271, dar există. Du-te dimineața, la " +
        "motor care a stat peste noapte.",
    },
  ],
});

olxmfRegisterEngine({
  id: "mb-m264",
  nume: "Mercedes M264 1.5 / 2.0 turbo cu EQ Boost (benzină)",
  verificat: false,
  potrivire: {
    marci: MB,
    combustibil: "benzina",
    cc: [1450, 2010],
    ani: [2018, 2024],
    titluNu: /\b(a|b|cla|gla)\s?\d{3}\b|\bclasa\s?[ab]\b/i,
  },
  modele: ["C180 / C200 / C300 (W205 din iulie 2020)", "E200 / E300 (W213 din 2019)", "GLC", "CLS"],
  bun:
    "Urmașul lui M274, cu un mic sistem hibrid de 48V (EQ Boost) care " +
    "adaugă vreo 10-14 CP la pornirea din loc. Important pentru " +
    "cumpărător: NU moștenește defectul de bolț de piston al lui " +
    "M274 de 2.0. Un C180 din 2021 e alt motor decât unul din 2018, " +
    "chiar dacă pe portbagaj scrie la fel.",
  probleme: [
    {
      ce: "carcasa de termostat cedează",
      cand: "peste 80.000 km",
      cost_lei: [1400, 3500],
      gravitate: "medie",
      semne: "temperatură oscilantă sau motor care rămâne rece",
      intreaba: [],
    },
    {
      ce: "sistemul de 48V dă erori",
      cand: "oricând",
      cost_lei: [1500, 8000],
      gravitate: "medie",
      semne: "avertizări de sistem electric, start-stop care nu mai merge",
      intreaba: [],
      nota:
        "E aceeași categorie de problemă ca generatorul de 48V de la " +
        "Audi: nu ține de motor, dar poate lăsa mașina în drum.",
    },
  ],
});

olxmfRegisterEngine({
  id: "mb-om654",
  nume: "Mercedes OM654 2.0 diesel",
  verificat: false,
  // Nu exista pe platforma compacta (A, B, CLA, GLA) - acolo e OM651.
  potrivire: {
    marci: MB,
    combustibil: "diesel",
    cc: [1900, 2050],
    ani: [2016, 2025],
    titluNu: /\b(a|b|cla|gla)\s?\d{3}\b|\bclasa\s?[ab]\b/i,
  },
  modele: [
    "C200d / C220d / C300d (W205 facelift, W206)",
    "E220d / E300d (W213)", "GLC 200d / 220d / 300d (din 2019)",
    "GLE 300d", "V 250 d / V 300 d (W447)", "Sprinter", "Vito",
  ],
  bun:
    "Motorul care l-a înlocuit pe OM651 și i-a rezolvat cele două " +
    "necazuri mari: lanțul din spatele motorului și injectoarele " +
    "Delphi. E din aluminiu, mai liniștit, și consumă mai puțin. Pe " +
    "un GLC sau un C-Class, diferența dintre pre-facelift și facelift " +
    "e fix diferența dintre OM651 și ăsta.",
  probleme: [
    {
      ce: "culbutorii și camele de pe axul cu came se uzează prematur",
      cand: "mai ales pe primele serii, dinainte de 2019",
      cost_lei: [5000, 12000],
      gravitate: "mare",
      semne:
        "ticăit metalic ritmic din partea de sus a motorului, care " +
        "crește cu turația; rateuri",
      intreaba: ["s-a umblat la culbutori sau la axul cu came?"],
      nota:
        "Defectul cel mai serios al motorului, și singurul care nu e " +
        "de emisii. VERIFICARE GRATUITĂ: cu motorul CALD, la ralanti, " +
        "ascultă deasupra motorului. Un ticăit ritmic care urcă odată " +
        "cu turația nu e normal. Exemplarele de după 2019 au piese " +
        "revizuite.",
    },
    {
      ce: "senzorii de NOx și sistemul AdBlue cedează",
      cand: "peste 100.000 km",
      cost_lei: [1800, 7000],
      gravitate: "mare",
      semne:
        "avertizare de AdBlue care devine numărătoare inversă și " +
        "ajunge să nu te mai lase să pornești motorul",
      intreaba: ["au apărut vreodată avertizări de AdBlue? s-au schimbat senzori de NOx?"],
      nota:
        "Când numărătoarea ajunge la zero, mașina pur și simplu nu mai " +
        "pornește. Nu e avertisment, e blocare. Un istoric de senzori " +
        "de NOx schimbați de mai multe ori e semn prost.",
    },
    {
      ce: "pompa de antigel poate lua foc (exemplare din campania de rechemare)",
      cand: "pe seriile acoperite de campanie",
      cost_lei: [0, 4000],
      gravitate: "mare",
      semne: "de obicei niciunul înainte",
      intreaba: ["s-a făcut rechemarea de pompă de antigel?"],
      nota:
        "E rechemare, deci se face GRATUIT. Merită verificat pe seria " +
        "de șasiu înainte de orice altceva - e risc de incendiu, nu de " +
        "pană.",
    },
    {
      ce: "filtrul de particule se înfundă la mers scurt",
      cand: "pe mașinile de oraș",
      cost_lei: [1200, 10000],
      gravitate: "mare",
      semne: "regenerări dese, ulei peste semnul MAXIM de pe jojă",
      intreaba: ["cât a mers pe drum lung?"],
      nota:
        "Verificare gratuită: ulei peste maxim pe jojă sau ulei care " +
        "miroase a motorină = regenerări nereușite, adică mașină de " +
        "oraș, indiferent ce spune vânzătorul.",
    },
    {
      ce: "garniturile de cupru de sub injectoare se carbonizează",
      cand: "peste 120.000 km",
      cost_lei: [1200, 5000],
      gravitate: "medie",
      semne: "depunere neagră tare în jurul injectoarelor",
      intreaba: [],
      nota: "Ridici capacul de motor și te uiți. Treizeci de secunde, gratis.",
    },
  ],
});

olxmfRegisterEngine({
  id: "mb-9g",
  nume: "Cutie automată 9G-Tronic (725.0, Mercedes)",
  verificat: false,
  potrivire: {
    marci: MB,
    ani: [2014, 2025],
    titluDa: /\b(automat[ăa]?|9\s?g[-\s]?tronic|g[-\s]?tronic)\b/i,
  },
  modele: ["W205", "W213", "GLC X253", "GLE", "Clasa S", "V-Class W447", "Sprinter"],
  bun:
    "Nouă trepte, pe tot ce a făcut Mercedes cu propulsie spate din " +
    "2014 încoace. Cutie solidă în general - față de 722.9, placa de " +
    "contacte nu mai e punctul slab clasic.",
  probleme: [
    {
      ce: "smucituri la viteză mică, de la adaptările care se duc",
      cand: "oricând",
      cost_lei: [400, 5000],
      gravitate: "medie",
      semne: "schimburi bruște la 1-2, ezitare la plecarea din loc",
      intreaba: ["s-a schimbat uleiul de cutie?"],
      nota:
        "Vestea bună: de multe ori se rezolvă cu o actualizare de " +
        "software sau o resetare a adaptărilor, deci ieftin. De aia " +
        "merită dus la un service care știe, nu schimbată cutia din " +
        "prima.",
    },
    {
      ce: "blocul de valve și convertizorul se uzează",
      cand: "peste 150.000 km fără schimb de ulei",
      cost_lei: [5000, 13000],
      gravitate: "mare",
      semne: "schimburi dure, întârziere la cuplare, tremurat la viteză constantă",
      intreaba: ["când s-a schimbat uleiul și filtrul de cutie?"],
      nota:
        "NU e \"pe viață\". Planul Mercedes prevede schimb de ulei și " +
        "filtru, iar specialiștii îl scurtează la 60.000-80.000 km. " +
        "Detaliu util la verificare: uleiul de 9G-Tronic e AURIU, nu " +
        "roșu. Deci nu-l judeca după culoare, ci după cât e de limpede " +
        "și dacă miroase a ars.",
    },
  ],
});
