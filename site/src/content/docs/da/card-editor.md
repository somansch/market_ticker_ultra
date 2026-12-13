---
title: "Den visuelle editor"
description: "Editorens paneler og faner, og hvordan hver del af kortet får sit eget udseende."
---

Hvad kortet viser, og hvordan hvert element på det tegnes - farve, skrift, størrelse, symbol, baggrund - indstilles i den visuelle editor, ingen YAML og ingen card-mod nødvendig. Det er den editor, kortene [Annuals](https://github.com/somansch/annuals) og [TomTom](https://github.com/somansch/tomtom) har. Editoren skriver kun det, der afviger fra standarden, så et kort, der er konfigureret helt i brugerfladen, forbliver kort i YAML. Den er delt i to paneler:

| Panel | Fane | Hvad den indeholder |
|---|---|---|
| **Indstillinger** | **Generelt** | Korttitel, format, grupper eller portefølje, instrumenter, poster, rækkefølge, ved klik og [koblingen](../card/#koblede-kort) til et Detaljer-kort, skjul beløb, og hvilke knapper til [liveredigering](../card/#liveredigering) kortet har. |
| | **Indhold** | Hvad en post viser, tabellens rækker og kolonner, hvad detaljerne og porteføljen viser, grafens perioder og type, og nyhederne. |
| | **Animation** | Automatisk skift, effekt, varighed, sekunder pr. instrument, uendelig løkke. |
| **Layout** | **Generelt** | Afstanden til rammen, korttitlen, kortets og flisernes baggrund, gevinst- og tabsfarverne, kursalarmernes symboler og udseendet af knapperne til liveredigering. |
| | **Liste** / **Portefølje** / **Kursalarmer** / **Tabel** / **Sammenligning** | Hvordan hver del af en post - eller af formatet - ser ud. |
| | **Pop-up** / **Detaljer** | Pop-up'ens egen baggrund - en farve og en dækkevne i stedet for temaets -, og hvordan hver del af detaljerne ser ud, grafens linjer medregnet. |

Editoren viser kun det, det valgte format kan bruge. Hver række har et **"i"** med en sætning om, hvad den gør, og logoerne krediteres der: *Logos by [Elbstream](https://elbstream.com)*.

Editoren på denne hjemmesides [startside](../../#playground) er den samme.

## Gør det til dit eget

Hvert stykke tekst på kortet - navne, kurser, ændringer, tallene, nyhederne, akserne - har sin egen farve, størrelse, fed, kursiv, versaler, understregning og tegnafstand. Grafens linjer, gitter og volumensøjler, indikatorerne, skillelinjerne, positionens boks, alarmsymbolerne, knapperne og baggrundene har deres egne farver, stile og størrelser. Et felt, der står tomt, beholder kortets eget udseende, som følger dit tema, lyst eller mørkt. Hvor et tema tegner sin egen ramme inde i sine kort, slutter kortets indhold før den; **Afstand til rammen** sætter den afstand manuelt.

![Det samme betjeningspanel med sine egne farver, skrifter, symboler og baggrunde på hvert kort](../../../assets/docs/market-ticker-card-customizing.jpg)
