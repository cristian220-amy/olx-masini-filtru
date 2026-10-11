# Publicarea în Chrome Web Store

Tot ce trebuie completat, gata de copiat. Ce depinde de tine e marcat cu
**[TU]**.

---

## Pasul 0 — contul de dezvoltator

- **[TU]** Cont la https://chrome.google.com/webstore/devconsole
- **[TU]** Taxa de înregistrare: **5 $**, o singură dată, pe viață
- **[TU]** Verificarea identității (Google cere de obicei un act)

---

## Pasul 1 — arhiva

```
cd olx-masini-filtru
zip -r ../olx-masini-filtru.zip . -x ".git/*" -x "*.md" -x ".gitignore"
```

Se încarcă zip-ul, nu folderul.

**Verificat deja și în regulă:**
- `manifest_version: 3` (Google nu mai acceptă versiunea 2)
- iconițe 16 / 48 / 128 px, toate prezente
- permisiuni: doar `storage`, `alarms`, `notifications` și acces la `olx.ro`

---

## Pasul 2 — textele din listare

### Nume (max 75 caractere)

```
OLX Mașini - vezi ce se strică înainte să suni
```

### Descriere scurtă (max 132 caractere)

```
Îți arată ce se strică la motorul din anunț, cât costă și ce să întrebi vânzătorul. Plus prețul față de piață.
```

### Descriere lungă

```
Extensia adaugă peste anunțurile de mașini de pe OLX două lucruri pe
care site-ul nu ți le dă.

CE SE STRICĂ LA MAȘINA AIA, CONCRET

Nu „verifică motorul", ci: ce piesă cedează, pe la câți kilometri, cât
costă în lei, ce semne dă și ce să-l întrebi pe vânzător înainte să te
deplasezi.

Baza acoperă 89 de motoare și 91 de generații de caroserie: Volkswagen,
Skoda, Seat, Audi, BMW, Mercedes-Benz, Dacia, Renault, Ford, Opel.

Multe dintre verificări nu costă nimic și se fac la vizionare:

- la unele motoare, revizia chiulasei e ștanțată pe ea - o citești cu
  lanterna de pe telefon și știi dacă e varianta care crapă
- la altele, pompa de apă se recunoaște după câte șuruburi are fulia
- proba bușonului de ulei, care îți spune în zece secunde dacă
  ventilația carterului e înfundată
- ce zgomot trebuie ascultat la pornirea la rece, și cât de lung
  înseamnă că e deja scump

PREȚUL FAȚĂ DE PIAȚĂ

Compară fiecare anunț cu mașini de an și kilometraj apropiat de pe
aceeași pagină, nu cu media brută. Poți salva căutări, iar extensia te
anunță când apare ceva nou.

CE NU FACE

Nu trimite nimic nicăieri. Nu are cont, nu are server, nu are
urmărire. Tot ce salvează rămâne în browserul tău.

ONEST DESPRE LIMITE

Datele sunt scrise din surse publice și nu sunt încă verificate de un
mecanic. Extensia îți spune singură când e așa. Costurile sunt
estimări. Unde anunțul n-are specificațiile completate, motorizarea e
dedusă din titlu, și atunci poate fi greșită - iar extensia îți spune
și asta.

E un punct de pornire pentru discuția cu vânzătorul, nu un verdict.
```

### Categorie

`Shopping`

### Limba

`Română`

---

## Pasul 3 — imaginile **[TU]**

| Ce | Dimensiune | Câte |
|---|---|---|
| Capturi de ecran | 1280×800 sau 640×400 | minim 1, ideal 4-5 |
| Imagine mică de promovare | 440×280 | opțional |

**Ce merită fotografiat, în ordine:**

1. Un card de anunț cu secțiunea de motor deschisă, cu o problemă de
   gravitate mare vizibilă
2. Checklistul de vizionare
3. Lista de întrebări de pus vânzătorului
4. Un anunț marcat ca fiind sub prețul pieței
5. Panoul de căutări salvate

Alege maşini comune (Golf, Astra, Logan), nu exotice.

---

## Pasul 4 — confidențialitatea

- **[TU]** Publică `CONFIDENTIALITATE.md` la o adresă accesibilă. Cel mai
  simplu: activezi GitHub Pages pe repo și pui link-ul în formular.
  **Atenție: repo-ul e privat acum.** Ori îl faci public, ori pui
  politica în altă parte.

### Justificările pe care le cere Google

Se copiază ca atare în formular:

**`storage`**
```
Salvează local setările, mașinile marcate ca favorite și istoricul de
prețuri al anunțurilor deja văzute. Nimic nu părăsește browserul.
```

**`alarms`**
```
Reverifică periodic căutările salvate de utilizator, ca să detecteze
anunțurile noi apărute între timp.
```

**`notifications`**
```
Anunță utilizatorul când apare un anunț nou care se potrivește cu o
căutare pe care el a salvat-o.
```

**Acces la `olx.ro`**
```
Extensia funcționează exclusiv peste paginile de anunțuri OLX. Citește
din pagină datele publice ale anunțurilor (titlu, preț, an, kilometraj,
specificații) ca să afișeze peste ele informații despre motor și despre
poziția prețului față de piață.
```

**Cod aflat la distanță:** `Nu` — tot codul e în arhivă.

**Vindem date?** `Nu`
**Folosim datele în alt scop decât funcția principală?** `Nu`

---

## Pasul 5 — trimiterea

Aprobarea durează de obicei 1-3 zile. O respingere nu e o problemă -
Google spune exact ce a deranjat și retrimiți.

Motivele obișnuite de respingere, și cum stăm:

| Motiv | Situația noastră |
|---|---|
| Permisiuni cerute fără să fie folosite | toate trei sunt folosite |
| Lipsa politicii de confidențialitate | scrisă, trebuie doar publicată |
| Descriere care nu explică ce face | descrierea de mai sus e explicită |
| Cod descărcat de pe internet | nu avem |

---

## După publicare

- **[TU]** Dă link-ul la 5-10 oameni care chiar caută mașină ACUM
- Întreabă-i un singur lucru: **„ți-a spus ceva ce nu știai?"**
- Răspunsul ăla decide ce construim în continuare

---

## Dacă o vinzi: ce trebuie știut dinainte

**Google nu mai încasează bani pentru extensii.** Sistemul de plăți din
Chrome Web Store a fost închis. Nu poți pune preț în magazin.

Cum se face:

1. Extensia se publică **gratuit**
2. Funcțiile de bază merg fără nimic
3. Pentru partea plătită ai nevoie de **serverul tău**: abonamente
   (Stripe sau altceva) și o licență pe care extensia o verifică

Adică partea de vânzare o construim noi, nu Google. E de planificat
înainte, nu după.
