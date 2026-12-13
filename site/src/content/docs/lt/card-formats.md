---
title: "Formatai ir animacijos"
description: "Aštuoni kortelės formatai, portfeliai kaip įrašai, animacijos, kainos įspėjimai ir palyginimas."
---

| Formatas | Ką jis rodo |
|---|---|
| **Bėganti eilutė** | Bėganti priemonių juosta: logotipas, pavadinimas, kaina ir pokytis. |
| **Kompaktiška eilutė** | Po vieną priemonę vienu metu, su dienos kreive, pereinant prie kitos. |
| **Karuselė** | Plytelės greta, tiek, kiek telpa, pereinant toliau. |
| **Išsami informacija** | Vienos priemonės [išsami informacija](../card-details/) pačioje kortelėje, su rodyklėmis pereiti per kitas. |
| **Portfelis** | Vienas [portfelis](../card-portfolio/): jo dalys, jo grąža šalia jo indekso ir jo naujienos. |
| **Lentelė** | Priemonės - arba ištisi portfeliai - kaip [lentelės](../card-table/) eilutės, su jūsų pasirinktais stulpeliais. |
| **Kainos įspėjimai** | Kiekviena priemonė su jos ribomis ir tuo, kur tarp jų yra kaina. |
| **Palyginimas** | Kiekviena priemonė kaip linija: jos pokytis procentais per laikotarpį. |

## Portfeliai kaip įrašai

Bėgančioje eilutėje, kompaktiškoje eilutėje ir karuselėje **Įrašai** galima nustatyti į **Portfeliai**: vienas įrašas kiekvienam portfeliui, su jo verte bazine valiuta kainos vietoje, šiandienos pokyčiu ir - kur formatas ją piešia - jo dienos grąžos kreive. Spustelėjus portfelį, atsiveria jo pirmosios pozicijos išsami informacija, o iššokančio lango rodyklės tada veda per to portfelio pozicijas.

## Animacijos

Kompaktiška eilutė ir karuselė pačios pereina toliau, su jūsų pasirinktu efektu: **Slinkimas**, **Išblukimas**, **Ritinimas aukštyn**, **Vartomos plokštelės** ir **Priartinimas** eilutei, **Slinkimas**, **Nepertraukiamas slinkimas**, **Fokusas**, **Pakopinis atsiradimas** ir **Coverflow** karuselei. **Trukmė** nustato, kiek trunka perėjimas, **Sekundės priemonei** - kiek laiko rodoma kiekviena, o **Begalinis ciklas** pirmąją pateikia iškart po paskutinės. Abi sustoja, kol žymeklis yra virš kortelės.

![Kompaktiška eilutė, pereinanti toliau su kiekvienu iš savo penkių efektų](/market_ticker_ultra/docs/market-ticker-card-animations-compact.gif)

![Karuselė, pereinanti toliau su kiekvienu iš savo penkių efektų](/market_ticker_ultra/docs/market-ticker-card-animations-carousel.gif)

## Kainos įspėjimai

Kiekviena kortelės priemonė vienoje eilutėje: įspėjimo simbolis, jos logotipas ir pavadinimas, apatinė riba, juosta su žyme ten, kur yra kaina, ir viršutinė riba. Simbolis turi tris išvaizdas - įspėjimas nenustatytas, įspėjimas nustatytas ir įspėjimas suveikęs - o pasiekta riba įgauna įspėjimo spalvą. Priemonės be įspėjimo taip pat išvardijamos, todėl įspėjimas nustatomas iš čia vienu simbolio spustelėjimu (tik administratoriams).

Kaip veikia įspėjimai ir kam pranešama, aprašyta puslapyje [Kainos įspėjimai](../price-alerts/).

## Palyginimas

Kiekviena kortelės priemonė kaip linija: kiek jos kaina pasikeitė nuo laikotarpio pradžios, procentais - visos prasideda nuo nulio, todėl labai skirtingų kainų priemones galima palyginti tarpusavyje. Kortelė priima stebimų sąrašą, portfelį arba jūsų pačių pasirinkimą skiltyje **Priemonės**; tai, kas turima, nevaidina jokio vaidmens, o kiekviena kaina skaičiuojama jos priemonės valiuta.

![Keturių automobilių gamintojų palyginimas per vienus metus: linija kiekvienam, virš jų laikotarpiai ir legenda su kiekvieno pokyčiu - spustelėjus įrašą, jo linija paslepiama](/market_ticker_ultra/docs/market-ticker-card-comparison.gif)

Virš grafiko yra laikotarpiai ir legenda su kiekvienos priemonės pokyčiu per laikotarpį. Spustelėjus legendos įrašą, jo linija išjungiama, spustelėjus antrą kartą - vėl įjungiama, o skalė seka likusias linijas - taip iš daugelio galima perskaityti kelias. Kiekviena priemonė piešiama savo [spalva](../instruments/#savas-logotipas-spalva-ir-tradingview-nuoroda), jei ją turi. Antraštė, siūlomi laikotarpiai ir tas, nuo kurio kortelė pradeda, nustatomi skiltyje Turinys → Grąža.
