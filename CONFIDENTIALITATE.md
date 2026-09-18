# Politica de confidențialitate

**Extensia: OLX Mașini — Filtru sub preț piață**
Ultima actualizare: septembrie 2026

---

## Pe scurt

Extensia **nu trimite nimic nicăieri.** Nu există niciun server al nostru.
Tot ce citește și tot ce salvează rămâne în browserul tău.

---

## Ce date atinge extensia

Extensia rulează doar pe paginile `olx.ro` și citește de acolo:

- titlul, prețul, anul, kilometrajul și link-ul anunțurilor afișate
- specificațiile pe care vânzătorul le-a completat (combustibil,
  capacitate, cutie, model)

Sunt aceleași informații pe care le vezi și tu pe ecran. Extensia nu
citește nimic de pe alte site-uri.

## Ce salvează, și unde

Toate datele se salvează prin `chrome.storage`, adică **local, în
browserul tău**:

| Ce | Unde | De ce |
|---|---|---|
| Căutările tale salvate | `storage.sync` | ca să le regăsești pe alt calculator cu același cont Google |
| Setările extensiei | `storage.sync` | la fel |
| Anunțurile marcate ca favorite | `storage.local` | rămân pe calculatorul ăsta |
| Istoricul de prețuri al anunțurilor văzute | `storage.local` | ca să știi cine a scăzut prețul |
| Ce anunțuri ți-au fost deja notificate | `storage.local` | ca să nu primești aceeași notificare de două ori |

`storage.sync` este sincronizat de Google între dispozitivele tale, dacă
ai sincronizarea activă în Chrome. Asta se întâmplă prin contul tău
Google, nu prin noi — noi nu vedem datele.

## Ce NU face extensia

- nu trimite date către niciun server
- nu are conturi, nu cere email, nu cere parolă
- nu folosește Google Analytics sau alt sistem de urmărire
- nu citește ce scrii, ce cauți în altă parte, sau ce faci pe alte site-uri
- nu vinde și nu împarte date cu nimeni, fiindcă nu colectează nimic

## De ce cere permisiunile pe care le cere

| Permisiune | La ce e folosită |
|---|---|
| `storage` | ca să salveze local setările, favoritele și istoricul de prețuri |
| `alarms` | ca să reverifice periodic căutările salvate și să vadă ce anunțuri noi au apărut |
| `notifications` | ca să te anunțe când apare un anunț nou care se potrivește cu o căutare salvată |
| acces la `olx.ro` | ca să poată citi anunțurile de pe pagină și să afișeze informațiile peste ele |

Extensia nu cere acces la alte site-uri.

## Ștergerea datelor

Dezinstalarea extensiei șterge tot ce a salvat. Nu rămâne nimic nicăieri,
fiindcă nu există nicăieri altundeva.

## Contact

Pentru întrebări sau sesizări:
https://github.com/cristian220-amy/olx-masini-filtru/issues
