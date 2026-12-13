---
title: "作成されるエンティティ"
description: "統合が作成するすべてのセンサーとバイナリセンサー、およびその属性。"
---

各銘柄は、銘柄の名前が付いた独立したデバイスで、所属するグループに入ります。合計は、「⚙ 設定」エントリの 1 つのデバイス「Market Ticker Ultra」にあります。

| エンティティ | 説明 |
|---|---|
| `sensor.<instrument>` | 銘柄ごとに 1 つ。状態は直近の価格で、銘柄の通貨で表します。インデックスの場合はポイントです。 |
| `sensor.<instrument>_position_value` | ポートフォリオにあって保有がある銘柄のみ。保有分の評価額で、銘柄の通貨で表します。 |
| `sensor.<instrument>_gain` | 同じ銘柄が対象。保有分の利益または損失で、銘柄の通貨で表します。 |
| `binary_sensor.<instrument>_alert_below` / `_alert_above` | 設定したしきい値ごとに 1 つ。価格がしきい値に達しているか超えている間 `on` になります。 |
| `sensor.market_ticker_ultra_<portfolio>_value` / `_gain` | ポートフォリオごとに 1 組。基準通貨で表します。 |
| `sensor.market_ticker_ultra_total_value` / `_total_gain` | すべてのポートフォリオの合計。基準通貨で表します。どこにも保有がない間は利用不可になります。 |
| `sensor.market_ticker_ultra_last_update` | ソースが最後に応答した時刻で、タイムスタンプです。診断用。 |

## 価格センサーの属性

| 属性 | 説明 |
|---|---|
| `symbol`, `isin` | ソースでのシンボルと、わかっている場合は ISIN。 |
| `source` | 相場の取得元のソース。銘柄自身のソース、または今回その代わりを務めているソースです。 |
| `change`, `change_percent` | 前日終値からの騰落。金額とパーセントです。 |
| `previous_close`, `day_low`, `day_high` | 前日終値と本日の値幅。 |
| `fifty_two_week_low`, `fifty_two_week_high` | 過去 52 週の値幅。 |
| `volume` | 本日の出来高。 |
| `market_state` | 市場が取引中、取引終了、プレマーケット、時間外のどれであるか。 |
| `quote_time` | 相場の時刻。ISO 形式です。 |
| `trend`, `trend_change` | 直近の更新で価格がどう動いたか (`up`、`down`、`flat`) と、その幅。前日終値からの騰落ではありません。 |
| `exchange`, `instrument_type`, `instrument_name` | 取引所、銘柄の種類 (`EQUITY`、`ETF`、`INDEX`、`CURRENCY`、`CRYPTOCURRENCY` など)、ソースでの名前。 |

## その他のセンサーの属性

| センサー | 属性 |
|---|---|
| `..._position_value` | `quantity`, `average_price`, `cost` |
| `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._alert_below` / `_alert_above` | `limit`, `price`, `currency` |
| ポートフォリオと合計の `..._value` | `cost`, `day_change`, `positions`, `not_converted` (為替レートのないポジション), `rates_date` (使用した ECB レートの日付) |
| ポートフォリオと合計の `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._last_update` | `error` (直近のエラー。ある場合), `instruments` (銘柄の数) |
