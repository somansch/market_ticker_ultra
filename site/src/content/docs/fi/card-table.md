---
title: "Taulukko"
description: "Taulukko-muoto: sarakkeet, lähtökohdat, järjestäminen ja haku sekä salkut riveinä."
---

Taulukko listaa kortin arvopaperit riveinä ja näyttää valitsemasi sarakkeet. Jos se on korttiaan leveämpi, sitä siirretään sivusuunnassa.

![Kolme taulukkokorttia, kullakin hakukenttänsä ja päivityspainikkeensa: Klassinen koko kojelaudan leveydeltä kymmenellä sarakkeella ja sen alla Salkku ja Tiivis vierekkäin viidellä sarakkeella kumpikin, omistusten alla yhteensä-rivi](../../../assets/docs/market-ticker-card-table.jpg)

## Sarakkeet

Jokaisella sarakkeella on **arvo**, halutessasi toinen, pienempi arvo sen alla **alarivinä** sekä **otsikko** - arvon nimi, kunnes kirjoitat toisen. Sarakkeita lisätään, poistetaan ja siirretään editorissa. Mitä sarake voi näyttää:

| | Arvot |
|---|---|
| **Arvopaperi** | Nimi ja logo, pelkkä nimi, symboli, pörssi, symboli ja pörssi |
| **Sen kurssi** | Kurssi, edellinen päätös, päivän ylin ja alin, 52 viikon alin ja ylin, vaihto, kurssin aika |
| **Miten se liikkui** | Päivän muutos summana ja prosentteina, muutos viiden viime kaupankäyntipäivän aikana summana ja prosentteina sekä **trendi**: nuoli, joka kertoo, miten kurssi liikkui viimeisimmässä päivityksessä |
| **Käyrät** | Pieni käyrä päivän, viiden viime kaupankäyntipäivän ja viime kuukauden ajalta |
| **Symbolit** | Hintahälytyksen symboli - napsautus asettaa hälytykset - ja uusien uutisotsikoiden symboli, joka avaa ne |
| **Mitä omistetaan** | Määrä, keskihinta, molemmat yhdessä, arvo, osuus, tämän päivän voitto summana ja prosentteina sekä voitto ostosta lähtien summana ja prosentteina |

Omistusta koskevia arvoja tarjotaan, kun kortti näyttää salkun. Jokainen voiton tai tappion värillä piirrettävä arvo voidaan näyttää **kapselina**, sarakekohtaisesti; kapselisarake keskitetään.

## Lähtökohdat

**Tiivis** on seurantalista viidellä sarakkeella, **Salkku** salkku viidellä, ja molemmat mahtuvat noin 500 pikseliä leveään korttiin ilman sivusuuntaista siirtämistä. **Klassinen** sisältää kymmenen saraketta koko kojelaudan levyiselle kortille. **Automaattinen** valitsee vaihtoehdon Salkku, kun kortti näyttää vain salkkuja, ja muuten vaihtoehdon Tiivis. Kun muutat yhtä saraketta, sarakkeet ovat siitä lähtien kortin omia.

## Taulukossa

Otsikon napsautus järjestää kyseisen sarakkeen mukaan - laskevasti, toisella napsautuksella nousevasti ja kolmannella takaisin kortin omaan järjestykseen. **Hakukenttä** nimen otsikon vieressä suodattaa rivit nimen tai symbolin mukaan kirjoittaessasi. **Päivityspainike** oikeassa yläkulmassa hakee kurssit uudelleen ja kertoo, kuinka kauan sitten ne haettiin. Kun kortissa on salkku, viimeinen rivi näyttää **yhteensä**-summat: arvon, tämän päivän muutoksen ja voiton perusvaluutassa. Jokaisella niistä on oma kytkimensä.

## Salkut riveinä

Kun kohdan **Rivit** arvona on **Salkut**, taulukossa on yksi rivi salkkua kohti ja niiden alla kaikkien yhteissumma: nimi, omistusten määrä, arvo, osuus kokonaisuudesta, tämän päivän voitto ja voitto ostoista lähtien - summina ja prosentteina - sekä pienet käyrät sen [kehityksestä](../currencies/#kehitys) päivän, viiden viime kaupankäyntipäivän ja viime kuukauden ajalta. Nämä sarakkeet valitaan omasta listastaan. Salkun napsautus näyttää sen arvopaperit samassa taulukossa, ja otsikkorivillä on nuoli takaisin.

## Sen ulkoasu

Kohdassa **Asettelu → Taulukko** taulukon jokaisella osalla on oma ulkoasunsa: päivityspainike symboleineen ja taustoineen, sarakeotsikot, erotinviivat - väri, tyyli, paksuus tai ei lainkaan -, logot, arvot, alarivit, kapselit, trendin nuolet ja yhteensä-rivi.
