---
title: "Nákupy a predaje"
description: "Zadávanie nákupov a predajov, ako sa započítavajú a čo zobrazuje pozícia."
---

To, čo držíte, zadajte pri [pridávaní inštrumentu](../instruments/) alebo neskôr z jeho menu: **Pridať nákup**, **Pridať predaj**, **Zmeniť nákup alebo predaj** a **Odstrániť nákupy a predaje**.

Nákup aj predaj potrebujú množstvo väčšie ako nula, cenu za kus a voliteľne dátum, poplatky a dane. **Potom pridať ďalší** otvorí ten istý formulár znova, pre viacero naraz.

- **Predaj** ponechá pozíciu na dovtedy zaplatenej priemernej cene a to, čo vyniesol nad tento priemer, je **realizovaný zisk**. Predaj väčšieho množstva, ako sa drží, sa odmietne. Jeho dátum je dnešok, ak nezadáte iný.
- **Dátum** určuje poradie, v akom sa nákupy a predaje započítavajú: predaj odpisuje iba z toho, čo bolo kúpené pred ním. Nákup bez dátumu sa počíta ako prvý.
- **Nákup v zozname sledovaných** presunie inštrument do portfólia - do existujúceho alebo do nového, vytvoreného priamo na mieste, či už prvého alebo ďalšieho. Jeho senzory zostanú rovnaké.
- **Predaj všetkého** sa opýta, čo ďalej: ponechať inštrument v portfóliu, presunúť ho do zoznamu sledovaných alebo ho odstrániť. Jeho nákupy a predaje idú v každom prípade s ním a rovnako aj to, čo zarobil.
- **Zmena jedného z nich** ho ponechá tým, čím bol - nákup zostane nákupom, predaj predajom. Zmena, po ktorej by predaj odpísal viac, ako sa v jeho deň držalo, sa odmietne, a rovnako aj odstránenie nákupu, o ktorý sa opiera neskorší predaj. Na [karte](../card-details/) kliknutie na nákup alebo predaj v detailoch otvorí priamo jeho formulár.

## Čo zobrazuje pozícia

Inštrument v portfóliu, z ktorého sa niečo drží, dostane senzor **hodnoty pozície** a senzor **zisku**, v mene inštrumentu - pozri [Entity](../entities/). Portfólio sčíta svoje pozície v základnej mene ([Meny a výkonnosť](../currencies/)).

Na karte detaily zobrazujú pozíciu s jej nákupmi a predajmi jeden po druhom:

![Moja pozícia pre Apple: 10 ks, ich hodnota a zisk, riadok s priemernou cenou, zmenou za jeden týždeň, tým, čo bolo realizované, a poplatkami, a pod ním jeden predaj a dva nákupy s dňom, množstvom, cenou a sumou](../../../assets/docs/market-ticker-card-purchase-sale-detail.jpg)
