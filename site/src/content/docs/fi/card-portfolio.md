---
title: "Salkku"
description: "Salkku-muoto: osuudet renkaana, palkkina tai ruutuina ja kehitys indeksin rinnalla."
---

Salkku-muoto näyttää yhden salkun - sen kokonaissumman perusvaluutassa, jokaisen omistuksen osuuden ja arvon, sen [kehityksen](../currencies/#kehitys) indeksinsä rinnalla ja sen [uutiset](../news/). **Visualisointi** ratkaisee, miten osuudet piirretään:

- **Rengas** - jokaisen omistuksen osuus sen [värillä](../instruments/#oma-logo-väri-ja-tradingview-linkki), kokonaissumma keskellä.
- **Osuuspalkki** - samat osuudet yhtenä palkkina.
- **Ruudut** - jokainen omistus osuutensa kokoisena ruutuna, omalla värillään ja arvoineen.
- **Ei mitään** - pelkkä lista. Kun **Vaihtopainike** on päällä, kortin painike vaihtaa listan näkymien **Jakauma** (osuus ja arvo) ja **Voitto** (prosentteina ja summana, palkin kanssa) välillä.

Renkaan tai palkin osan tai ruudun napsautus avaa kyseisen omistuksen tiedot.

![Salkku-muoto neljällä tavalla: rengas, osuuspalkki, ruudut ja lista ilman visualisointia, kerran jakauman ja kerran voittojen kanssa](../../../assets/docs/market-ticker-card-portfolio.jpg)

## Kehitys

Osuuksien alla on **kehitys**: salkun tuotto valitulla jaksolla viivana ja sen ryhmän indeksi toisena viivana. Kohdan **Viivat** (Sisältö → Kehitys) arvoksi voi asettaa **Yksittäiset positiot**: salkun viivan tilalla on viiva jokaiselle omistukselle, sillä värillä, joka sen osuudella on yllä, ja jokaisen omistuksen tuotto selitteessä. Kukin mitataan samoin kuin salkku - aikapainotettuna, joten osto tai myynti ei ole voittoa - ja jakson aikana ostettu omistus alkaa siitä, missä se ostettiin.

![Salkun kehitys yhden vuoden ajalta, viiva kullekin sen viidestä omistuksesta, jokainen omalla värillään ja tuotto selitteessä](../../../assets/docs/market-ticker-card-portfolio-performance.jpg)

Selitteen kohteen napsautus kytkee sen viivan pois, toinen napsautus takaisin päälle - salkun, indeksin tai yksittäisen omistuksen. Asteikko seuraa jäljellä olevia viivoja. Valinta on voimassa niin kauan kuin sivu on auki.
