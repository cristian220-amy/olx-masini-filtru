# 🚗 OLX Mașini — Filtru sub preț piață

Extensie de browser (Chrome / Opera) care evidențiază și filtrează anunțurile de mașini de pe **OLX.ro** care au un preț **sub media pieței** de pe pagina de căutare.

## Ce face

Pe o pagină de căutare OLX cu mașini, extensia:

- extrage din fiecare anunț **prețul**, **anul** și **kilometrii**;
- calculează un **preț corect** pentru fiecare mașină, comparând-o doar cu mașini de **an similar (±1)** și **km similari (±40%)** — nu media brută;
- marchează cu verde anunțurile mai ieftine cu cel puțin **X%** față de prețul corect și îți arată **cât economisești**;
- poate **sorta** anunțurile după cel mai bun chilipir.

Un panou în dreapta sus îți permite să reglezi:

- **Pragul** — cât de ieftin să fie un anunț ca să conteze (5%–40%);
- **Cursul € → lei** — pentru anunțurile listate în euro;
- **Modul** — *Evidențiază* (colorează ofertele) sau *Doar chilipiruri* (ascunde restul);
- **Sortează după chilipir** — mută cele mai bune oferte în capul listei.

## ⚠️ Important

Caută întâi **un model concret** (ex: `VW Golf 2015 diesel`). Median-ul are sens doar când compari mașini asemănătoare — nu amesteca o Dacia veche cu un BMW nou.

## Instalare

1. Deschide `chrome://extensions` (sau `opera://extensions`).
2. Pornește **Mod dezvoltator / Developer mode**.
3. Apasă **Încarcă extensie despachetată / Load unpacked**.
4. Alege folderul acestui proiect (cel cu `manifest.json`).
5. Intră pe OLX, caută mașini — panoul apare în dreapta sus.

## Confidențialitate

Extensia rulează 100% local în browser. Nu trimite niciun fel de date nicăieri.

## Note tehnice

- Manifest V3.
- Fără dependențe externe (vanilla JS).
- Dacă OLX își schimbă structura paginii și anunțurile nu mai sunt găsite, selectoarele din `content.js` (`getCards` / `getCardPrice`) trebuie actualizate.
