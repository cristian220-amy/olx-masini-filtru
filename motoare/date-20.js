/* =========================================================
   motoare/date-20.js - două găuri din mijlocul pieței
   ---------------------------------------------------------
   Amândouă au ieșit la iveală citind pagini de Audi, dar niciunul
   dintre motoarele astea nu e "de Audi". Sunt motoare VAG de volum
   mare, care se găsesc pe Golf, Octavia, Leon, Polo, Fabia - adică
   fix pe ce se vinde cel mai mult pe OLX.

   1.5 TFSI: pe el aveam cc [950, 1420] la EA211, deci un 1.5 nu
   nimerea NIMIC. Golf 7.5, Golf 8, Octavia 4, Leon 4, T-Roc, Karoq,
   A3, Q2, A1 - toate rămâneau mute.

   1.6 aspirat cu 8 supape: motorul de pe Golf 4, Octavia 1, A3 8L,
   A4 B5/B6. Mașini de 1.500-4.000 euro, adică exact bugetul omului
   care are nevoie de extensia asta cel mai tare.
   ========================================================= */

olxmfRegisterEngine({
  id: "vag-15-tfsi-evo",
  nume: "VAG 1.5 TFSI (EA211 evo / evo2)",
  verificat: false,
  potrivire: { marci: VAG, combustibil: "benzina", cc: [1450, 1520], ani: [2017, 2026] },
  modele: [
    "Golf 7.5", "Golf 8", "Octavia 4", "Leon Mk4", "Polo 6",
    "T-Roc", "T-Cross", "Karoq", "Kamiq", "Scala",
    "A3 8V/8Y", "A1 GB (35 TFSI)", "Q2 (35 TFSI)",
  ],
  bun:
    "Urmașul lui 1.4 TSI și, pe partea de ulei, clar mai bun decât el: " +
    "consumul de ulei care aducea 1.4-ul în service a dispărut aproape " +
    "complet. Rămâne pe CUREA, ca tot EA211-ul, nu pe lanț. Are " +
    "dezactivare de cilindri (ACT) - la mers lejer merge pe doi din " +
    "patru, de aia consumă puțin pe drum lung.",
  probleme: [
    {
      ce: "smucituri și ezitare la turație mică (efectul de cangur)",
      cand: "mai ales pe exemplarele fabricate înainte de februarie 2020",
      cost_lei: [0, 900],
      gravitate: "mica",
      semne:
        "mașina saltă la mers în pas de om, în treapta 1 și 2, mai " +
        "evident la rece; parcă ai ambala și ai lăsa alternativ",
      intreaba: [
        "s-a făcut actualizarea de software de la începutul lui 2020?",
      ],
      nota:
        "Ăsta NU e defect mecanic, e software de dezactivare a " +
        "cilindrilor prost calibrat la lansare. Se rezolvă cu o " +
        "actualizare la reprezentanță și de multe ori nu costă nimic. " +
        "Dacă vânzătorul îți zice \"așa e ea, așa sunt toate\", nu e " +
        "adevărat - pe una actualizată nu se mai întâmplă. Merită " +
        "știut fiindcă mulți cumpărători refuză mașina crezând că e " +
        "ambreiajul sau cutia.",
    },
    {
      ce: "pompa de apă și carcasa de termostat, din plastic",
      cand: "de obicei între 60.000 și 100.000 km",
      cost_lei: [1800, 4200],
      gravitate: "medie",
      semne:
        "nivel de antigel care scade fără baltă vizibilă; urme albe " +
        "sau roz uscate în față pe motor; temperatura care urcă altfel " +
        "decât de obicei",
      intreaba: ["s-a schimbat pompa de apă?"],
      nota:
        "Se repetă pe toată gama VAG modernă, nu e specific lui 1.5. " +
        "Plasticul crapă de la ciclurile de încălzire-răcire. Verifici " +
        "gratuit: deschizi capota și te uiți la vasul de expansiune și " +
        "în jurul carcasei de termostat.",
    },
    {
      ce: "depuneri de calamină pe supapele de admisie",
      cand: "se simte de pe la 80.000-120.000 km",
      cost_lei: [1400, 2500],
      gravitate: "medie",
      semne: "ralanti neregulat, ezitare la accelerație ușoară, consum mai mare",
      intreaba: ["s-a curățat vreodată admisia?"],
      nota:
        "Consecință a injecției directe: benzina nu mai spală supapele. " +
        "Nu e defect, e întreținere pe care mulți n-o fac niciodată.",
    },
  ],
});

