---
title: "Entidades creadas"
description: "Todos los sensores y sensores binarios que crea la integración, con sus atributos."
---

Cada activo es un dispositivo propio, con el nombre del activo, en el grupo al que pertenece. Las sumas están en un dispositivo, "Market Ticker Ultra", de la entrada "⚙ Configuración".

| Entidad | Descripción |
|---|---|
| `sensor.<instrument>` | Uno por activo. El estado es el último precio, en la moneda del activo - en puntos para un índice. |
| `sensor.<instrument>_position_value` | Solo activos de una cartera de los que se tiene algo. El valor de lo que se tiene, en la moneda del activo. |
| `sensor.<instrument>_gain` | Los mismos activos. La ganancia o pérdida de lo que se tiene, en la moneda del activo. |
| `binary_sensor.<instrument>_alert_below` / `_alert_above` | Uno por cada límite fijado. `on` mientras el precio lo alcanza o lo rebasa. |
| `sensor.market_ticker_ultra_<portfolio>_value` / `_gain` | Un par por cartera, en la moneda base. |
| `sensor.market_ticker_ultra_total_value` / `_total_gain` | Todas las carteras juntas, en la moneda base. No disponible mientras no se tiene nada en ninguna parte. |
| `sensor.market_ticker_ultra_last_update` | Cuándo respondieron las fuentes por última vez, como marca de tiempo. De diagnóstico. |

## Atributos del sensor de precio

| Atributo | Descripción |
|---|---|
| `symbol`, `isin` | El símbolo en su fuente, y el ISIN donde se conoce. |
| `source` | La fuente de la que viene la cotización - la propia del activo, o la que la sustituye esta vez. |
| `change`, `change_percent` | La variación respecto al cierre anterior, como importe y en porcentaje. |
| `previous_close`, `day_low`, `day_high` | El cierre anterior y el rango de hoy. |
| `fifty_two_week_low`, `fifty_two_week_high` | El rango de las últimas 52 semanas. |
| `volume` | Unidades negociadas hoy. |
| `market_state` | Si el mercado está abierto, cerrado, en preapertura o fuera de horario. |
| `quote_time` | De cuándo es la cotización, en formato ISO. |
| `trend`, `trend_change` | Cómo se movió el precio con la última actualización - `up`, `down` o `flat` - y cuánto. No es la variación respecto al cierre anterior. |
| `exchange`, `instrument_type`, `instrument_name` | La bolsa, el tipo de activo (`EQUITY`, `ETF`, `INDEX`, `CURRENCY`, `CRYPTOCURRENCY`, ...) y su nombre en la fuente. |

## Atributos de los demás sensores

| Sensor | Atributos |
|---|---|
| `..._position_value` | `quantity`, `average_price`, `cost` |
| `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._alert_below` / `_alert_above` | `limit`, `price`, `currency` |
| `..._value` de cartera y total | `cost`, `day_change`, `positions`, `not_converted` (posiciones sin tipo de cambio), `rates_date` (el día de los tipos del BCE usados) |
| `..._gain` de cartera y total | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._last_update` | `error` (el último error, si lo hay), `instruments` (cuántos hay) |
