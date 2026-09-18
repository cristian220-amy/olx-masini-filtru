# Brief de design — extensia OLX Mașini

## Ce e

Extensie de Chrome care rulează **peste paginile de anunțuri auto de pe
olx.ro**. Adaugă două lucruri peste ce afișează OLX:

1. **Ce se strică la motorul din anunț** — ce piesă cedează, pe la câți
   km, cât costă în lei, ce semne dă, ce să-l întrebi pe vânzător
2. **Prețul față de piață** — comparat cu mașini de an și kilometraj
   apropiat, nu cu media brută

Baza are 96 de motoare și 101 generații de caroserie.

## Cine o folosește

Om care caută mașină second-hand în România, buget 2.000-15.000 €, de
obicei nu se pricepe la mecanică. Se uită pe OLX de pe laptop, seara.
Nu vrea să învețe, vrea să nu se ardă.

---

## Constrângeri tehnice — astea nu se negociază

- **Trăiește în pagina OLX.** Tot ce desenăm stă peste HTML-ul lor, care
  se poate schimba oricând. Nu controlăm structura cardurilor.
- **Fără fonturi externe.** Google Fonts e blocat de politica de
  securitate a OLX, fără să dea vreo eroare vizibilă. Fonturile sunt
  incluse în extensie, în `fonts/`, și injectate din `content.js`.
- **Fără imagini externe, fără CDN.** Tot ce se încarcă e din extensie.
- **Marcajele de pe carduri se pun prin JavaScript** (`content.js`), nu
  prin markup propriu. Cardul e al OLX; noi doar îi adăugăm copii.

---

## Ce există acum

Fișierele care contează:

| Fișier | Ce e |
|---|---|
| `panel.css` | tot stilul, 700 de linii, cu variabile CSS la început |
| `content.js` | logica; construiește panoul și marcajele de pe carduri |

### Sistemul de culori și tipografie (deja definit)

```css
--text:      #1b2b29;   --text-soft: #4a5f5c;   --text-mute: #7b8e8b;
--bg:        #fbf8f4;   --surface:   #f4efe8;
--primary:   #0a6f65;   --primary-dp:#075048;   --on-primary:#ffffff;
--accent:    #b05a34;
--border:    #e3dbd1;   --border-soft:#eee7dd;

--sans:    'OLXMF Nunito'    (text)
--display: 'OLXMF Epilogue'  (cifre, titluri)
```

Contrastele sunt verificate: text/fundal 13.9:1, alb pe teal 6.0:1, lut
pe crem 4.6:1. **Nicio pereche nu trebuie să scadă sub prag.**

Paleta e caldă (crem, teal, lut) și e intenționat diferită de albastrul
rece al OLX, ca să se vadă clar ce e al nostru și ce e al lor. Asta se
poate schimba, dar cu un motiv, nu din obișnuință.

---

## Ce am reparat deja (ca să nu se refacă)

Am randat extensia peste o pagină care imită OLX și m-am uitat la ea.
Problema nu erau culorile, era **ierarhia**.

**Înainte:** pe card erau procentul față de piață, scorul, „preț
suspect", prețul pe an și pe 1000 km ca autocolante peste poză, plus
eticheta de vânzător. Despre motor — nimic. Fusese scos tocmai fiindcă
se aduna prea mult.

**S-a scos fix ce trebuia păstrat.** Ce se strică la motor e singurul
lucru din extensie pe care nu-l are nimeni altcineva. Procentul sub
piață îl calculează oricine.

**Acum:** o bandă jos pe card, pe toată lățimea, cu cea mai gravă
problemă și costul ei — `lanț de distribuție · 4.000-7.000 lei` — cu o
dungă colorată în stânga după gravitate. Plus mai puțin zgomot: badge-ul
„peste piață" apare de la 15% abatere, nu de la 5%.

---

## Ce mai e de făcut — astea sunt cererile

### 1. Secțiunea de motoare din panou e cea mai valoroasă și cea mai strâmtă

`.olxmf-section-list { max-height: 158px; overflow-y: auto; }`

Se aplică la toate secțiunile, inclusiv la cea cu motoarele. Rezultatul e
că textul cel mai util din extensie stă într-o cutie de 158px **cu
scrollbar propriu, în interiorul unui panou care are și el scrollbar**.
Două bare de derulare una în alta.

**Cerere:** găsește o structură în care conținutul despre motoare are
spațiul pe care îl merită, fără scrollbar imbricat. Panoul are
`max-height: calc(100vh - 96px)` și se poate derula el însuși.

### 2. Graficul de distribuție a prețurilor nu spune nimic

Sunt niște bare colorate fără axă, fără etichete, fără scală. Ocupă
spațiu și nu se poate citi nimic din ele.

**Cerere:** ori îl faci să însemne ceva (unde stă anunțul ăsta față de
restul), ori îl scoți și dai spațiul altcuiva.

### 3. Scorul „3/10" apare pe absolut toate cardurile

Când o etichetă e pe tot, nu mai separă nimic. Plus că stă peste poză, în
colț, ca un autocolant.

**Cerere:** decide dacă scorul merită să rămână și, dacă da, unde stă ca
să nu concureze cu banda de motor.

### 4. Panoul e de 300px lățime, fix pe dreapta

Pe ecrane late rămâne mult loc gol. Pe ecrane mici acoperă anunțuri.

**Cerere:** verifică cum se comportă la 1280px și la 1920px, și dacă
merită altă poziție sau altă lățime.

---

## Principiul după care se decide

Când nu e clar ce se taie și ce rămâne, întrebarea e:

> **Poate altcineva să copieze asta cu un scraper?**

Prețul, procentul, scorul, distribuția — da, oricine. Ce se strică la
motorul ăla și cât costă — nu.

Deci când se bat pe spațiu, câștigă motorul.

---

## Ce NU trebuie schimbat

- Contrastele să nu scadă sub pragurile de mai sus
- Fonturile rămân locale, nu de pe Google Fonts
- Marcajele de pe carduri trebuie să reziste dacă OLX își schimbă HTML-ul:
  fără selectori legați de clasele lor, fără poziționare care presupune o
  anumită structură
- Textele în română, cu diacritice

---

## Cum se vede rezultatul fără să instalezi nimic

Există un script care randează extensia peste o pagină care imită OLX și
face captură de ecran. E în afara repo-ului, dar se poate reface: se
încarcă `panel.css` și `content.js` într-o pagină cu carduri false, cu
`chrome.storage` și `fetch` înlocuite cu variante simulate, apoi

```
chrome --headless --window-size=1280,900 --screenshot=ui.png file:///...
```

Merită făcut, fiindcă diferența dintre cum crezi că arată și cum arată
chiar a fost, în cazul ăsta, tot subiectul.
