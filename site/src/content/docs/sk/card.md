---
title: "Karta"
description: "Pridanie karty, výber toho, čo zobrazuje, čo urobí kliknutie, jej veľkosť, prepojené karty a úpravy naživo."
---

Market Ticker Ultra obsahuje vlastnú kartu (`custom:market-ticker-ultra-card`). Netreba inštalovať žiadny samostatný frontendový balík: dodáva sa s integráciou a zaregistruje sa sama, vrátane záznamu v **Nastavenia → Panely → Prostriedky**. Po aktualizácii integrácie si každý otvorený panel sám prevezme novú kartu, len čo sa Home Assistant reštartuje - prehliadač netreba znova načítať.

Pridajte ju bežným spôsobom - vyhľadajte „Market Ticker Ultra“ vo výbere kariet - alebo **podľa entity**: výber senzora inštrumentu ponúkne kartu ako jeho detaily, ako kompaktný riadok alebo ako jeho cenové upozornenia; výber jedného zo súčtov ponúkne ticker, portfólio alebo všetky cenové upozornenia.

Kartu si môžete vyskúšať aj s jej editorom na [úvodnej stránke](../../#playground) tohto webu.

## Čo zobrazuje

Karta má osem [formátov](../card-formats/): Ticker, Kompaktný riadok, Karusel, Detaily, Portfólio, Tabuľka, Cenové upozornenia a Porovnanie.

Ktoré inštrumenty karta zobrazuje, sa vyberá cez **Skupiny** - jednu, viaceré alebo všetky - alebo jednotlivo v časti **Inštrumenty**, vo vašom vlastnom poradí. **Poradie** ich zoradí ako v zozname, podľa názvu alebo podľa dnešnej zmeny; tabuľka začína zoradená podľa názvu, každý iný formát ako v zozname.

## Po kliknutí

Kliknutie na inštrument otvorí jeho [detaily vo vyskakovacom okne](../card-details/). **Po kliknutí** môže namiesto toho otvoriť stránku inštrumentu na TradingView, zobraziť ho v karte Detaily vedľa ([Prepojené karty](#prepojené-karty)), alebo **Navigovať** na panel alebo zobrazenie podľa vášho výberu.

## Veľkosť karty

V zobrazení typu **sekcie** má karta šírku a výšku, ktoré dostane na svojej záložke **Rozloženie**. Čo položka zobrazuje - logo, symbol, názov, cena, zmena, krivka - sa prepína v časti **Čo položka zobrazuje** (Nastavenia → Obsah), takže úzka karta môže vynechať názov v prospech symbolu, alebo krivku, a stále sa dobre číta:

![Karty rôznych šírok vedľa seba: riadky s logom, názvom alebo krivkou aj bez nich, úzky ticker a karusely rôznych veľkostí](/market_ticker_ultra/docs/market-ticker-card-mixed-sizing.gif)

## Prepojené karty

Zoznam vľavo, detaily toho, na čo sa klikne, vpravo: karta v ľubovoľnom formáte s položkami, na ktoré sa dá kliknúť - tabuľka, ticker, kompaktný riadok, karusel, portfólio, cenové upozornenia - môže svoj inštrument odovzdať karte vo formáte Detaily namiesto otvorenia vyskakovacieho okna.

1. V karte so zoznamom nastavte **Po kliknutí** na **Zobraziť v karte Detaily** a zadajte **Prepojenie**: ľubovoľný názov, napríklad `watchlist`.
2. V karte Detaily zadajte ten istý názov v poli **Prepojenie**.

![Tabuľka zoznamu sledovaných vľavo a karta Detaily vpravo: každé kliknutie na riadok ho označí a zobrazí graf, kľúčové ukazovatele a správy daného inštrumentu v karte Detaily](/market_ticker_ultra/docs/market-ticker-card-link-cards.gif)

Zobrazený inštrument je v zozname označený a označenie ho nasleduje, keď sa v karte Detaily prechádza šípkami alebo jej zoznamom. Karty s rôznymi názvami sú rôzne dvojice: zoznam sledovaných so svojou kartou Detaily a pod ním portfólio s ďalšou, každá pod vlastným názvom. Ten istý názov môže mať viacero kariet Detaily a rovnako aj viacero zoznamov.

Karta Detaily zobrazí inštrument, ktorý patrí medzi jej vlastné - nastavte jej rovnaké **Skupiny** alebo **Inštrumenty** ako zoznamu. Výber platí, kým je stránka otvorená; po opätovnom načítaní začne karta Detaily s inštrumentom nastaveným v jej editore.

## Úpravy naživo

Pre správcov má karta tri tlačidlá: **+** na pridanie inštrumentu, **ceruzku** na jeho zmenu - celé jeho [menu](../instruments/#zmena-inštrumentu), od nákupov po upozornenia - a **kôš** na jeho odstránenie po jednom potvrdení. Objavia sa, kým je kurzor nad inštrumentom, a v detailoch sú vpravo hore. Každé sa dá vypnúť a má vlastný symbol, farbu a veľkosť.

![Kompaktný riadok s Apple: jeho ceruzka otvorí menu inštrumentu, kliknutie otvorí vyskakovacie okno s detailmi, kurzor nad grafom zobrazí hodnoty v daný deň a oči skryjú indikátory z grafu](/market_ticker_ultra/docs/market-ticker-card-actions.gif)
