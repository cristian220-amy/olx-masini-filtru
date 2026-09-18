/* =========================================================
   motoare/date-8.js - Logan: 0.9 TCe, 1.4 MPI și cutia Easy-R
   ---------------------------------------------------------
   Două motoare care nu există în niciun ghid german serios, fiindcă
   acolo nu se vând. La noi sunt printre cele mai căutate mașini de pe
   OLX. K7J-ul de 1.4 e, probabil, cel mai ieftin motor de întreținut
   care circulă în România.

   Și Easy-R, care nu e motor, dar e cutie - și e singurul lucru despre
   care sursa scrie "avoid if" pe fiecare variantă de Logan. O cutie
   proastă strică o mașină bună.
   ========================================================= */

olxmfRegisterEngine({
  id: "renault-09-tce-h4b",
  nume: "Renault / Dacia 0.9 TCe (H4B, 3 cilindri turbo)",
  verificat: false,
  potrivire: {
    marci: ["renault", "dacia"],
    combustibil: "benzina",
    cc: [880, 930],
    ani: [2012, 2020],
  },
  modele: ["Logan 2", "Logan MCV 2", "Sandero 2", "Clio 4", "Captur"],
  probleme: [
    {
      ce: "carcasa de termostat, din plastic, pierde antigel",
      cand: "oricând",
      cost_lei: [600, 1600],
      gravitate: "medie",
      semne:
        "antigel care scade fără baltă vizibilă; urme albe sau umezeală " +
        "în partea din față a blocului",
      intreaba: ["s-a schimbat carcasa de termostat?"],
      nota:
        "Cel mai raportat defect al motorului ăsta. Piesa e ieftină, dar " +
        "dacă pierde antigel nebăgat în seamă, ajungi la supraîncălzire - " +
        "și aia costă alt ordin de mărime. Deschide vasul de expansiune la " +
        "rece: antigelul trebuie să fie curat, nu maroniu sau ca laptele.",
    },
    {
      ce: "lanț de distribuție și ghidaje",
      cand: "peste 120.000 km",
      cost_lei: [2500, 7000],
      gravitate: "mare",
      semne:
        "zăngănit metalic la pornirea la rece. Sub 5 secunde e întinzătorul " +
        "care și-a pierdut presiunea peste noapte; peste 5 secunde, constant, " +
        "e lanțul",
      intreaba: [
        "s-a schimbat lanțul de distribuție?",
        "pot să vin dimineața să-l pornesc eu, rece?",
      ],
      nota: "Ignorat prea mult timp, ajunge să îndoaie supape.",
    },
    {
      ce: "ambreiaj și volantă bimasă",
      cand: "mai devreme pe mașini de oraș",
      cost_lei: [2000, 4500],
      gravitate: "medie",
      semne: "vibrații la pornirea din loc, în treapta întâi și a doua",
      intreaba: ["s-a schimbat ambreiajul?"],
    },
    {
      ce: "bobine de aprindere",
      cand: "oricând",
      cost_lei: [400, 1200],
      gravitate: "mica",
      semne: "rateuri, mers neregulat, martor de motor",
      intreaba: [],
    },
    {
      ce: "ralanti care oscilează",
      cand: "oricând",
      cost_lei: [300, 1200],
      gravitate: "mica",
      semne: "turația urcă și coboară singură în staționare",
      intreaba: [],
      nota: "De obicei o priză falsă de aer sau clapeta de accelerație murdară. Ieftin.",
    },
  ],
});

