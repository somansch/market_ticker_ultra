---
title: "Käyttöönotto"
description: "Ensimmäinen käyttöönotto yhteisine asetuksineen sekä ryhmät: salkut ja seurantalistat."
---

## Ensimmäinen käyttöönotto

Kun menet ensimmäisen kerran kohtaan **Asetukset → Laitteet & palvelut → Lisää integraatio → "Market Ticker Ultra"**, integraatio kysyy asetukset, jotka ovat kaikille ryhmille yhteiset:

| Asetus | Mitä se tekee |
|---|---|
| **Päivitysväli** | Kuinka usein kurssit haetaan, kun jokin markkina on auki - 5 minuuttia, ellet valitse muuta, 1-120. Kun kaikki markkinat ovat kiinni, ne haetaan enintään 30 minuutin välein. |
| **Perusvaluutta** | Valuutta, jossa kaikki omistukset lasketaan yhteen, kolmikirjaimisena koodina - USD, EUR, CHF. |
| **Logot** | Jokainen arvopaperi logoineen kortilla. Kun asetus on pois päältä, kortti näyttää alkukirjaimet - ja [omat logosi](../instruments/#oma-logo-väri-ja-tradingview-linkki). |
| **Lähteet** | Mistä kursseja saa hakea - katso [Tietolähteet](../data-sources/). Vähintään yksi tarvitaan. |

Näin syntyy merkintä **"⚙ Asetukset"** sekä ensimmäinen salkku ja ensimmäinen seurantalista. Kaiken tämän voi muuttaa myöhemmin kohdassa [Asetukset](../settings/).

## Ryhmät: salkut ja seurantalistat

Jokainen arvopaperi kuuluu ryhmään, ja ryhmä on toista kahdesta tyypistä:

- **Salkku** laskee omistukset yhteen. Sen arvopaperit saavat omistuksen anturit, ja salkku saa oman arvonsa ja voittonsa.
- **Seurantalistaa** vain seurataan. Seurantalistan arvopaperille kirjatut ostot säilytetään sen yhteydessä, mutta niitä ei lasketa mihinkään summaan.

Lisää uusi ryhmä integraation sivulta kohdasta **Lisää ryhmä** - nimi, tyyppi ja salkulle **Vertailuindeksi**: indeksi, jonka rinnalla sen [kehitys](../currencies/#kehitys) näytetään kortilla. Valitse yksi listasta tai kirjoita mikä tahansa Yahoo Financen symboli, kuten `^GSPC` S&P 500:lle tai `^IXIC` Nasdaq Compositelle. Ryhmän **Määrittele** muuttaa kaikkia kolmea myöhemmin; kun salkku muutetaan seurantalistaksi, sen summat poistuvat.

Seuraavaksi: [lisää arvopaperisi](../instruments/).
