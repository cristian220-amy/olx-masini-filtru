/* =========================================================
   motoare/date-24.js - Mercedes OM656, ultimul motor de volum
   ---------------------------------------------------------
   Cu el, Mercedes n-o să mai aibă găuri la motoarele care se vând
   la noi.

   OM656 e fratele mai mare al lui OM654: același proiect, șase
   cilindri în linie în loc de patru. Și, important pentru cumpărător,
   ACEEAȘI slăbiciune de culbutori. Nu e o coincidență și nu e o
   problemă de exemplar - e o caracteristică a familiei. Cine știe
   asta îl verifică din prima, gratis, în treizeci de secunde.
   ========================================================= */

olxmfRegisterEngine({
  id: "mb-om656",
  nume: "Mercedes OM656 2.9 diesel, 6 cilindri în linie",
  verificat: false,
  potrivire: { marci: MB, combustibil: "diesel", cc: [2850, 2990], ani: [2017, 2026] },
  modele: [
    "E 350 d / E 400 d (W213)", "GLE 400 d (W167)",
    "S 350 d / S 400 d (W222, W223)", "CLS 400 d", "G 400 d",
  ],
  bun:
    "Șase cilindri în linie, bi-turbo, foarte liniștit și cu un cuplu " +
    "care face din el unul dintre cele mai bune motoare de autostradă " +
    "de pe piață. Consumă 8-10 litri pe o mașină de peste două tone, " +
    "ceea ce e remarcabil.",
  probleme: [
    {
      ce: "culbutorii și camele de pe axul cu came se uzează",
      cand: "mai ales pe exemplarele dinainte de 2021",
      cost_lei: [5000, 16000],
      gravitate: "mare",
      semne:
        "bubuit surd sau ticăit din partea de sus a motorului, cu " +
        "motorul CALD, la ralanti; rateuri",
      intreaba: ["s-a umblat la culbutori?", "cu ce ulei s-a făcut schimbul și la câți km?"],
      nota:
        "E aceeași slăbiciune ca pe OM654 - familia nouă de diesel-uri " +
        "Mercedes o are pe toată. Culbutorii cu rolă se uzează fiindcă " +
        "nu li se face destulă ungere la punctul de contact. " +
        "VERIFICARE GRATUITĂ: cu motorul cald, deschizi capota și " +
        "asculți lângă cutia filtrului de aer. Exemplarele de după 2021 " +
        "au culbutori revizuiți. Intervalul de schimb de ulei contează " +
        "aici mai mult decât pe orice alt motor din proiect.",
    },
    {
      ce: "pompa de antigel lasă antigel în circuitul de vacuum - risc de INCENDIU",
      cand: "pe exemplarele acoperite de campanie",
      cost_lei: [0, 2800],
      gravitate: "mare",
      semne: "de obicei niciunul înainte",
      intreaba: ["s-a făcut campania de pompă de antigel?"],
      nota:
        "Se rezolvă GRATUIT, în campanie. Acoperă motoare OM656 " +
        "fabricate ianuarie 2017 - octombrie 2021. E prima verificare " +
        "de făcut pe VIN, înaintea oricărei probe de drum - e risc de " +
        "incendiu, nu de pană.",
    },
    {
      ce: "furtunul de vacuum al actuatorului de turbină se turtește de la căldură",
      cand: "peste 100.000 km",
      cost_lei: [1000, 5000],
      gravitate: "medie",
      semne:
        "intrare în avarie, putere pierdută, uneori și trepidații de la " +
        "cutie fiindcă pierde presiunea",
      intreaba: [],
      nota:
        "Se turtește de la căldura filtrului de particule. Exemplarele " +
        "de după 2021 au ecran termic îmbunătățit. Simptomul păcălește: " +
        "pare problemă de cutie, dar e un furtun de câțiva zeci de lei.",
    },
    {
      ce: "senzorii de NOx și sistemul AdBlue cedează",
      cand: "peste 100.000 km",
      cost_lei: [1500, 7000],
      gravitate: "mare",
      semne: "numărătoare inversă pe bord care ajunge să blocheze pornirea",
      intreaba: ["au apărut avertizări de AdBlue?"],
      nota: "Când ajunge la zero, mașina nu mai pornește. Nu e avertisment, e blocare.",
    },
    {
      ce: "sistemul de 48V dă erori (pe exemplarele care îl au)",
      cand: "mai ales pe primele serii",
      cost_lei: [2800, 9000],
      gravitate: "mare",
      semne: "mașina nu mai pornește după ce a stat câteva ore; avertizări electrice",
      intreaba: ["are sistem de 48V? s-a verificat campania de împământare?"],
      nota:
        "ATENȚIE: pe motorul ăsta sistemul de 48V e OPȚIUNE, nu e pe " +
        "toate exemplarele. Se scrie des pe internet că orice GLE 400 d " +
        "e \"complicat de hibridul ușor\" - nu e adevărat pentru toate. " +
        "Prima întrebare e dacă îl are, abia a doua ce e cu el. Există " +
        "și o campanie europeană pentru împământarea de sub scaunul " +
        "pasagerului, care se poate supraîncălzi.",
    },
  ],
});
