---
title: "Overzicht"
description: "Wat Market Ticker Ultra voor Home Assistant doet, voor wie het bedoeld is, en hoe je snel begint."
---

De meeste manieren om aandelenkoersen in Home Assistant te krijgen beginnen met een account ergens en een API-sleutel om te plakken, een dagelijkse limiet aan verzoeken om onder te blijven, en één sensor per symbool waarvan je nog iets moet maken dat het bekijken waard is. Market Ticker Ultra vraagt in plaats daarvan openbare bronnen - Yahoo Finance, Börse Frankfurt, de Europese Centrale Bank, Kraken en gold-api.com - en brengt zijn eigen dashboardkaart mee, zodat een portefeuille binnen een paar minuten aan de muur hangt.

![Eén dashboard met elke weergave van de kaart: bovenaan een lopende ticker, een compacte rij, een carrousel van tegels, een portefeuille met haar ring, het rendement naast de S&P 500 en haar nieuws, de koersalarmen, en de details van Apple met candlesticks, indicatoren, kerncijfers en de positie met haar aankopen en verkopen](/market_ticker_ultra/docs/market-ticker-card-overview.gif)

Typische redenen om het te gebruiken:

- **De markten in één oogopslag** - een lopende ticker, een compacte rij, een carrousel van tegels, een [tabel](card-table/) met de kolommen die je kiest of de volledige details van één instrument, met [animaties](card-formats/#animaties) om van het ene instrument naar het volgende te gaan.
- **Elk soort instrument volgen** - aandelen, fondsen, ETF's, indices, futures, valutaparen, cryptomunten en edelmetalen, gevonden op naam, symbool of ISIN ([Instrumenten](instruments/)).
- **Bijhouden wat je bezit** - voer je aankopen en verkopen in, en elke positie krijgt haar waarde en winst als sensoren, met wat verkopen hebben gerealiseerd en wat aan kosten en belastingen is betaald ([Aankopen en verkopen](positions/)).
- **Meerdere portefeuilles en watchlists** - groepeer je instrumenten zoals je brokers dat doen, elke portefeuille opgeteld in één basisvaluta en vergeleken met een index naar keuze, zoals de S&P 500 ([Instellen](setup/)).
- **Al je portefeuilles in één overzicht** - een tabel of een ticker met één regel per portefeuille: haar waarde, wat de dag ermee deed en wat ze heeft gewonnen, en één klik verwijderd van haar posities ([De tabel](card-table/)).
- **Bericht krijgen als een koers is bereikt** - [koersalarmen](price-alerts/) als binaire sensoren, gemeld via je telefoon, een messenger, een e-maildienst of voorgelezen op een Sonos-speaker, met teksten die je zelf schrijft.
- **Het nieuws lezen over wat je bezit** - de nieuwste berichten voor elk instrument en voor een hele portefeuille, waarbij de berichten die je nog niet hebt gezien worden geteld en gemarkeerd ([Nieuws](news/)).
- **Weten wanneer de volgende kwartaalcijfers komen** - de datum van de cijfers in de details, gemarkeerd waar die alleen een schatting is.
- **Een lijst naast haar details** - een klik in een tabel, een ticker, een portefeuille of de koersalarmen toont het instrument in een Details-kaart ernaast; elke lijst heeft haar eigen ([Details en de pop-up](card-details/)).
- **Vergelijken wat je volgt** - elk instrument van een watchlist of een portefeuille als een lijn van zijn verandering over een periode, elk uit en aan te zetten via de legenda ([Weergaven](card-formats/)).
- **Alles vanaf de kaart** - instrumenten toevoegen, wijzigen en verwijderen, een aankoop invoeren of een alarm instellen zonder het dashboard te verlaten ([De kaart](card/)).
- **De kaart je eigen maken zonder YAML** - elke kleur, elk lettertype, elk symbool en elke achtergrond stel je in de interface in, zonder YAML en zonder card-mod ([De visuele editor](card-editor/)).

**Opmerking over de architectuur:** een portefeuille of watchlist is een configuratie-item (config entry), en elk instrument erin is een subitem (sub-entry) van dat item - hetzelfde patroon dat Home Assistant gebruikt voor zijn eigen integraties met subitems. Elk instrument is een eigen apparaat met eigen sensoren, te vinden via het zoekveld op **Instellingen → Apparaten en diensten**, en daar te bewerken vanuit zijn eigen menu.

## Snel aan de slag

1. **Installeer** via de [Marketplace (HACS)](installation/#marketplace-hacs) of [handmatig](installation/#handmatig).
2. **Instellingen → Apparaten en diensten → Integratie toevoegen → "Market Ticker Ultra"** - dit legt de gedeelde instellingen vast: update-interval, basisvaluta, logo's en bronnen ([Instellen](setup/)). Daarbij worden een eerste portefeuille en een eerste watchlist aangemaakt.
3. Klik op de pagina van de integratie bij een portefeuille of een watchlist op **Instrument toevoegen**, zoek het, kies de notering en voer in wat je bezit - of niets, om het alleen te volgen ([Instrumenten](instruments/)).
4. Voeg de [dashboardkaart](card/) toe - zoek naar "Market Ticker Ultra" in de kaartkiezer, of kies een van de entiteiten van de integratie en neem een van de kaarten die daarvoor worden voorgesteld.
5. Wil je bericht krijgen als een koers is bereikt? Stel een [koersalarm](price-alerts/) in op het instrument en kies de ontvangers in de [instellingen](settings/).

Dat is de hele installatie. De andere pagina's gaan dieper in op de afzonderlijke functies en opties.
