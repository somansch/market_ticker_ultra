---
title: "Översikt"
description: "Vad Market Ticker Ultra för Home Assistant gör, vem det är till för, och snabbstarten."
---

De flesta sätt att få in aktiekurser i Home Assistant börjar med ett konto någonstans och en API-nyckel att klistra in, en daglig gräns för förfrågningar att hålla sig under, och en sensor per symbol som sedan ändå måste göras om till något värt att titta på. Market Ticker Ultra frågar i stället öppna källor – Yahoo Finance, Börse Frankfurt, Europeiska centralbanken, Kraken och gold-api.com – och har med sig ett eget dashboardkort, så en portfölj sitter på väggen på några minuter.

![En dashboard med kortets alla format: en löpande ticker överst, en kompakt rad, en karusell av paneler, en portfölj med ring, utveckling mot S&P 500 och nyheter, kurslarmen, och detaljerna för Apple med candlesticks, indikatorer, nyckeltal och innehavet med dess köp och försäljningar](/market_ticker_ultra/docs/market-ticker-card-overview.gif)

Vanliga skäl att använda det:

- **Se marknaderna med en blick** – en löpande ticker, en kompakt rad, en karusell av paneler, en [tabell](card-table/) med de kolumner du väljer eller ett instruments alla detaljer, med [animeringar](card-formats/#animeringar) som går från ett instrument till nästa.
- **Bevaka alla slags instrument** – aktier, fonder, ETF:er, index, terminer, valutapar, kryptovalutor och ädelmetaller, som hittas på namn, symbol eller ISIN ([Instrument](instruments/)).
- **Håll reda på vad du äger** – lägg in dina köp och försäljningar, så får varje innehav sitt värde och sin vinst som sensorer, med vad försäljningar har realiserat och vad som betalats i avgifter och skatter ([Köp och försäljningar](positions/)).
- **Flera portföljer och bevakningslistor** – gruppera dina instrument så som dina mäklare gör, varje portfölj summerad i en basvaluta och jämförd med ett index som du väljer, till exempel S&P 500 ([Konfiguration](setup/)).
- **Alla dina portföljer i en vy** – en tabell eller en ticker med en rad per portfölj: dess värde, vad dagen gjorde med det och vad den har vunnit, och ett klick från dess innehav ([Tabellen](card-table/)).
- **Få besked när en kurs nås** – [kurslarm](price-alerts/) som binära sensorer, meddelade via din telefon, en meddelandeapp, en e-posttjänst eller upplästa på en Sonos-högtalare, med texter som du skriver själv.
- **Läs nyheterna om det du äger** – de senaste rubrikerna för varje instrument och för en hel portfölj, där de du inte har sett än räknas och markeras ([Nyheter](news/)).
- **Vet när nästa kvartalsrapport väntas** – rapportdagen i detaljerna, markerad där den bara är en uppskattning.
- **En lista bredvid sina detaljer** – ett klick i en tabell, en ticker, en portfölj eller kurslarmen visar instrumentet i ett Detaljer-kort bredvid; varje lista har sitt eget ([Detaljer och popupen](card-details/)).
- **Jämför det du bevakar** – varje instrument i en bevakningslista eller en portfölj som en linje över dess förändring under en period, som var och en stängs av och slås på i förklaringen ([Format](card-formats/)).
- **Allt från kortet** – lägg till, ändra och ta bort instrument, lägg in ett köp eller ställ in ett larm utan att lämna dashboarden ([Kortet](card/)).
- **Gör kortet till ditt eget utan YAML** – varje färg, typsnitt, symbol och bakgrund ställs in i gränssnittet, ingen YAML och ingen card-mod behövs ([Den visuella redigeraren](card-editor/)).

**Om arkitekturen:** en portfölj eller bevakningslista är en konfigurationspost, och varje instrument i den är en underpost till den posten – samma mönster som Home Assistant använder för sina egna integrationer med underposter. Varje instrument är en egen enhet med egna sensorer, som hittas via sökningen under **Inställningar → Enheter och tjänster** och ändras från sin egen meny där.

## Snabbstart

1. **Installera** via [Marketplace (HACS)](installation/#marketplace-hacs) eller [manuellt](installation/#manuellt).
2. **Inställningar → Enheter och tjänster → Lägg till integration → ”Market Ticker Ultra”** – det ställer in de gemensamma inställningarna: uppdateringsintervall, basvaluta, logotyper och källor ([Konfiguration](setup/)). En första portfölj och en första bevakningslista skapas samtidigt.
3. På integrationens sida klickar du på **Lägg till instrument** på en portfölj eller en bevakningslista, söker efter det, väljer noteringen och anger vad du äger – eller ingenting, för att bara bevaka det ([Instrument](instruments/)).
4. Lägg till [dashboardkortet](card/) – sök efter ”Market Ticker Ultra” i kortväljaren, eller välj en av integrationens entiteter och ta ett av korten som föreslås för den.
5. Vill du få besked när en kurs nås? Ställ in ett [kurslarm](price-alerts/) på instrumentet och välj mottagarna i [inställningarna](settings/).

Det är hela konfigurationen. De övriga sidorna går djupare in på de enskilda funktionerna och alternativen.
