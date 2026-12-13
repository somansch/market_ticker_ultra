---
title: "Kortti"
description: "Kortin lisääminen, sen sisällön valinta, mitä napsautus tekee, kortin koko, linkitetyt kortit ja muokkaus kortilla."
---

Market Ticker Ultra tuo mukanaan oman korttinsa (`custom:market-ticker-ultra-card`). Erillistä frontend-pakettia ei tarvitse asentaa: kortti tulee integraation mukana ja rekisteröi itsensä, myös merkinnän kohtaan **Asetukset → Kojelaudat → Resurssit**. Integraation päivityksen jälkeen jokainen avoin kojelauta ottaa uuden kortin käyttöön itsestään, kun Home Assistant on käynnistynyt uudelleen - selainta ei tarvitse ladata uudelleen.

Lisää se tavalliseen tapaan - hae korttivalitsimesta "Market Ticker Ultra" - tai **entiteetin kautta**: kun valitset arvopaperin anturin, korttia tarjotaan sen tietoina, tiiviinä rivinä tai sen hintahälytyksinä; kun valitset jonkin summista, tarjotaan kurssinauhaa, salkkua tai kaikkia hintahälytyksiä.

Voit kokeilla korttia editoreineen tämän sivuston [etusivulla](../../#playground).

## Mitä se näyttää

Kortilla on kahdeksan [muotoa](../card-formats/): Kurssinauha, Tiivis rivi, Karuselli, Tiedot, Salkku, Taulukko, Hintahälytykset ja Vertailu.

Se, mitkä arvopaperit kortti näyttää, valitaan kohdassa **Ryhmät** - yksi, useita tai kaikki - tai yksi kerrallaan kohdassa **Arvopaperit**, omassa järjestyksessäsi. **Järjestys** lajittelee ne listan mukaan, nimen mukaan tai tämän päivän muutoksen mukaan; taulukko alkaa nimen mukaan järjestettynä, kaikki muut muodot listan mukaan.

## Napsautettaessa

Arvopaperin napsautus avaa sen [tiedot ponnahdusikkunassa](../card-details/). Kohdassa **Napsautettaessa** voi valita, että se sen sijaan avaa arvopaperin TradingView-sivun, näyttää sen viereisessä Tiedot-kortissa ([Linkitetyt kortit](#linkitetyt-kortit)) tai vie valitsemaasi kojelautaan tai näkymään (**Siirry**).

## Kortin koko

**Osiot**-näkymässä kortti saa sen leveyden ja korkeuden, joka sille annetaan sen **Asettelu**-välilehdellä. Se, mitä kohde näyttää - logo, symboli, nimi, kurssi, muutos, käyrä - kytketään kohdassa **Mitä kohde näyttää** (Asetukset → Sisältö), joten kapea kortti voi jättää nimen pois symbolin hyväksi, tai käyrän, ja olla silti helppolukuinen:

![Erilevyisiä kortteja vierekkäin: rivejä logolla, nimellä tai käyrällä ja ilman, kapea kurssinauha ja erikokoisia karuselleja](/market_ticker_ultra/docs/market-ticker-card-mixed-sizing.gif)

## Linkitetyt kortit

Lista vasemmalla, napsautetun kohteen tiedot oikealla: minkä tahansa muodon kortti, jossa on napsautettavia kohteita - taulukko, kurssinauha, tiivis rivi, karuselli, salkku, hintahälytykset - voi antaa arvopaperinsa Tiedot-muotoiselle kortille ponnahdusikkunan avaamisen sijaan.

1. Aseta listan kortissa **Napsautettaessa** arvoon **Näytä Tiedot-kortissa** ja anna sille **Linkitys**: vapaasti valittava nimi, kuten `watchlist`.
2. Kirjoita Tiedot-kortissa sama nimi kohtaan **Linkitys**.

![Seurantalistan taulukko vasemmalla ja Tiedot-kortti oikealla: jokainen rivin napsautus merkitsee rivin ja näyttää kyseisen arvopaperin kaavion, tunnusluvut ja uutiset Tiedot-kortissa](/market_ticker_ultra/docs/market-ticker-card-link-cards.gif)

Näytettävä arvopaperi merkitään listassa, ja merkki seuraa mukana, kun Tiedot-korttia selataan sen nuolilla tai sen listasta. Erinimiset kortit ovat eri pareja: seurantalista Tiedot-kortteineen ja sen alla salkku toisen kanssa, kumpikin omalla nimellään. Usealla Tiedot-kortilla voi olla sama nimi, ja samoin usealla listalla.

Tiedot-kortti näyttää arvopaperin, joka kuuluu sen omiin - anna sille samat **Ryhmät** tai **Arvopaperit** kuin listalle. Valinta on voimassa niin kauan kuin sivu on auki; uudelleenlatauksen jälkeen Tiedot-kortti alkaa editorissaan asetetusta arvopaperista.

## Muokkaus kortilla

Ylläpitäjille kortissa on kolme painiketta: **+** arvopaperin lisäämiseen, **kynä** arvopaperin muokkaamiseen - sen koko [valikko](../instruments/#arvopaperin-muuttaminen) ostoista hälytyksiin - ja **roskakori** arvopaperin poistamiseen yhden vahvistuksen jälkeen. Ne näkyvät, kun osoitin on arvopaperin päällä, ja ovat tietojen oikeassa yläkulmassa. Jokaisen voi kytkeä pois, ja jokaisella on oma symbolinsa, värinsä ja kokonsa.

![Applen tiivis rivi: sen kynä avaa arvopaperin valikon, napsautus avaa tietojen ponnahdusikkunan, osoitin kaavion päällä näyttää kyseisen päivän arvot, ja silmät piilottavat indikaattoreita kaaviosta](/market_ticker_ultra/docs/market-ticker-card-actions.gif)
