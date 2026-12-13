---
title: "创建的实体"
description: "集成创建的每个传感器和二元传感器，及其属性。"
---

每个标的都是独立的设备，以该标的命名，位于它所属的分组中。各项总和位于“⚙ 设置”条目的一个设备“Market Ticker Ultra”上。

| 实体 | 说明 |
|---|---|
| `sensor.<instrument>` | 每个标的一个。状态为最新价格，以该标的的币种计——指数以点数计。 |
| `sensor.<instrument>_position_value` | 仅限投资组合中有持仓的标的。所持资产的市值，以该标的的币种计。 |
| `sensor.<instrument>_gain` | 同样的标的。所持资产的收益或亏损，以该标的的币种计。 |
| `binary_sensor.<instrument>_alert_below` / `_alert_above` | 每个已设置的阈值一个。价格达到或超过阈值期间为 `on`。 |
| `sensor.market_ticker_ultra_<portfolio>_value` / `_gain` | 每个投资组合一对，以基准货币计。 |
| `sensor.market_ticker_ultra_total_value` / `_total_gain` | 所有投资组合合计，以基准货币计。任何地方都没有持仓时不可用。 |
| `sensor.market_ticker_ultra_last_update` | 来源最后一次响应的时间，为时间戳。诊断实体。 |

## 价格传感器的属性

| 属性 | 说明 |
|---|---|
| `symbol`, `isin` | 在其来源处的代码，以及已知时的 ISIN。 |
| `source` | 行情所来自的来源——标的自己的来源，或这一次代为报价的来源。 |
| `change`, `change_percent` | 相对昨收的涨跌，以金额和百分比表示。 |
| `previous_close`, `day_low`, `day_high` | 昨收以及今日的最低价和最高价。 |
| `fifty_two_week_low`, `fifty_two_week_high` | 过去 52 周的最低价和最高价。 |
| `volume` | 今日的成交数量。 |
| `market_state` | 市场是交易中、已收盘、盘前还是盘后。 |
| `quote_time` | 行情的时间，ISO 格式。 |
| `trend`, `trend_change` | 最近一次更新时价格如何变动——`up`、`down` 或 `flat`——以及变动了多少。不是相对昨收的涨跌。 |
| `exchange`, `instrument_type`, `instrument_name` | 交易所、标的的类型（`EQUITY`、`ETF`、`INDEX`、`CURRENCY`、`CRYPTOCURRENCY`……）及其在来源处的名称。 |

## 其他传感器的属性

| 传感器 | 属性 |
|---|---|
| `..._position_value` | `quantity`, `average_price`, `cost` |
| `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._alert_below` / `_alert_above` | `limit`, `price`, `currency` |
| 投资组合和总计的 `..._value` | `cost`, `day_change`, `positions`, `not_converted`（没有汇率的持仓）, `rates_date`（所用欧洲央行汇率的日期） |
| 投资组合和总计的 `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._last_update` | `error`（最后一次错误，如有）, `instruments`（标的数量） |
