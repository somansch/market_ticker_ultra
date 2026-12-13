---
title: "Köp och försäljningar"
description: "Lägga in köp och försäljningar, hur de räknas, och vad ett innehav visar."
---

Ange vad du äger när du [lägger till ett instrument](../instruments/), eller senare från dess meny: **Lägg till ett köp**, **Lägg till en försäljning**, **Ändra ett köp eller en försäljning** och **Ta bort köp och försäljningar**.

Både ett köp och en försäljning tar ett antal över noll, en kurs per styck och, om du vill, ett datum, avgifter och skatter. **Lägg till ett till efter detta** öppnar samma formulär igen, för flera på en gång.

- **En försäljning** lämnar innehavet till dess hittillsvarande snittkurs, och vad den inbringade över det snittet är den **realiserade vinsten**. En försäljning av mer än innehavet avvisas. Dess datum är i dag om du inte anger ett annat.
- **Datumet** avgör i vilken ordning köp och försäljningar räknas: en försäljning tar bara av det som köptes före den. Ett köp utan datum räknas först.
- **Ett köp i en bevakningslista** flyttar instrumentet till en portfölj – en du har, eller en ny som skapas på stället, den första eller en till. Dess sensorer förblir desamma.
- **Säljs allt** kommer frågan vad som händer sedan: behåll instrumentet i portföljen, flytta det till en bevakningslista eller ta bort det. Dess köp och försäljningar följer med i alla fall, och med dem vad det har tjänat.
- **Ändras en av dem** förblir den vad den var – ett köp förblir ett köp, en försäljning en försäljning. En ändring efter vilken en försäljning skulle ta ut mer än vad som fanns i innehavet den dagen avvisas, och det gör även borttagningen av ett köp som en senare försäljning bygger på. På [kortet](../card-details/) öppnar ett klick på ett köp eller en försäljning i detaljerna dess formulär direkt.

## Vad ett innehav visar

Ett instrument i en portfölj med något innehav får en sensor för **innehavets värde** och en för **vinst**, i instrumentets valuta – se [Entiteter](../entities/). Portföljen summerar sina innehav i basvalutan ([Valutor och utveckling](../currencies/)).

På kortet visar detaljerna innehavet med dess köp och försäljningar ett i taget:

![Mitt innehav för Apple: 10 st, deras värde och vinsten, en rad med snittkursen, förändringen under en vecka, vad som realiserats och avgifterna, och därunder en försäljning och två köp med dag, antal, kurs och belopp](../../../assets/docs/market-ticker-card-purchase-sale-detail.jpg)
