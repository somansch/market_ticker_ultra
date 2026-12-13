---
title: "Arvopaperit"
description: "Arvopaperin lisääminen, sen valikko, toinen listaus tai valuutta sekä oma logo, väri ja TradingView-linkki."
---

## Arvopaperin lisääminen

Napsauta **Lisää arvopaperi** sen ryhmän kohdalla, johon arvopaperi kuuluu.

1. **Etsi arvopaperi** - hae nimellä, symbolilla tai ISIN-koodilla: *Apple*, *AAPL*, *US0378331005*, *S&P 500*, *EUR/USD*, *BTC*, *kulta*. Kaikilta päällä olevilta lähteiltä kysytään yhtä aikaa.
2. **Valitse listaus** - sama arvopaperi on usein listattu useassa pörssissä ja lähteessä eri valuutoissa. Jokaisen rivin lopussa on viimeisin kurssi siellä ja sen lähde; kurssin perässä oleva päivämäärä tarkoittaa, ettei se ole tältä päivältä. **Muunna valuuttaan** (perusvaluuttasi) näyttää toisessa valuutassa olevan listauksen omassa valuutassasi - katso [Toinen listaus, toinen valuutta](#toinen-listaus-toinen-valuutta).
3. **Omistuksesi** - määrä, ostohinta kappaleelta ja halutessasi päivämäärä, kulut ja verot. Jätä kaikki tyhjäksi, jos haluat vain seurata arvopaperia.

## Arvopaperin muuttaminen

Jokaisella arvopaperilla on oma valikkonsa: **Asetukset → Laitteet & palvelut → Market Ticker Ultra**, arvopaperin kolme pistettä, **Uudelleenmääritä** - tai kynä [kortilla](../card/#muokkaus-kortilla). Valikon otsikko kertoo tiivistetysti, mitä omistetaan:

![Applen valikko: Nimeä uudelleen, Vaihda listaus, Siirrä toiseen ryhmään, Lisää osto, Lisää myynti, Muuta ostoa tai myyntiä, Poista ostoja ja myyntejä, Hintahälytykset, Väri, Valuutta, Oma logo ja TradingView-linkki, yläpuolella rivi, jossa on kirjatut ostot, omistettu määrä, keskihinta ja toteutunut](../../../assets/docs/market-ticker-card-live-edit.jpg)

| Kohta | Mitä se tekee |
|---|---|
| ✏️ **Nimeä uudelleen** | Nimi, jolla sen laite ja anturit näkyvät. |
| 🏛️ **Vaihda listaus** | Toinen pörssi tai lähde samalle arvopaperille - katso [alla](#toinen-listaus-toinen-valuutta). |
| 📂 **Siirrä toiseen ryhmään** | Toiseen salkkuun tai toiselle seurantalistalle. Sen anturit pysyvät samoina. |
| ➕ **Lisää osto** | Yksi osto lisää - katso [Ostot ja myynnit](../positions/). |
| ➖ **Lisää myynti** | Myynti. Tarjotaan, kun jotain omistetaan. |
| ✏️ **Muuta ostoa tai myyntiä** | Valitse yksi niistä ja korjaa sen määrä, hinta, päivämäärä, kulut tai verot - tai poista se. |
| 🗑️ **Poista ostoja ja myyntejä** | Valitse poistettavat. Jos poistat kaikki, jäljelle jää arvopaperi, jota vain seurataan. |
| 🔔 **Hintahälytykset** | Alaraja ja yläraja - katso [Hintahälytykset](../price-alerts/). |
| 💱 **Valuutta** | Näytetään perusvaluutassa tai siinä valuutassa, jossa sen pörssi noteeraa - katso [alla](#toinen-listaus-toinen-valuutta). |
| 🎨 **Väri**, 🖼️ **Oma logo**, 📈 **TradingView-linkki** | Katso [alla](#oma-logo-väri-ja-tradingview-linkki). |

## Toinen listaus, toinen valuutta

Osake on usein listattu useassa pörssissä, eikä sillä käydä kaikissa niissä paljon kauppaa: listaus, jolla on kourallinen kursseja päivässä, antaa kaavion, jossa on muutama suora viiva. Kaksi valikon kohtaa on tätä varten.

- **Vaihda listaus** hakee arvopaperin uudelleen - ISIN-koodilla, jos se tiedetään, muuten nimellä - ja antaa sinun valita toisen pörssin tai lähteen samasta listasta kuin sitä lisätessä. Sen nimi, ostot ja myynnit, hälytykset, väri, logo ja anturit säilyvät; TradingView-linkki seuraa uutta listausta.
- Kohdassa **Valuutta** on yksi kytkin, **Muunna valuuttaan** (perusvaluuttasi). Kun se on päällä, toisessa valuutassa noteerattu arvopaperi näytetään omassa valuutassasi: sen kurssi, edellinen päätös, päivän ja 52 viikon vaihteluväli, markkina-arvo ja EPS Euroopan keskuspankin päivän viitekurssilla ja kaavion jokainen piste oman päivänsä kurssilla. Sama kytkin on listausten listan alla, joten toisessa valuutassa olevan listauksen voi valita ja muuntaa yhdellä kertaa.

Mitä muunnetusta arvopaperista on hyvä tietää:

- Se **ei ole kurssi, jolla sillä käydään kauppaa** sinun valuutassasi. EKP vahvistaa yhden kurssin työpäivää kohti; kahden vahvistuksen välillä luku liikkuu vain osakkeen mukana.
- Sen **muutos sisältää valuutan muutoksen**: osake, joka nousee 1 %, kun sen valuutta laskee 1 %, pysyy paikallaan.
- Kurssi tulee EKP:n euron viitekursseista, joten valuutta muunnetaan toiseksi euron kautta. Valuuttaa, jolle EKP ei julkaise kurssia, ei voi muuntaa, ja valintaikkuna kertoo sen.
- **Ostoja, myyntejä ja hintahälytyksiä ei muunneta.** Niiden luvut ovat siitä lähtien sitä valuuttaa, jossa arvopaperi näytetään - kirjaa ne niin kuin ne ovat välittäjäsi laskelmassa.
- Kun arvopaperin valuutta vaihtuu - kytkimestä tai toisessa valuutassa olevan listauksen myötä - sen kurssin, omistuksen arvon ja voiton anturien **pitkän aikavälin tilastot** tyhjennetään ja ne alkavat alusta: Home Assistant ei jatka sarjaa, jonka yksikkö on vaihtunut.

## Oma logo, väri ja TradingView-linkki

- **Väri** - väri, jolla arvopaperi piirretään siellä, missä kortti näyttää salkun osuudet: renkaassa, osuuspalkissa ja ruudussa. Valitse jokin Home Assistantin väreistä tai kirjoita arvo, kuten `#009999`. Tyhjänä kortti valitsee värin.
- **Oma logo** - oma kuvasi arvopaperille, jolla ei ole logoa, tai sen nykyisen logon tilalle: PNG, JPG, WebP, GIF tai SVG, enintään 1 Mt; neliön muotoinen sopii parhaiten. Se tallennetaan asetuskansioosi polkuun `market_ticker_ultra/logos` ja näytetään myös, kun logot ovat pois päältä. Vain Home Assistantiin kirjautunut voi hakea sen: kortti saa osoitteen, jonka Home Assistant on allekirjoittanut päiväksi, ja saa uuden hyvissä ajoin - joten viikkoja auki oleva kojelauta säilyttää kuvansa.
- **TradingView-linkki** - kortti linkittää arvopaperin tiedot sen TradingView-sivulle. Symboli siihen päätellään siitä, millä nimellä lähde arvopaperia kutsuu; lomakkeessa näkyy käytössä oleva symboli, ja siihen voi kirjoittaa oman TradingView'n kirjoitustavalla - pörssi, kaksoispiste, tunnus, kuten `NASDAQ:AAPL`. Jos mitään ei voida päätellä, kortti ei näytä linkkiä sen sijaan, että linkki veisi väärälle sivulle.
