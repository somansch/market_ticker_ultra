---
title: "Kortet"
description: "Lägga till kortet, välja vad det visar, vad ett klick gör, dess storlek, kopplade kort och liveredigering."
---

Market Ticker Ultra har med sig ett eget kort (`custom:market-ticker-ultra-card`). Det finns inget separat frontendpaket att installera: kortet levereras med integrationen och registrerar sig självt, inklusive posten under **Inställningar → Kontrollpaneler → Resurser**. Efter en uppdatering av integrationen tar varje öppen dashboard det nya kortet av sig själv när Home Assistant har startat om – webbläsaren behöver inte laddas om.

Lägg till det på vanligt sätt – sök efter ”Market Ticker Ultra” i kortväljaren – eller **via en entitet**: väljer du ett instruments sensor erbjuds kortet som dess detaljer, som en kompakt rad eller som dess kurslarm; väljer du en av summorna erbjuds tickern, portföljen eller alla kurslarm.

Du kan prova kortet, med dess redigerare, på den här webbplatsens [startsida](../../#playground).

## Vad det visar

Kortet har åtta [format](../card-formats/): Ticker, Kompakt rad, Karusell, Detaljer, Portfölj, Tabell, Kurslarm och Jämförelse.

Vilka instrument ett kort visar väljs med **Grupper** – en, flera eller alla – eller ett i taget under **Instrument**, i din egen ordning. **Ordning** sorterar dem som i listan, efter namn eller efter dagens förändring; en tabell börjar sorterad efter namn, alla andra format som i listan.

## Vid klick

Ett klick på ett instrument öppnar dess [detaljer i en popup](../card-details/). Med **Vid klick** kan det i stället öppna instrumentets sida på TradingView, visa det i ett Detaljer-kort bredvid ([Kopplade kort](#kopplade-kort)) eller **Navigera** till en dashboard eller en vy som du väljer.

## Kortstorlek

I en vy av typen **sektioner** tar kortet den bredd och höjd det får på sin flik **Layout**. Vad en post visar – logotyp, symbol, namn, kurs, förändring, kurva – slås på och av under **Vad en post visar** (Inställningar → Innehåll), så ett smalt kort kan byta namnet mot symbolen, eller avstå från kurvan, och ändå vara lätt att läsa:

![Kort med olika bredd sida vid sida: rader med och utan logotyp, namn eller kurva, en smal ticker och karuseller i olika storlekar](/market_ticker_ultra/docs/market-ticker-card-mixed-sizing.gif)

## Kopplade kort

En lista till vänster, detaljerna för det som klickas på till höger: ett kort i vilket format som helst med poster att klicka på – tabellen, tickern, den kompakta raden, karusellen, portföljen, kurslarmen – kan lämna sitt instrument till ett kort i formatet Detaljer i stället för att öppna popupen.

1. I listans kort ställer du in **Vid klick** på **Visa i Detaljer-kort** och ger det en **Koppling**: ett valfritt namn, till exempel `watchlist`.
2. I Detaljer-kortet anger du samma namn under **Koppling**.

![En tabell med en bevakningslista till vänster och ett Detaljer-kort till höger: varje klick på en rad markerar den och visar det instrumentets diagram, nyckeltal och nyheter i Detaljer-kortet](/market_ticker_ultra/docs/market-ticker-card-link-cards.gif)

Instrumentet som visas är markerat i listan, och markeringen följer med när Detaljer-kortet bläddras med sina pilar eller sin lista. Kort med olika namn är olika par: en bevakningslista med sitt Detaljer-kort och, under den, en portfölj med ett annat, vart och ett under sitt eget namn. Flera Detaljer-kort får ha samma namn, och det får flera listor också.

Detaljer-kortet visar ett instrument som är ett av dess egna – ge det samma **Grupper** eller **Instrument** som listan. Det som valts gäller så länge sidan är öppen; efter en omladdning börjar Detaljer-kortet med instrumentet som är inställt i dess redigerare.

## Liveredigering

För administratörer har kortet tre knappar: ett **+** för att lägga till ett instrument, en **penna** för att ändra ett – hela dess [meny](../instruments/#ändra-ett-instrument), från köp till larm – och en **papperskorg** för att ta bort ett efter en bekräftelse. De visas medan pekaren är över ett instrument, och står uppe till höger i detaljerna. Var och en kan stängas av och har sin egen symbol, färg och storlek.

![En kompakt rad med Apple: pennan öppnar instrumentets meny, ett klick öppnar detaljpopupen, pekaren över diagrammet visar värdena den dagen, och ögonen döljer indikatorer i diagrammet](/market_ticker_ultra/docs/market-ticker-card-actions.gif)
