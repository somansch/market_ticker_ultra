---
title: "Instrumenten"
description: "Een instrument toevoegen, zijn menu, een andere notering of valuta, en zijn eigen logo, kleur en TradingView-link."
---

## Een instrument toevoegen

Klik op **Instrument toevoegen** bij de groep waarin het thuishoort.

1. **Een instrument zoeken** - zoek op naam, op symbool of op ISIN: *Apple*, *AAPL*, *US0378331005*, *S&P 500*, *EUR/USD*, *BTC*, *goud*. Elke ingeschakelde bron wordt tegelijk geraadpleegd.
2. **Kies de notering** - hetzelfde instrument is vaak op meerdere beurzen en bronnen genoteerd, in verschillende valuta's. Elke regel eindigt met de laatste koers daar en waar die vandaan komt; een datum achter een koers betekent dat die niet van vandaag is. **Omrekenen naar** je basisvaluta toont een notering in een andere valuta in de jouwe - zie [Een andere notering, een andere valuta](#een-andere-notering-een-andere-valuta).
3. **Je positie** - het aantal, de aankoopprijs per stuk en, optioneel, de datum, kosten en belastingen. Laat alles leeg om het instrument alleen te volgen.

## Een instrument wijzigen

Elk instrument heeft zijn eigen menu: **Instellingen → Apparaten en diensten → Market Ticker Ultra**, de drie puntjes bij het instrument, **Herconfigureer** - of het potlood op de [kaart](../card/#live-bewerken). De kop van het menu vat samen wat in bezit is:

![Het menu van Apple: Hernoemen, Notering wijzigen, Naar een andere groep verplaatsen, Aankoop toevoegen, Verkoop toevoegen, Aankoop of verkoop wijzigen, Aankopen en verkopen verwijderen, Koersalarmen, Kleur, Valuta, Eigen logo en TradingView-link, onder een regel met de ingevoerde aankopen, het aantal in bezit, de gemiddelde prijs en wat gerealiseerd is](../../../assets/docs/market-ticker-card-live-edit.jpg)

| Item | Wat het doet |
|---|---|
| ✏️ **Hernoemen** | De naam die het apparaat en de sensoren dragen. |
| 🏛️ **Notering wijzigen** | Een andere beurs of bron voor hetzelfde instrument - zie [hieronder](#een-andere-notering-een-andere-valuta). |
| 📂 **Naar een andere groep verplaatsen** | Naar een andere portefeuille of watchlist. De sensoren blijven hetzelfde. |
| ➕ **Aankoop toevoegen** | Nog een aankoop - zie [Aankopen en verkopen](../positions/). |
| ➖ **Verkoop toevoegen** | Een verkoop. Aangeboden zolang er iets in bezit is. |
| ✏️ **Aankoop of verkoop wijzigen** | Kies er een en corrigeer het aantal, de prijs, de datum, de kosten of de belastingen - of haal hem weg. |
| 🗑️ **Aankopen en verkopen verwijderen** | Vink aan wat weg moet. Als je ze allemaal verwijdert, blijft een instrument over dat alleen gevolgd wordt. |
| 🔔 **Koersalarmen** | Een ondergrens en een bovengrens - zie [Koersalarmen](../price-alerts/). |
| 💱 **Valuta** | Getoond in de basisvaluta, of in de valuta waarin zijn beurs noteert - zie [hieronder](#een-andere-notering-een-andere-valuta). |
| 🎨 **Kleur**, 🖼️ **Eigen logo**, 📈 **TradingView-link** | Zie [hieronder](#eigen-logo-kleur-en-tradingview-link). |

## Een andere notering, een andere valuta

Een aandeel is vaak op meerdere beurzen genoteerd, en niet op elk daarvan wordt het veel verhandeld: een notering met een handvol koersen per dag geeft een grafiek van een paar rechte strepen. Twee items van het menu zijn daarvoor bedoeld.

- **Notering wijzigen** zoekt het instrument opnieuw - op ISIN waar die bekend is, anders op naam - en laat je een andere beurs of bron kiezen uit dezelfde lijst als bij het toevoegen. Naam, aankopen en verkopen, alarmen, kleur, logo en sensoren blijven; de TradingView-link volgt de nieuwe notering.
- **Valuta** heeft één schakelaar, **Omrekenen naar** je basisvaluta. Ingeschakeld wordt een instrument dat in een andere valuta noteert in de jouwe getoond: de koers, het vorige slot, het bereik van de dag en van 52 weken, de marktkapitalisatie en de WPA tegen de referentiekoers van de Europese Centrale Bank van die dag, en elk punt van de grafiek tegen de koers van zijn eigen dag. Dezelfde schakelaar staat onder de lijst met noteringen, zodat je een notering in een andere valuta in één stap kunt kiezen en omrekenen.

Wat je moet weten over een omgerekend instrument:

- Het is **niet de koers waartegen het** in jouw valuta **wordt verhandeld**. De ECB stelt één koers per werkdag vast; tussen twee vaststellingen beweegt het getal alleen met het aandeel mee.
- De **verandering bevat die van de valuta**: een aandeel dat 1 % wint terwijl zijn valuta 1 % verliest, staat stil.
- De koers komt uit de euro-referentiekoersen van de ECB, dus de ene valuta wordt via de euro in de andere omgerekend. Een valuta waarvoor de ECB geen koers publiceert, kan niet worden omgerekend, en het dialoogvenster zegt dat.
- **Aankopen, verkopen en koersalarmen worden niet omgerekend.** Hun bedragen gelden vanaf dan als de valuta waarin het instrument wordt getoond - voer ze in zoals ze op het afschrift van je broker staan.
- Waar de valuta van een instrument verandert - door de schakelaar of door een notering in een andere valuta - worden de **langetermijnstatistieken** van de sensoren voor koers, positiewaarde en winst gewist en beginnen ze opnieuw: Home Assistant zet een reeks waarvan de eenheid is veranderd niet voort.

## Eigen logo, kleur en TradingView-link

- **Kleur** - de kleur waarin het instrument getekend wordt waar de kaart de wegingen van een portefeuille toont: in de ring, op de wegingsbalk en op een tegel. Kies een van de kleuren van Home Assistant, of typ een waarde zoals `#009999`. Bij leeg kiest de kaart er zelf een.
- **Eigen logo** - een eigen afbeelding, voor een instrument zonder logo of in plaats van het logo dat het heeft: PNG, JPG, WebP, GIF of SVG, tot 1 MB, een vierkante afbeelding past het best. Die wordt in je configuratiemap bewaard, onder `market_ticker_ultra/logos`, en ook getoond als de logo's zijn uitgeschakeld. Alleen wie bij Home Assistant is aangemeld, kan haar ophalen: de kaart krijgt een adres dat Home Assistant voor een dag heeft ondertekend, en krijgt ruim op tijd een nieuw - zo behoudt een dashboard dat wekenlang open blijft staan zijn afbeeldingen.
- **TradingView-link** - de kaart linkt de details van een instrument naar de bijbehorende pagina op TradingView. Het symbool daarvoor wordt afgeleid uit hoe de bron het instrument noemt; het formulier toont het symbool dat gebruikt wordt, en neemt je eigen aan zoals TradingView het schrijft - de beurs, een dubbele punt, de ticker, zoals `NASDAQ:AAPL`. Waar niets kan worden afgeleid, toont de kaart geen link in plaats van een link naar een verkeerde pagina.
