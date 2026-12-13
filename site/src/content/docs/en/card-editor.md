---
title: "The visual editor"
description: "The editor's panels and tabs, and how every part of the card gets its own look."
---

What the card shows and how every element of it is drawn - colour, font, size, symbol, background - is set in the visual editor, no YAML and no card-mod required. It is the editor the [Annuals](https://github.com/somansch/annuals) and [TomTom](https://github.com/somansch/tomtom) cards have. The editor writes only what differs from the default, so a card configured entirely in the interface stays short in YAML. It is split into two panels:

| Panel | Tab | What it holds |
|---|---|---|
| **Settings** | **General** | Card title, format, groups or portfolio, instruments, entries, order, on click and the [link](../card/#linked-cards) to a Details card, hide amounts, and which [live editing](../card/#live-editing) buttons the card has. |
| | **Content** | What an entry shows, the table's rows and columns, what the details and the portfolio show, the chart's periods and type, and the news. |
| | **Animation** | Automatic change, effect, duration, seconds per instrument, endless loop. |
| **Layout** | **General** | The distance to the frame, the card title, the card's and the tiles' background, the gain and loss colours, the price alert symbols, and the live editing buttons' looks. |
| | **List** / **Portfolio** / **Price alerts** / **Table** / **Comparison** | How each part of an entry - or of the format - looks. |
| | **Pop-up** / **Details** | The pop-up's own background - a colour and an opacity in the place of the theme's -, and how each part of the details looks, the chart's lines included. |

The editor shows only what the chosen format can use. Every row carries an **"i"** with a sentence on what it does, and the logos are credited there: *Logos by [Elbstream](https://elbstream.com)*.

The editor on this site's [start page](../../#playground) is the same one.

## Making it your own

Every piece of text on the card - names, prices, changes, the figures, the headlines, the axes - has its own colour, size, bold, italic, capitals, underline and letter spacing. The chart's lines, grid and volume bars, the indicators, the dividers, the position's box, the alert symbols, the buttons and the backgrounds have their own colours, styles and sizes. A field left empty keeps the card's own look, which follows your theme, light or dark. Where a theme draws a frame of its own inside its cards, the card's content ends before it; **Distance to the frame** sets that distance by hand.

![The same dashboard with its own colours, fonts, symbols and backgrounds on every card](../../../assets/docs/market-ticker-card-customizing.jpg)
