---
title: "Køb og salg"
description: "Indtastning af køb og salg, hvordan de tælles, og hvad en position viser."
---

Indtast din beholdning, når du [tilføjer et instrument](../instruments/), eller senere fra dets menu: **Tilføj et køb**, **Tilføj et salg**, **Ret et køb eller salg** og **Fjern køb og salg**.

Et køb og et salg tager begge et antal over nul, en kurs pr. stk. og, hvis du vil, en dato, gebyrer og skat. **Tilføj endnu et bagefter** åbner den samme formular igen, til flere på én gang.

- **Et salg** efterlader beholdningen til den gennemsnitskurs, der er betalt indtil da, og det, det indbragte ud over det gennemsnit, er den **realiserede gevinst**. Et salg af mere end beholdningen afvises. Dets dato er i dag, medmindre du indtaster en anden.
- **Datoen** afgør rækkefølgen, købene og salgene tælles i: et salg tager kun af det, der blev købt før det. Et køb uden dato tæller først.
- **Et køb i en watchlist** flytter instrumentet til en portefølje - en, du har, eller en ny, der oprettes på stedet, den første eller én mere. Dets sensorer forbliver de samme.
- **Sælger du alt**, bliver du spurgt, hvad der skal ske nu: behold instrumentet i porteføljen, flyt det til en watchlist, eller fjern det. Dets køb og salg følger med i alle tilfælde, og det gør det, det har tjent, også.
- **Retter du et af dem**, forbliver det, hvad det var - et køb forbliver et køb, et salg et salg. En ændring, hvorefter et salg ville tage mere ud, end der var i beholdningen på dets dag, afvises, og det samme gælder, hvis du fjerner det køb, et senere salg bygger på. På [kortet](../card-details/) åbner et klik på et køb eller et salg i detaljerne dets formular direkte.

## Hvad en position viser

Et instrument i en portefølje med en beholdning får en sensor for **positionens værdi** og en for **gevinst**, i instrumentets valuta - se [Entiteter](../entities/). Porteføljen lægger sine positioner sammen i basisvalutaen ([Valutaer og udvikling](../currencies/)).

På kortet viser detaljerne positionen med dens køb og salg ét for ét:

![Min position for Apple: 10 stk., deres værdi og gevinsten, en linje med gennemsnitskursen, ændringen over en uge, det realiserede og gebyrerne, og under den et salg og to køb med dag, antal, kurs og beløb](../../../assets/docs/market-ticker-card-purchase-sale-detail.jpg)
