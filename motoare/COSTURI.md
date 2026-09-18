# De unde vin cifrele în lei

Fișierul ăsta nu face nimic în extensie. E metoda, scrisă ca să poată fi
contestată — și lista a ce mai trebuie verificat de un om.

---

## Cum au fost obținute costurile

Sursa dă prețuri în **euro, cu manoperă germană**. Le-am convertit cu o
regulă pe care **am inventat-o eu**: reparațiile grele de piese × 3.5-4,
cele grele de manoperă × 2.5-3.

Nimeni nu mi-a dat multiplicatorii ăia. Nu sunt dintr-o sursă. Sunt o
presupunere, aplicată apoi la toate cele 605 de probleme din bază.

De aia merită verificați: e singurul număr pe care omul chiar îl
folosește când se târguiește.

---

## Ce a ieșit la prima verificare

Am comparat trei reparații de trei mărimi diferite cu prețuri reale
cerute de service-uri din România.

| Reparația | Ce scria la noi | Prețuri reale RO | Verdict |
|---|---|---|---|
| Curea de distribuție, 1.9 TDI | 1.200-2.200 lei | 1.200-2.200 lei | **corect** |
| Lanț de distribuție, BMW N47 | 4.500-10.000 lei | de la 4.200, în jur de 4.700 | plafon **dublu** |
| Mecatronică DSG DQ200 | 3.000-7.000 lei | 999-1.800 reparație, ~2.750 piesă | **de 2-3× prea sus** |

### Concluzia nu e „totul e prea sus"

Reparațiile ieftine sunt exacte. Cele scumpe sunt umflate. Și există o
explicație clară, care se aplică la toată baza:

> **În România se REPARĂ ce în Germania se ÎNLOCUIEȘTE.**

Mecatronica, turbina, injectoarele, caseta de direcție, calculatoarele,
compresorul de aer condiționat — pentru toate există la noi o industrie
de reparație care nu există la fel în vest. Prețul german presupune
piesă nouă. Al nostru, de multe ori, nu.

Conversia mea a presupus înlocuire peste tot. De aceea eroarea e
concentrată exact pe piesele reparabile, și mai ales pe **limita de
jos** — care ar trebui să arate cât costă la un service independent,
nu la reprezentanță.

---

## Ce am corectat pe baza verificării

| Unde | Înainte | Acum |
|---|---|---|
| BMW N47, lanț de distribuție | 4.500-10.000 | **4.000-7.000** |
| DQ200, mecatronică (motor) | 3.000-7.000 | **1.000-4.000** |
| DQ200, mecatronică (Golf, model) | 4.000-9.000 | **1.200-5.000** |

Atât. **Restul bazei n-a fost rescalat**, și în mod deliberat: o
rescalare generală pe baza a trei exemple ar fi tot o invenție de-a mea,
doar alta.

---

## Ce mai trebuie verificat, în ordinea în care contează

Criteriul e simplu: **cât de des apare × cât de mult sperie**. Nu are
rost să verificăm 605 de probleme. Alea de mai jos acoperă grosul.

### Costuri de verificat

- [ ] Turbină cu geometrie variabilă — apare pe aproape orice diesel
- [ ] Injectoare common rail (K9K, OM651, EA189) — reparabile la noi
- [ ] Filtru de particule înfundat — curățat vs schimbat, diferență uriașă
- [ ] Volantă bimasă + ambreiaj
- [ ] Pompă de apă + carcasă de termostat (VAG modern)
- [ ] Casetă de direcție electrică (W205, GLC) — dăm 6.000-13.000 lei
- [ ] Perne de suspensie pneumatică — dăm până la 14.000 lei
- [ ] Lanț de distribuție în SPATELE motorului (V6 TDI, 4.2 TDI) — dăm
      până la 20.000 lei, e cea mai mare cifră din toată baza
- [ ] Curățare de calamină la admisie (alice de nucă)
- [ ] Blocator electronic de volan (ESL) Mercedes

### Afirmații tehnice de verificat

Astea NU vin din paginile sursă — le-am adăugat eu, din ce știam. Sunt
cel mai valoros conținut din extensie și, dacă sunt greșite, trimit omul
să caute ceva ce nu există.

- [ ] Revizia de chiulasă BKD, ștanțată `03G 103 308` + literă (A =
      poroasă, C în sus = rezolvată)
- [ ] Injectoarele N54 cu **index 11 sau 12** sunt versiunile bune
- [ ] Turbina EA888 gen 3 cu cod terminat în **702N** e seria proastă,
      **722** e cea revizuită
- [ ] N20: primul semn de uzură la ghidajele de lanț e un **fluierat la
      1.500-2.500 rpm**, nu un zornăit
- [ ] G20 pe benzină **nu are jojă** — se verifică pe dedesubtul
      bușonului de ulei

### Reguli de potrivire de verificat

Nici astea nu vin din sursă. Ele decid ce motor vede omul pe ecran, deci
o greșeală aici nu dă o cifră greșită — dă **motorul greșit**.

- [ ] Intervalele de ani ale fiecărui motor (89 de motoare)
- [ ] Ce motor merge pe ce caroserie
- [ ] Siglele: 30/35/40 TDI = 2.0 și 45/50/55 TDI = 3.0 la Audi;
      200-260 CDI = 2.1-2.2 și 280-350 CDI = 3.0-3.2 la Mercedes

---

## Regula pe care o ținem de aici încolo

Nicio cifră nu primește `verificat: true` fiindcă „sună bine". Doar dacă
a fost comparată cu un preț real, cerut de un service din România.

Până atunci, tot ce e în bază e scris din surse și din deducții — și
asta trebuie să se vadă și în interfață, nu doar aici.
