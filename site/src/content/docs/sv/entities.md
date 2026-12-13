---
title: "Skapade entiteter"
description: "Varje sensor och binär sensor som integrationen skapar, med dess attribut."
---

Varje instrument är en egen enhet, uppkallad efter instrumentet, i gruppen det tillhör. Summorna ligger på en enhet, ”Market Ticker Ultra”, i posten ”⚙ Inställningar”.

| Entitet | Beskrivning |
|---|---|
| `sensor.<instrument>` | En per instrument. Tillståndet är den senaste kursen, i instrumentets valuta – i punkter för ett index. |
| `sensor.<instrument>_position_value` | Bara instrument i en portfölj med något innehav. Innehavets värde, i instrumentets valuta. |
| `sensor.<instrument>_gain` | Samma instrument. Innehavets vinst eller förlust, i instrumentets valuta. |
| `binary_sensor.<instrument>_alert_below` / `_alert_above` | En per gräns som är inställd. `on` så länge kursen ligger på eller bortom den. |
| `sensor.market_ticker_ultra_<portfolio>_value` / `_gain` | Ett par per portfölj, i basvalutan. |
| `sensor.market_ticker_ultra_total_value` / `_total_gain` | Alla portföljer tillsammans, i basvalutan. Otillgänglig så länge det inte finns något innehav någonstans. |
| `sensor.market_ticker_ultra_last_update` | När källorna senast svarade, som tidsstämpel. Diagnostik. |

## Kurssensorns attribut

| Attribut | Beskrivning |
|---|---|
| `symbol`, `isin` | Symbolen hos källan, och ISIN där ett är känt. |
| `source` | Källan som kursen kommer från – instrumentets egen, eller den som ersätter den den här gången. |
| `change`, `change_percent` | Förändringen mot föregående stängning, som belopp och i procent. |
| `previous_close`, `day_low`, `day_high` | Föregående stängning och dagens intervall. |
| `fifty_two_week_low`, `fifty_two_week_high` | Intervallet för de senaste 52 veckorna. |
| `volume` | Enheter som handlats i dag. |
| `market_state` | Om marknaden är öppen, stängd, i förhandel eller i efterhandel. |
| `quote_time` | När kursen är från, i ISO-format. |
| `trend`, `trend_change` | Hur kursen rörde sig vid senaste uppdateringen – `up`, `down` eller `flat` – och med hur mycket. Inte förändringen mot föregående stängning. |
| `exchange`, `instrument_type`, `instrument_name` | Börsen, typen av instrument (`EQUITY`, `ETF`, `INDEX`, `CURRENCY`, `CRYPTOCURRENCY`, ...) och dess namn hos källan. |

## De övriga sensorernas attribut

| Sensor | Attribut |
|---|---|
| `..._position_value` | `quantity`, `average_price`, `cost` |
| `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._alert_below` / `_alert_above` | `limit`, `price`, `currency` |
| Portfölj och totalt `..._value` | `cost`, `day_change`, `positions`, `not_converted` (innehav utan växelkurs), `rates_date` (dagen för de ECB-kurser som användes) |
| Portfölj och totalt `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._last_update` | `error` (det senaste felet, om något), `instruments` (hur många det finns) |
