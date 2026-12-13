---
title: "Created entities"
description: "Every sensor and binary sensor the integration creates, with its attributes."
---

Every instrument is its own device, named after the instrument, in the group it belongs to. The sums sit on one device, "Market Ticker Ultra", of the "⚙ Settings" entry.

| Entity | Description |
|---|---|
| `sensor.<instrument>` | One per instrument. State is the last price, in the instrument's currency - in points for an index. |
| `sensor.<instrument>_position_value` | Instruments in a portfolio with something held only. The value of what is held, in the instrument's currency. |
| `sensor.<instrument>_gain` | Same instruments. The gain or loss of what is held, in the instrument's currency. |
| `binary_sensor.<instrument>_alert_below` / `_alert_above` | One per limit that is set. `on` while the price is at or beyond it. |
| `sensor.market_ticker_ultra_<portfolio>_value` / `_gain` | One pair per portfolio, in the base currency. |
| `sensor.market_ticker_ultra_total_value` / `_total_gain` | Every portfolio together, in the base currency. Unavailable while nothing is held anywhere. |
| `sensor.market_ticker_ultra_last_update` | When the sources last answered, as a timestamp. Diagnostic. |

## Attributes of the price sensor

| Attribute | Description |
|---|---|
| `symbol`, `isin` | The symbol at its source, and the ISIN where one is known. |
| `source` | The source the quote is from - the instrument's own, or the one standing in for it this time. |
| `change`, `change_percent` | The change against the previous close, as an amount and in percent. |
| `previous_close`, `day_low`, `day_high` | The previous close and today's range. |
| `fifty_two_week_low`, `fifty_two_week_high` | The range of the last 52 weeks. |
| `volume` | Units traded today. |
| `market_state` | Whether the market is open, closed, in pre-market or in after hours. |
| `quote_time` | When the quote is from, ISO format. |
| `trend`, `trend_change` | How the price moved with the last update - `up`, `down` or `flat` - and by how much. Not the change against the previous close. |
| `exchange`, `instrument_type`, `instrument_name` | The exchange, the kind of instrument (`EQUITY`, `ETF`, `INDEX`, `CURRENCY`, `CRYPTOCURRENCY`, ...) and its name at the source. |

## Attributes of the other sensors

| Sensor | Attributes |
|---|---|
| `..._position_value` | `quantity`, `average_price`, `cost` |
| `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._alert_below` / `_alert_above` | `limit`, `price`, `currency` |
| Portfolio and total `..._value` | `cost`, `day_change`, `positions`, `not_converted` (positions without an exchange rate), `rates_date` (the day of the ECB rates used) |
| Portfolio and total `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._last_update` | `error` (the last error, if any), `instruments` (how many there are) |
