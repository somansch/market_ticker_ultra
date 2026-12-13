---
title: "Konfiguration"
description: "Den första konfigurationen med de gemensamma inställningarna, och grupperna: portföljer och bevakningslistor."
---

## Första konfigurationen

Första gången du går till **Inställningar → Enheter och tjänster → Lägg till integration → ”Market Ticker Ultra”** frågar den efter inställningarna som alla grupper delar:

| Inställning | Vad den gör |
|---|---|
| **Uppdateringsintervall** | Hur ofta kurserna hämtas medan en marknad är öppen – 5 minuter om du inte anger något annat, 1 till 120. När alla marknader är stängda hämtas de högst var 30:e minut. |
| **Basvaluta** | Valutan som alla innehav summeras i, som en kod med tre bokstäver – USD, EUR, CHF. |
| **Logotyper** | Varje instrument med sin logotyp på kortet. Avstängt visar kortet initialer – och dina [egna logotyper](../instruments/#egen-logotyp-färg-och-tradingview-länk). |
| **Källor** | Varifrån kurser får komma – se [Datakällor](../data-sources/). Minst en behövs. |

Det skapar posten **”⚙ Inställningar”**, tillsammans med en första portfölj och en första bevakningslista. Allt här kan ändras senare, under [Inställningar](../settings/).

## Grupper: portföljer och bevakningslistor

Varje instrument tillhör en grupp, och en grupp är av en av två typer:

- En **portfölj** summerar innehaven. Dess instrument får innehavssensorer, och portföljen får ett eget värde och en egen vinst.
- En **bevakningslista** bevakas bara. Köp som läggs in på ett instrument i en bevakningslista sparas hos det, men de räknas inte in i någon summa.

Lägg till en grupp till med **Lägg till grupp** på integrationens sida – ett namn, typen och för en portfölj dess **Jämförelseindex**: indexet som dess [utveckling](../currencies/#utveckling) visas bredvid på kortet. Välj ett i listan eller skriv valfri symbol från Yahoo Finance, till exempel `^GSPC` för S&P 500 eller `^IXIC` för Nasdaq Composite. **Konfigurera** på gruppen ändrar alla tre senare; görs en portfölj om till en bevakningslista försvinner dess summor igen.

Härnäst: [lägg till dina instrument](../instruments/).
