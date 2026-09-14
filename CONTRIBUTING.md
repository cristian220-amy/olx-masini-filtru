# Cum lucrăm la proiect 🤝

Suntem 2 pe proiectul ăsta (cristian220-amy + mr-no0b0dy). Ca să nu ne
încurcăm și să nu stricăm munca unul altuia, respectăm regulile astea.

## Regula de aur: NU pushăm direct pe `main`

`main` e branch-ul „bun", care trebuie să meargă mereu. Nu scriem direct în el.
Fiecare lucrează pe branch-ul lui și intră în `main` doar prin Pull Request.

## Pașii de fiecare dată când schimbi ceva

1. **Ia ultima versiune** (ca să pornești de la ce e mai nou):
   ```
   git checkout main
   git pull
   ```

2. **Fă-ți / treci pe branch-ul tău:**
   ```
   git checkout -b numele-tau-dev      # prima dată (creează branch-ul)
   git checkout numele-tau-dev         # data viitoare (doar treci pe el)
   ```
   (cristian → `main` prin PR de pe branch propriu, mr-no0b0dy → `andrei-dev`)

3. **Lucrează, apoi salvează:**
   ```
   git add -A
   git commit -m "ce ai schimbat"
   git push
   ```

4. **Deschide un Pull Request pe GitHub** (branch-ul tău → `main`).

5. **Celălalt se uită peste PR și aprobă.** Abia apoi se face **Merge** în `main`.

6. **După merge, amândoi ne aducem la zi:**
   ```
   git checkout main
   git pull
   ```

## De ce facem așa

- `main` rămâne mereu funcțional
- vedem amândoi ce schimbă celălalt înainte să intre
- nu ne călcăm pe muncă și nu stricăm nimic din greșeală

## Versionare

După o schimbare importantă care intră în `main`, punem un tag:
```
git tag -a v1.2.0 -m "ce e nou"
git push origin v1.2.0
```
