/* =========================================================
   motoare/modele.js - ce ține de MAȘINĂ, nu de motor
   ---------------------------------------------------------
   Aici stau doar defectele specifice unui model și unei generații:
   condens în stopuri, rugină, electronică, rechemări. Tot ce ține de
   motor sau de cutie e în date.js și se aplică tuturor mașinilor care
   îl poartă - altfel am rescrie secțiunea DQ200 de patruzeci de ori.

   Costurile sunt estimări pentru ROMÂNIA, manoperă inclusă. Contează:
   sursele publicate pe internet dau prețuri din Germania, unde manopera
   e de două-trei ori mai scumpă. O piesă costă cam la fel peste tot,
   dar ora de service nu.

   "verificat: false" = scris din ce știu, necitit de nimeni.
   ========================================================= */

olxmfRegisterModel({
  id: "seat-leon-mk3",
  nume: "Seat Leon Mk3 (5F)",
  verificat: false,
  potrivire: { marca: "seat", model: "leon", ani: [2012, 2020] },

  rezumat:
    "Platformă MQB, aceeași cu Golf 7, dar de obicei mai ieftin pe piața " +
    "second. Mecanic e o mașină solidă: motoarele EA211 au curea de " +
    "distribuție dimensionată pentru peste 200.000 km. Punctele slabe sunt " +
    "carcasa pompei de apă, actuatorul de turbo la mașinile care au mers " +
    "doar scurt, și cutia DQ200 dacă e automată. Variantele cu cutie " +
    "manuală sunt vizibil mai puțin bătute de probleme.",

  verdict: {
    cumpara_daca:
      "vrei o compactă bine făcută, cu cutie manuală, și accepți că " +
      "sistemul de răcire o să ceară atenție pe la 100.000 km",
    evita_daca:
      "cauți neapărat automată - DQ200 e cel mai slab punct al mașinii - " +
      "sau vrei ceva la care să nu umbli deloc ani de zile",
  },

  intretinere: {
    anual_lei: [3000, 5500],
    la_km: 15000,
    nota: "revizii, anvelope, frâne, plus o rezervă pentru neprevăzut",
  },

  probleme: [
    {
      ce: "carcasa pompei de apă / termostat curge",
      cand: "70.000-120.000 km",
      cost_lei: [1000, 2000],
      gravitate: "medie",
      semne: "nivel scăzut de antigel, pete roz sub mașină, uneori fără martor aprins",
      intreaba: ["s-a schimbat pompa de apă sau carcasa de termostat?"],
    },
    {
      ce: "condens în stopuri",
      cand: "mai ales pe 2013-2015",
      cost_lei: [400, 900],
      gravitate: "mica",
      semne: "aburi în interiorul lămpii; carcasa crapă de la șuruburi strânse prea tare din fabrică",
      intreaba: [],
    },
    {
      ce: "volantă bimasă și ambreiaj (la manuale)",
      cand: "peste 100.000 km, mai devreme dacă a mers prin oraș",
      cost_lei: [3000, 5500],
      gravitate: "medie",
      semne: "vibrații la pornirea din loc, zgomot la ralanti care dispare când apeși ambreiajul",
      intreaba: ["s-a schimbat ambreiajul sau volanta?"],
    },
    {
      ce: "ecranul de multimedia se stinge sau îngheață",
      cand: "oricând, mai des pe frig",
      cost_lei: [500, 2000],
      gravitate: "mica",
      semne: "ecran negru la pornire dimineața",
      intreaba: [],
    },
  ],

  // O singură frază: care e riscul care contează, dacă nu reții nimic altceva.
  ce_conteaza:
    "Dacă e automată, cutia DQ200 e cel mai mare risc; la manuale problema " +
    "asta dispare. La ambele rămân carcasa pompei de apă și actuatorul de turbo.",

  /* Checklist în trei faze, cronologic. Contează ordinea: verificările de
     acasă îți spun dacă merită să te urci în mașină, alea de la fața locului
     dacă merită să conduci, iar alea din probă sunt ultimele care se pot
     face. Fiecare fază costă mai mult timp decât cea dinainte. */
  checklist: [
    {
      faza: "Înainte să te duci",
      ce: "Cere-i seria de șasiu și verifică rechemările",
      cum:
        "Suni la SEAT cu VIN-ul. Cele două rechemări Takata, șofer și pasager, " +
        "sunt separate - întreabă de amândouă, nu doar de una.",
    },
    {
      faza: "Înainte să te duci",
      ce: "Întreabă de istoricul de service, și de cutie dacă e DSG",
      cum:
        "Ulei la 12 luni sau 15.000 km. La o DQ200, schimbul de ulei la cutie " +
        "la ~60.000 km - dacă nu s-a făcut niciodată, e un semn.",
    },
    {
      faza: "Înainte să te duci",
      ce: "La 2017-2018: întreabă de garanția de perforare",
      cum:
        "12 ani de la prima înmatriculare. Află data primei înmatriculări și " +
        "verifică la SEAT dacă mai e valabilă - poate conta la revânzare.",
    },
    {
      faza: "La mașină",
      ce: "Vasul de expansiune, cu motorul RECE",
      cum:
        "Nivel scăzut sau antigel maro ori lăptos înseamnă carcasa pompei de " +
        "apă, sau ceva mai rău. Uită-te și sub mașină după stropi roz.",
    },
    {
      faza: "La mașină",
      ce: "Stopurile, de aproape",
      cum:
        "Aburi sau picături în interiorul lămpii. Fisurile sunt fine, caută-le " +
        "pe la prinderi. Mai ales la 2013-2015; faceliftul e mai puțin afectat.",
    },
    {
      faza: "La mașină",
      ce: "Ecranul de multimedia, cu mașina oprită",
      cum:
        "Testează touch, navigație, Bluetooth. Semnul clasic e ecran negru în " +
        "timp ce radioul continuă să meargă.",
    },
    {
      faza: "La mașină",
      ce: "Caroserie, anvelope, uzură",
      cum:
        "Rugină, urme de lovituri. Anvelope uzate neuniform înseamnă direcție " +
        "sau suspensie, nu cauciucuri.",
    },
    {
      faza: "În probă",
      ce: "Accelerează tare din turație mică, cu motorul cald",
      cum:
        "Turbo trebuie să tragă continuu. Martorul EPC, pierdere de presiune " +
        "sau intrare în avarie înseamnă actuator de wastegate gripat.",
    },
    {
      faza: "În probă",
      ce: "Dacă e DSG: minimum 15 minute prin trafic cu opriri dese",
      cum:
        "Smucituri, ezitare la pornirea din loc, bufnitură la băgarea în " +
        "marșarier. Se comportă diferit la rece față de cald - prinde-o pe amândouă.",
    },
    {
      faza: "În probă",
      ce: "Dacă e manuală: pornește din loc lin, de mai multe ori",
      cum:
        "Vibrații la punctul de priză înseamnă ambreiaj sau volantă bimasă. " +
        "3.000-5.500 lei, deci merită căutat.",
    },
  ],

  rechemari: [
    {
      ce: "Airbag Takata, pasager față",
      ani: "producție 2012-2017",
      gravitate: "critica",
      nota: "Verifică la SEAT cu seria de șasiu dacă a fost făcută.",
    },
    {
      ce: "Airbag Takata, șofer",
      ani: "serii afectate Leon 5F",
      gravitate: "critica",
      nota: "Aceeași verificare, e altă rechemare decât cea de pasager.",
    },
    {
      ce: "Semnalizatoare LED, detectarea defectului",
      ani: "nov. 2016 - iul. 2018",
      gravitate: "normala",
    },
  ],
});
