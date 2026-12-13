---
title: "Den visuella redigeraren"
description: "Redigerarens paneler och flikar, och hur varje del av kortet får sitt eget utseende."
---

Vad kortet visar och hur varje element i det ritas – färg, typsnitt, storlek, symbol, bakgrund – ställs in i den visuella redigeraren, ingen YAML och ingen card-mod behövs. Det är samma redigerare som korten [Annuals](https://github.com/somansch/annuals) och [TomTom](https://github.com/somansch/tomtom) har. Redigeraren skriver bara det som avviker från standardvärdet, så ett kort som helt har ställts in i gränssnittet förblir kort i YAML. Den är uppdelad i två paneler:

| Panel | Flik | Vad den innehåller |
|---|---|---|
| **Inställningar** | **Allmänt** | Korttitel, format, grupper eller portfölj, instrument, poster, ordning, vid klick och [kopplingen](../card/#kopplade-kort) till ett Detaljer-kort, dölj belopp, och vilka knappar för [liveredigering](../card/#liveredigering) kortet har. |
| | **Innehåll** | Vad en post visar, tabellens rader och kolumner, vad detaljerna och portföljen visar, diagrammets perioder och typ, och nyheterna. |
| | **Animering** | Automatiskt byte, effekt, varaktighet, sekunder per instrument, oändlig slinga. |
| **Layout** | **Allmänt** | Avståndet till ramen, korttiteln, kortets och panelernas bakgrund, vinst- och förlustfärgerna, kurslarmens symboler, och utseendet på knapparna för liveredigering. |
| | **Lista** / **Portfölj** / **Kurslarm** / **Tabell** / **Jämförelse** | Hur varje del av en post – eller av formatet – ser ut. |
| | **Popup** / **Detaljer** | Popupens egen bakgrund – en färg och en opacitet i stället för temats –, och hur varje del av detaljerna ser ut, inklusive diagrammets linjer. |

Redigeraren visar bara det som det valda formatet kan använda. Varje rad har ett **”i”** med en mening om vad den gör, och logotypernas källa anges där: *Logos by [Elbstream](https://elbstream.com)*.

Redigeraren på den här webbplatsens [startsida](../../#playground) är densamma.

## Gör det till ditt eget

Varje text på kortet – namn, kurser, förändringar, nyckeltalen, rubrikerna, axlarna – har sin egen färg, storlek, fet, kursiv, versaler, understrykning och sitt eget teckenavstånd. Diagrammets linjer, stödlinjer och volymstaplar, indikatorerna, avdelarna, innehavets ruta, larmsymbolerna, knapparna och bakgrunderna har sina egna färger, stilar och storlekar. Ett fält som lämnas tomt behåller kortets eget utseende, som följer ditt tema, ljust eller mörkt. Där ett tema ritar en egen ram inuti sina kort slutar kortets innehåll före den; **Avstånd till ramen** ställer in det avståndet för hand.

![Samma dashboard med egna färger, typsnitt, symboler och bakgrunder på varje kort](../../../assets/docs/market-ticker-card-customizing.jpg)