olxmfRegisterEngine({
  id: "vag-16-8v-aspirat",
  nume: "VAG 1.6 aspirat, 8 supape (ADP / AEH / AKL / ALZ / BFQ / BGU)",
  verificat: false,
  potrivire: { marci: VAG, combustibil: "benzina", cc: [1550, 1620], ani: [1994, 2010] },
  modele: [
    "Golf 4", "Golf 5", "Bora", "Octavia 1", "Octavia 2",
    "A3 8L", "A4 B5", "A4 B6", "Leon Mk1", "Toledo", "Polo 9N",
  ],
  bun:
    "E unul dintre cele mai simple și mai rezistente motoare pe " +
    "benzină făcute vreodată de grup. Fără turbină, fără injecție " +
    "directă, fără lanț de distribuție. 300.000 km cu schimb de ulei " +
    "și curea la timp nu e performanță, e normalitate. Pe mașinile " +
    "astea motorul aproape niciodată nu e motivul pentru care ies din " +
    "circulație - rugina și suspensia sunt.",
  probleme: [
    {
      ce: "cureaua de distribuție - motor CU interferență",
      cand: "la 90.000-120.000 km sau 5 ani, care vine prima",
      cost_lei: [1200, 2200],
      gravitate: "mare",
      semne:
        "niciunul. Nu dă absolut niciun semn înainte. Când se rupe, " +
        "supapele lovesc pistoanele.",
      intreaba: [
        "când s-a schimbat cureaua de distribuție? ai factura?",
        "s-a schimbat și pompa de apă odată cu ea?",
      ],
      nota:
        "Ăsta e singurul lucru de pe motorul ăsta care poate transforma " +
        "mașina în fier vechi, și e și cel mai ieftin de prevenit. Pe o " +
        "mașină de 25 de ani cureaua ar fi trebuit schimbată de 2-3 ori. " +
        "Fără factură, presupui că nu s-a făcut și pui banii deoparte " +
        "din prima zi. O reparație de motor costă mai mult decât face " +
        "mașina.",
    },
    {
      ce: "flanșa de răcire și carcasa de termostat, din plastic, crapă",
      cand: "de la vârstă, nu de la kilometri",
      cost_lei: [500, 1400],
      gravitate: "medie",
      semne:
        "antigel care scade, urme uscate colorate pe motor sau sub " +
        "mașină, miros dulceag după ce oprești",
      intreaba: [],
      nota:
        "Piesele sunt ieftine, dar dacă le ignori mașina se " +
        "supraîncălzește și atunci chiar strici ceva. Pe multe " +
        "exemplare există deja înlocuiri cu piese de aluminiu.",
    },
    {
      ce: "ventilația carterului se înfundă",
      cand: "peste 150.000 km, mai ales cu ulei prost sau schimbat rar",
      cost_lei: [400, 1600],
      gravitate: "medie",
      semne:
        "ticăit de tacheți la pornire, scurgeri de ulei pe la garnituri, " +
        "ralanti instabil",
      intreaba: [],
      nota:
        "Verificare gratuită la mașină: cu motorul pornit, deșurubezi " +
        "încet bușonul de ulei. Trebuie să fie TRAS spre interior de " +
        "depresiune. Dacă îl împinge afară sau sare, ventilația e " +
        "înfundată. Aceeași probă merge pe aproape orice motor.",
    },
    {
      ce: "bobine de inducție care îmbătrânesc",
      cand: "oricând peste 100.000 km",
      cost_lei: [250, 900],
      gravitate: "mica",
      semne: "mers sacadat, martor de motor care se aprinde intermitent, pornire grea",
      intreaba: [],
      nota:
        "Ieftin și clasic. Nu e motiv de refuzat mașina, e motiv de " +
        "negociat câteva sute de lei.",
    },
  ],
});
