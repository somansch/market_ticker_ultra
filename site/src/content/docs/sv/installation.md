---
title: "Installation"
description: "Installera Market Ticker Ultra via Marketplace (HACS) eller för hand."
---

Kräver Home Assistant **2025.3** eller senare.

## Vad du får

Två saker, i en enda nedladdning:

- Själva **integrationen**.
- **[Dashboardkortet](../card/)**. Det finns inget separat frontendpaket att installera: kortet levereras med integrationen och registrerar sig självt, inklusive posten under **Inställningar → Kontrollpaneler → Resurser**. Efter en uppdatering av integrationen tar varje öppen dashboard det nya kortet av sig själv när Home Assistant har startat om – webbläsaren behöver inte laddas om.

## Marketplace (HACS)

Det rekommenderade sättet. Market Ticker Ultra finns i standardlistan i Marketplace – butiken som följer med Home Assistant 2026.11, HACS i tidigare versioner – så det finns inget arkiv att lägga till:

[![Öppna Marketplace-arkivet i My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=market_ticker_ultra&category=Integration)

1. Klicka på knappen ovan, eller öppna Marketplace (HACS) i Home Assistant och sök efter ”Market Ticker Ultra”
2. Klicka på knappen för att ladda ned (**Download**)

## Manuellt

Ladda ned `market_ticker_ultra.zip` från den [senaste versionen](https://github.com/somansch/market_ticker_ultra/releases/latest) och packa upp innehållet i katalogen `config/custom_components/market_ticker_ultra`:

```bash
mkdir -p custom_components/market_ticker_ultra
cd custom_components/market_ticker_ultra
wget https://github.com/somansch/market_ticker_ultra/releases/latest/download/market_ticker_ultra.zip
unzip market_ticker_ultra.zip
rm market_ticker_ultra.zip
```

En manuell installation kräver inget separat steg med en Lovelace-resurs för kortet: det ligger i samma katalogträd, och integrationen levererar det och registrerar det själv vid varje start.
