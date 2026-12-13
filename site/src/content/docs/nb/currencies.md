---
title: "Valutaer og avkastning"
description: "Basisvalutaen posisjonene summeres i, og hvordan avkastningen til en portefølje måles."
---

## Basisvaluta

Hver posisjon summeres i basisvalutaen fra [Innstillinger](../settings/). En posisjon i en annen valuta regnes om etter Den europeiske sentralbankens daglige referansekurs; porteføljens verdisensor sier hvilken dags kurser den brukte, og hvilke posisjoner som ikke kunne regnes om. Et instruments egne sensorer blir i dets egen valuta – med mindre det [vises i basisvalutaen](../instruments/#en-annen-notering-en-annen-valuta).

Når du endrer basisvalutaen, tømmes langtidsstatistikken for hver sensor som sto i den gamle – porteføljenes summer, spotmetaller, omregnede instrumenter – og den begynner på nytt. Noen minutter etter hver start og hver endring av innstillingene ser integrasjonen også etter om statistikken for en av sensorene fortsatt står i en annen enhet enn sensoren melder, og tømmer den: Home Assistant skriver ingenting til en slik serie.

## Avkastning

[Portefølje-formatet](../card-portfolio/) tegner porteføljens avkastning over en periode – fra én dag til hele perioden – ved siden av indeksen som er satt for gruppen. Det er en **tidsvektet avkastning**: et kjøp eller et salg midt i perioden teller ikke som gevinst eller tap, så linjen sammenligner hvordan beholdningen har gjort det, ikke hvor mye penger som er satt inn. Et instrument uten kursserie utelates og nevnes under diagrammet.
