---
title: "Asennus"
description: "Market Ticker Ultran asennus Marketplacen (HACS) kautta tai käsin."
---

Vaatii Home Assistantin version **2025.3** tai uudemman.

## Mitä saat

Kaksi asiaa yhdellä latauksella:

- Itse **integraation**.
- **[Kojelautakortin](../card/)**. Erillistä frontend-pakettia ei tarvitse asentaa: kortti tulee integraation mukana ja rekisteröi itsensä, myös merkinnän kohtaan **Asetukset → Kojelaudat → Resurssit**. Integraation päivityksen jälkeen jokainen avoin kojelauta ottaa uuden kortin käyttöön itsestään, kun Home Assistant on käynnistynyt uudelleen - selainta ei tarvitse ladata uudelleen.

## Marketplace (HACS)

Suositeltu tapa. Market Ticker Ultra on Marketplacen oletuslistassa - Marketplace on kauppa, joka tulee Home Assistant 2026.11:n mukana, aiemmissa versioissa HACS - joten repositoriota ei tarvitse lisätä:

[![Avaa Marketplacen repositorio My Home Assistantissa](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=market_ticker_ultra&category=Integration)

1. Napsauta yllä olevaa painiketta tai avaa Marketplace (HACS) Home Assistantissa ja hae "Market Ticker Ultra"
2. Napsauta **Lataa**

## Manuaalisesti

Lataa `market_ticker_ultra.zip` [uusimmasta julkaisusta](https://github.com/somansch/market_ticker_ultra/releases/latest) ja pura sen sisältö hakemistoon `config/custom_components/market_ticker_ultra`:

```bash
mkdir -p custom_components/market_ticker_ultra
cd custom_components/market_ticker_ultra
wget https://github.com/somansch/market_ticker_ultra/releases/latest/download/market_ticker_ultra.zip
unzip market_ticker_ultra.zip
rm market_ticker_ultra.zip
```

Manuaalinen asennus ei vaadi kortille erillistä Lovelace-resurssin lisäämistä: kortti on samassa hakemistopuussa, ja integraatio tarjoaa sen ja rekisteröi sen itse jokaisella käynnistyksellä.
