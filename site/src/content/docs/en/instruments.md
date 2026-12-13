---
title: "Instruments"
description: "Adding an instrument, its menu, another listing or currency, and its own logo, colour and TradingView link."
---

## Adding an instrument

Click **Add instrument** on the group it belongs in.

1. **Find an instrument** - search by name, by symbol or by ISIN: *Apple*, *AAPL*, *US0378331005*, *S&P 500*, *EUR/USD*, *BTC*, *gold*. Every source that is switched on is asked at once.
2. **Choose the listing** - the same instrument is often listed at several exchanges and sources, in different currencies. Each line ends with the last price there and where it is from; a date behind a price means it is not from today. **Convert to** your base currency shows a listing in another currency in yours - see [Another listing, another currency](#another-listing-another-currency).
3. **Your holding** - the quantity, the purchase price per unit and, optionally, the date, fees and taxes. Leave it all empty to only watch the instrument.

## Changing an instrument

Each instrument has its own menu: **Settings → Devices & Services → Market Ticker Ultra**, the three dots on the instrument, **Reconfigure** - or the pencil on the [card](../card/#live-editing). The menu's heading sums up what is held:

![The menu of Apple: Rename, Change the listing, Move to another group, Add a purchase, Add a sale, Change a purchase or sale, Remove purchases and sales, Price alerts, Colour, Currency, Own logo and TradingView link, under a line with the purchases entered, the quantity held, the average price and what was realised](../../../assets/docs/market-ticker-card-live-edit.jpg)

| Entry | What it does |
|---|---|
| ✏️ **Rename** | The name its device and sensors are called. |
| 🏛️ **Change the listing** | Another exchange or source for the same instrument - see [below](#another-listing-another-currency). |
| 📂 **Move to another group** | Into another portfolio or watchlist. Its sensors stay the same. |
| ➕ **Add a purchase** | One more purchase - see [Purchases and sales](../positions/). |
| ➖ **Add a sale** | A sale. Offered while something is held. |
| ✏️ **Change a purchase or sale** | Pick one of them and correct its quantity, price, date, fees or taxes - or take it out. |
| 🗑️ **Remove purchases and sales** | Tick what should go. Removing all of them leaves an instrument that is only watched. |
| 🔔 **Price alerts** | A lower and an upper limit - see [Price alerts](../price-alerts/). |
| 💱 **Currency** | Shown in the base currency, or in the one its exchange quotes in - see [below](#another-listing-another-currency). |
| 🎨 **Colour**, 🖼️ **Own logo**, 📈 **TradingView link** | See [below](#own-logo-colour-and-tradingview-link). |

## Another listing, another currency

A share is often listed at several exchanges, and not every one of them trades it much: a listing with a handful of prices a day gives a chart of a few straight strokes. Two entries of the menu are for that.

- **Change the listing** searches for the instrument again - by its ISIN where that is known, else by its name - and lets you choose another exchange or source from the same list as when adding it. Its name, purchases and sales, alerts, colour, logo and sensors stay; the TradingView link follows the new listing.
- **Currency** has one switch, **Convert to** your base currency. Switched on, an instrument quoted in another currency is shown in yours: its price, previous close, day's and 52-week range, market cap and EPS at the European Central Bank's reference rate of the day, and each point of its chart at the rate of its own day. The same switch stands under the list of listings, so a listing in another currency can be chosen and converted in one step.

What to know about a converted instrument:

- It is **not the price it trades at** in your currency. The ECB fixes one rate per working day; between two fixings the figure moves with the share only.
- Its **change includes the currency's**: a share that gains 1 % while its currency loses 1 % stands still.
- The rate comes from the ECB's euro reference rates, so one currency is converted into another by way of the euro. A currency the ECB publishes no rate for cannot be converted, and the dialog says so.
- **Purchases, sales and price alerts are not converted.** Their figures count as the currency the instrument is shown in from then on - enter them the way your broker's statement has them.
- Where the currency of an instrument changes - by the switch or by a listing in another currency - the **long-term statistics** of its price, position value and gain sensors are cleared and start afresh: Home Assistant does not continue a series whose unit has changed.

## Own logo, colour and TradingView link

- **Colour** - the colour the instrument is drawn in where the card shows a portfolio's shares: in the ring, on the share bar and on a tile. Choose one of Home Assistant's colours, or type a value such as `#009999`. Empty, the card picks one.
- **Own logo** - an image of your own, for an instrument without a logo or in place of the one it has: PNG, JPG, WebP, GIF or SVG, up to 1 MB, a square one fits best. It is kept in your configuration folder, under `market_ticker_ultra/logos`, and shown with the logos switched off too. Only someone signed in to Home Assistant can fetch it: the card is given an address that Home Assistant has signed for a day, and gets a new one in good time - so a dashboard that stays open for weeks keeps its pictures.
- **TradingView link** - the card links an instrument's details to its page at TradingView. The symbol for that is worked out from what the source calls the instrument; the form shows the one in use, and takes your own in TradingView's spelling - the exchange, a colon, the ticker, such as `NASDAQ:AAPL`. Where nothing can be worked out, the card shows no link rather than one to a wrong page.
