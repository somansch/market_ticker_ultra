---
title: "Muodot ja animaatiot"
description: "Kortin kahdeksan muotoa, salkut kohteina, animaatiot, hintahälytykset ja vertailu."
---

| Muoto | Mitä se näyttää |
|---|---|
| **Kurssinauha** | Juokseva nauha arvopapereita: logo, nimi, kurssi ja muutos. |
| **Tiivis rivi** | Yksi arvopaperi kerrallaan päivän käyrän kanssa, siirtyen seuraavaan. |
| **Karuselli** | Ruutuja vierekkäin, niin monta kuin mahtuu, siirtyen eteenpäin. |
| **Tiedot** | Yhden arvopaperin [tiedot](../card-details/) itse kortilla, nuolilla selataan muita. |
| **Salkku** | Yksi [salkku](../card-portfolio/): sen osuudet, sen kehitys indeksinsä rinnalla ja sen uutiset. |
| **Taulukko** | Arvopaperit - tai kokonaiset salkut - [taulukon](../card-table/) riveinä valitsemillasi sarakkeilla. |
| **Hintahälytykset** | Jokainen arvopaperi rajoineen ja se, missä kohtaa niiden välillä kurssi on. |
| **Vertailu** | Jokainen arvopaperi viivana: sen muutos prosentteina jakson aikana. |

## Salkut kohteina

Kurssinauhassa, tiiviissä rivissä ja karusellissa kohdan **Kohteet** arvoksi voi asettaa **Salkut**: yksi kohde salkkua kohti, kurssin paikalla sen arvo perusvaluutassa, tämän päivän muutos ja - jos muoto piirtää sellaisen - käyrä sen kehityksestä päivän aikana. Salkun napsautus avaa sen ensimmäisen omistuksen tiedot, ja ponnahdusikkunan nuolet vievät sitten kyseisen salkun omistusten läpi.

## Animaatiot

Tiivis rivi ja karuselli etenevät itsestään valitsemallasi tehosteella: rivillä **Liuku**, **Ristihäivytys**, **Rullaus ylös**, **Läppänäyttö** ja **Zoomaushäivytys**, karusellilla **Liuku**, **Jatkuva liuku**, **Tarkennus**, **Porrastettu ilmestyminen** ja **Coverflow**. **Kesto** asettaa, kuinka kauan vaihto kestää, **Sekuntia arvopaperia kohti**, kuinka kauan kukin näkyy, ja **Loputon silmukka** tuo ensimmäisen heti viimeisen jälkeen. Molemmat pysähtyvät, kun osoitin on kortin päällä.

![Tiivis rivi etenemässä kullakin viidestä tehosteestaan](/market_ticker_ultra/docs/market-ticker-card-animations-compact.gif)

![Karuselli etenemässä kullakin viidestä tehosteestaan](/market_ticker_ultra/docs/market-ticker-card-animations-carousel.gif)

## Hintahälytykset

Kortin jokainen arvopaperi omalla rivillään: hälytyssymboli, logo ja nimi, alaraja, jana, jolla on merkki kurssin kohdalla, ja yläraja. Symbolilla on kolme ulkoasua - hälytystä ei ole asetettu, hälytys on asetettu ja hälytys on lauennut - ja saavutettu raja saa hälytyksen värin. Myös arvopaperit, joilla ei ole hälytystä, ovat listassa, joten hälytyksen voi asettaa täältä yhdellä symbolin napsautuksella (vain ylläpitäjät).

Miten hälytykset toimivat ja kenelle ilmoitetaan, kerrotaan sivulla [Hintahälytykset](../price-alerts/).

## Vertailu

Kortin jokainen arvopaperi viivana: miten sen kurssi on muuttunut jakson alusta, prosentteina - kaikki alkavat nollasta, joten hyvin erihintaisia arvopapereita voi lukea toisiaan vasten. Kortille käy seurantalista siinä missä salkku tai oma valintasi kohdassa **Arvopaperit**; omistuksilla ei ole merkitystä, ja jokainen kurssi lasketaan arvopaperinsa omassa valuutassa.

![Neljän autonvalmistajan vertailu yhden vuoden ajalta: viiva kullekin, jaksot niiden yläpuolella ja selite, jossa on kunkin muutos - selitteen kohteen napsautus piilottaa sen viivan](/market_ticker_ultra/docs/market-ticker-card-comparison.gif)

Kaavion yläpuolella ovat jaksot ja selite, jossa on kunkin arvopaperin muutos jakson aikana. Selitteen kohteen napsautus kytkee sen viivan pois, toinen napsautus takaisin päälle, ja asteikko seuraa jäljellä olevia viivoja - näin monesta voi lukea muutamaa. Jokainen arvopaperi piirretään omalla [värillään](../instruments/#oma-logo-väri-ja-tradingview-linkki), jos sillä on sellainen. Otsikko, tarjottavat jaksot ja se, jolla kortti alkaa, asetetaan kohdassa Sisältö → Kehitys.
