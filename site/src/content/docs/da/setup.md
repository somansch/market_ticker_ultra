---
title: "Opsætning"
description: "Den første opsætning med de fælles indstillinger, og grupperne: porteføljer og watchlists."
---

## Første opsætning

Første gang du går til **Indstillinger → Enheder & tjenester → Tilføj integration → "Market Ticker Ultra"**, spørger den om de indstillinger, alle grupper deler:

| Indstilling | Hvad den gør |
|---|---|
| **Opdateringsinterval** | Hvor ofte kurserne hentes, mens et marked er åbent - 5 minutter, medmindre du siger andet, 1 til 120. Mens alle markeder er lukkede, hentes de højst hvert 30. minut. |
| **Basisvaluta** | Den valuta, alle positioner lægges sammen i, som kode på tre bogstaver - USD, EUR, CHF. |
| **Logoer** | Hvert instrument med sit logo på kortet. Slået fra viser kortet forbogstaver - og dine [egne logoer](../instruments/#eget-logo-farve-og-tradingview-link). |
| **Kilder** | Hvor kurser må komme fra - se [Datakilder](../data-sources/). Der skal være mindst én. |

Det opretter posten **"⚙ Indstillinger"** sammen med en første portefølje og en første watchlist. Alt her kan ændres senere, under [Indstillinger](../settings/).

## Grupper: porteføljer og watchlists

Hvert instrument hører til en gruppe, og en gruppe er en af to slags:

- En **portefølje** lægger beholdningen sammen. Dens instrumenter får positionssensorer, og porteføljen får sin egen værdi og gevinst.
- En **watchlist** bliver kun fulgt. Køb, der indtastes på et instrument i en watchlist, gemmes sammen med det, men de indgår ikke i nogen sum.

Tilføj endnu en gruppe med **Tilføj gruppe** på integrationens side - et navn, typen og for en portefølje **Sammenligningsindeks**: det indeks, dens [udvikling](../currencies/#udvikling) vises ved siden af på kortet. Vælg et på listen, eller skriv et vilkårligt symbol fra Yahoo Finance, f.eks. `^GSPC` for S&P 500 eller `^IXIC` for Nasdaq Composite. **Konfigurér** på gruppen ændrer alle tre senere; gøres en portefølje til en watchlist, forsvinder dens summer igen.

Næste: [tilføj dine instrumenter](../instruments/).
