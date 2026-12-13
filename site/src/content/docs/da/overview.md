---
title: "Overblik"
description: "Hvad Market Ticker Ultra til Home Assistant gør, hvem den er til, og den hurtige start."
---

De fleste måder at få aktiekurser ind i Home Assistant på begynder med en konto et eller andet sted og en API-nøgle, der skal indsættes, en daglig grænse for forespørgsler, man skal holde sig under, og én sensor pr. symbol, som stadig skal laves om til noget, der er værd at se på. Market Ticker Ultra spørger i stedet offentlige kilder - Yahoo Finance, Börse Frankfurt, ECB, Kraken og gold-api.com - og har sit eget kort til betjeningspanelet med, så en portefølje hænger på væggen i løbet af få minutter.

![Ét betjeningspanel med alle kortets formater: en løbende ticker øverst, en kompakt række, en karrusel af fliser, en portefølje med sin ring, udviklingen mod S&P 500 og dens nyheder, kursalarmerne og detaljerne for Apple med lysestager, indikatorer, nøgletal og positionen med dens køb og salg](/market_ticker_ultra/docs/market-ticker-card-overview.gif)

Typiske grunde til at bruge den:

- **Se markederne med et blik** - en løbende ticker, en kompakt række, en karrusel af fliser, en [tabel](card-table/) med de kolonner, du vælger, eller ét instruments fulde detaljer, med [animationer](card-formats/#animationer) til at gå fra ét instrument til det næste.
- **Følg enhver slags instrument** - aktier, fonde, ETF'er, indeks, futures, valutapar, kryptovalutaer og ædelmetaller, fundet på navn, symbol eller ISIN ([Instrumenter](instruments/)).
- **Hold styr på, hvad du ejer** - indtast dine køb og salg, og hver position får sin værdi og gevinst som sensorer, med det, salg har realiseret, og det, der er betalt i gebyrer og skat ([Køb og salg](positions/)).
- **Flere porteføljer og watchlists** - gruppér dine instrumenter, som dine mæglere gør, hver portefølje lagt sammen i én basisvaluta og sammenlignet med et indeks efter eget valg, f.eks. S&P 500 ([Opsætning](setup/)).
- **Alle dine porteføljer i én visning** - en tabel eller en ticker med én linje pr. portefølje: dens værdi, hvad dagen har gjort ved den, og hvad den har vundet, og ét klik fra dens positioner ([Tabellen](card-table/)).
- **Få besked, når en kurs er nået** - [kursalarmer](price-alerts/) som binære sensorer, meldt via din telefon, en beskedtjeneste, en mailtjeneste eller læst op på en Sonos-højttaler, med tekster, du selv skriver.
- **Læs nyhederne om det, du ejer** - de nyeste nyheder for hvert instrument og for en hel portefølje, hvor dem, du ikke har set endnu, er talt og markeret ([Nyheder](news/)).
- **Vid, hvornår de næste kvartalstal kommer** - regnskabsdatoen i detaljerne, markeret, hvor den kun er anslået.
- **En liste ved siden af sine detaljer** - et klik i en tabel, en ticker, en portefølje eller kursalarmerne viser instrumentet i et Detaljer-kort ved siden af; hver liste har sit eget ([Detaljer og pop-up'en](card-details/)).
- **Sammenlign det, du følger** - hvert instrument i en watchlist eller en portefølje som en linje over dets ændring i en periode, hver slået fra og til i signaturforklaringen ([Formater](card-formats/)).
- **Alt fra kortet** - tilføj, ret og fjern instrumenter, indtast et køb eller sæt en alarm uden at forlade betjeningspanelet ([Kortet](card/)).
- **Gør kortet til dit eget uden YAML** - hver farve, skrift, hvert symbol og hver baggrund indstilles i brugerfladen, ingen YAML og ingen card-mod nødvendig ([Den visuelle editor](card-editor/)).

**Note om arkitekturen:** en portefølje eller watchlist er en konfigurationspost, og hvert instrument i den er en underpost til den post - det samme mønster, Home Assistant bruger til sine egne integrationer med underelementer. Hvert instrument er sin egen enhed med sine egne sensorer, fundet via søgningen under **Indstillinger → Enheder & tjenester**, og redigeret fra sin egen menu der.

## Hurtig start

1. **Installér** via [Marketplace (HACS)](installation/#marketplace-hacs) eller [manuelt](installation/#manuelt).
2. **Indstillinger → Enheder & tjenester → Tilføj integration → "Market Ticker Ultra"** - det sætter de fælles indstillinger op: opdateringsinterval, basisvaluta, logoer og kilder ([Opsætning](setup/)). En første portefølje og en første watchlist oprettes samtidig.
3. På integrationens side klikker du på **Tilføj instrument** på en portefølje eller en watchlist, søger efter det, vælger noteringen og indtaster din beholdning - eller ingenting for kun at følge det ([Instrumenter](instruments/)).
4. Tilføj [kortet til betjeningspanelet](card/) - søg efter "Market Ticker Ultra" i kortvælgeren, eller vælg en af integrationens entiteter, og tag et af de kort, der foreslås til den.
5. Vil du have besked, når en kurs er nået? Sæt en [kursalarm](price-alerts/) på instrumentet, og vælg modtagerne i [indstillingerne](settings/).

Det er hele opsætningen. De andre sider gennemgår de enkelte funktioner og muligheder mere indgående.
