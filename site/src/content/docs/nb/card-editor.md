---
title: "Den visuelle editoren"
description: "Editorens paneler og faner, og hvordan hver del av kortet får sitt eget utseende."
---

Hva kortet viser, og hvordan hvert element i det tegnes – farge, skrift, størrelse, symbol, bakgrunn – stilles inn i den visuelle editoren, uten YAML og uten card-mod. Det er den samme editoren som kortene [Annuals](https://github.com/somansch/annuals) og [TomTom](https://github.com/somansch/tomtom) har. Editoren skriver bare det som avviker fra standarden, så et kort som er satt opp helt i grensesnittet, forblir kort i YAML. Den er delt i to paneler:

| Panel | Fane | Hva den inneholder |
|---|---|---|
| **Innstillinger** | **Generelt** | Korttittel, format, grupper eller portefølje, instrumenter, oppføringer, rekkefølge, ved klikk og [koblingen](../card/#koblede-kort) til et Detaljer-kort, skjul beløp, og hvilke knapper for [direkte redigering](../card/#direkte-redigering) kortet har. |
| | **Innhold** | Hva en oppføring viser, tabellens rader og kolonner, hva detaljene og porteføljen viser, diagrammets perioder og type, og nyhetene. |
| | **Animasjon** | Automatisk bytte, effekt, varighet, sekunder per instrument, endeløs sløyfe. |
| **Oppsett** | **Generelt** | Avstanden til rammen, korttittelen, bakgrunnen til kortet og flisene, gevinst- og tapsfargene, symbolene for kursvarsler, og utseendet til knappene for direkte redigering. |
| | **Liste** / **Portefølje** / **Kursvarsler** / **Tabell** / **Sammenligning** | Hvordan hver del av en oppføring – eller av formatet – ser ut. |
| | **Popup** / **Detaljer** | Popupens egen bakgrunn – en farge og en dekkevne i stedet for temaets –, og hvordan hver del av detaljene ser ut, medregnet diagrammets linjer. |

Editoren viser bare det det valgte formatet kan bruke. Hver rad har en **«i»** med en setning om hva den gjør, og logoene krediteres der: *Logos by [Elbstream](https://elbstream.com)*.

Editoren på [startsiden](../../#playground) til dette nettstedet er den samme.

## Gjør det til ditt eget

Hver tekst på kortet – navn, kurser, endringer, tallene, overskriftene, aksene – har sin egen farge, størrelse, fet, kursiv, store bokstaver, understreking og bokstavavstand. Diagrammets linjer, rutenett og volumstolper, indikatorene, skillelinjene, posisjonens boks, varselsymbolene, knappene og bakgrunnene har sine egne farger, stiler og størrelser. Et felt som står tomt, beholder kortets eget utseende, som følger temaet ditt, lyst eller mørkt. Der et tema tegner en egen ramme inne i kortene, slutter kortets innhold før den; **Avstand til rammen** setter den avstanden for hånd.

![Det samme dashbordet med egne farger, skrifter, symboler og bakgrunner på hvert kort](../../../assets/docs/market-ticker-card-customizing.jpg)
