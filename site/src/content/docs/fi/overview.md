---
title: "Yleiskatsaus"
description: "Mitä Market Ticker Ultra Home Assistantille tekee, kenelle se on tarkoitettu, ja pika-aloitus."
---

Useimmat tavat tuoda osakekursseja Home Assistantiin alkavat jonnekin luotavalla tilillä ja liitettävällä API-avaimella, päivittäisellä pyyntörajalla, jonka alla on pysyttävä, ja yhdellä anturilla symbolia kohti, josta pitää vielä tehdä jotain katsomisen arvoista. Market Ticker Ultra kysyy sen sijaan julkisilta lähteiltä - Yahoo Financelta, Börse Frankfurtilta, Euroopan keskuspankilta, Krakenilta ja gold-api.comilta - ja tuo mukanaan oman kojelautakorttinsa, joten salkku on seinällä muutamassa minuutissa.

![Yksi kojelauta, jossa on kortin jokainen muoto: juokseva kurssinauha ylhäällä, tiivis rivi, ruutujen karuselli, salkku renkaineen, kehitys S&P 500:n rinnalla ja uutiset, hintahälytykset sekä Applen tiedot kynttilöineen, indikaattoreineen, tunnuslukuineen ja omistus ostoineen ja myynteineen](/market_ticker_ultra/docs/market-ticker-card-overview.gif)

Tyypillisiä syitä käyttää sitä:

- **Näe markkinat yhdellä silmäyksellä** - juokseva kurssinauha, tiivis rivi, ruutujen karuselli, [taulukko](card-table/) valitsemillasi sarakkeilla tai yhden arvopaperin täydet tiedot, ja [animaatiot](card-formats/#animaatiot) arvopaperista seuraavaan siirtymiseen.
- **Seuraa minkä tahansa lajin arvopaperia** - osakkeet, rahastot, ETF:t, indeksit, futuurit, valuuttaparit, kryptovaluutat ja jalometallit, haettuna nimellä, symbolilla tai ISIN-koodilla ([Arvopaperit](instruments/)).
- **Pysy selvillä siitä, mitä omistat** - kirjaa ostosi ja myyntisi, niin jokainen omistus saa arvonsa ja voittonsa antureina sekä sen, mitä myynneistä on toteutunut ja mitä on maksettu kuluina ja veroina ([Ostot ja myynnit](positions/)).
- **Useita salkkuja ja seurantalistoja** - ryhmittele arvopaperisi samoin kuin välittäjäsi; jokainen salkku lasketaan yhteen yhdessä perusvaluutassa ja sitä verrataan valitsemaasi indeksiin, kuten S&P 500:aan ([Käyttöönotto](setup/)).
- **Kaikki salkkusi yhdessä näkymässä** - taulukko tai kurssinauha, jossa on yksi rivi salkkua kohti: sen arvo, mitä päivä sille teki ja mitä se on tuottanut voittoa, ja sen omistukset yhden napsautuksen päässä ([Taulukko](card-table/)).
- **Saat tiedon, kun kurssi saavutetaan** - [hintahälytykset](price-alerts/) binääriantureina; ilmoitus puhelimeen, pikaviestimeen tai sähköpostipalveluun tai kuulutus Sonos-kaiuttimesta, itse kirjoittamillasi teksteillä.
- **Lue uutiset omistuksistasi** - uusimmat uutisotsikot jokaisesta arvopaperista ja koko salkusta; ne, joita et ole vielä nähnyt, lasketaan ja merkitään ([Uutiset](news/)).
- **Tiedä, milloin seuraava osavuosikatsaus julkaistaan** - tulosjulkistuksen päivä tiedoissa, merkittynä silloin, kun se on vain arvio.
- **Lista tietojensa vieressä** - napsautus taulukossa, kurssinauhassa, salkussa tai hintahälytyksissä näyttää arvopaperin viereisessä Tiedot-kortissa; jokaisella listalla on omansa ([Tiedot ja ponnahdusikkuna](card-details/)).
- **Vertaa seuraamiasi** - seurantalistan tai salkun jokainen arvopaperi viivana, joka näyttää sen muutoksen jakson aikana; kunkin voi kytkeä pois ja päälle selitteestä ([Muodot](card-formats/)).
- **Kaikki kortilta** - lisää, muokkaa ja poista arvopapereita, kirjaa osto tai aseta hälytys poistumatta kojelaudalta ([Kortti](card/)).
- **Tee kortista omasi ilman YAMLia** - jokainen väri, fontti, symboli ja tausta asetetaan käyttöliittymässä, YAMLia tai card-modia ei tarvita ([Visuaalinen editori](card-editor/)).

**Huomio arkkitehtuurista:** salkku tai seurantalista on asetusmerkintä, ja jokainen sen arvopaperi on tämän merkinnän alimerkintä - sama malli, jota Home Assistant käyttää omissa integraatioissaan, joilla on alikohteita. Jokainen arvopaperi on oma laitteensa omine antureineen; sen löytää haulla kohdasta **Asetukset → Laitteet & palvelut**, ja sitä muokataan siellä sen omasta valikosta.

## Pika-aloitus

1. **Asenna** [Marketplacen (HACS)](installation/#marketplace-hacs) kautta tai [manuaalisesti](installation/#manuaalisesti).
2. **Asetukset → Laitteet & palvelut → Lisää integraatio → "Market Ticker Ultra"** - tässä asetetaan yhteiset asetukset: päivitysväli, perusvaluutta, logot ja lähteet ([Käyttöönotto](setup/)). Samalla luodaan ensimmäinen salkku ja ensimmäinen seurantalista.
3. Napsauta integraation sivulla salkun tai seurantalistan kohdalla **Lisää arvopaperi**, hae se, valitse listaus ja kirjaa omistuksesi - tai jätä tyhjäksi, jos haluat vain seurata sitä ([Arvopaperit](instruments/)).
4. Lisää [kojelautakortti](card/) - hae korttivalitsimesta "Market Ticker Ultra" tai valitse jokin integraation entiteeteistä ja ota yksi sille ehdotetuista korteista.
5. Haluatko tiedon, kun kurssi saavutetaan? Aseta arvopaperille [hintahälytys](price-alerts/) ja valitse vastaanottajat [asetuksissa](settings/).

Siinä on koko käyttöönotto. Muut sivut käsittelevät yksittäisiä ominaisuuksia ja asetuksia tarkemmin.
