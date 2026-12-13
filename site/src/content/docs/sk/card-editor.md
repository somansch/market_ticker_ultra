---
title: "Vizuálny editor"
description: "Panely a záložky editora a ako každá časť karty dostane vlastný vzhľad."
---

Čo karta zobrazuje a ako sa každý jej prvok vykreslí - farba, písmo, veľkosť, symbol, pozadie - sa nastavuje vo vizuálnom editore, bez YAML a bez card-mod. Je to ten istý editor, aký majú karty [Annuals](https://github.com/somansch/annuals) a [TomTom](https://github.com/somansch/tomtom). Editor zapisuje iba to, čo sa líši od predvolených hodnôt, takže karta nastavená celá v rozhraní zostane v YAML krátka. Je rozdelený na dva panely:

| Panel | Záložka | Čo obsahuje |
|---|---|---|
| **Nastavenia** | **Všeobecné** | Nadpis karty, formát, skupiny alebo portfólio, inštrumenty, položky, poradie, po kliknutí a [prepojenie](../card/#prepojené-karty) s kartou Detaily, skryť sumy a ktoré tlačidlá [úprav naživo](../card/#úpravy-naživo) karta má. |
| | **Obsah** | Čo položka zobrazuje, riadky a stĺpce tabuľky, čo zobrazujú detaily a portfólio, obdobia a typ grafu a správy. |
| | **Animácia** | Automatická zmena, efekt, trvanie, sekúnd na inštrument, nekonečná slučka. |
| **Rozloženie** | **Všeobecné** | Odstup od okraja, nadpis karty, pozadie karty a dlaždíc, farby zisku a straty, symboly cenových upozornení a vzhľad tlačidiel úprav naživo. |
| | **Zoznam** / **Portfólio** / **Cenové upozornenia** / **Tabuľka** / **Porovnanie** | Ako vyzerá každá časť položky - alebo formátu. |
| | **Vyskakovacie okno** / **Detaily** | Vlastné pozadie vyskakovacieho okna - farba a krytie namiesto tých z témy - a ako vyzerá každá časť detailov vrátane čiar grafu. |

Editor zobrazuje iba to, čo zvolený formát dokáže použiť. Každý riadok má **„i“** s vetou o tom, čo robí, a je tam uvedený aj zdroj lôg: *Logos by [Elbstream](https://elbstream.com)*.

Editor na [úvodnej stránke](../../#playground) tohto webu je ten istý.

## Prispôsobenie

Každý text na karte - názvy, ceny, zmeny, ukazovatele, titulky, osi - má vlastnú farbu, veľkosť, tučné písmo, kurzívu, veľké písmená, podčiarknutie a rozstup písmen. Čiary grafu, mriežka a stĺpce objemu, indikátory, oddeľovače, rámček pozície, symboly upozornení, tlačidlá a pozadia majú vlastné farby, štýly a veľkosti. Pole ponechané prázdne zachová vlastný vzhľad karty, ktorý sa riadi vašou témou, svetlou alebo tmavou. Kde téma kreslí vlastný lem vnútri svojich kariet, obsah karty končí pred ním; **Odstup od okraja** nastaví tento odstup ručne.

![Ten istý panel s vlastnými farbami, písmami, symbolmi a pozadiami na každej karte](../../../assets/docs/market-ticker-card-customizing.jpg)
