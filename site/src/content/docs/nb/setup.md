---
title: "Oppsett"
description: "Det første oppsettet med de felles innstillingene, og gruppene: porteføljer og favorittlister."
---

## Første oppsett

Første gang du går til **Innstillinger → Enheter og tjenester → Legg til integrasjon → «Market Ticker Ultra»**, spør den etter innstillingene alle grupper deler:

| Innstilling | Hva den gjør |
|---|---|
| **Oppdateringsintervall** | Hvor ofte kursene hentes mens et marked er åpent – 5 minutter om du ikke sier noe annet, 1 til 120. Mens alle markeder er stengt, hentes de høyst hvert 30. minutt. |
| **Basisvaluta** | Valutaen alle posisjoner summeres i, som en kode på tre bokstaver – USD, EUR, CHF. |
| **Logoer** | Hvert instrument med logoen på kortet. Slått av viser kortet initialer – og dine [egne logoer](../instruments/#egen-logo-farge-og-tradingview-lenke). |
| **Kilder** | Hvor kursene kan komme fra – se [Datakilder](../data-sources/). Minst én trengs. |

Det oppretter oppføringen **«⚙ Innstillinger»**, sammen med en første portefølje og en første favorittliste. Alt her kan endres senere, under [Innstillinger](../settings/).

## Grupper: porteføljer og favorittlister

Hvert instrument hører til en gruppe, og en gruppe er én av to typer:

- En **portefølje** summerer det som eies. Instrumentene i den får posisjonssensorer, og porteføljen får en egen verdi og en egen gevinst.
- En **favorittliste** blir bare fulgt. Kjøp som legges inn på et instrument i en favorittliste, beholdes hos det, men de teller ikke i noen sum.

Legg til en gruppe til med **Legg til gruppe** på integrasjonens side – et navn, typen, og for en portefølje **Indeks å sammenligne med**: indeksen [avkastningen](../currencies/#avkastning) vises ved siden av på kortet. Velg én fra listen, eller skriv inn et hvilket som helst symbol fra Yahoo Finance, som `^GSPC` for S&P 500 eller `^IXIC` for Nasdaq Composite. **Konfigurer** på gruppen endrer alle tre senere; gjøres en portefølje om til en favorittliste, forsvinner summene igjen.

Neste: [legg til instrumentene dine](../instruments/).
