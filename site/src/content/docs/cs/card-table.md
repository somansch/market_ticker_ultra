---
title: "Tabulka"
description: "Formát Tabulka: sloupce, výchozí sestavy, řazení a hledání a portfolia jako řádky."
---

Tabulka vypíše instrumenty karty jako řádky a zobrazí sloupce, které si vyberete. Je-li širší než její karta, posouvá se do stran.

![Tři karty s tabulkou, každá s vyhledávacím polem a tlačítkem aktualizace: Klasická přes celý dashboard s deseti sloupci a pod ní Portfolio a Kompaktní vedle sebe, každá s pěti sloupci, a řádek součtu pod pozicemi](../../../assets/docs/market-ticker-card-table.jpg)

## Sloupce

Každý sloupec má **hodnotu**, volitelně druhou, menší hodnotu pod ní jako **podtitulek**, a **záhlaví** - název hodnoty, dokud nenapíšete jiný. Sloupce se přidávají, odebírají a přesouvají v editoru. Co může sloupec zobrazit:

| | Hodnoty |
|---|---|
| **Instrument** | Název s logem, samotný název, symbol, burza, symbol a burza |
| **Jeho cena** | Cena, předchozí závěr, denní maximum a minimum, 52týdenní minimum a maximum, objem, čas ceny |
| **Jak se pohnul** | Denní změna jako částka a v procentech, změna za posledních pět obchodních dní jako částka a v procentech a **trend**: šipka podle toho, jak se cena pohnula při poslední aktualizaci |
| **Křivky** | Malá křivka dne, posledních pěti obchodních dní a posledního měsíce |
| **Symboly** | Symbol cenového alarmu - kliknutím se alarmy nastaví - a symbol nových titulků, který je otevře |
| **Co držíte** | Množství, průměrná cena, obojí v jednom, hodnota, podíl, dnešní zisk jako částka a v procentech a zisk od nákupu jako částka a v procentech |

Co držíte, se nabízí tam, kde karta zobrazuje portfolio. Každou hodnotu kreslenou v barvě zisku nebo ztráty lze zobrazit **jako štítek**, pro každý sloupec zvlášť; sloupec štítků se zarovná na střed.

## Výchozí sestavy

**Kompaktní** je watchlist v pěti sloupcích, **Portfolio** portfolio v pěti a obě se vejdou do karty široké asi 500 pixelů bez posouvání do stran. **Klasická** má deset sloupců, pro kartu přes celý dashboard. **Automaticky** použije Portfolio tam, kde karta zobrazuje jen portfolia, a jinak Kompaktní. Změňte některý sloupec a sloupce jsou od té chvíle vlastní sloupce karty.

## V tabulce

Kliknutí na záhlaví seřadí podle daného sloupce - sestupně, druhým kliknutím vzestupně a třetím zpět do vlastního pořadí karty. **Vyhledávací pole** vedle záhlaví názvu filtruje řádky podle názvu nebo symbolu už při psaní. **Tlačítko aktualizace** vpravo nahoře načte ceny znovu a říká, před jak dlouhou dobou byly načteny. Je-li v kartě portfolio, poslední řádek ukazuje **součet**: hodnotu, dnešní změnu a zisk v základní měně. Každý z těchto prvků má vlastní přepínač.

## Portfolia jako řádky

Jsou-li **Řádky** nastaveny na **Portfolia**, má tabulka jeden řádek na portfolio a pod ním součet všech: název, počet pozic, hodnota, podíl na celku, dnešní zisk a zisk od nákupů - jako částky a v procentech - a malé křivky jeho [výkonnosti](../currencies/#výkonnost) během dne, za posledních pět obchodních dní a za poslední měsíc. Tyto sloupce se volí ve vlastním seznamu. Kliknutí na portfolio zobrazí jeho instrumenty ve stejné tabulce, se šipkou zpět v řádku s názvem.

## Vzhled

Pod **Rozvržení → Tabulka** má každá část tabulky vlastní vzhled: tlačítko aktualizace se symbolem a pozadím, záhlaví sloupců, oddělovací čáry - barva, styl, tloušťka, nebo žádné -, loga, hodnoty, podtitulky, štítky, šipky trendu a řádek součtu.
