---
title: "Vizuální editor"
description: "Panely a záložky editoru a jak každá část karty dostane vlastní vzhled."
---

Co karta zobrazuje a jak se každý její prvek vykreslí - barva, písmo, velikost, symbol, pozadí - se nastavuje ve vizuálním editoru, bez YAML a bez card-mod. Je to editor, který mají karty [Annuals](https://github.com/somansch/annuals) a [TomTom](https://github.com/somansch/tomtom). Editor zapisuje jen to, co se liší od výchozího stavu, takže karta nastavená celá v rozhraní zůstává v YAML krátká. Je rozdělen do dvou panelů:

| Panel | Záložka | Co obsahuje |
|---|---|---|
| **Nastavení** | **Obecné** | Název karty, formát, skupiny nebo portfolio, instrumenty, položky, pořadí, při kliknutí a [propojení](../card/#propojené-karty) s kartou Detaily, skrýt částky a která tlačítka pro [úpravy na kartě](../card/#úpravy-na-kartě) karta má. |
| | **Obsah** | Co zobrazuje položka, řádky a sloupce tabulky, co ukazují detaily a portfolio, období a typ grafu a zprávy. |
| | **Animace** | Automatické přepínání, efekt, délka, sekund na instrument, nekonečná smyčka. |
| **Rozvržení** | **Obecné** | Odstup od rámečku, název karty, pozadí karty a dlaždic, barvy zisku a ztráty, symboly cenových alarmů a vzhled tlačítek pro úpravy na kartě. |
| | **Seznam** / **Portfolio** / **Cenové alarmy** / **Tabulka** / **Srovnání** | Jak vypadá každá část položky - nebo formátu. |
| | **Vyskakovací okno** / **Detaily** | Vlastní pozadí vyskakovacího okna - barva a krytí namísto těch z motivu - a jak vypadá každá část detailů, včetně čar grafu. |

Editor zobrazuje jen to, co zvolený formát může použít. Každý řádek nese **„i“** s větou o tom, co dělá, a je tam uveden i zdroj log: *Logos by [Elbstream](https://elbstream.com)*.

Editor na [úvodní stránce](../../#playground) tohoto webu je tentýž.

## Přizpůsobení

Každý kus textu na kartě - názvy, ceny, změny, ukazatele, titulky, osy - má vlastní barvu, velikost, tučné písmo, kurzívu, verzálky, podtržení a prostrkání. Čáry grafu, mřížka a sloupce objemu, indikátory, oddělovače, rámeček pozice, symboly alarmů, tlačítka a pozadí mají vlastní barvy, styly a velikosti. Pole ponechané prázdné zachová vlastní vzhled karty, který se řídí vaším motivem, světlým nebo tmavým. Kde motiv kreslí uvnitř svých karet vlastní rámeček, obsah karty končí před ním; **Odstup od rámečku** tento odstup nastaví ručně.

![Stejný dashboard s vlastními barvami, písmy, symboly a pozadími na každé kartě](../../../assets/docs/market-ticker-card-customizing.jpg)
