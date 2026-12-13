---
title: "Overview"
description: "What Market Ticker Ultra for Home Assistant does, who it is for, and the quick start."
---

Most ways of getting share prices into Home Assistant start with an account somewhere and an API key to paste, a daily request limit to stay under, and one sensor per symbol that still has to be turned into something worth looking at. Market Ticker Ultra asks public sources instead - Yahoo Finance, Börse Frankfurt, the European Central Bank, Kraken and gold-api.com - and brings its own dashboard card, so a portfolio is on the wall in a few minutes.

![One dashboard with every format of the card: a running ticker across the top, a compact row, a carousel of tiles, a portfolio with its ring, performance against the S&P 500 and its news, the price alerts, and the details of Apple with candlesticks, indicators, key figures and the position with its purchases and sales](/market_ticker_ultra/docs/market-ticker-card-overview.gif)

Typical reasons to use it:

- **See the markets at a glance** - a running ticker, a compact row, a carousel of tiles, a [table](card-table/) with the columns you choose or one instrument's full details, with [animations](card-formats/#animations) to move from one instrument to the next.
- **Watch any kind of instrument** - stocks, funds, ETFs, indices, futures, currency pairs, coins and precious metals, found by name, symbol or ISIN ([Instruments](instruments/)).
- **Keep track of what you own** - enter your purchases and sales, and every position gets its value and gain as sensors, with what sales have realised and what was paid in fees and taxes ([Purchases and sales](positions/)).
- **Several portfolios and watchlists** - group your instruments the way your brokers do, each portfolio added up in one base currency and compared with an index of your choice, such as the S&P 500 ([Setting up](setup/)).
- **All your portfolios in one view** - a table or a ticker with one line per portfolio: its value, what the day did to it and what it has gained, and a click away from its positions ([The table](card-table/)).
- **Get told when a price is reached** - [price alerts](price-alerts/) as binary sensors, announced through your phone, a messenger, a mail service or read out on a Sonos speaker, with texts you write yourself.
- **Read the news about what you hold** - the newest headlines for each instrument and for a whole portfolio, with the ones you have not seen yet counted and marked ([News](news/)).
- **Know when the next quarterly figures are due** - the earnings date in the details, marked where it is only an estimate.
- **A list beside its details** - a click in a table, a ticker, a portfolio or the price alerts shows the instrument in a Details card next to it; each list has its own ([Details and the pop-up](card-details/)).
- **Compare what you watch** - every instrument of a watchlist or a portfolio as a line of its change over a period, each switched off and on from the legend ([Formats](card-formats/)).
- **Everything from the card** - add, change and remove instruments, enter a purchase or set an alert without leaving the dashboard ([The card](card/)).
- **Make the card your own without YAML** - every colour, font, symbol and background is set in the interface, no YAML and no card-mod required ([The visual editor](card-editor/)).

**Architecture note:** a portfolio or watchlist is a config entry, and every instrument in it is a sub-entry of that entry - the same pattern Home Assistant uses for its own integrations with sub-items. Each instrument is its own device with its own sensors, found through the search on **Settings → Devices & Services**, and edited from its own menu there.

## Quick start

1. **Install** via [Marketplace (HACS)](installation/#marketplace-hacs) or [manually](installation/#manual).
2. **Settings → Devices & Services → Add Integration → "Market Ticker Ultra"** - this sets up the shared settings: update interval, base currency, logos and sources ([Setting up](setup/)). A first portfolio and a first watchlist are created with it.
3. On the integration's page, click **Add instrument** on a portfolio or a watchlist, search for it, pick the listing, and enter what you hold - or nothing, to only watch it ([Instruments](instruments/)).
4. Add the [dashboard card](card/) - search for "Market Ticker Ultra" in the card picker, or pick one of the integration's entities and take one of the cards suggested for it.
5. Want to be told when a price is reached? Set a [price alert](price-alerts/) on the instrument and choose the recipients in the [settings](settings/).

That is the whole setup. The other pages cover the individual features and options in more depth.
