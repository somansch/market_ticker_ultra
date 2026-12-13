---
title: "Kortet"
description: "Legge til kortet, velge hva det viser, hva et klikk gjør, størrelsen, koblede kort og direkte redigering."
---

Market Ticker Ultra har med seg sitt eget kort (`custom:market-ticker-ultra-card`). Det er ingen egen frontend-pakke å installere: det følger med integrasjonen og registrerer seg selv, også oppføringen under **Innstillinger → Dashbord → Ressurser**. Etter en oppdatering av integrasjonen tar hvert åpne dashbord i bruk det nye kortet av seg selv når Home Assistant har startet på nytt – nettleseren trenger ikke lastes på nytt.

Legg det til på vanlig måte – søk etter «Market Ticker Ultra» i kortvelgeren – eller **via en entitet**: velger du sensoren til et instrument, tilbys kortet som detaljene, som en kompakt rad eller som kursvarslene; velger du en av summene, tilbys tickeren, porteføljen eller alle kursvarsler.

Du kan prøve kortet, med editoren, på [startsiden](../../#playground) til dette nettstedet.

## Hva det viser

Kortet har åtte [formater](../card-formats/): Ticker, Kompakt rad, Karusell, Detaljer, Portefølje, Tabell, Kursvarsler og Sammenligning.

Hvilke instrumenter et kort viser, velges med **Grupper** – én, flere eller alle – eller ett og ett under **Instrumenter**, i din egen rekkefølge. **Rekkefølge** sorterer dem som oppført, etter navn eller etter dagens endring; en tabell starter sortert etter navn, alle andre formater som oppført.

## Ved klikk

Et klikk på et instrument åpner [detaljene i en popup](../card-details/). **Ved klikk** kan i stedet få det til å åpne instrumentets side i TradingView, vise det i et Detaljer-kort ved siden av ([Koblede kort](#koblede-kort)), eller **Navigere** til et dashbord eller en visning du velger.

## Kortstørrelse

I en visning av typen **Seksjoner** får kortet bredden og høyden det er gitt i fanen **Layout**. Hva en oppføring viser – logo, symbol, navn, kurs, endring, kurve – slås av og på under **Hva en oppføring viser** (Innstillinger → Innhold), så et smalt kort kan droppe navnet til fordel for symbolet, eller kurven, og fortsatt være lett å lese:

![Kort med ulike bredder side om side: rader med og uten logo, navn eller kurve, en smal ticker, og karuseller i ulike størrelser](/market_ticker_ultra/docs/market-ticker-card-mixed-sizing.gif)

## Koblede kort

En liste til venstre, detaljene for det som klikkes på, til høyre: et kort i et hvilket som helst format med oppføringer å klikke på – tabellen, tickeren, den kompakte raden, karusellen, porteføljen, kursvarslene – kan gi instrumentet sitt til et kort i formatet Detaljer i stedet for å åpne popupen.

1. I listens kort setter du **Ved klikk** til **Vis i Detaljer-kort** og gir det en **Kobling**: et navn du velger selv, som `watchlist`.
2. I Detaljer-kortet skriver du inn det samme navnet under **Kobling**.

![En tabell med en favorittliste til venstre og et Detaljer-kort til høyre: hvert klikk på en rad merker den og viser instrumentets diagram, nøkkeltall og nyheter i Detaljer-kortet](/market_ticker_ultra/docs/market-ticker-card-link-cards.gif)

Instrumentet som vises, er merket i listen, og merket følger med når det blas i Detaljer-kortet med pilene eller listen. Kort med ulike navn er ulike par: en favorittliste med sitt Detaljer-kort og, under den, en portefølje med et annet, hvert under sitt eget navn. Flere Detaljer-kort kan ha samme navn, og det kan også flere lister.

Detaljer-kortet viser et instrument som er et av dets egne – gi det de samme **Grupper** eller **Instrumenter** som listen. Det som ble valgt, gjelder så lenge siden er åpen; etter en ny innlasting starter Detaljer-kortet med instrumentet som er satt i editoren.

## Direkte redigering

For administratorer har kortet tre knapper: et **+** for å legge til et instrument, en **blyant** for å endre et – hele [menyen](../instruments/#endre-et-instrument), fra kjøp til varsler – og en **søppelkasse** for å fjerne et etter ett spørsmål. De vises mens pekeren er over et instrument, og står øverst til høyre i detaljene. Hver av dem kan slås av, og har sitt eget symbol, sin egen farge og sin egen størrelse.

![En kompakt rad med Apple: blyanten åpner instrumentets meny, et klikk åpner detaljpopupen, pekeren over diagrammet viser verdiene for den dagen, og øynene skjuler indikatorer i diagrammet](/market_ticker_ultra/docs/market-ticker-card-actions.gif)
