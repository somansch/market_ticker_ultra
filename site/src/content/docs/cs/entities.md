---
title: "Vytvořené entity"
description: "Každý senzor a binární senzor, který integrace vytváří, s jeho atributy."
---

Každý instrument je samostatné zařízení, pojmenované po instrumentu, ve skupině, do které patří. Součty jsou na jednom zařízení, „Market Ticker Ultra“, u položky „⚙ Nastavení“.

| Entita | Popis |
|---|---|
| `sensor.<instrument>` | Jeden na instrument. Stavem je poslední cena v měně instrumentu - u indexu v bodech. |
| `sensor.<instrument>_position_value` | Jen instrumenty v portfoliu, ze kterých něco držíte. Hodnota toho, co držíte, v měně instrumentu. |
| `sensor.<instrument>_gain` | Stejné instrumenty. Zisk nebo ztráta toho, co držíte, v měně instrumentu. |
| `binary_sensor.<instrument>_alert_below` / `_alert_above` | Jeden na každý nastavený limit. `on`, dokud je cena na něm nebo za ním. |
| `sensor.market_ticker_ultra_<portfolio>_value` / `_gain` | Jedna dvojice na portfolio, v základní měně. |
| `sensor.market_ticker_ultra_total_value` / `_total_gain` | Všechna portfolia dohromady, v základní měně. Nedostupné, dokud nikde nic nedržíte. |
| `sensor.market_ticker_ultra_last_update` | Kdy zdroje naposledy odpověděly, jako časové razítko. Diagnostická. |

## Atributy senzoru ceny

| Atribut | Popis |
|---|---|
| `symbol`, `isin` | Symbol u jeho zdroje a ISIN, je-li znám. |
| `source` | Zdroj, ze kterého kurz pochází - vlastní zdroj instrumentu, nebo ten, který jej tentokrát zastupuje. |
| `change`, `change_percent` | Změna oproti předchozímu závěru, jako částka a v procentech. |
| `previous_close`, `day_low`, `day_high` | Předchozí závěr a dnešní rozpětí. |
| `fifty_two_week_low`, `fifty_two_week_high` | Rozpětí za posledních 52 týdnů. |
| `volume` | Dnes zobchodované kusy. |
| `market_state` | Zda je trh otevřen, zavřen, před otevřením nebo po zavření. |
| `quote_time` | Z kdy kurz pochází, ve formátu ISO. |
| `trend`, `trend_change` | Jak se cena pohnula při poslední aktualizaci - `up`, `down` nebo `flat` - a o kolik. Nejde o změnu oproti předchozímu závěru. |
| `exchange`, `instrument_type`, `instrument_name` | Burza, druh instrumentu (`EQUITY`, `ETF`, `INDEX`, `CURRENCY`, `CRYPTOCURRENCY`, ...) a jeho název u zdroje. |

## Atributy ostatních senzorů

| Senzor | Atributy |
|---|---|
| `..._position_value` | `quantity`, `average_price`, `cost` |
| `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._alert_below` / `_alert_above` | `limit`, `price`, `currency` |
| `..._value` portfolia a celkem | `cost`, `day_change`, `positions`, `not_converted` (pozice bez směnného kurzu), `rates_date` (den použitých kurzů ECB) |
| `..._gain` portfolia a celkem | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._last_update` | `error` (poslední chyba, pokud nějaká je), `instruments` (kolik jich je) |
