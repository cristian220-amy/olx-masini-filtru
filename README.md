# 🚗 OLX Mașini — Filtru sub preț piață

Extensie de browser (Chrome / Opera) care evidențiază și filtrează anunțurile de mașini de pe **OLX.ro** care au un preț **sub media pieței** de pe pagina de căutare.

## Ce face

Pe o pagină de căutare OLX cu mașini, extensia:

- extrage din fiecare anunț **prețul**, **anul** și **kilometrii**;
- calculează un **preț corect** pentru fiecare mașină, comparând-o doar cu mașini de **an similar (±1)** și **km similari (±40%)** — nu media brută;
- **recunoaște marca și modelul** din titlu (peste 20 de mărci populare în România) și compară întâi „Golf cu Golf", nu „Golf cu Audi" — util mai ales la căutări generale, unde pe aceeași pagină apar mărci amestecate;
- **extinde automat eșantionul**: pe lângă cele ~25-50 de anunțuri de pe pagina curentă, ia în fundal (fetch, gratuit, fără API extern) încă 0-8 pagini din aceeași căutare, ca prețul corect să fie calculat din 150-250+ anunțuri în loc de doar cele vizibile — estimare mai stabilă, mai puțin sensibilă la ce se întâmplă să fie listat chiar acum;
- marchează cu verde anunțurile mai ieftine cu cel puțin **X%** față de prețul corect și îți arată **cât economisești**;
- poate **sorta** anunțurile după cel mai bun chilipir;
- pune pe fiecare card o etichetă **🏢 Dealer** / **👤 Privat** (detectată din textul anunțului);
- poate **ascunde anunțurile gunoi** (fără preț, „schimb", avariate/lovite) și, opțional, cele de la dealeri;
- are un buton **☆** pe fiecare anunț ca să-l **salvezi la favorite** (lista apare în panou și e păstrată în `chrome.storage`);
- **anunțurile favorite sunt urmărite** — dacă vânzătorul scade prețul, primești o notificare separată, chiar dacă anunțul nu mai apare printre chilipiruri;
- **deschide toate chilipirurile** găsite, fiecare în tab nou, dintr-un click;
- te **notifică** când apare un chilipir nou — reverifică pagina la ~3 minute, fără să dai tu refresh. Notificarea vine doar pentru anunțuri apărute **după** ce ești pe pagină; cele deja vizibile nu te deranjează;
- poți **salva o căutare** (buton „💾 Salvează căutarea curentă") — extensia o verifică singură, în tab-uri de fundal, **chiar dacă n-ai niciun tab OLX deschis** cu căutarea aia. La fiecare ~15 minute verifică una dintre căutările salvate, pe rând (rotund) — cu mai multe căutări salvate, fiecare ajunge verificată mai rar, dar tab-urile se deschid/închid corect, fără să rămână „fantomă".

Un panou în dreapta sus îți permite să reglezi:

- **Pragul** — cât de ieftin să fie un anunț ca să conteze (5%–40%);
- **Cursul € → lei** — pentru anunțurile listate în euro;
- **Pagini extra pt. estimare** — câte pagini suplimentare (0–8) se iau în fundal pentru un eșantion mai mare la calculul prețului corect;
- **Modul** — *Evidențiază* (colorează ofertele) sau *Doar chilipiruri* (ascunde restul);
- **Ascunde anunțuri gunoi** / **Ascunde și dealerii** — filtre automate;
- **Etichetă dealer / privat** — pornește/oprește eticheta de pe carduri;
- **Notifică la chilipiruri noi** — pornește/oprește notificările;
- **Favorite** — lista anunțurilor salvate (click pe titlu deschide anunțul, ✕ îl scoate);
- **Căutări salvate** — lista căutărilor urmărite automat în fundal;
- **Sortează după chilipir** — mută cele mai bune oferte în capul listei;
- **Deschide chilipirurile în tab-uri** — toate ofertele bune, în tab-uri de fundal.

## ⚠️ Important

Funcționează și pe căutări generale („toate mașinile") — extensia recunoaște singură marca/modelul și compară doar mașini asemănătoare. Dar tot merge **mai precis** pe o căutare mai îngustă (ex: `VW Golf 2015 diesel`), mai ales pentru mărci/modele mai puțin comune, care nu sunt (încă) în catalogul intern.

## Instalare

1. Deschide `chrome://extensions` (sau `opera://extensions`).
2. Pornește **Mod dezvoltator / Developer mode**.
3. Apasă **Încarcă extensie despachetată / Load unpacked**.
4. Alege folderul acestui proiect (cel cu `manifest.json`).
5. Intră pe OLX, caută mașini — panoul apare în dreapta sus.

## Confidențialitate

Extensia rulează 100% local în browser. Nu trimite niciun fel de date nicăieri.

## Note tehnice

- Manifest V3, cu un service worker (`background.js`) pentru `chrome.alarms`, `chrome.notifications` și deschiderea tab-urilor.
- Fără dependențe externe (vanilla JS).
- Dacă OLX își schimbă structura paginii și anunțurile nu mai sunt găsite, selectoarele din `content.js` (`getCards` / `getCardPrice`) trebuie actualizate.
- Detectarea dealer / privat e euristică (caută „Firmă", „Privat", „showroom", „leasing", „TVA deductibil" etc. în textul cardului). Dacă OLX schimbă etichetele, ajustează `detectSeller` din `content.js`.
- Detectarea marcă/model e tot euristică, dintr-un catalog fix (`CAR_CATALOG` în `content.js`) — se extinde ușor dacă lipsește un model.
- Notificările pentru o pagină deschisă manual funcționează cât timp tab-ul e deschis (reverificare prin `fetch`, din content script). **Căutările salvate** sunt diferite: `background.js` le deschide singur, periodic, în tab-uri de fundal — funcționează chiar și fără niciun tab OLX deschis, cât timp Chrome rulează.
