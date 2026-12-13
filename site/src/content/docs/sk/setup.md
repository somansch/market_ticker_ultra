---
title: "Nastavenie"
description: "Prvé nastavenie so spoločnými nastaveniami a skupiny: portfóliá a zoznamy sledovaných."
---

## Prvé nastavenie

Keď prvýkrát prejdete na **Nastavenia → Zariadenia a služby → Pridať integráciu → „Market Ticker Ultra“**, integrácia sa opýta na nastavenia, ktoré sú spoločné pre všetky skupiny:

| Nastavenie | Čo robí |
|---|---|
| **Interval aktualizácie** | Ako často sa načítavajú kurzy, kým je niektorý trh otvorený - 5 minút, ak neurčíte inak, 1 až 120. Keď sú všetky trhy zatvorené, načítavajú sa najviac raz za 30 minút. |
| **Základná mena** | Mena, v ktorej sa sčítavajú všetky pozície, ako trojpísmenový kód - USD, EUR, CHF. |
| **Logá** | Každý inštrument na karte s jeho logom. Ak je vypnuté, karta zobrazí iniciály - a vaše [vlastné logá](../instruments/#vlastné-logo-farba-a-odkaz-na-tradingview). |
| **Zdroje** | Odkiaľ môžu kurzy pochádzať - pozri [Zdroje údajov](../data-sources/). Potrebný je aspoň jeden. |

Tým sa vytvorí záznam **„⚙ Nastavenia“** spolu s prvým portfóliom a prvým zoznamom sledovaných. Všetko tu sa dá neskôr zmeniť v časti [Nastavenia](../settings/).

## Skupiny: portfóliá a zoznamy sledovaných

Každý inštrument patrí do skupiny a skupina je jedného z dvoch druhov:

- **Portfólio** sčítava, čo sa drží. Jeho inštrumenty dostanú senzory pozície a portfólio dostane vlastnú hodnotu a vlastný zisk.
- **Zoznam sledovaných** sa iba sleduje. Nákupy zadané pri inštrumente v zozname sledovaných sa pri ňom uchovajú, ale nezapočítavajú sa do žiadneho súčtu.

Ďalšiu skupinu pridáte cez **Pridať skupinu** na stránke integrácie - názov, druh a pre portfólio **Index na porovnanie**: index, vedľa ktorého karta zobrazí jeho [výkonnosť](../currencies/#výkonnosť). Vyberte jeden zo zoznamu alebo zadajte ľubovoľný symbol z Yahoo Finance, napríklad `^GSPC` pre S&P 500 alebo `^IXIC` pre Nasdaq Composite. **Konfigurovať** pri skupine neskôr zmení všetky tri; zmena portfólia na zoznam sledovaných mu jeho súčty opäť odoberie.

Ďalej: [pridajte svoje inštrumenty](../instruments/).
