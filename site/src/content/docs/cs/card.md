---
title: "Karta"
description: "Přidání karty, výběr toho, co zobrazuje, co udělá kliknutí, její velikost, propojené karty a úpravy na kartě."
---

Market Ticker Ultra obsahuje vlastní kartu (`custom:market-ticker-ultra-card`). Není potřeba instalovat žádný samostatný balíček pro frontend: karta se dodává s integrací a registruje se sama, včetně položky v **Nastavení → Ovládací panely → Zdroje**. Po aktualizaci integrace převezme každý otevřený dashboard novou kartu sám, jakmile se Home Assistant restartuje - bez opětovného načtení prohlížeče.

Přidejte ji obvyklým způsobem - vyhledejte „Market Ticker Ultra“ ve výběru karet - nebo **podle entity**: při výběru senzoru instrumentu se karta nabídne jako jeho detaily, jako kompaktní řádek nebo jako jeho cenové alarmy; při výběru některého ze součtů se nabídne běžící pás, portfolio nebo všechny cenové alarmy.

Kartu si i s jejím editorem můžete vyzkoušet na [úvodní stránce](../../#playground) tohoto webu.

## Co zobrazuje

Karta má osm [formátů](../card-formats/): Běžící pás, Kompaktní řádek, Karusel, Detaily, Portfolio, Tabulka, Cenové alarmy a Srovnání.

Které instrumenty karta zobrazuje, se volí pomocí **Skupiny** - jedna, několik nebo všechny - nebo jednotlivě pod **Instrumenty**, ve vašem vlastním pořadí. **Pořadí** je řadí tak, jak jsou uvedeny, podle názvu nebo podle dnešní změny; tabulka začíná seřazená podle názvu, každý jiný formát tak, jak jsou uvedeny.

## Při kliknutí

Kliknutí na instrument otevře jeho [detaily ve vyskakovacím okně](../card-details/). **Při kliknutí** může místo toho otevřít stránku instrumentu na TradingView, zobrazit jej v kartě Detaily vedle ([Propojené karty](#propojené-karty)), nebo zvolit **Navigace** na dashboard či pohled podle vašeho výběru.

## Velikost karty

V pohledu typu **sekce** má karta šířku a výšku, které dostane na své záložce **Rozložení**. Co položka zobrazuje - logo, symbol, název, cena, změna, křivka - se přepíná pod **Co zobrazuje položka** (Nastavení → Obsah), takže úzká karta může vynechat název ve prospěch symbolu, nebo křivku, a přesto zůstane dobře čitelná:

![Karty různých šířek vedle sebe: řádky s logem, názvem nebo křivkou i bez nich, úzký běžící pás a karusely různých velikostí](/market_ticker_ultra/docs/market-ticker-card-mixed-sizing.gif)

## Propojené karty

Seznam vlevo, detaily toho, na co se klikne, vpravo: karta v jakémkoli formátu s položkami, na které lze kliknout - tabulka, běžící pás, kompaktní řádek, karusel, portfolio, cenové alarmy - může svůj instrument předat kartě ve formátu Detaily, místo aby otevřela vyskakovací okno.

1. V kartě se seznamem nastavte **Při kliknutí** na **Zobrazit v kartě Detaily** a zadejte **Propojení**: libovolný název, například `watchlist`.
2. V kartě Detaily zadejte stejný název pod **Propojení**.

![Tabulka watchlistu vlevo a karta Detaily vpravo: každé kliknutí na řádek jej označí a zobrazí graf, klíčové ukazatele a zprávy daného instrumentu v kartě Detaily](/market_ticker_ultra/docs/market-ticker-card-link-cards.gif)

Zobrazený instrument je v seznamu označen a označení jej následuje, když se v kartě Detaily přechází šipkami nebo jejím seznamem. Karty s různými názvy jsou různé dvojice: watchlist se svou kartou Detaily a pod ním portfolio s jinou, každá pod vlastním názvem. Stejný název může nést několik karet Detaily, a stejně tak několik seznamů.

Karta Detaily zobrazí instrument, který patří mezi její vlastní - dejte jí stejné **Skupiny** nebo **Instrumenty** jako seznamu. Výběr platí, dokud je stránka otevřená; po opětovném načtení začne karta Detaily s instrumentem nastaveným v jejím editoru.

## Úpravy na kartě

Pro správce nese karta tři tlačítka: **+** pro přidání instrumentu, **tužku** pro jeho změnu - celou jeho [nabídku](../instruments/#změna-instrumentu), od nákupů po alarmy - a **koš**, který jej po jednom potvrzení odebere. Objeví se, když je ukazatel nad instrumentem, a v detailech jsou vpravo nahoře. Každé lze vypnout a každé má vlastní symbol, barvu a velikost.

![Kompaktní řádek Apple: jeho tužka otevře nabídku instrumentu, kliknutí otevře vyskakovací okno s detaily, ukazatel nad grafem ukáže hodnoty daného dne a oči skryjí indikátory v grafu](/market_ticker_ultra/docs/market-ticker-card-actions.gif)
