---
title: "The table"
description: "The Table format: columns, starting points, sorting and searching, and portfolios as rows."
---

The table lists the card's instruments as rows and shows the columns you choose. Wider than its card, it is moved sideways.

![Three table cards, each with its search field and its refresh button: Classic across the dashboard with ten columns, and under it Portfolio and Compact side by side with five columns each, a total line under the holdings](../../../assets/docs/market-ticker-card-table.jpg)

## Columns

Each column has a **value**, optionally a second, smaller value under it as its **subtitle**, and a **heading** - the value's name until you write another. Columns are added, removed and moved in the editor. What a column can show:

| | Values |
|---|---|
| **The instrument** | Name with its logo, name alone, symbol, exchange, symbol and exchange |
| **Its price** | Price, previous close, the day's high and low, the 52-week low and high, volume, the time of the price |
| **How it moved** | The day's change as an amount and in percent, the change over the last five trading days as an amount and in percent, and the **trend**: an arrow for how the price moved with the last update |
| **Curves** | A small curve of the day, of the last five trading days and of the last month |
| **Symbols** | The price alert's symbol - a click sets the alerts - and the symbol for new headlines, which opens them |
| **What is held** | Quantity, average price, both in one, value, share, today's gain as an amount and in percent, and the gain since the purchase as an amount and in percent |

What is held is offered where the card shows a portfolio. Every value drawn in the gain or loss colour can stand **as a pill**, per column; a column of pills is set on its middle.

## Starting points

**Compact** is a watchlist in five columns, **Portfolio** a portfolio in five, and both fit a card about 500 pixels wide without moving sideways. **Classic** has ten columns, for a card across the dashboard. **Automatic** takes Portfolio where the card shows portfolios only, and Compact otherwise. Change a column and the columns are the card's own from then on.

## In the table

A click on a heading sorts by that column - downwards, upwards with the second click, and back to the card's own order with the third. The **search field** beside the name's heading filters the rows by name or symbol as you type. The **refresh button** at the top right fetches the prices again and says how long ago they were fetched. With a portfolio in the card, a last line shows the **total**: value, today's change and gain in the base currency. Each of them has its own switch.

## Portfolios as rows

With **Rows** set to **Portfolios**, the table has one line per portfolio and the total of all of them under it: name, number of positions, value, share of the total, today's gain and the gain since the purchases - as amounts and in percent - and small curves of its [performance](../currencies/#performance) over the day, the last five trading days and the last month. These columns are chosen in a list of their own. A click on a portfolio shows its instruments in the same table, with an arrow back in the title line.

## Its look

Under **Layout → Table**, every part of the table has its own look: the refresh button with its symbol and background, the column headings, the dividing lines - colour, style, width, or none -, the logos, the values, the subtitles, the pills, the trend's arrows and the total's line.
