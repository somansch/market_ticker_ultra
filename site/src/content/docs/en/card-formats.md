---
title: "Formats and animations"
description: "The card's eight formats, portfolios as entries, the animations, the price alerts and the comparison."
---

| Format | What it shows |
|---|---|
| **Ticker** | A running band of instruments: logo, name, price and change. |
| **Compact row** | One instrument at a time, with the curve of the day, moving on to the next. |
| **Carousel** | Tiles side by side, as many as fit, moving on. |
| **Details** | One instrument's [details](../card-details/) on the card itself, with arrows to step through the others. |
| **Portfolio** | One [portfolio](../card-portfolio/): its shares, its performance beside its index, and its news. |
| **Table** | Instruments - or whole portfolios - as rows of a [table](../card-table/), with the columns you choose. |
| **Price alerts** | Every instrument with its limits, and where the price stands between them. |
| **Comparison** | Every instrument as a line: its change in percent over a period. |

## Portfolios as entries

In the ticker, the compact row and the carousel, **Entries** can be set to **Portfolios**: one entry per portfolio, with its value in the base currency in the place of the price, today's change, and - where the format draws one - the curve of its performance over the day. A click on a portfolio opens the details of its first position, and the pop-up's arrows then lead through the positions of that portfolio.

## Animations

The compact row and the carousel move on by themselves, with an effect of your choice: **Slide**, **Cross-fade**, **Roll up**, **Split-flap** and **Zoom fade** for the row, **Slide**, **Continuous glide**, **Focus**, **Staggered fade-in** and **Coverflow** for the carousel. **Duration** sets how long the change takes, **Seconds per instrument** how long each one stands, and **Endless loop** puts the first right after the last. Both pause while the pointer is over the card.

![The compact row moving on with each of its five effects](/market_ticker_ultra/docs/market-ticker-card-animations-compact.gif)

![The carousel moving on with each of its five effects](/market_ticker_ultra/docs/market-ticker-card-animations-carousel.gif)

## Price alerts

Every instrument of the card in a line: the alert symbol, its logo and name, the lower limit, a track with a mark where the price stands, and the upper limit. The symbol has three looks - no alert set, an alert set, and an alert on - and a limit that is reached takes the alert's colour. Instruments without an alert are listed too, so an alert is set from here with one click on the symbol (administrators only).

How alerts work and who is told is on the [Price alerts](../price-alerts/) page.

## Comparison

Every instrument of the card as a line: how its price has changed since the period began, in percent - all starting at nought, so instruments at very different prices can be read against one another. The card takes a watchlist as well as a portfolio or a choice of your own under **Instruments**; what is held plays no part, and each price counts in its instrument's own currency.

![A comparison of four car makers over one year: a line for each, the periods above them, and the legend with each one's change - a click on an entry hides its line](/market_ticker_ultra/docs/market-ticker-card-comparison.gif)

Above the chart stand the periods and the legend with each instrument's change over the period. A click on an entry of the legend switches its line off, a second one on again, and the scale follows the lines that are left - the way to read a few of many. Each instrument is drawn in its own [colour](../instruments/#own-logo-colour-and-tradingview-link), where it has one. The heading, the periods offered and the one the card starts with are set under Content → Performance.
