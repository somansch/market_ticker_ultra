---
title: "Meny a výkonnosť"
description: "Základná mena, v ktorej sa sčítavajú pozície, a ako sa meria výkonnosť portfólia."
---

## Základná mena

Každá pozícia sa sčítava v základnej mene z [Nastavení](../settings/). Pozícia v inej mene sa prepočíta denným referenčným kurzom Európskej centrálnej banky; senzor hodnoty portfólia uvádza, kurzy ktorého dňa použil a ktoré pozície sa nepodarilo prepočítať. Vlastné senzory inštrumentu zostávajú v jeho vlastnej mene - pokiaľ nie je [zobrazený v základnej mene](../instruments/#iné-kótovanie-iná-mena).

Keď zmeníte základnú menu, dlhodobé štatistiky každého senzora, ktorý bol v tej starej - súčty portfólií, spotové ceny kovov, prepočítané inštrumenty - sa vymažú a začnú odznova. Pár minút po každom spustení a po každej zmene nastavení integrácia navyše skontroluje, či štatistiky niektorého z jej senzorov nie sú stále v inej jednotke, ako senzor hlási, a tie vymaže: Home Assistant do takého radu nič nezapisuje.

## Výkonnosť

[Formát Portfólio](../card-portfolio/) kreslí výnos portfólia za obdobie - od jedného dňa po celé obdobie - vedľa indexu nastaveného pre jeho skupinu. Ide o **časovo vážený výnos**: nákup alebo predaj uprostred obdobia sa nepočíta ako zisk ani strata, takže čiara porovnáva, ako sa darilo držaným pozíciám, nie koľko peňazí sa vložilo. Inštrument bez cenového radu sa vynechá a uvedie sa pod grafom.
