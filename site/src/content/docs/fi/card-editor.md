---
title: "Visuaalinen editori"
description: "Editorin paneelit ja välilehdet ja miten kortin jokainen osa saa oman ulkoasunsa."
---

Se, mitä kortti näyttää ja miten sen jokainen elementti piirretään - väri, fontti, koko, symboli, tausta - asetetaan visuaalisessa editorissa, YAMLia tai card-modia ei tarvita. Se on sama editori, joka on [Annuals](https://github.com/somansch/annuals)- ja [TomTom](https://github.com/somansch/tomtom)-korteissa. Editori kirjoittaa vain sen, mikä poikkeaa oletuksesta, joten kokonaan käyttöliittymässä määritetty kortti pysyy YAMLissa lyhyenä. Se on jaettu kahteen paneeliin:

| Paneeli | Välilehti | Mitä se sisältää |
|---|---|---|
| **Asetukset** | **Yleiset** | Kortin otsikko, muoto, ryhmät tai salkku, arvopaperit, kohteet, järjestys, napsautettaessa ja [linkitys](../card/#linkitetyt-kortit) Tiedot-korttiin, summien piilotus ja se, mitkä [kortilla muokkauksen](../card/#muokkaus-kortilla) painikkeet kortilla on. |
| | **Sisältö** | Mitä kohde näyttää, taulukon rivit ja sarakkeet, mitä tiedot ja salkku näyttävät, kaavion jaksot ja tyyppi sekä uutiset. |
| | **Animaatio** | Automaattinen vaihto, tehoste, kesto, sekuntia arvopaperia kohti, loputon silmukka. |
| **Asettelu** | **Yleiset** | Etäisyys kehykseen, kortin otsikko, kortin ja ruutujen tausta, voiton ja tappion värit, hintahälytysten symbolit ja kortilla muokkauksen painikkeiden ulkoasu. |
| | **Lista** / **Salkku** / **Hintahälytykset** / **Taulukko** / **Vertailu** | Miltä kohteen - tai muodon - jokainen osa näyttää. |
| | **Ponnahdusikkuna** / **Tiedot** | Ponnahdusikkunan oma tausta - väri ja peittävyys teeman omien tilalle - ja miltä tietojen jokainen osa näyttää, kaavion viivat mukaan lukien. |

Editori näyttää vain sen, mitä valittu muoto voi käyttää. Jokaisella rivillä on **"i"**, jossa on lause siitä, mitä rivi tekee, ja logojen lähde mainitaan siellä: *Logos by [Elbstream](https://elbstream.com)*.

Tämän sivuston [etusivun](../../#playground) editori on sama.

## Tee siitä omasi

Jokaisella kortin tekstillä - nimillä, kursseilla, muutoksilla, tunnusluvuilla, uutisotsikoilla, akseleilla - on oma värinsä, kokonsa, lihavointinsa, kursiivinsa, suuraakkosensa, alleviivauksensa ja merkkivälinsä. Kaavion viivoilla, apuviivoilla ja vaihtopylväillä, indikaattoreilla, erotinviivoilla, omistuksen laatikolla, hälytyssymboleilla, painikkeilla ja taustoilla on omat värinsä, tyylinsä ja kokonsa. Tyhjäksi jätetty kenttä säilyttää kortin oman ulkoasun, joka seuraa teemaasi, vaaleaa tai tummaa. Jos teema piirtää korttiensa sisään oman kehyksen, kortin sisältö päättyy ennen sitä; **Etäisyys kehykseen** asettaa tämän etäisyyden käsin.

![Sama kojelauta, jonka jokaisella kortilla on omat värit, fontit, symbolit ja taustat](../../../assets/docs/market-ticker-card-customizing.jpg)
