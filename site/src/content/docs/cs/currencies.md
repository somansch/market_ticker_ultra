---
title: "Měny a výkonnost"
description: "Základní měna, ve které se sčítají pozice, a jak se měří výkonnost portfolia."
---

## Základní měna

Každá pozice se sčítá v základní měně z [Nastavení](../settings/). Pozice v jiné měně se přepočítává denním referenčním kurzem Evropské centrální banky; senzor hodnoty portfolia říká, kurzy kterého dne použil a které pozice přepočítat nešlo. Vlastní senzory instrumentu zůstávají v jeho vlastní měně - pokud není [zobrazen v základní měně](../instruments/#jiná-kotace-jiná-měna).

Když změníte základní měnu, dlouhodobé statistiky každého senzoru, který byl v té staré - součty portfolií, spotové kovy, přepočítané instrumenty - se vymažou a začnou znovu. Několik minut po každém spuštění a po každé změně nastavení integrace také zkontroluje, zda statistiky některého z jejích senzorů nejsou stále v jiné jednotce, než jakou senzor hlásí, a takové vymaže: Home Assistant do takové řady nic nezapisuje.

## Výkonnost

[Formát Portfolio](../card-portfolio/) kreslí výnos portfolia za období - od jednoho dne po celé období - vedle indexu nastaveného pro jeho skupinu. Jde o **časově vážený výnos**: nákup nebo prodej uprostřed období se nepočítá jako zisk ani jako ztráta, takže čára srovnává, jak si pozice vedly, ne kolik peněz bylo vloženo. Instrument bez cenové řady se vynechá a je uveden pod grafem.
