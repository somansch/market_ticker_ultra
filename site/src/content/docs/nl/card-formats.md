---
title: "Weergaven en animaties"
description: "De acht weergaven van de kaart, portefeuilles als items, de animaties, de koersalarmen en de vergelijking."
---

| Weergave | Wat ze toont |
|---|---|
| **Ticker** | Een lopende band van instrumenten: logo, naam, koers en verandering. |
| **Compacte rij** | Eén instrument tegelijk, met de curve van de dag, dat doorschuift naar het volgende. |
| **Carrousel** | Tegels naast elkaar, zoveel als er passen, die doorschuiven. |
| **Details** | De [details](../card-details/) van één instrument op de kaart zelf, met pijlen om door de andere te bladeren. |
| **Portefeuille** | Eén [portefeuille](../card-portfolio/): haar wegingen, haar rendement naast haar index, en haar nieuws. |
| **Tabel** | Instrumenten - of hele portefeuilles - als rijen van een [tabel](../card-table/), met de kolommen die je kiest. |
| **Koersalarmen** | Elk instrument met zijn grenzen, en waar de koers daartussen staat. |
| **Vergelijking** | Elk instrument als een lijn: zijn verandering in procent over een periode. |

## Portefeuilles als items

In de ticker, de compacte rij en de carrousel kun je **Items** op **Portefeuilles** zetten: één item per portefeuille, met haar waarde in de basisvaluta op de plaats van de koers, de verandering van vandaag, en - waar de weergave er een tekent - de curve van haar rendement over de dag. Een klik op een portefeuille opent de details van haar eerste positie, en de pijlen van de pop-up leiden daarna door de posities van die portefeuille.

## Animaties

De compacte rij en de carrousel gaan vanzelf verder, met een effect naar keuze: **Schuiven**, **Overvloeien**, **Omhoog rollen**, **Split-flap** en **Zoom-overvloeiing** voor de rij, **Schuiven**, **Doorlopend glijden**, **Focus**, **Gespreid infaden** en **Coverflow** voor de carrousel. **Duur** bepaalt hoe lang de wissel duurt, **Seconden per instrument** hoe lang elk instrument blijft staan, en **Eindeloze lus** laat het eerste direct op het laatste volgen. Beide pauzeren zolang de aanwijzer boven de kaart staat.

![De compacte rij die verdergaat met elk van haar vijf effecten](/market_ticker_ultra/docs/market-ticker-card-animations-compact.gif)

![De carrousel die verdergaat met elk van zijn vijf effecten](/market_ticker_ultra/docs/market-ticker-card-animations-carousel.gif)

## Koersalarmen

Elk instrument van de kaart op een regel: het alarmsymbool, het logo en de naam, de ondergrens, een balk met een markering waar de koers staat, en de bovengrens. Het symbool heeft drie verschijningen - geen alarm ingesteld, alarm ingesteld en alarm afgegaan - en een grens die bereikt is, krijgt de kleur van het alarm. Instrumenten zonder alarm worden ook getoond, zodat je hier met één klik op het symbool een alarm instelt (alleen voor beheerders).

Hoe alarmen werken en wie bericht krijgt, staat op de pagina [Koersalarmen](../price-alerts/).

## Vergelijking

Elk instrument van de kaart als een lijn: hoe zijn koers is veranderd sinds het begin van de periode, in procent - allemaal beginnend bij nul, zodat instrumenten met heel verschillende koersen met elkaar te vergelijken zijn. De kaart neemt zowel een watchlist als een portefeuille of een eigen keuze onder **Instrumenten**; wat in bezit is, speelt geen rol, en elke koers telt in de eigen valuta van zijn instrument.

![Een vergelijking van vier autofabrikanten over één jaar: voor elk een lijn, daarboven de periodes, en de legenda met de verandering van elk - een klik op een item verbergt de lijn ervan](/market_ticker_ultra/docs/market-ticker-card-comparison.gif)

Boven de grafiek staan de periodes en de legenda met de verandering van elk instrument over de periode. Een klik op een item van de legenda zet de lijn ervan uit, een tweede klik weer aan, en de schaal volgt de lijnen die overblijven - zo lees je er een paar uit vele. Elk instrument wordt in zijn eigen [kleur](../instruments/#eigen-logo-kleur-en-tradingview-link) getekend, waar het er een heeft. De kop, de aangeboden periodes en de periode waarmee de kaart begint, stel je in onder Inhoud → Rendement.
