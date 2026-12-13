---
title: "Formater og animasjoner"
description: "Kortets åtte formater, porteføljer som oppføringer, animasjonene, kursvarslene og sammenligningen."
---

| Format | Hva det viser |
|---|---|
| **Ticker** | Et løpende bånd av instrumenter: logo, navn, kurs og endring. |
| **Kompakt rad** | Ett instrument om gangen, med kurven for dagen, som går videre til det neste. |
| **Karusell** | Fliser side om side, så mange som får plass, som går videre. |
| **Detaljer** | [Detaljene](../card-details/) for ett instrument på selve kortet, med piler for å bla gjennom de andre. |
| **Portefølje** | Én [portefølje](../card-portfolio/): andelene, avkastningen ved siden av indeksen, og nyhetene. |
| **Tabell** | Instrumenter – eller hele porteføljer – som rader i en [tabell](../card-table/), med kolonnene du velger. |
| **Kursvarsler** | Hvert instrument med grensene, og hvor kursen står mellom dem. |
| **Sammenligning** | Hvert instrument som en linje: endringen i prosent over en periode. |

## Porteføljer som oppføringer

I tickeren, den kompakte raden og karusellen kan **Oppføringer** settes til **Porteføljer**: én oppføring per portefølje, med verdien i basisvalutaen i stedet for kursen, dagens endring, og – der formatet tegner en – kurven over avkastningen gjennom dagen. Et klikk på en portefølje åpner detaljene for den første posisjonen, og pilene i popupen fører så gjennom posisjonene i den porteføljen.

## Animasjoner

Den kompakte raden og karusellen går videre av seg selv, med en effekt du velger: **Skyv**, **Overtoning**, **Rull opp**, **Flippetavle** og **Zoom-toning** for raden, **Skyv**, **Jevn glidning**, **Fokus**, **Forskjøvet inntoning** og **Coverflow** for karusellen. **Varighet** setter hvor lang tid byttet tar, **Sekunder per instrument** hvor lenge hvert står, og **Endeløs sløyfe** setter det første rett etter det siste. Begge tar pause mens pekeren er over kortet.

![Den kompakte raden som går videre med hver av de fem effektene](/market_ticker_ultra/docs/market-ticker-card-animations-compact.gif)

![Karusellen som går videre med hver av de fem effektene](/market_ticker_ultra/docs/market-ticker-card-animations-carousel.gif)

## Kursvarsler

Hvert instrument på kortet på én linje: varselsymbolet, logoen og navnet, den nedre grensen, et spor med et merke der kursen står, og den øvre grensen. Symbolet har tre utseender – ikke noe varsel satt, et varsel satt, og et varsel utløst – og en grense som er nådd, får varselets farge. Instrumenter uten varsel står også på listen, så et varsel settes herfra med ett klikk på symbolet (bare for administratorer).

Hvordan varsler virker, og hvem som får beskjed, står på siden [Kursvarsler](../price-alerts/).

## Sammenligning

Hvert instrument på kortet som en linje: hvordan kursen har endret seg siden perioden begynte, i prosent – alle starter på null, så instrumenter med svært ulike kurser kan leses mot hverandre. Kortet tar en favorittliste like gjerne som en portefølje eller ditt eget utvalg under **Instrumenter**; hva som eies, spiller ingen rolle, og hver kurs teller i instrumentets egen valuta.

![En sammenligning av fire bilprodusenter over ett år: en linje for hver, periodene over dem, og tegnforklaringen med endringen til hver av dem – et klikk på en oppføring skjuler linjen](/market_ticker_ultra/docs/market-ticker-card-comparison.gif)

Over diagrammet står periodene og tegnforklaringen med hvert instruments endring over perioden. Et klikk på en oppføring i tegnforklaringen slår linjen av, et nytt klikk slår den på igjen, og skalaen følger linjene som er igjen – slik leser du noen få av mange. Hvert instrument tegnes i sin egen [farge](../instruments/#egen-logo-farge-og-tradingview-lenke), der det har en. Tittelen, periodene som tilbys, og den kortet starter med, stilles inn under Innhold → Avkastning.
