---
title: "Porteføljen"
description: "Formatet Portefølje: andele som en ring, en bjælke eller fliser, og udviklingen ved siden af et indeks."
---

Formatet Portefølje viser én portefølje - dens sum i basisvalutaen, hver positions andel og værdi, dens [udvikling](../currencies/#udvikling) ved siden af dens indeks, og dens [nyheder](../news/). **Visualisering** afgør, hvordan andelene tegnes:

- **Ring** - hver positions andel i dens [farve](../instruments/#eget-logo-farve-og-tradingview-link), summen i midten.
- **Andelsbjælke** - de samme andele som én bjælke.
- **Fliser** - hver position som en flise i dens andels størrelse, i dens farve, med dens værdi.
- **Ingen** - kun en liste. Med **Skifteknap** slået til skifter en knap på kortet den mellem **Fordeling** (andel og værdi) og **Gevinst** (i procent og som beløb, med en bjælke).

Et klik på en del af ringen, bjælken eller en flise åbner den positions detaljer.

![Formatet Portefølje på fire måder: ringen, andelsbjælken, fliser og listen uden visualisering, én gang med fordelingen og én gang med gevinsterne](../../../assets/docs/market-ticker-card-portfolio.jpg)

## Udvikling

Under andelene står **udviklingen**: porteføljens afkast over den valgte periode som en linje, indekset for dens gruppe som en anden. **Linjer** (Indhold → Udvikling) kan sættes til **Enkelte positioner**: en linje for hver position i stedet for porteføljens, i den farve, dens andel har ovenfor, med hver positions afkast i signaturforklaringen. Hver måles, som porteføljen bliver det - tidsvægtet, så et køb eller et salg ikke er en gevinst - og en position, der er købt inden for perioden, begynder, hvor den blev købt.

![En porteføljes udvikling over et år med en linje for hver af dens fem positioner, hver i sin egen farve og med sit afkast i signaturforklaringen](../../../assets/docs/market-ticker-card-portfolio-performance.jpg)

**Diagrammet viser** kan sættes til **Gevinst i valuta**: diagrammet, dets skala og forklaringen angiver så i stedet for afkastet, hvad der er vundet i porteføljens valuta – værdiens ændring uden det, der er købt eller solgt i perioden. Indekset tegnes kun sammen med afkastet.

![En porteføljes udvikling over et år som gevinst i valuta, med en linje og et beløb for hver af dens fem positioner](../../../assets/docs/market-ticker-card-portfolio-gain.jpg)

**Andet tal** sætter i forklaringen det andet tal i parentes efter hvert tal: gevinsten efter afkastet eller afkastet efter gevinsten. De to behøver ikke at følges ad: afkastet er tidsvægtet, gevinsten afhænger af, hvor mange penge der lå i porteføljen på det tidspunkt.

![En porteføljes udvikling ved siden af dens indeks, med gevinsten i valuta i parentes efter porteføljens afkast](../../../assets/docs/market-ticker-card-portfolio-second-figure.jpg)

Et klik på en post i signaturforklaringen slår dens linje fra, et andet slår den til igen - porteføljen, indekset eller en enkelt position. Skalaen følger de linjer, der er tilbage. Valget gælder, så længe siden er åben.
