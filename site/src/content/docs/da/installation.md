---
title: "Installation"
description: "Installation af Market Ticker Ultra via Marketplace (HACS) eller manuelt."
---

Kræver Home Assistant **2025.3** eller nyere.

## Hvad du får

To ting, i én download:

- Selve **integrationen**.
- **[Kortet til betjeningspanelet](../card/)**. Der er ingen separat frontend-pakke at installere: det følger med integrationen og registrerer sig selv, også posten under **Indstillinger → Betjeningspaneler → Ressourcer**. Efter en opdatering af integrationen tager hvert åbent betjeningspanel selv det nye kort, når Home Assistant er genstartet - browseren behøver ikke at blive genindlæst.

## Marketplace (HACS)

Den anbefalede måde. Market Ticker Ultra står på standardlisten i Marketplace - den butik, Home Assistant 2026.11 leveres med, HACS på tidligere versioner - så der er intet repository at tilføje:

[![Åbn Marketplace-repository på My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=market_ticker_ultra&category=Integration)

1. Klik på knappen ovenfor, eller åbn Marketplace (HACS) i Home Assistant, og søg efter "Market Ticker Ultra"
2. Klik på **Download**

## Manuelt

Hent `market_ticker_ultra.zip` fra den [seneste udgivelse](https://github.com/somansch/market_ticker_ultra/releases/latest), og pak indholdet ud i mappen `config/custom_components/market_ticker_ultra`:

```bash
mkdir -p custom_components/market_ticker_ultra
cd custom_components/market_ticker_ultra
wget https://github.com/somansch/market_ticker_ultra/releases/latest/download/market_ticker_ultra.zip
unzip market_ticker_ultra.zip
rm market_ticker_ultra.zip
```

En manuel installation kræver intet separat trin med en Lovelace-ressource til kortet: det ligger i samme træ, og integrationen leverer det og registrerer det selv ved hver start.
