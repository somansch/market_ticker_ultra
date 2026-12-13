---
title: "Přehled"
description: "Co Market Ticker Ultra pro Home Assistant dělá, pro koho je, a rychlý start."
---

Většina způsobů, jak dostat ceny akcií do Home Assistant, začíná účtem u nějaké služby a API klíčem, který je třeba vložit, denním limitem požadavků, pod kterým je nutné zůstat, a jedním senzorem na symbol, ze kterého se teprve musí udělat něco, na co stojí za to se dívat. Market Ticker Ultra se místo toho ptá veřejných zdrojů - Yahoo Finance, Börse Frankfurt, Evropské centrální banky, Kraken a gold-api.com - a přináší vlastní kartu pro dashboard, takže portfolio je na zdi za pár minut.

![Jeden dashboard se všemi formáty karty: běžící pás nahoře, kompaktní řádek, karusel dlaždic, portfolio s prstencem, výkonností vedle S&P 500 a zprávami, cenové alarmy a detaily Apple se svíčkami, indikátory, klíčovými ukazateli a pozicí s jejími nákupy a prodeji](/market_ticker_ultra/docs/market-ticker-card-overview.gif)

Typické důvody, proč ji použít:

- **Trhy na první pohled** - běžící pás, kompaktní řádek, karusel dlaždic, [tabulka](card-table/) se sloupci, které si vyberete, nebo úplné detaily jednoho instrumentu, s [animacemi](card-formats/#animace) pro přechod od jednoho instrumentu k dalšímu.
- **Sledování jakéhokoli druhu instrumentu** - akcie, fondy, ETF, indexy, futures, měnové páry, kryptoměny a drahé kovy, nalezené podle názvu, symbolu nebo ISIN ([Instrumenty](instruments/)).
- **Přehled o tom, co vlastníte** - zadejte své nákupy a prodeje a každá pozice dostane svou hodnotu a zisk jako senzory, spolu s tím, co prodeje realizovaly a co se zaplatilo na poplatcích a daních ([Nákupy a prodeje](positions/)).
- **Více portfolií a watchlistů** - seskupte své instrumenty tak, jak to dělají vaši brokeři, každé portfolio sečtené v jedné základní měně a srovnané s indexem podle vašeho výběru, například S&P 500 ([Nastavení integrace](setup/)).
- **Všechna portfolia v jednom pohledu** - tabulka nebo běžící pás s jedním řádkem na portfolio: jeho hodnota, co s ním udělal den a co získalo, a jedno kliknutí k jeho pozicím ([Tabulka](card-table/)).
- **Zpráva, když je ceny dosaženo** - [cenové alarmy](price-alerts/) jako binární senzory, hlášené přes telefon, komunikátor, e-mailovou službu nebo přečtené na reproduktoru Sonos, s texty, které si napíšete sami.
- **Zprávy o tom, co držíte** - nejnovější titulky ke každému instrumentu i k celému portfoliu; ty, které jste ještě neviděli, jsou spočítané a označené ([Zprávy](news/)).
- **Vědět, kdy vyjdou další čtvrtletní výsledky** - datum výsledků v detailech, označené tam, kde jde jen o odhad.
- **Seznam vedle svých detailů** - kliknutí v tabulce, běžícím pásu, portfoliu nebo cenových alarmech zobrazí instrument v kartě Detaily vedle; každý seznam má svou vlastní ([Detaily a vyskakovací okno](card-details/)).
- **Srovnání toho, co sledujete** - každý instrument watchlistu nebo portfolia jako čára jeho změny za období, každou lze v legendě vypnout a zapnout ([Formáty](card-formats/)).
- **Vše z karty** - přidávejte, měňte a odebírejte instrumenty, zadejte nákup nebo nastavte alarm, aniž opustíte dashboard ([Karta](card/)).
- **Karta podle vás bez YAML** - každá barva, písmo, symbol i pozadí se nastavuje v rozhraní, bez YAML a bez card-mod ([Vizuální editor](card-editor/)).

**Poznámka k architektuře:** portfolio nebo watchlist je konfigurační položka a každý instrument v něm je dílčí položka této položky - stejný vzor, jaký Home Assistant používá pro své vlastní integrace s dílčími položkami. Každý instrument je samostatné zařízení s vlastními senzory, k nalezení přes hledání v **Nastavení → Zařízení a služby**, a upravuje se tam ze své vlastní nabídky.

## Rychlý start

1. **Nainstalujte** přes [Marketplace (HACS)](installation/#marketplace-hacs) nebo [ručně](installation/#ručně).
2. **Nastavení → Zařízení a služby → Přidat integraci → „Market Ticker Ultra“** - tím se nastaví společná nastavení: interval aktualizace, základní měna, loga a zdroje ([Nastavení integrace](setup/)). Zároveň se vytvoří první portfolio a první watchlist.
3. Na stránce integrace klikněte u portfolia nebo watchlistu na **Přidat instrument**, vyhledejte jej, vyberte kotaci a zadejte, co držíte - nebo nic, chcete-li jej jen sledovat ([Instrumenty](instruments/)).
4. Přidejte [kartu pro dashboard](card/) - vyhledejte „Market Ticker Ultra“ ve výběru karet, nebo vyberte některou z entit integrace a vezměte jednu z karet, které se pro ni navrhnou.
5. Chcete vědět, když je ceny dosaženo? Nastavte u instrumentu [cenový alarm](price-alerts/) a v [nastavení](settings/) zvolte příjemce.

To je celé nastavení. Ostatní stránky popisují jednotlivé funkce a volby podrobněji.
