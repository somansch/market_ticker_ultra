---
title: "Formáty a animácie"
description: "Osem formátov karty, portfóliá ako položky, animácie, cenové upozornenia a porovnanie."
---

| Formát | Čo zobrazuje |
|---|---|
| **Ticker** | Bežiaci pás inštrumentov: logo, názov, cena a zmena. |
| **Kompaktný riadok** | Vždy jeden inštrument s krivkou dňa, ktorý sa posúva na ďalší. |
| **Karusel** | Dlaždice vedľa seba, koľko sa ich zmestí, ktoré sa posúvajú ďalej. |
| **Detaily** | [Detaily](../card-details/) jedného inštrumentu priamo na karte, so šípkami na prechádzanie ostatných. |
| **Portfólio** | Jedno [portfólio](../card-portfolio/): jeho podiely, jeho výkonnosť vedľa indexu a jeho správy. |
| **Tabuľka** | Inštrumenty - alebo celé portfóliá - ako riadky [tabuľky](../card-table/) so stĺpcami, ktoré si vyberiete. |
| **Cenové upozornenia** | Každý inštrument s jeho limitmi a s tým, kde medzi nimi stojí cena. |
| **Porovnanie** | Každý inštrument ako čiara: jeho zmena v percentách za obdobie. |

## Portfóliá ako položky

V tickeri, kompaktnom riadku a karuseli možno **Položky** nastaviť na **Portfóliá**: jedna položka na portfólio, s jeho hodnotou v základnej mene na mieste ceny, dnešnou zmenou a - kde ju formát kreslí - krivkou jeho výkonnosti počas dňa. Kliknutie na portfólio otvorí detaily jeho prvej pozície a šípky vyskakovacieho okna potom vedú cez pozície tohto portfólia.

## Animácie

Kompaktný riadok a karusel sa posúvajú samy, s efektom podľa vášho výberu: **Posun**, **Prelínanie**, **Rolovanie nahor**, **Preklápacia tabuľa** a **Priblíženie** pre riadok, **Posun**, **Plynulý posun**, **Zaostrenie**, **Postupné objavenie** a **Coverflow** pre karusel. **Trvanie** nastavuje, ako dlho prechod trvá, **Sekúnd na inštrument**, ako dlho sa každý zobrazuje, a **Nekonečná slučka** zaradí prvý hneď za posledný. Oba sa pozastavia, kým je kurzor nad kartou.

![Kompaktný riadok, ktorý sa posúva ďalej každým zo svojich piatich efektov](/market_ticker_ultra/docs/market-ticker-card-animations-compact.gif)

![Karusel, ktorý sa posúva ďalej každým zo svojich piatich efektov](/market_ticker_ultra/docs/market-ticker-card-animations-carousel.gif)

## Cenové upozornenia

Každý inštrument karty v jednom riadku: symbol upozornenia, jeho logo a názov, dolný limit, dráha so značkou tam, kde stojí cena, a horný limit. Symbol má tri podoby - bez upozornenia, nastavené upozornenie a spustené upozornenie - a dosiahnutý limit prevezme farbu upozornenia. Uvedené sú aj inštrumenty bez upozornenia, takže upozornenie sa odtiaľto nastaví jedným kliknutím na symbol (iba pre správcov).

Ako upozornenia fungujú a kto dostane správu, je na stránke [Cenové upozornenia](../price-alerts/).

## Porovnanie

Každý inštrument karty ako čiara: ako sa jeho cena zmenila od začiatku obdobia, v percentách - všetky začínajú na nule, takže inštrumenty s veľmi rozdielnymi cenami možno čítať jeden oproti druhému. Karta prijme zoznam sledovaných rovnako ako portfólio alebo váš vlastný výber v časti **Inštrumenty**; to, čo sa drží, nehrá žiadnu úlohu a každá cena sa počíta vo vlastnej mene svojho inštrumentu.

![Porovnanie štyroch automobiliek za jeden rok: čiara pre každú, obdobia nad nimi a legenda so zmenou každej z nich - kliknutie na položku skryje jej čiaru](/market_ticker_ultra/docs/market-ticker-card-comparison.gif)

Nad grafom sú obdobia a legenda so zmenou každého inštrumentu za obdobie. Kliknutie na položku legendy jej čiaru vypne, druhé ju opäť zapne a stupnica sa riadi čiarami, ktoré zostali - spôsob, ako z mnohých čítať len niekoľko. Každý inštrument sa kreslí vlastnou [farbou](../instruments/#vlastné-logo-farba-a-odkaz-na-tradingview), ak ju má. Nadpis, ponúkané obdobia a to, s ktorým karta začína, sa nastavujú v časti Obsah → Výkonnosť.
