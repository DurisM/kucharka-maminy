# Recepty od mamy

Rodinná kuchárka s maminými receptami, prepísanými z fotiek jej papierovej kuchárky.
Web beží na GitHub Pages (Jekyll), nič netreba inštalovať.

## Ako pridať alebo opraviť recept

Každý recept je jeden súbor v priečinku `_recepty/`. Dá sa upraviť priamo na GitHube (ikona ceruzky).

```
---
nazov: Tvarohové rezy
kategoria: Koláče a zákusky      # musí byť jedna z kategórií v _config.yml
tagy: [tvaroh, plech]
fotky: [IMG_3909]                 # názvy fotiek v assets/foto/ bez .jpg
stav: overene                     # alebo na-kontrolu
poznamka: ""                      # nepovinné
---

## Suroviny
### Cesto
- ...

## Postup
1. ...
```

- Neisté slová sú označené `[?]`. Keď ich overíš, `[?]` zmaž a ak už v recepte žiadne nie sú, nastav `stav: overene`.
- Fotky: `assets/foto/plna/` (cca 2000 px) a `assets/foto/nahlad/` (500 px), formát JPG.

## Knižnice

Knižnice sú uložené priamo v repozitári (`assets/vendor/`), web nepotrebuje žiadne CDN.

- [Fuse.js](https://fusejs.io) 7.5.0 (Apache 2.0): vyhľadávanie bez diakritiky a s toleranciou preklepov.
- [PhotoSwipe](https://photoswipe.com) 5.4.4 (MIT): fotka receptu na celú obrazovku, zväčšovanie prstami.

Rozmery fotiek pre PhotoSwipe sú v `_data/fotky.yml`. Pri pridaní novej fotky tam pridaj riadok.
