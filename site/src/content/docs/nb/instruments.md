---
title: "Instrumenter"
description: "Legge til et instrument, menyen, en annen notering eller valuta, og egen logo, farge og TradingView-lenke."
---

## Legge til et instrument

Klikk på **Legg til instrument** på gruppen det hører hjemme i.

1. **Finn et instrument** – søk etter navn, symbol eller ISIN: *Apple*, *AAPL*, *US0378331005*, *S&P 500*, *EUR/USD*, *BTC*, *gull*. Alle kilder som er slått på, blir spurt samtidig.
2. **Velg notering** – det samme instrumentet er ofte notert på flere børser og kilder, i ulike valutaer. Hver linje slutter med siste kurs der og hvor den kommer fra; en dato bak en kurs betyr at den ikke er fra i dag. **Regn om til** basisvalutaen din viser en notering i en annen valuta i din – se [En annen notering, en annen valuta](#en-annen-notering-en-annen-valuta).
3. **Din beholdning** – antallet, kjøpskursen per enhet og, om du vil, datoen, gebyrer og skatt. La alt stå tomt for bare å følge instrumentet.

## Endre et instrument

Hvert instrument har sin egen meny: **Innstillinger → Enheter og tjenester → Market Ticker Ultra**, de tre prikkene på instrumentet, **Rekonfigurer** – eller blyanten på [kortet](../card/#direkte-redigering). Menyens overskrift oppsummerer det som eies:

![Menyen til Apple: Gi nytt navn, Bytt notering, Flytt til en annen gruppe, Legg til et kjøp, Legg til et salg, Endre et kjøp eller salg, Fjern kjøp og salg, Kursvarsler, Farge, Valuta, Egen logo og TradingView-lenke, under en linje med de registrerte kjøpene, beholdningen, snittkursen og det som er realisert](../../../assets/docs/market-ticker-card-live-edit.jpg)

| Oppføring | Hva den gjør |
|---|---|
| ✏️ **Gi nytt navn** | Navnet enheten og sensorene heter. |
| 🏛️ **Bytt notering** | En annen børs eller kilde for det samme instrumentet – se [nedenfor](#en-annen-notering-en-annen-valuta). |
| 📂 **Flytt til en annen gruppe** | Til en annen portefølje eller favorittliste. Sensorene forblir de samme. |
| ➕ **Legg til et kjøp** | Ett kjøp til – se [Kjøp og salg](../positions/). |
| ➖ **Legg til et salg** | Et salg. Tilbys mens noe eies. |
| ✏️ **Endre et kjøp eller salg** | Velg ett av dem og rett antallet, kursen, datoen, gebyrene eller skatten – eller ta det ut. |
| 🗑️ **Fjern kjøp og salg** | Kryss av det som skal bort. Fjernes alle, blir instrumentet bare fulgt. |
| 🔔 **Kursvarsler** | En nedre og en øvre grense – se [Kursvarsler](../price-alerts/). |
| 💱 **Valuta** | Vist i basisvalutaen, eller i den børsen noterer det i – se [nedenfor](#en-annen-notering-en-annen-valuta). |
| 🎨 **Farge**, 🖼️ **Egen logo**, 📈 **TradingView-lenke** | Se [nedenfor](#egen-logo-farge-og-tradingview-lenke). |

## En annen notering, en annen valuta

En aksje er ofte notert på flere børser, og ikke alle handler den mye: en notering med en håndfull kurser om dagen gir et diagram av noen få rette streker. To oppføringer i menyen er til for det.

- **Bytt notering** søker etter instrumentet på nytt – med ISIN der den er kjent, ellers med navnet – og lar deg velge en annen børs eller kilde fra den samme listen som da du la det til. Navn, kjøp og salg, varsler, farge, logo og sensorer blir stående; TradingView-lenken følger den nye noteringen.
- **Valuta** har én bryter, **Regn om til** basisvalutaen din. Slått på vises et instrument som noteres i en annen valuta, i din: kursen, forrige sluttkurs, dagens og 52-ukers spenn, markedsverdi og EPS til Den europeiske sentralbankens referansekurs for dagen, og hvert punkt i diagrammet til kursen for sin egen dag. Den samme bryteren står under listen over noteringer, så en notering i en annen valuta kan velges og regnes om i ett steg.

Dette bør du vite om et omregnet instrument:

- Det er **ikke kursen det handles til** i din valuta. ESB fastsetter én kurs per virkedag; mellom to fastsettelser beveger tallet seg bare med aksjen.
- **Endringen inneholder valutaens**: en aksje som stiger 1 % mens valutaen faller 1 %, står stille.
- Kursen kommer fra ESBs referansekurser mot euro, så én valuta regnes om til en annen via euroen. En valuta ESB ikke publiserer noen kurs for, kan ikke regnes om, og dialogen sier fra om det.
- **Kjøp, salg og kursvarsler regnes ikke om.** Tallene gjelder fra da av som valutaen instrumentet vises i – legg dem inn slik de står på oppgaven fra megleren din.
- Der valutaen til et instrument endres – med bryteren eller med en notering i en annen valuta – tømmes **langtidsstatistikken** for kurs-, posisjonsverdi- og gevinstsensorene, og den begynner på nytt: Home Assistant fortsetter ikke en serie der enheten er endret.

## Egen logo, farge og TradingView-lenke

- **Farge** – fargen instrumentet tegnes i der kortet viser en porteføljes andeler: i ringen, på andelsstolpen og på en flis. Velg en av fargene til Home Assistant, eller skriv inn en verdi som `#009999`. Er feltet tomt, velger kortet en.
- **Egen logo** – et eget bilde, for et instrument som ikke har logo, eller i stedet for den det har: PNG, JPG, WebP, GIF eller SVG, opptil 1 MB, et kvadratisk bilde passer best. Det lagres i konfigurasjonsmappen din, under `market_ticker_ultra/logos`, og vises også når logoene er slått av. Bare den som er logget på Home Assistant, kan hente det: kortet får en adresse som Home Assistant har signert for én dag, og får en ny i god tid – så et dashbord som står åpent i ukevis, beholder bildene sine.
- **TradingView-lenke** – kortet lenker detaljene for et instrument til siden i TradingView. Symbolet til det utledes av hva kilden kaller instrumentet; skjemaet viser symbolet som er i bruk, og tar imot ditt eget slik TradingView skriver det – børsen, et kolon, tickeren, som `NASDAQ:AAPL`. Der ingenting kan utledes, viser kortet ingen lenke heller enn en til feil side.
