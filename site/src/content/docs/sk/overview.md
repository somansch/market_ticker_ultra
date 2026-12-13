---
title: "Prehľad"
description: "Čo Market Ticker Ultra pre Home Assistant robí, pre koho je určený, a rýchly štart."
---

Väčšina spôsobov, ako dostať kurzy akcií do Home Assistant, sa začína účtom u nejakej služby a API kľúčom, ktorý treba vložiť, denným limitom požiadaviek, ktorý nemožno prekročiť, a jedným senzorom na symbol, z ktorého treba ešte len urobiť niečo, na čo sa oplatí pozerať. Market Ticker Ultra sa namiesto toho pýta verejných zdrojov - Yahoo Finance, Börse Frankfurt, Európskej centrálnej banky, Kraken a gold-api.com - a prináša vlastnú kartu panela, takže portfólio je na stene za pár minút.

![Jeden panel so všetkými formátmi karty: bežiaci ticker hore, kompaktný riadok, karusel dlaždíc, portfólio s prstencom, výkonnosťou oproti S&P 500 a správami, cenové upozornenia a detaily Apple so sviečkami, indikátormi, kľúčovými ukazovateľmi a pozíciou s jej nákupmi a predajmi](/market_ticker_ultra/docs/market-ticker-card-overview.gif)

Typické dôvody, prečo ho použiť:

- **Trhy na prvý pohľad** - bežiaci ticker, kompaktný riadok, karusel dlaždíc, [tabuľka](card-table/) so stĺpcami, ktoré si vyberiete, alebo úplné detaily jedného inštrumentu, s [animáciami](card-formats/#animácie) pri prechode z jedného inštrumentu na ďalší.
- **Sledovanie akéhokoľvek druhu inštrumentu** - akcie, fondy, ETF, indexy, futures, menové páry, kryptomeny a drahé kovy, nájdené podľa názvu, symbolu alebo ISIN ([Inštrumenty](instruments/)).
- **Prehľad o tom, čo vlastníte** - zadajte svoje nákupy a predaje a každá pozícia dostane hodnotu a zisk ako senzory, spolu s tým, čo predaje realizovali a čo sa zaplatilo na poplatkoch a daniach ([Nákupy a predaje](positions/)).
- **Viacero portfólií a zoznamov sledovaných** - zoskupte svoje inštrumenty tak, ako ich majú vaši brokeri; každé portfólio sa sčíta v jednej základnej mene a porovná s indexom podľa vášho výberu, napríklad S&P 500 ([Nastavenie](setup/)).
- **Všetky portfóliá v jednom zobrazení** - tabuľka alebo ticker s jedným riadkom na portfólio: jeho hodnota, čo s ním urobil deň a čo získalo, a jedným kliknutím k jeho pozíciám ([Tabuľka](card-table/)).
- **Správa, keď cena dosiahne limit** - [cenové upozornenia](price-alerts/) ako binárne senzory, oznámené cez telefón, komunikátor, e-mailovú službu alebo prečítané na reproduktore Sonos, s textami, ktoré si napíšete sami.
- **Správy o tom, čo držíte** - najnovšie titulky ku každému inštrumentu a k celému portfóliu, pričom tie, ktoré ste ešte nevideli, sú spočítané a označené ([Správy](news/)).
- **Vedieť, kedy prídu ďalšie štvrťročné výsledky** - dátum výsledkov v detailoch, označený tam, kde ide iba o odhad.
- **Zoznam vedľa svojich detailov** - kliknutie v tabuľke, tickeri, portfóliu alebo v cenových upozorneniach zobrazí inštrument v karte Detaily vedľa; každý zoznam má vlastnú ([Detaily a vyskakovacie okno](card-details/)).
- **Porovnanie toho, čo sledujete** - každý inštrument zoznamu sledovaných alebo portfólia ako čiara jeho zmeny za obdobie, každú možno vypnúť a zapnúť v legende ([Formáty](card-formats/)).
- **Všetko z karty** - pridávajte, meňte a odstraňujte inštrumenty, zadajte nákup alebo nastavte upozornenie bez opustenia panela ([Karta](card/)).
- **Prispôsobenie karty bez YAML** - každá farba, písmo, symbol a pozadie sa nastavuje v rozhraní, bez YAML a bez card-mod ([Vizuálny editor](card-editor/)).

**Poznámka k architektúre:** portfólio alebo zoznam sledovaných je konfiguračný záznam a každý inštrument v ňom je podzáznam tohto záznamu - rovnaký vzor, aký Home Assistant používa pre vlastné integrácie s podpoložkami. Každý inštrument je samostatné zariadenie s vlastnými senzormi, ktoré nájdete cez vyhľadávanie v **Nastavenia → Zariadenia a služby** a upravíte z jeho vlastného menu tamtiež.

## Rýchly štart

1. **Nainštalujte** cez [Marketplace (HACS)](installation/#marketplace-hacs) alebo [manuálne](installation/#manuálne).
2. **Nastavenia → Zariadenia a služby → Pridať integráciu → „Market Ticker Ultra“** - tým sa nastavia spoločné nastavenia: interval aktualizácie, základná mena, logá a zdroje ([Nastavenie](setup/)). Spolu s nimi sa vytvorí prvé portfólio a prvý zoznam sledovaných.
3. Na stránke integrácie kliknite na **Pridať inštrument** pri portfóliu alebo zozname sledovaných, vyhľadajte ho, vyberte kótovanie a zadajte, čo držíte - alebo nič, ak ho chcete iba sledovať ([Inštrumenty](instruments/)).
4. Pridajte [kartu panela](card/) - vyhľadajte „Market Ticker Ultra“ vo výbere kariet, alebo vyberte niektorú z entít integrácie a použite jednu z kariet, ktoré sa pre ňu navrhnú.
5. Chcete dostať správu, keď cena dosiahne limit? Nastavte pre inštrument [cenové upozornenie](price-alerts/) a vyberte príjemcov v [nastaveniach](settings/).

To je celé nastavenie. Ostatné stránky sa venujú jednotlivým funkciám a možnostiam podrobnejšie.
