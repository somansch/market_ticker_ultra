---
title: "Format och animeringar"
description: "Kortets åtta format, portföljer som poster, animeringarna, kurslarmen och jämförelsen."
---

| Format | Vad det visar |
|---|---|
| **Ticker** | Ett löpande band av instrument: logotyp, namn, kurs och förändring. |
| **Kompakt rad** | Ett instrument i taget, med dagens kurva, som går vidare till nästa. |
| **Karusell** | Paneler sida vid sida, så många som får plats, som går vidare. |
| **Detaljer** | Ett instruments [detaljer](../card-details/) på själva kortet, med pilar för att bläddra genom de andra. |
| **Portfölj** | En [portfölj](../card-portfolio/): dess andelar, dess utveckling bredvid sitt index, och dess nyheter. |
| **Tabell** | Instrument – eller hela portföljer – som rader i en [tabell](../card-table/), med de kolumner du väljer. |
| **Kurslarm** | Varje instrument med sina gränser, och var kursen står mellan dem. |
| **Jämförelse** | Varje instrument som en linje: dess förändring i procent under en period. |

## Portföljer som poster

I tickern, den kompakta raden och karusellen kan **Poster** ställas in på **Portföljer**: en post per portfölj, med dess värde i basvalutan i stället för kursen, dagens förändring och – där formatet ritar en – kurvan över dess utveckling under dagen. Ett klick på en portfölj öppnar detaljerna för dess första innehav, och popupens pilar leder sedan genom den portföljens innehav.

## Animeringar

Den kompakta raden och karusellen går vidare av sig själva, med en effekt som du väljer: **Skjut**, **Övertoning**, **Rulla upp**, **Fällbladsskylt** och **Zoomtoning** för raden, **Skjut**, **Glid kontinuerligt**, **Fokus**, **Stegvis intoning** och **Coverflow** för karusellen. **Varaktighet** anger hur lång tid bytet tar, **Sekunder per instrument** hur länge vart och ett står kvar, och med **Oändlig slinga** följer det första direkt efter det sista. Båda pausar medan pekaren är över kortet.

![Den kompakta raden som går vidare med var och en av sina fem effekter](/market_ticker_ultra/docs/market-ticker-card-animations-compact.gif)

![Karusellen som går vidare med var och en av sina fem effekter](/market_ticker_ultra/docs/market-ticker-card-animations-carousel.gif)

## Kurslarm

Varje instrument på kortet på en rad: larmsymbolen, dess logotyp och namn, den nedre gränsen, ett spår med en markering där kursen står, och den övre gränsen. Symbolen har tre utseenden – inget larm inställt, ett larm inställt och ett larm utlöst – och en gräns som har nåtts får larmets färg. Instrument utan larm listas också, så ett larm ställs in härifrån med ett klick på symbolen (endast för administratörer).

Hur larmen fungerar och vem som meddelas står på sidan [Kurslarm](../price-alerts/).

## Jämförelse

Varje instrument på kortet som en linje: hur dess kurs har förändrats sedan periodens början, i procent – alla börjar på noll, så instrument med mycket olika kurser kan läsas mot varandra. Kortet tar en bevakningslista lika väl som en portfölj eller ditt eget urval under **Instrument**; vad som ägs spelar ingen roll, och varje kurs räknas i sitt instruments egen valuta.

![En jämförelse av fyra biltillverkare under ett år: en linje för var och en, perioderna ovanför dem, och förklaringen med vars och ens förändring – ett klick på en post döljer dess linje](/market_ticker_ultra/docs/market-ticker-card-comparison.gif)

Ovanför diagrammet står perioderna och förklaringen med varje instruments förändring under perioden. Ett klick på en post i förklaringen stänger av dess linje, ett andra slår på den igen, och skalan följer linjerna som är kvar – sättet att läsa några få av många. Varje instrument ritas i sin egen [färg](../instruments/#egen-logotyp-färg-och-tradingview-länk), där det har en. Överskriften, perioderna som erbjuds och den som kortet börjar med ställs in under Innehåll → Utveckling.
