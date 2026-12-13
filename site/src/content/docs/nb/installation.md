---
title: "Installasjon"
description: "Installere Market Ticker Ultra gjennom Marketplace (HACS) eller for hånd."
---

Krever Home Assistant **2025.3** eller nyere.

## Hva du får

To ting, i én nedlasting:

- Selve **integrasjonen**.
- **[Dashbordkortet](../card/)**. Det er ingen egen frontend-pakke å installere: det følger med integrasjonen og registrerer seg selv, også oppføringen under **Innstillinger → Dashbord → Ressurser**. Etter en oppdatering av integrasjonen tar hvert åpne dashbord i bruk det nye kortet av seg selv når Home Assistant har startet på nytt – nettleseren trenger ikke lastes på nytt.

## Marketplace (HACS)

Den anbefalte måten. Market Ticker Ultra står i standardlisten til Marketplace – butikken Home Assistant 2026.11 leveres med, HACS i tidligere versjoner – så det er ikke noe repo å legge til:

[![Åpne Marketplace-repoet i My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=market_ticker_ultra&category=Integration)

1. Klikk på knappen ovenfor, eller åpne Marketplace (HACS) i Home Assistant og søk etter «Market Ticker Ultra»
2. Klikk på **Last ned (Download)**

## Manuelt

Last ned `market_ticker_ultra.zip` fra [den nyeste utgivelsen](https://github.com/somansch/market_ticker_ultra/releases/latest) og pakk ut innholdet til mappen `config/custom_components/market_ticker_ultra`:

```bash
mkdir -p custom_components/market_ticker_ultra
cd custom_components/market_ticker_ultra
wget https://github.com/somansch/market_ticker_ultra/releases/latest/download/market_ticker_ultra.zip
unzip market_ticker_ultra.zip
rm market_ticker_ultra.zip
```

En manuell installasjon trenger ikke noe eget steg med en Lovelace-ressurs for kortet: det ligger i samme mappetre, og integrasjonen leverer det og registrerer det selv ved hver oppstart.
