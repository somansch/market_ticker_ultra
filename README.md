<!-- ha-marketplace:exclude-start -->
# <img src="https://raw.githubusercontent.com/somansch/market_ticker_ultra/main/custom_components/market_ticker_ultra/brand/icon.png" width="40" height="40" align="top"> Market Ticker Ultra for Home Assistant - live quotes, portfolios and news, no account, no API key

[![Marketplace (HACS)](https://img.shields.io/badge/Marketplace%20%28HACS%29-Default-41BDF5?style=for-the-badge&logo=homeassistantcommunitystore&logoColor=white)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=market_ticker_ultra&category=Integration)
[![Home Assistant](https://img.shields.io/badge/Home%20Assistant-2025.3%2B-41BDF5?style=for-the-badge&logo=homeassistant&logoColor=white)](https://www.home-assistant.io/)
[![License](https://img.shields.io/github/license/somansch/market_ticker_ultra?style=for-the-badge)](https://github.com/somansch/market_ticker_ultra/blob/main/LICENSE)
[![Downloads](https://img.shields.io/github/downloads/somansch/market_ticker_ultra/total?style=for-the-badge&label=Downloads)](https://github.com/somansch/market_ticker_ultra/releases)
[![Downloads latest](https://img.shields.io/github/downloads/somansch/market_ticker_ultra/latest/total?style=for-the-badge&label=Downloads%20latest)](https://github.com/somansch/market_ticker_ultra/releases/latest)
[![Version](https://img.shields.io/github/v/release/somansch/market_ticker_ultra?style=for-the-badge&label=Version&color=e83ef7)](https://github.com/somansch/market_ticker_ultra/releases/latest) <!-- ha-marketplace:exclude-end -->
[![Website](https://img.shields.io/badge/Website-Docs%20%26%20Live%20Demo-E17000?style=for-the-badge)](https://somansch.github.io/market_ticker_ultra/)
[![Buy me a coffee](https://img.shields.io/badge/-Buy%20me%20a%20%E2%98%95%2F%F0%9F%8D%BA-ff6b6b?style=for-the-badge&logo=buymeacoffee&logoColor=white)](https://buymeacoffee.com/ou4lgpvlju)

**Available languages:** English, Deutsch, Français, Nederlands, Polski, Español, Italiano, Português (Brasil), Русский, Svenska, 简体中文, Čeština, Norsk bokmål, Dansk, Türkçe, Slovenčina, Lietuvių, Suomi, 日本語

<img src="https://raw.githubusercontent.com/somansch/market_ticker_ultra/main/docs/market-ticker-card-overview.gif" alt="One dashboard with every format of the card: a running ticker across the top, a compact row, a carousel of tiles, a portfolio with its ring, performance against the S&P 500 and its news, the price alerts, and the details of Apple with candlesticks, indicators, key figures and the position with its purchases and sales" width="90%">

**[Website and documentation](https://somansch.github.io/market_ticker_ultra/)** - try the card live in your browser, and read how every part works, in 19 languages.

## Overview

Most ways of getting share prices into Home Assistant start with an account somewhere and an API key to paste, a daily request limit to stay under, and one sensor per symbol that still has to be turned into something worth looking at. Market Ticker Ultra asks public sources instead - Yahoo Finance, Börse Frankfurt, the European Central Bank, Kraken and gold-api.com - and brings its own dashboard card, so a portfolio is on the wall in a few minutes.

Typical reasons to use it:
- **See the markets at a glance** - a running ticker, a compact row, a carousel of tiles, a [table](https://somansch.github.io/market_ticker_ultra/docs/card-table/) with the columns you choose or one instrument's full details, with six [animations](https://somansch.github.io/market_ticker_ultra/docs/card-formats/#animations) to move from one instrument to the next.
- **Watch any kind of instrument** - stocks, funds, ETFs, indices, futures, currency pairs, coins and precious metals, found by name, symbol or ISIN ([Adding an instrument](https://somansch.github.io/market_ticker_ultra/docs/instruments/)).
- **Keep track of what you own** - enter your purchases and sales, and every position gets its value and gain as sensors, with what sales have realised and what was paid in fees and taxes ([Purchases and sales](https://somansch.github.io/market_ticker_ultra/docs/positions/)).
- **Several portfolios and watchlists** - group your instruments the way your brokers do, each portfolio added up in one base currency and compared with an index of your choice, such as the S&P 500 ([Groups](https://somansch.github.io/market_ticker_ultra/docs/setup/#groups-portfolios-and-watchlists)).
- **All your portfolios in one view** - a table or a ticker with one line per portfolio: its value, what the day did to it and what it has gained, and a click away from its positions ([Portfolios as rows](https://somansch.github.io/market_ticker_ultra/docs/card-table/#portfolios-as-rows)).
- **Get told when a price is reached** - [price alerts](https://somansch.github.io/market_ticker_ultra/docs/price-alerts/) as binary sensors, announced through your phone, a messenger, a mail service or read out on a Sonos speaker, with texts you write yourself.
- **Read the news about what you hold** - the newest headlines for each instrument and for a whole portfolio, with the ones you have not seen yet counted and marked ([News](https://somansch.github.io/market_ticker_ultra/docs/news/)).
- **Know when the next quarterly figures are due** - the earnings date in the details, marked where it is only an estimate.
- **A list beside its details** - a click in a table, a ticker, a portfolio or the price alerts shows the instrument in a Details card next to it; each list has its own ([Linked cards](https://somansch.github.io/market_ticker_ultra/docs/card/#linked-cards)).
- **Compare what you watch** - every instrument of a watchlist or a portfolio as a line of its change over a period, each switched off and on from the legend ([The comparison format](https://somansch.github.io/market_ticker_ultra/docs/card-formats/#comparison)).
- **Everything from the card** - add, change and remove instruments, enter a purchase or set an alert without leaving the dashboard ([Live editing](https://somansch.github.io/market_ticker_ultra/docs/card/#live-editing)).
- **Make the card your own without YAML** - the same visual editor as the [Annuals](https://github.com/somansch/annuals) and [TomTom](https://github.com/somansch/tomtom) cards: every colour, font, symbol and background is set in the interface, no YAML and no card-mod required ([The visual editor](https://somansch.github.io/market_ticker_ultra/docs/card-editor/)).

**Architecture note:** a portfolio or watchlist is a config entry, and every instrument in it is a sub-entry of that entry - the same pattern Home Assistant uses for its own integrations with sub-items. Each instrument is its own device with its own sensors, found through the search on **Settings → Devices & Services**, and edited from its own menu there.

## Quick start

1. **Install** via [Marketplace (HACS)](#marketplace-hacs) (or [manually](#manual)).
2. **Settings → Devices & Services → Add Integration → "Market Ticker Ultra"** - this sets up the shared settings: update interval, base currency, logos and sources ([First-time setup](https://somansch.github.io/market_ticker_ultra/docs/setup/)). A first portfolio and a first watchlist are created with it.
3. On the integration's page, click **Add instrument** on a portfolio or a watchlist, search for it, pick the listing, and enter what you hold - or nothing, to only watch it ([Adding an instrument](https://somansch.github.io/market_ticker_ultra/docs/instruments/)).
4. Add the [dashboard card](https://somansch.github.io/market_ticker_ultra/docs/card/) - search for "Market Ticker Ultra" in the card picker, or pick one of the integration's entities and take one of the cards suggested for it.
5. Want to be told when a price is reached? Set a [price alert](https://somansch.github.io/market_ticker_ultra/docs/price-alerts/) on the instrument and choose the recipients in the [settings](https://somansch.github.io/market_ticker_ultra/docs/settings/).

That's the whole setup. The [documentation](https://somansch.github.io/market_ticker_ultra/docs/) covers the individual features and options in more depth.

## Documentation

The documentation lives on the [website](https://somansch.github.io/market_ticker_ultra/docs/):

- [Setting up](https://somansch.github.io/market_ticker_ultra/docs/setup/) and [Settings](https://somansch.github.io/market_ticker_ultra/docs/settings/) - the shared settings, portfolios and watchlists
- [Instruments](https://somansch.github.io/market_ticker_ultra/docs/instruments/) and [Purchases and sales](https://somansch.github.io/market_ticker_ultra/docs/positions/) - adding and changing an instrument, another listing or currency, own logo and colour
- [Data sources](https://somansch.github.io/market_ticker_ultra/docs/data-sources/) - which source quotes what, and what happens when one does not answer
- [Currencies and performance](https://somansch.github.io/market_ticker_ultra/docs/currencies/) and [News and earnings](https://somansch.github.io/market_ticker_ultra/docs/news/)
- [Created entities](https://somansch.github.io/market_ticker_ultra/docs/entities/) - every sensor and every attribute, for your own templates
- [Price alerts](https://somansch.github.io/market_ticker_ultra/docs/price-alerts/) - recipients, texts and the event for automations
- [The card](https://somansch.github.io/market_ticker_ultra/docs/card/), its [formats and animations](https://somansch.github.io/market_ticker_ultra/docs/card-formats/), [the portfolio](https://somansch.github.io/market_ticker_ultra/docs/card-portfolio/), [the table](https://somansch.github.io/market_ticker_ultra/docs/card-table/), [details and the pop-up](https://somansch.github.io/market_ticker_ultra/docs/card-details/) and the [visual editor](https://somansch.github.io/market_ticker_ultra/docs/card-editor/)

## Installation

### Marketplace (HACS)

The recommended way. Market Ticker Ultra is in the default list of the Marketplace - the store Home Assistant 2026.11 ships, HACS on earlier versions - so there is no repository to add:

[![Open Marketplace repository on My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=market_ticker_ultra&category=Integration)

1. Click the button above, or open Marketplace (HACS) in Home Assistant and search for "Market Ticker Ultra"
2. Click **Download**

### Manual

Download `market_ticker_ultra.zip` from the [latest release](https://github.com/somansch/market_ticker_ultra/releases/latest) and extract its contents to the `config/custom_components/market_ticker_ultra` directory:

```bash
mkdir -p custom_components/market_ticker_ultra
cd custom_components/market_ticker_ultra
wget https://github.com/somansch/market_ticker_ultra/releases/latest/download/market_ticker_ultra.zip
unzip market_ticker_ultra.zip
rm market_ticker_ultra.zip
```

A manual install needs no separate Lovelace resource step for the [dashboard card](https://somansch.github.io/market_ticker_ultra/docs/card/): it sits in the same tree, and the integration serves it and registers it itself on every startup.

## Disclaimer

Market Ticker Ultra shows prices from public sources as they come. They can be delayed, incomplete or wrong, and nothing here is investment advice. Yahoo Finance, Börse Frankfurt, the European Central Bank, Kraken, gold-api.com, Google News, TradingView and Elbstream are not affiliated with this project.

## Help and Contribution

If you find a problem, feel free to open an issue and I will do my best to help. If you have something to contribute, your help is greatly appreciated! If you want to add a new feature, please open an issue first before working on the pull request so we can discuss the details.

---

[![Buy Me A Coffee](https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png)](https://buymeacoffee.com/ou4lgpvlju)
