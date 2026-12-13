---
title: "Valutaer og udvikling"
description: "Basisvalutaen, positionerne lægges sammen i, og hvordan en porteføljes udvikling måles."
---

## Basisvaluta

Hver position lægges sammen i basisvalutaen fra [Indstillinger](../settings/). En position i en anden valuta omregnes til ECB's daglige referencekurs; porteføljens værdisensor siger, hvilken dags kurser den brugte, og hvilke positioner der ikke kunne omregnes. Et instruments egne sensorer bliver i dets egen valuta - medmindre det [vises i basisvalutaen](../instruments/#en-anden-notering-en-anden-valuta).

Når du skifter basisvaluta, ryddes langtidsstatistikken for hver sensor, der var i den gamle - porteføljernes summer, spotmetaller, omregnede instrumenter - og begynder forfra. Nogle minutter efter hver start og hver ændring af indstillingerne ser integrationen også efter, om statistikken for en af dens sensorer stadig er i en anden enhed, end sensoren melder, og rydder den: Home Assistant skriver intet til sådan en serie.

## Udvikling

[Formatet Portefølje](../card-portfolio/) tegner porteføljens afkast over en periode - fra én dag til hele perioden - ved siden af det indeks, der er valgt for dens gruppe. Det er et **tidsvægtet afkast**: et køb eller et salg midt i perioden tæller ikke som gevinst eller tab, så linjen sammenligner, hvordan beholdningen klarede sig, ikke hvor mange penge der blev sat ind. Et instrument uden kursserie udelades og nævnes under grafen.
