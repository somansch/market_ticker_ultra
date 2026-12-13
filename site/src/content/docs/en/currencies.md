---
title: "Currencies and performance"
description: "The base currency positions are added up in, and how a portfolio's performance is measured."
---

## Base currency

Every position is added up in the base currency from [Settings](../settings/). A position in another currency is converted at the European Central Bank's daily reference rate; the portfolio's value sensor says which day's rates it used, and which positions could not be converted. An instrument's own sensors stay in its own currency - unless it is [shown in the base currency](../instruments/#another-listing-another-currency).

When you change the base currency, the long-term statistics of every sensor that was in the old one - the portfolios' sums, spot metals, converted instruments - are cleared and start afresh. A few minutes after every start and every change of the settings, the integration also looks whether the statistics of one of its sensors are still in another unit than the sensor reports, and clears those: Home Assistant writes nothing to such a series.

## Performance

The [portfolio format](../card-portfolio/) draws the portfolio's return over a period - one day to the whole period - beside the index set for its group. It is a **time-weighted return**: a purchase or a sale in the middle of the period does not count as a gain or a loss, so the line compares how the holdings did, not how much money was put in. An instrument without a price series is left out and named under the chart.
