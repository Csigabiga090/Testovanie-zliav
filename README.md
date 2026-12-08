# Kontrola zliav v e-shopoch

Jednoduchý JavaScript bookmarklet na testovanie správnosti zliav v internetových obchodoch. Umožňuje overiť, či deklarovaná percentuálna zľava zodpovedá rozdielu medzi pôvodnou a zľavnenou cenou.

## Funkcie

- Zadávanie pôvodnej ceny v €.
- Zadávanie zľavnenej ceny v €.
- Zadávanie deklarovanej zľavy v %.
- Automatický výpočet skutočnej zľavy.
- Porovnanie deklarovanej a skutočnej zľavy.
- Výpočet očakávanej zľavnenej ceny.
- Kontrola neplatných vstupných hodnôt.
- Zobrazenie výsledku testovania.

## Použité technológie

- JavaScript
- HTML DOM API
- Bookmarklet

## Inštalácia

1. Otvor si internetový prehliadač.
2. Zobraz panel so záložkami (`Ctrl + Shift + B`).
3. Klikni pravým tlačidlom myši na panel záložiek.
4. Vyber možnosť **Pridať stránku**.
5. Ako názov zadaj napríklad `Kontrola zliav`.
6. Do poľa URL skopíruj celý JavaScript kód z projektu.
7. Ulož záložku.

## Použitie

1. Otvor ľubovoľný e-shop.
2. Klikni na vytvorenú záložku **Kontrola zliav**.
3. Zadaj zľavnenú cenu.
4. Zadaj pôvodnú cenu.
5. Zadaj deklarovanú percentuálnu zľavu.
6. Nástroj automaticky vypočíta a zobrazí výsledok testovania.

## Ako funguje výpočet?

Skutočná percentuálna zľava sa vypočíta podľa vzorca:

```javascript
const actual = (original - sale) / original * 100;
```

Očakávaná zľavnená cena sa vypočíta podľa vzorca:

```javascript
const expected = original * (1 - declared / 100);
```

Nástroj následne porovná deklarovanú zľavu so skutočnou zľavou.

## Výsledky testovania

| Výsledok | Význam |
|---|---|
| OK | Zľava je vypočítaná správne. |
| VAROVANIE | Deklarovaná zľava nesúhlasí. |
| PODOZRIVÉ | Zľavnená cena je vyššia ako pôvodná. |
| CHYBA | Zadané hodnoty nie sú platné. |

Pri porovnávaní zliav je povolená odchýlka maximálne **0,5 percentuálneho bodu**.

## Účel projektu

Projekt bol vytvorený ako školská úloha zameraná na testovanie webových aplikácií. Jeho cieľom je prakticky overovať správnosť zobrazovaných zliav v internetových obchodoch pomocou automatizovaného výpočtu.

## Autor

Vytvorené v rámci školského projektu – testovanie webových aplikácií.
