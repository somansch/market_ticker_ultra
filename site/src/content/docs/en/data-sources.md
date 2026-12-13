---
title: "Data sources"
description: "Which source quotes what, and what happens when one is switched off or does not answer."
---

| Source | What it is asked for |
|---|---|
| **Yahoo Finance** | Stocks, funds, indices, futures, currencies and coins - and the charts, the key figures, the news and the earnings dates. |
| **Börse Frankfurt** | Xetra and Frankfurt listings, found by ISIN. |
| **ECB reference rates** | Currency pairs, once a day. |
| **Kraken** | Coins. |
| **gold-api.com** | Spot prices of gold, silver, platinum, palladium and copper. |

None of them needs an account or a key. A few things about how they are used:

- **A source that is switched off is not asked.** The search finds nothing there, and an instrument added from it is quoted by another source that lists the same instrument - or keeps its last quote.
- **A source that does not answer** is stood in for the same way, while it lasts: each instrument keeps its last quote, with the time it is from. After three failed polls in a row, a repair under **Settings → Repairs** says which source it is and why. Nothing needs doing - the repair goes away with the source's next answer.
- **Charts and key figures** come from the instrument's own source, or from the one standing in for it. **News and earnings dates** come from Yahoo Finance; for a listing from another source, the instrument is looked up there by its ISIN.
- **Closed markets** are not asked every few minutes for a price that cannot change: while all markets are closed, the quotes are fetched every 30 minutes at most.

The sources are switched on and off under [Settings](../settings/) → 🌐 **Data sources**.
