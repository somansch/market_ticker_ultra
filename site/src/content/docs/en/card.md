---
title: "The card"
description: "Adding the card, choosing what it shows, what a click does, its size, linked cards and live editing."
---

Market Ticker Ultra bundles its own card (`custom:market-ticker-ultra-card`). There is no separate frontend package to install: it ships with the integration and registers itself, including the entry under **Settings → Dashboards → Resources**. After an update of the integration, every open dashboard takes the new card on its own once Home Assistant has restarted - no reload of the browser needed.

Add it the normal way - search for "Market Ticker Ultra" in the card picker - or **by entity**: picking an instrument's sensor offers the card as its details, as a compact row or as its price alerts; picking one of the sums offers the ticker, the portfolio or all price alerts.

You can try the card, with its editor, on this site's [start page](../../#playground).

## What it shows

The card has eight [formats](../card-formats/): Ticker, Compact row, Carousel, Details, Portfolio, Table, Price alerts and Comparison.

Which instruments a card shows is chosen by **Groups** - one, several or all - or one by one under **Instruments**, in your own order. **Order** sorts them as listed, by name or by today's change; a table starts sorted by name, every other format as listed.

## On click

A click on an instrument opens its [details in a pop-up](../card-details/). **On click** can make it open the instrument's page at TradingView instead, show it in a Details card beside it ([Linked cards](#linked-cards)), or **Navigate** to a dashboard or a view of your choice.

## Card size

In a **sections** view the card takes the width and height it is given in its **Layout** tab. What an entry shows - logo, symbol, name, price, change, curve - is switched under **What an entry shows** (Settings → Content), so a narrow card can drop the name for the symbol, or the curve, and still read well:

![Cards of different widths side by side: rows with and without logo, name or curve, a narrow ticker, and carousels of different sizes](/market_ticker_ultra/docs/market-ticker-card-mixed-sizing.gif)

## Linked cards

A list on the left, the details of whatever is clicked on the right: a card in any format with entries to click - the table, the ticker, the compact row, the carousel, the portfolio, the price alerts - can hand its instrument to a card in the Details format instead of opening the pop-up.

1. In the list's card, set **On click** to **Show in Details card** and give it a **Link**: a name of your choice, such as `watchlist`.
2. In the Details card, enter the same name under **Link**.

![A table of a watchlist on the left and a Details card on the right: each click on a row marks it and shows that instrument's chart, key figures and news in the Details card](/market_ticker_ultra/docs/market-ticker-card-link-cards.gif)

The instrument on show is marked in the list, and the mark follows when the Details card is stepped with its arrows or its list. Cards with different names are different pairs: a watchlist with its Details card and, under it, a portfolio with another one, each under its own name. Several Details cards may carry the same name, and so may several lists.

The Details card shows an instrument that is one of its own - give it the same **Groups** or **Instruments** as the list. What was chosen holds for as long as the page is open; after a reload the Details card starts with the instrument set in its editor.

## Live editing

For administrators, the card carries three buttons: a **+** to add an instrument, a **pencil** to change one - its whole [menu](../instruments/#changing-an-instrument), from purchases to alerts - and a **trash can** to remove one after asking once. They appear while the pointer is over an instrument, and stand at the top right of the details. Each can be switched off, and has its own symbol, colour and size.

![A compact row of Apple: its pencil opens the instrument's menu, a click opens the details pop-up, the pointer over the chart shows the values at that day, and the eyes hide indicators from the chart](/market_ticker_ultra/docs/market-ticker-card-actions.gif)
