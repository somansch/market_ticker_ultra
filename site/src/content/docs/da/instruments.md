---
title: "Instrumenter"
description: "Tilføj et instrument, dets menu, en anden notering eller valuta, og dets eget logo, farve og TradingView-link."
---

## Tilføj et instrument

Klik på **Tilføj instrument** på den gruppe, det hører til i.

1. **Find et instrument** - søg på navn, symbol eller ISIN: *Apple*, *AAPL*, *US0378331005*, *S&P 500*, *EUR/USD*, *BTC*, *guld*. Alle kilder, der er slået til, bliver spurgt på én gang.
2. **Vælg noteringen** - det samme instrument er ofte noteret på flere børser og kilder, i forskellige valutaer. Hver linje slutter med den seneste kurs der og hvor den kommer fra; en dato efter en kurs betyder, at den ikke er fra i dag. **Omregn til** din basisvaluta viser en notering i en anden valuta i din egen - se [En anden notering, en anden valuta](#en-anden-notering-en-anden-valuta).
3. **Din beholdning** - antallet, købskursen pr. stk. og, hvis du vil, datoen, gebyrer og skat. Lad alt være tomt for kun at følge instrumentet.

## Rediger et instrument

Hvert instrument har sin egen menu: **Indstillinger → Enheder & tjenester → Market Ticker Ultra**, de tre prikker på instrumentet, **Genkonfigurér** - eller blyanten på [kortet](../card/#liveredigering). Menuens overskrift opsummerer beholdningen:

![Menuen for Apple: Omdøb, Skift notering, Flyt til en anden gruppe, Tilføj et køb, Tilføj et salg, Ret et køb eller salg, Fjern køb og salg, Kursalarmer, Farve, Valuta, Eget logo og TradingView-link, under en linje med de registrerede køb, beholdningen, gennemsnitskursen og det realiserede](../../../assets/docs/market-ticker-card-live-edit.jpg)

| Punkt | Hvad det gør |
|---|---|
| ✏️ **Omdøb** | Det navn, dets enhed og sensorer hedder. |
| 🏛️ **Skift notering** | En anden børs eller kilde for det samme instrument - se [nedenfor](#en-anden-notering-en-anden-valuta). |
| 📂 **Flyt til en anden gruppe** | Til en anden portefølje eller watchlist. Dets sensorer forbliver de samme. |
| ➕ **Tilføj et køb** | Endnu et køb - se [Køb og salg](../positions/). |
| ➖ **Tilføj et salg** | Et salg. Tilbydes, mens der er en beholdning. |
| ✏️ **Ret et køb eller salg** | Vælg et af dem, og ret dets antal, kurs, dato, gebyrer eller skat - eller tag det ud. |
| 🗑️ **Fjern køb og salg** | Sæt flueben ved det, der skal væk. Fjernes alle, er instrumentet kun noget, der følges. |
| 🔔 **Kursalarmer** | En nedre og en øvre grænse - se [Kursalarmer](../price-alerts/). |
| 💱 **Valuta** | Vist i basisvalutaen eller i den, dets børs noterer i - se [nedenfor](#en-anden-notering-en-anden-valuta). |
| 🎨 **Farve**, 🖼️ **Eget logo**, 📈 **TradingView-link** | Se [nedenfor](#eget-logo-farve-og-tradingview-link). |

## En anden notering, en anden valuta

En aktie er ofte noteret på flere børser, og ikke alle handler den ret meget: en notering med en håndfuld kurser om dagen giver en graf af nogle få lige streger. To af menuens punkter er til det.

- **Skift notering** søger efter instrumentet igen - med dets ISIN, hvor det er kendt, ellers med dets navn - og lader dig vælge en anden børs eller kilde fra den samme liste som ved tilføjelsen. Dets navn, køb og salg, alarmer, farve, logo og sensorer bliver; TradingView-linket følger den nye notering.
- **Valuta** har én kontakt, **Omregn til** din basisvaluta. Slået til vises et instrument, der noteres i en anden valuta, i din: dets kurs, forrige luk, dagens og 52 ugers spænd, markedsværdi og EPS til ECB's referencekurs for dagen, og hvert punkt i dets graf til kursen for sin egen dag. Den samme kontakt står under listen over noteringer, så en notering i en anden valuta kan vælges og omregnes i ét trin.

Hvad der er værd at vide om et omregnet instrument:

- Det er **ikke den kurs, det handles til** i din valuta. ECB fastsætter én kurs pr. arbejdsdag; mellem to fastsættelser bevæger tallet sig kun med aktien.
- Dets **ændring indeholder valutaens**: en aktie, der stiger 1 %, mens dens valuta falder 1 %, står stille.
- Kursen kommer fra ECB's euro-referencekurser, så én valuta omregnes til en anden via euroen. En valuta, ECB ikke offentliggør nogen kurs for, kan ikke omregnes, og dialogen siger det.
- **Køb, salg og kursalarmer omregnes ikke.** Deres tal gælder fra da af som den valuta, instrumentet vises i - indtast dem, som de står i din mæglers opgørelse.
- Hvor et instruments valuta skifter - med kontakten eller med en notering i en anden valuta - ryddes **langtidsstatistikken** for dets kurs-, positionsværdi- og gevinstsensorer og begynder forfra: Home Assistant fortsætter ikke en serie, hvis enhed har ændret sig.

## Eget logo, farve og TradingView-link

- **Farve** - den farve, instrumentet tegnes med, hvor kortet viser en porteføljes andele: i ringen, på andelsbjælken og på en flise. Vælg en af Home Assistants farver, eller skriv en værdi som `#009999`. Er feltet tomt, vælger kortet en.
- **Eget logo** - et billede efter eget valg, til et instrument uden logo eller i stedet for det, det har: PNG, JPG, WebP, GIF eller SVG, op til 1 MB, et kvadratisk passer bedst. Det gemmes i din konfigurationsmappe, under `market_ticker_ultra/logos`, og vises også, når logoerne er slået fra. Kun den, der er logget ind i Home Assistant, kan hente det: kortet får en adresse, som Home Assistant har signeret for en dag, og får en ny i god tid - så et betjeningspanel, der står åbent i ugevis, beholder sine billeder.
- **TradingView-link** - kortet linker et instruments detaljer til dets side på TradingView. Symbolet til det udledes af, hvad kilden kalder instrumentet; formularen viser det, der bruges, og tager dit eget, som TradingView skriver det - børsen, et kolon, tickeren, f.eks. `NASDAQ:AAPL`. Hvor intet kan udledes, viser kortet hellere intet link end et til en forkert side.
