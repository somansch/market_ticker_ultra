---
title: "Installatie"
description: "Market Ticker Ultra installeren via de Marketplace (HACS) of met de hand."
---

Vereist Home Assistant **2025.3** of nieuwer.

## Wat je krijgt

Twee dingen, in één download:

- De **integratie** zelf.
- De **[dashboardkaart](../card/)**. Er is geen apart frontendpakket om te installeren: de kaart wordt met de integratie meegeleverd en registreert zichzelf, inclusief de vermelding onder **Instellingen → Dashboards → Bronnen**. Na een update van de integratie neemt elk geopend dashboard de nieuwe kaart vanzelf over zodra Home Assistant opnieuw is opgestart - de browser hoeft niet opnieuw te laden.

## Marketplace (HACS)

De aanbevolen manier. Market Ticker Ultra staat in de standaardlijst van de Marketplace - de winkel die Home Assistant 2026.11 meelevert, HACS in eerdere versies - dus je hoeft geen repository toe te voegen:

[![Marketplace-repository openen in My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=market_ticker_ultra&category=Integration)

1. Klik op de knop hierboven, of open de Marketplace (HACS) in Home Assistant en zoek naar "Market Ticker Ultra"
2. Klik op downloaden (**Download**)

## Handmatig

Download `market_ticker_ultra.zip` van de [nieuwste release](https://github.com/somansch/market_ticker_ultra/releases/latest) en pak de inhoud uit in de map `config/custom_components/market_ticker_ultra`:

```bash
mkdir -p custom_components/market_ticker_ultra
cd custom_components/market_ticker_ultra
wget https://github.com/somansch/market_ticker_ultra/releases/latest/download/market_ticker_ultra.zip
unzip market_ticker_ultra.zip
rm market_ticker_ultra.zip
```

Een handmatige installatie heeft geen aparte stap met een Lovelace-bron voor de kaart nodig: de kaart zit in dezelfde mappenstructuur, en de integratie levert en registreert haar zelf bij elke start.
