---
title: "Installation"
description: "Installing Market Ticker Ultra through the Marketplace (HACS) or by hand."
---

Needs Home Assistant **2025.3** or newer.

## What you get

Two things, in one download:

- The **integration** itself.
- The **[dashboard card](../card/)**. There is no separate frontend package to install: it ships with the integration and registers itself, including the entry under **Settings → Dashboards → Resources**. After an update of the integration, every open dashboard takes the new card on its own once Home Assistant has restarted - no reload of the browser needed.

## Marketplace (HACS)

The recommended way. Market Ticker Ultra is in the default list of the Marketplace - the store Home Assistant 2026.11 ships, HACS on earlier versions - so there is no repository to add:

[![Open Marketplace repository on My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=market_ticker_ultra&category=Integration)

1. Click the button above, or open Marketplace (HACS) in Home Assistant and search for "Market Ticker Ultra"
2. Click **Download**

## Manual

Download `market_ticker_ultra.zip` from the [latest release](https://github.com/somansch/market_ticker_ultra/releases/latest) and extract its contents to the `config/custom_components/market_ticker_ultra` directory:

```bash
mkdir -p custom_components/market_ticker_ultra
cd custom_components/market_ticker_ultra
wget https://github.com/somansch/market_ticker_ultra/releases/latest/download/market_ticker_ultra.zip
unzip market_ticker_ultra.zip
rm market_ticker_ultra.zip
```

A manual install needs no separate Lovelace resource step for the card: it sits in the same tree, and the integration serves it and registers it itself on every startup.
