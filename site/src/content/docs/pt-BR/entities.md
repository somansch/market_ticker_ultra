---
title: "Entidades criadas"
description: "Todos os sensores e sensores binários que a integração cria, com seus atributos."
---

Cada ativo é um dispositivo próprio, com o nome do ativo, no grupo a que pertence. As somas ficam em um dispositivo, "Market Ticker Ultra", da entrada "⚙ Configurações".

| Entidade | Descrição |
|---|---|
| `sensor.<instrument>` | Um por ativo. O estado é o último preço, na moeda do ativo - em pontos para um índice. |
| `sensor.<instrument>_position_value` | Só ativos em uma carteira com algo em posição. O valor do que você possui, na moeda do ativo. |
| `sensor.<instrument>_gain` | Os mesmos ativos. O ganho ou a perda do que você possui, na moeda do ativo. |
| `binary_sensor.<instrument>_alert_below` / `_alert_above` | Um por limite definido. `on` enquanto o preço estiver no limite ou além dele. |
| `sensor.market_ticker_ultra_<portfolio>_value` / `_gain` | Um par por carteira, na moeda base. |
| `sensor.market_ticker_ultra_total_value` / `_total_gain` | Todas as carteiras juntas, na moeda base. Indisponível enquanto não houver posição em lugar nenhum. |
| `sensor.market_ticker_ultra_last_update` | Quando as fontes responderam pela última vez, como carimbo de data e hora. Diagnóstico. |

## Atributos do sensor de preço

| Atributo | Descrição |
|---|---|
| `symbol`, `isin` | O símbolo na fonte, e o ISIN quando é conhecido. |
| `source` | A fonte de onde vem a cotação - a do próprio ativo, ou a que a substitui desta vez. |
| `change`, `change_percent` | A variação em relação ao fechamento anterior, em valor e em percentual. |
| `previous_close`, `day_low`, `day_high` | O fechamento anterior e a faixa de hoje. |
| `fifty_two_week_low`, `fifty_two_week_high` | A faixa das últimas 52 semanas. |
| `volume` | Unidades negociadas hoje. |
| `market_state` | Se o mercado está aberto, fechado, em pré-mercado ou em after-market. |
| `quote_time` | De quando é a cotação, em formato ISO. |
| `trend`, `trend_change` | Como o preço se moveu na última atualização - `up`, `down` ou `flat` - e quanto. Não é a variação em relação ao fechamento anterior. |
| `exchange`, `instrument_type`, `instrument_name` | A bolsa, o tipo de ativo (`EQUITY`, `ETF`, `INDEX`, `CURRENCY`, `CRYPTOCURRENCY`, ...) e o nome dele na fonte. |

## Atributos dos outros sensores

| Sensor | Atributos |
|---|---|
| `..._position_value` | `quantity`, `average_price`, `cost` |
| `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._alert_below` / `_alert_above` | `limit`, `price`, `currency` |
| `..._value` de carteira e total | `cost`, `day_change`, `positions`, `not_converted` (posições sem taxa de câmbio), `rates_date` (o dia das taxas do BCE usadas) |
| `..._gain` de carteira e total | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._last_update` | `error` (o último erro, se houver), `instruments` (quantos existem) |
