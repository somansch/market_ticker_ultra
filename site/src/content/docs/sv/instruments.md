---
title: "Instrument"
description: "Lägga till ett instrument, dess meny, en annan notering eller valuta, och egen logotyp, färg och TradingView-länk."
---

## Lägga till ett instrument

Klicka på **Lägg till instrument** på gruppen det hör hemma i.

1. **Hitta ett instrument** – sök på namn, symbol eller ISIN: *Apple*, *AAPL*, *US0378331005*, *S&P 500*, *EUR/USD*, *BTC*, *guld*. Alla källor som är påslagna tillfrågas samtidigt.
2. **Välj notering** – samma instrument är ofta noterat på flera börser och hos flera källor, i olika valutor. Varje rad slutar med den senaste kursen där och var den kommer ifrån; ett datum efter en kurs betyder att den inte är från i dag. **Räkna om till** din basvaluta visar en notering i en annan valuta i din – se [En annan notering, en annan valuta](#en-annan-notering-en-annan-valuta).
3. **Ditt innehav** – antalet, köpkursen per styck och, om du vill, datum, avgifter och skatter. Lämna allt tomt för att bara bevaka instrumentet.

## Ändra ett instrument

Varje instrument har sin egen meny: **Inställningar → Enheter och tjänster → Market Ticker Ultra**, de tre punkterna på instrumentet, **Konfigurera om** – eller pennan på [kortet](../card/#liveredigering). Menyns rubrik sammanfattar innehavet:

![Menyn för Apple: Byt namn, Byt notering, Flytta till en annan grupp, Lägg till ett köp, Lägg till en försäljning, Ändra ett köp eller en försäljning, Ta bort köp och försäljningar, Kurslarm, Färg, Valuta, Egen logotyp och TradingView-länk, under en rad med de inlagda köpen, innehavets antal, snittkursen och vad som realiserats](../../../assets/docs/market-ticker-card-live-edit.jpg)

| Post | Vad den gör |
|---|---|
| ✏️ **Byt namn** | Namnet som dess enhet och sensorer har. |
| 🏛️ **Byt notering** | En annan börs eller källa för samma instrument – se [nedan](#en-annan-notering-en-annan-valuta). |
| 📂 **Flytta till en annan grupp** | Till en annan portfölj eller bevakningslista. Dess sensorer förblir desamma. |
| ➕ **Lägg till ett köp** | Ett köp till – se [Köp och försäljningar](../positions/). |
| ➖ **Lägg till en försäljning** | En försäljning. Erbjuds så länge det finns ett innehav. |
| ✏️ **Ändra ett köp eller en försäljning** | Välj en av dem och rätta dess antal, kurs, datum, avgifter eller skatter – eller ta bort den. |
| 🗑️ **Ta bort köp och försäljningar** | Markera det som ska bort. Tas alla bort blir instrumentet bara bevakat. |
| 🔔 **Kurslarm** | En nedre och en övre gräns – se [Kurslarm](../price-alerts/). |
| 💱 **Valuta** | Visas i basvalutan, eller i den som dess börs noterar i – se [nedan](#en-annan-notering-en-annan-valuta). |
| 🎨 **Färg**, 🖼️ **Egen logotyp**, 📈 **TradingView-länk** | Se [nedan](#egen-logotyp-färg-och-tradingview-länk). |

## En annan notering, en annan valuta

En aktie är ofta noterad på flera börser, och inte alla handlar den särskilt mycket: en notering med en handfull kurser om dagen ger ett diagram av några raka streck. Två poster i menyn finns för det.

- **Byt notering** söker efter instrumentet igen – via dess ISIN där det är känt, annars på dess namn – och låter dig välja en annan börs eller källa i samma lista som när det lades till. Namn, köp och försäljningar, larm, färg, logotyp och sensorer finns kvar; TradingView-länken följer den nya noteringen.
- **Valuta** har en enda brytare, **Räkna om till** din basvaluta. Påslagen visas ett instrument som noteras i en annan valuta i din: dess kurs, föregående stängning, dagens och 52 veckors intervall, börsvärde och vinst/aktie enligt Europeiska centralbankens referenskurs för dagen, och varje punkt i diagrammet enligt kursen för sin egen dag. Samma brytare står under listan med noteringar, så en notering i en annan valuta kan väljas och räknas om i ett steg.

Bra att veta om ett omräknat instrument:

- Det är **inte kursen det handlas till** i din valuta. ECB fastställer en kurs per arbetsdag; mellan två fastställanden rör sig värdet bara med aktien.
- Dess **förändring innehåller valutans**: en aktie som stiger 1 % medan dess valuta tappar 1 % står still.
- Kursen kommer från ECB:s referenskurser mot euron, så en valuta räknas om till en annan via euron. En valuta som ECB inte publicerar någon kurs för kan inte räknas om, och dialogrutan säger det.
- **Köp, försäljningar och kurslarm räknas inte om.** Deras belopp gäller från och med då som den valuta instrumentet visas i – ange dem så som de står i din mäklares avräkning.
- Där ett instruments valuta ändras – genom brytaren eller genom en notering i en annan valuta – rensas **långtidsstatistiken** för dess sensorer för kurs, innehavets värde och vinst och börjar om: Home Assistant fortsätter inte en serie vars enhet har ändrats.

## Egen logotyp, färg och TradingView-länk

- **Färg** – färgen som instrumentet ritas i där kortet visar en portföljs andelar: i ringen, på andelsstapeln och på en panel. Välj en av Home Assistants färger eller skriv ett värde som `#009999`. Lämnas fältet tomt väljer kortet en.
- **Egen logotyp** – en egen bild, för ett instrument som saknar logotyp eller i stället för den det har: PNG, JPG, WebP, GIF eller SVG, upp till 1 MB, en kvadratisk passar bäst. Den sparas i din konfigurationsmapp, under `market_ticker_ultra/logos`, och visas även när logotyperna är avstängda. Bara den som är inloggad i Home Assistant kan hämta den: kortet får en adress som Home Assistant har signerat för en dag, och får en ny i god tid – så en dashboard som står öppen i veckor behåller sina bilder.
- **TradingView-länk** – kortet länkar ett instruments detaljer till dess sida på TradingView. Symbolen för det tas fram ur vad källan kallar instrumentet; formuläret visar den som används och tar din egen så som TradingView skriver den – börsen, ett kolon, tickern, till exempel `NASDAQ:AAPL`. Där ingen kan tas fram visar kortet ingen länk hellre än en till fel sida.
