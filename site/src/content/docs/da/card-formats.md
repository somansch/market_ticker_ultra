---
title: "Formater og animationer"
description: "Kortets otte formater, porteføljer som poster, animationerne, kursalarmerne og sammenligningen."
---

| Format | Hvad det viser |
|---|---|
| **Ticker** | Et løbende bånd af instrumenter: logo, navn, kurs og ændring. |
| **Kompakt række** | Ét instrument ad gangen, med dagens kurve, der går videre til det næste. |
| **Karrusel** | Fliser side om side, så mange der er plads til, der går videre. |
| **Detaljer** | Ét instruments [detaljer](../card-details/) på selve kortet, med pile til at bladre gennem de andre. |
| **Portefølje** | Én [portefølje](../card-portfolio/): dens andele, dens udvikling ved siden af dens indeks, og dens nyheder. |
| **Tabel** | Instrumenter - eller hele porteføljer - som rækker i en [tabel](../card-table/), med de kolonner, du vælger. |
| **Kursalarmer** | Hvert instrument med dets grænser, og hvor kursen står mellem dem. |
| **Sammenligning** | Hvert instrument som en linje: dets ændring i procent over en periode. |

## Porteføljer som poster

I tickeren, den kompakte række og karrusellen kan **Poster** sættes til **Porteføljer**: én post pr. portefølje, med dens værdi i basisvalutaen på kursens plads, dagens ændring og - hvor formatet tegner en - kurven over dens udvikling i løbet af dagen. Et klik på en portefølje åbner detaljerne for dens første position, og pop-up'ens pile fører derefter gennem den porteføljes positioner.

## Animationer

Den kompakte række og karrusellen går videre af sig selv, med en effekt efter eget valg: **Glid**, **Overtoning**, **Rul op**, **Vippetavle** og **Zoom-overtoning** til rækken, **Glid**, **Løbende glid**, **Fokus**, **Forskudt indtoning** og **Coverflow** til karrusellen. **Varighed** sætter, hvor lang tid skiftet tager, **Sekunder pr. instrument**, hvor længe hvert enkelt står, og **Uendelig løkke** sætter det første lige efter det sidste. Begge holder pause, mens musen er over kortet.

![Den kompakte række, der går videre med hver af sine fem effekter](/market_ticker_ultra/docs/market-ticker-card-animations-compact.gif)

![Karrusellen, der går videre med hver af sine fem effekter](/market_ticker_ultra/docs/market-ticker-card-animations-carousel.gif)

## Kursalarmer

Hvert af kortets instrumenter på en linje: alarmsymbolet, dets logo og navn, den nedre grænse, en skinne med en markør, hvor kursen står, og den øvre grænse. Symbolet har tre udseender - ingen alarm sat, en alarm sat og en alarm udløst - og en grænse, der er nået, får alarmens farve. Instrumenter uden alarm står også på listen, så en alarm sættes herfra med ét klik på symbolet (kun administratorer).

Hvordan alarmer virker, og hvem der får besked, står på siden [Kursalarmer](../price-alerts/).

## Sammenligning

Hvert af kortets instrumenter som en linje: hvordan dets kurs har ændret sig, siden perioden begyndte, i procent - alle begynder ved nul, så instrumenter med meget forskellige kurser kan læses mod hinanden. Kortet tager en watchlist såvel som en portefølje eller dit eget valg under **Instrumenter**; beholdningen spiller ingen rolle, og hver kurs tæller i sit instruments egen valuta.

![En sammenligning af fire bilproducenter over et år: en linje for hver, perioderne over dem og signaturforklaringen med hver enkelts ændring - et klik på en post skjuler dens linje](/market_ticker_ultra/docs/market-ticker-card-comparison.gif)

Over grafen står perioderne og signaturforklaringen med hvert instruments ændring over perioden. Et klik på en post i signaturforklaringen slår dens linje fra, et andet slår den til igen, og skalaen følger de linjer, der er tilbage - måden at læse nogle få af mange på. Hvert instrument tegnes i sin egen [farve](../instruments/#eget-logo-farve-og-tradingview-link), hvor det har en. Overskriften, de perioder, der tilbydes, og den, kortet begynder med, indstilles under Indhold → Udvikling.
