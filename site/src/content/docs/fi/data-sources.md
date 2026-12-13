---
title: "Tietolähteet"
description: "Mikä lähde noteeraa mitäkin ja mitä tapahtuu, kun lähde on pois päältä tai ei vastaa."
---

| Lähde | Mitä siltä kysytään |
|---|---|
| **Yahoo Finance** | Osakkeet, rahastot, indeksit, futuurit, valuutat ja kryptovaluutat - sekä kaaviot, tunnusluvut, uutiset ja tulosjulkistusten päivät. |
| **Börse Frankfurt** | Xetran ja Frankfurtin listaukset, haettuna ISIN-koodilla. |
| **EKP:n viitekurssit** | Valuuttaparit, kerran päivässä. |
| **Kraken** | Kryptovaluutat. |
| **gold-api.com** | Kullan, hopean, platinan, palladiumin ja kuparin spot-hinnat. |

Mikään niistä ei vaadi tiliä tai avainta. Muutama asia niiden käytöstä:

- **Pois päältä olevalta lähteeltä ei kysytä.** Haku ei löydä sieltä mitään, ja sieltä lisätyn arvopaperin kurssi tulee toisesta lähteestä, jolla on sama arvopaperi - tai se säilyttää viimeisen kurssinsa.
- **Lähde, joka ei vastaa,** korvataan samalla tavalla niin kauan kuin tilanne kestää: jokainen arvopaperi säilyttää viimeisen kurssinsa aikaleimoineen. Kolmen peräkkäisen epäonnistuneen haun jälkeen korjausilmoitus kohdassa **Asetukset → Korjaukset** kertoo, mikä lähde on kyseessä ja miksi. Mitään ei tarvitse tehdä - korjausilmoitus poistuu lähteen seuraavan vastauksen myötä.
- **Kaaviot ja tunnusluvut** tulevat arvopaperin omasta lähteestä tai sitä korvaavasta lähteestä. **Uutiset ja tulosjulkistusten päivät** tulevat Yahoo Financelta; toisen lähteen listaukselle arvopaperi haetaan sieltä ISIN-koodilla.
- **Kiinni olevilta markkinoilta** ei kysytä muutaman minuutin välein kurssia, joka ei voi muuttua: kun kaikki markkinat ovat kiinni, kurssit haetaan enintään 30 minuutin välein.

Lähteet kytketään päälle ja pois kohdassa [Asetukset](../settings/) → 🌐 **Tietolähteet**.
