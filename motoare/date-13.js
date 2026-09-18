/* =========================================================
   motoare/date-13.js - cutia de transfer xDrive
   ---------------------------------------------------------
   Nu e motor, dar e piesa care apare pe FIECARE BMW cu tracțiune
   integrală - X1, X3, X5, plus versiunile xDrive de Seria 3 și 5 - și
   nu e pe niciuna dintre cele cu tracțiune spate. Deci merită scrisă
   o dată, nu de șapte ori.

   E și una dintre puținele piese pe care le poți testa singur, în
   cinci minute, fără niciun aparat: viraj strâns, la pas, în ambele
   sensuri. Dacă trepidează, ai găsit-o.
   ========================================================= */

olxmfRegisterEngine({
  id: "bmw-xdrive-transfer",
  nume: "Cutie de transfer xDrive (tracțiune integrală BMW)",
  verificat: false,
  potrivire: {
    marci: ["bmw"],
    ani: [2003, 2025],
    // Doar pe exemplarele care chiar au tracțiune integrală. Fără graniță
    // de cuvânt la final: în "xDrive20d" urmează imediat o cifră.
    titluDa: /\bx\s?drive|\b4x4\b|\bquattro\b/i,
  },
  modele: ["X1", "X3", "X5", "X6", "Seria 3 xDrive", "Seria 5 xDrive"],
  probleme: [
    {
      ce: "roțile dințate de plastic din actuator se rod",
      cand: "peste 120.000 km",
      cost_lei: [500, 7000],
      gravitate: "medie",
      semne:
        "martoare de 4x4, ABS sau control al tracțiunii aprinse; uneori " +
        "un clic dinspre centrul mașinii după oprirea motorului",
      intreaba: ["s-a aprins vreodată martorul de 4x4 sau de ABS?"],
      nota:
        "Aici e diferența mare de preț: dacă se prinde devreme, se schimbă " +
        "doar actuatorul. Dacă se merge mai departe cu el stricat, se " +
        "distruge și ambreiajul din cutie, iar atunci se schimbă tot.",
    },
    {
      ce: "ambreiajul din cutia de transfer patinează sau trepidează",
      cand: "peste 150.000 km, mult mai devreme dacă anvelopele au fost nepotrivite",
      cost_lei: [2800, 10000],
      gravitate: "mare",
      semne:
        "trepidații sau smucituri la viraj strâns, la viteză mică - de " +
        "exemplu la manevrat în parcare",
      intreaba: [
        "s-a schimbat vreodată uleiul din cutia de transfer?",
        "toate cele patru anvelope sunt la fel, ca marcă și ca uzură?",
      ],
      nota:
        "ANVELOPELE contează enorm aici și aproape nimeni nu știe: dacă " +
        "cele patru au uzuri diferite, se rotesc cu viteze diferite, iar " +
        "ambreiajul patinează permanent ca să compenseze. Se poate distruge " +
        "un sistem de mii de lei cu un set de cauciucuri prost ales. " +
        "Uită-te la profilul tuturor celor patru înainte să pleci.",
    },
    {
      ce: "cardanul și cruciile din față se uzează",
      cand: "peste 150.000 km",
      cost_lei: [1400, 3500],
      gravitate: "medie",
      semne: "vibrații și pocnituri la accelerare",
      intreaba: [],
    },
  ],
});
