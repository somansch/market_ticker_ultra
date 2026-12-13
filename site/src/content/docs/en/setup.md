---
title: "Setting up"
description: "The first-time setup with the shared settings, and the groups: portfolios and watchlists."
---

## First-time setup

The first time you go to **Settings → Devices & Services → Add Integration → "Market Ticker Ultra"**, it asks for the settings every group shares:

| Setting | What it does |
|---|---|
| **Update interval** | How often the quotes are fetched while a market is open - 5 minutes unless you say otherwise, 1 to 120. While all markets are closed, they are fetched every 30 minutes at most. |
| **Base currency** | The currency all positions are added up in, as a three-letter code - USD, EUR, CHF. |
| **Logos** | Each instrument with its logo on the card. Switched off, the card shows initials - and your [own logos](../instruments/#own-logo-colour-and-tradingview-link). |
| **Sources** | Where quotes may come from - see [Data sources](../data-sources/). At least one is needed. |

That creates the **"⚙ Settings"** entry, together with a first portfolio and a first watchlist. Everything here can be changed later, under [Settings](../settings/).

## Groups: portfolios and watchlists

Every instrument belongs to a group, and a group is one of two kinds:

- A **portfolio** adds up what is held. Its instruments get position sensors, and the portfolio gets a value and a gain of its own.
- A **watchlist** is only watched. Purchases entered on an instrument in a watchlist are kept with it, but they count in no sum.

Add another group with **Add group** on the integration's page - a name, the kind, and for a portfolio the **Index to compare with**: the index its [performance](../currencies/#performance) is set beside on the card. Choose one from the list, or type any symbol of Yahoo Finance, such as `^GSPC` for the S&P 500 or `^IXIC` for the Nasdaq Composite. **Configure** on the group changes all three later; turning a portfolio into a watchlist takes its sums away again.

Next: [add your instruments](../instruments/).