olxmfRegisterEngine({
  id: "renault-14-mpi-k7j",
  nume: "Renault / Dacia 1.4 MPI (K7J, aspirat, 8 supape)",
  verificat: false,
  potrivire: {
    marci: ["renault", "dacia"],
    combustibil: "benzina",
    cc: [1350, 1420],
    ani: [1998, 2013],
  },
  modele: ["Logan 1", "Logan MCV 1", "Sandero 1", "Clio Campus", "Symbol"],
  bun:
    "Cel mai simplu motor de pe listă și, probabil, cel mai ieftin de " +
    "întreținut care circulă în România: fără turbo, fără injecție directă, " +
    "fără filtru de particule, fără nimic care să se strice scump. Peste " +
    "250.000 km e obișnuit. Aici nu motorul e riscul, ci caroseria.",
  probleme: [
    {
      ce: "CUREA de distribuție, la 60.000-90.000 km",
      cand: "la fiecare 60.000-90.000 km",
      cost_lei: [800, 1800],
      gravitate: "mare",
      semne: "niciunul dinainte",
      intreaba: ["când s-a schimbat cureaua de distribuție? ai factura?"],
      nota:
        "Motor cu interferență: dacă sare cureaua, supapele se îndoaie și " +
        "reparația depășește valoarea mașinii. La prețurile astea, un motor " +
        "distrus înseamnă mașină aruncată. Fără factură, schimb-o imediat.",
    },
    {
      ce: "jocul la supape se reglează manual, cu pastile",
      cand: "la fiecare 20.000-30.000 km",
      cost_lei: [250, 800],
      gravitate: "medie",
      semne: "ticăit ritmic din partea de sus a motorului, cu motorul cald, la ralanti",
      intreaba: ["s-a reglat jocul la supape?"],
      nota:
        "Nu are tacheți hidraulici. Intervalul e chiar mai scurt decât la " +
        "motoarele moderne - la 20-30.000 km, nu la 60.000. E ieftin, dar e " +
        "sărit aproape întotdeauna.",
    },
    {
      ce: "pompă de benzină și injectoare înfundate",
      cand: "peste 70.000-90.000 km",
      cost_lei: [500, 1800],
      gravitate: "mica",
      semne: "pornire grea, pierdere de putere la accelerare",
      intreaba: [],
    },
    {
      ce: "electrică bătrână: macarale de geam, închidere centralizată, senzor de turație",
      cand: "oricând, la vârsta asta",
      cost_lei: [200, 1200],
      gravitate: "mica",
      semne: "geamuri care nu mai urcă, centralizată capricioasă, uneori nu pornește deloc",
      intreaba: [],
      nota: "Senzorul de poziție a arborelui cotit e cel care te lasă efectiv în drum. Piesă ieftină.",
    },
    {
      ce: "eșapament ruginit",
      cand: "peste 60.000-100.000 km",
      cost_lei: [400, 1400],
      gravitate: "mica",
      semne: "zgomot crescut, pică la ITP",
      intreaba: [],
    },
  ],
});

/* Nu e motor, dar se strică la fel de scump - și e singurul lucru pe care
   sursa îl trece la "evită" pe FIECARE variantă de Logan. */
olxmfRegisterEngine({
  id: "renault-easy-r",
  nume: "Cutie Easy-R (manuală robotizată, Dacia/Renault)",
  verificat: false,
  potrivire: {
    marci: ["dacia", "renault"],
    ani: [2014, 2021],
    cutie: "automata",
  },
  modele: ["Logan 2", "Logan MCV 2", "Sandero 2", "Duster 2"],
  probleme: [
    {
      ce: "actuatorul de ambreiaj și calculatorul de cutie",
      cand: "oricând",
      cost_lei: [3000, 8000],
      gravitate: "mare",
      semne:
        "schimbări bruște și inegale, se oprește din mers la intersecție, " +
        "iar la final refuză să mai intre în treaptă",
      intreaba: [
        "a dat vreodată eroare de cutie?",
        "s-a schimbat actuatorul de ambreiaj?",
      ],
      nota:
        "Easy-R NU e o cutie automată clasică: e cutia manuală obișnuită cu " +
        "un robot care apasă ambreiajul în locul tău. De aici și smuciturile, " +
        "care sunt normale, nu defecte. Problema e fiabilitatea robotului. " +
        "Pe o mașină ieftină, o reparație de cutie poate depăși ce face " +
        "mașina - varianta cu manuală e net mai sigură.",
    },
  ],
});
