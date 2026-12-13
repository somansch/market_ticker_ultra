---
title: "Oversikt"
description: "Hva Market Ticker Ultra for Home Assistant gjør, hvem det er for, og hurtigstarten."
---

De fleste måter å få aksjekurser inn i Home Assistant på begynner med en konto et sted og en API-nøkkel å lime inn, en daglig grense for forespørsler å holde seg under, og én sensor per symbol som fortsatt må gjøres om til noe som er verdt å se på. Market Ticker Ultra spør offentlige kilder i stedet – Yahoo Finance, Börse Frankfurt, Den europeiske sentralbanken, Kraken og gold-api.com – og har med sitt eget dashbordkort, så en portefølje er på veggen i løpet av noen minutter.

![Ett dashbord med alle formatene til kortet: en løpende ticker øverst, en kompakt rad, en karusell av fliser, en portefølje med ringen, avkastningen mot S&P 500 og nyhetene, kursvarslene, og detaljene for Apple med lysestaker, indikatorer, nøkkeltall og posisjonen med kjøp og salg](/market_ticker_ultra/docs/market-ticker-card-overview.gif)

Typiske grunner til å bruke det:

- **Se markedene med ett blikk** – en løpende ticker, en kompakt rad, en karusell av fliser, en [tabell](card-table/) med kolonnene du velger, eller alle detaljene for ett instrument, med [animasjoner](card-formats/#animasjoner) for å gå fra ett instrument til det neste.
- **Følg alle slags instrumenter** – aksjer, fond, ETF-er, indekser, futures, valutapar, kryptovaluta og edelmetaller, funnet etter navn, symbol eller ISIN ([Instrumenter](instruments/)).
- **Hold oversikt over det du eier** – legg inn kjøpene og salgene dine, og hver posisjon får verdien og gevinsten som sensorer, med hva salg har realisert og hva som ble betalt i gebyrer og skatt ([Kjøp og salg](positions/)).
- **Flere porteføljer og favorittlister** – grupper instrumentene dine slik meglerne dine gjør, hver portefølje summert i én basisvaluta og sammenlignet med en indeks du velger, som S&P 500 ([Oppsett](setup/)).
- **Alle porteføljene dine i én visning** – en tabell eller en ticker med én linje per portefølje: verdien, hva dagen gjorde med den og hva den har vunnet, og ett klikk unna posisjonene ([Tabellen](card-table/)).
- **Få beskjed når en kurs er nådd** – [kursvarsler](price-alerts/) som binærsensorer, meldt via telefonen, en meldingsapp, en e-posttjeneste eller lest opp på en Sonos-høyttaler, med tekster du skriver selv.
- **Les nyhetene om det du eier** – de nyeste overskriftene for hvert instrument og for en hel portefølje, der de du ikke har sett ennå, telles og merkes ([Nyheter](news/)).
- **Vit når de neste kvartalstallene kommer** – rapportdatoen i detaljene, merket der den bare er et anslag.
- **En liste ved siden av detaljene** – et klikk i en tabell, en ticker, en portefølje eller kursvarslene viser instrumentet i et Detaljer-kort ved siden av; hver liste har sitt eget ([Detaljer og popupen](card-details/)).
- **Sammenlign det du følger** – hvert instrument i en favorittliste eller en portefølje som en linje over endringen i en periode, hver slått av og på fra tegnforklaringen ([Formater](card-formats/)).
- **Alt fra kortet** – legg til, endre og fjern instrumenter, legg inn et kjøp eller sett et varsel uten å forlate dashbordet ([Kortet](card/)).
- **Gjør kortet til ditt eget uten YAML** – hver farge, skrift, hvert symbol og hver bakgrunn stilles inn i grensesnittet, uten YAML og uten card-mod ([Den visuelle editoren](card-editor/)).

**Om arkitekturen:** en portefølje eller favorittliste er en konfigurasjonsoppføring, og hvert instrument i den er en underoppføring av den oppføringen – det samme mønsteret Home Assistant bruker for sine egne integrasjoner med underelementer. Hvert instrument er sin egen enhet med sine egne sensorer, finnes gjennom søket på **Innstillinger → Enheter og tjenester**, og redigeres fra sin egen meny der.

## Hurtigstart

1. **Installer** via [Marketplace (HACS)](installation/#marketplace-hacs) eller [manuelt](installation/#manuelt).
2. **Innstillinger → Enheter og tjenester → Legg til integrasjon → «Market Ticker Ultra»** – dette setter opp de felles innstillingene: oppdateringsintervall, basisvaluta, logoer og kilder ([Oppsett](setup/)). En første portefølje og en første favorittliste opprettes samtidig.
3. På integrasjonens side klikker du på **Legg til instrument** på en portefølje eller en favorittliste, søker etter det, velger noteringen og legger inn det du eier – eller ingenting, for bare å følge det ([Instrumenter](instruments/)).
4. Legg til [dashbordkortet](card/) – søk etter «Market Ticker Ultra» i kortvelgeren, eller velg en av integrasjonens entiteter og ta ett av kortene som foreslås for den.
5. Vil du ha beskjed når en kurs er nådd? Sett et [kursvarsel](price-alerts/) på instrumentet og velg mottakerne i [innstillingene](settings/).

Det er hele oppsettet. De andre sidene går grundigere inn på de enkelte funksjonene og valgene.
