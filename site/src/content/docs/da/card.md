---
title: "Kortet"
description: "Tilføj kortet, vælg, hvad det viser, hvad et klik gør, dets størrelse, koblede kort og liveredigering."
---

Market Ticker Ultra har sit eget kort med (`custom:market-ticker-ultra-card`). Der er ingen separat frontend-pakke at installere: det følger med integrationen og registrerer sig selv, også posten under **Indstillinger → Betjeningspaneler → Ressourcer**. Efter en opdatering af integrationen tager hvert åbent betjeningspanel selv det nye kort, når Home Assistant er genstartet - browseren behøver ikke at blive genindlæst.

Tilføj det på den normale måde - søg efter "Market Ticker Ultra" i kortvælgeren - eller **via en entitet**: vælger du et instruments sensor, tilbydes kortet som dets detaljer, som en kompakt række eller som dets kursalarmer; vælger du en af summerne, tilbydes tickeren, porteføljen eller alle kursalarmer.

Du kan prøve kortet med dets editor på denne hjemmesides [startside](../../#playground).

## Hvad det viser

Kortet har otte [formater](../card-formats/): Ticker, Kompakt række, Karrusel, Detaljer, Portefølje, Tabel, Kursalarmer og Sammenligning.

Hvilke instrumenter et kort viser, vælges med **Grupper** - én, flere eller alle - eller ét for ét under **Instrumenter**, i din egen rækkefølge. **Rækkefølge** sorterer dem som på listen, efter navn eller efter dagens ændring; en tabel begynder sorteret efter navn, alle andre formater som på listen.

## Ved klik

Et klik på et instrument åbner dets [detaljer i en pop-up](../card-details/). **Ved klik** kan i stedet få det til at åbne instrumentets side på TradingView, vise det i et Detaljer-kort ved siden af ([Koblede kort](#koblede-kort)) eller **Gå til** et betjeningspanel eller en visning efter eget valg.

## Kortets størrelse

I en **sektionsvisning** får kortet den bredde og højde, det er givet på sin fane **Layout**. Hvad en post viser - logo, symbol, navn, kurs, ændring, kurve - slås til og fra under **Hvad en post viser** (Indstillinger → Indhold), så et smalt kort kan droppe navnet til fordel for symbolet, eller kurven, og stadig være let at læse:

![Kort i forskellige bredder side om side: rækker med og uden logo, navn eller kurve, en smal ticker og karruseller i forskellige størrelser](/market_ticker_ultra/docs/market-ticker-card-mixed-sizing.gif)

## Koblede kort

En liste til venstre, detaljerne for det, der klikkes på, til højre: et kort i et hvilket som helst format med poster at klikke på - tabellen, tickeren, den kompakte række, karrusellen, porteføljen, kursalarmerne - kan give sit instrument videre til et kort i formatet Detaljer i stedet for at åbne pop-up'en.

1. I listens kort sætter du **Ved klik** til **Vis i Detaljer-kort** og giver det en **Kobling**: et navn efter eget valg, f.eks. `watchlist`.
2. I Detaljer-kortet indtaster du det samme navn under **Kobling**.

![En tabel over en watchlist til venstre og et Detaljer-kort til højre: hvert klik på en række markerer den og viser det instruments graf, nøgletal og nyheder i Detaljer-kortet](/market_ticker_ultra/docs/market-ticker-card-link-cards.gif)

Det instrument, der vises, er markeret i listen, og markeringen følger med, når der bladres i Detaljer-kortet med dets pile eller dets liste. Kort med forskellige navne er forskellige par: en watchlist med sit Detaljer-kort og, under den, en portefølje med et andet, hver under sit eget navn. Flere Detaljer-kort må have det samme navn, og det må flere lister også.

Detaljer-kortet viser et instrument, der er et af dets egne - giv det de samme **Grupper** eller **Instrumenter** som listen. Det valgte gælder, så længe siden er åben; efter en genindlæsning begynder Detaljer-kortet med det instrument, der er sat i dets editor.

## Liveredigering

For administratorer har kortet tre knapper: et **+** til at tilføje et instrument, en **blyant** til at ændre et - hele dets [menu](../instruments/#rediger-et-instrument), fra køb til alarmer - og en **skraldespand** til at fjerne et efter én bekræftelse. De vises, mens musen er over et instrument, og står øverst til højre i detaljerne. Hver kan slås fra og har sit eget symbol, sin egen farve og størrelse.

![En kompakt række med Apple: dens blyant åbner instrumentets menu, et klik åbner detalje-pop-up'en, musen over grafen viser værdierne for den dag, og øjnene skjuler indikatorer i grafen](/market_ticker_ultra/docs/market-ticker-card-actions.gif)
