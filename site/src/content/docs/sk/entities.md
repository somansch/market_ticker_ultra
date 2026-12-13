---
title: "Vytvorené entity"
description: "Každý senzor a binárny senzor, ktorý integrácia vytvára, s jeho atribútmi."
---

Každý inštrument je samostatné zariadenie, pomenované po inštrumente, v skupine, do ktorej patrí. Súčty sú na jednom zariadení, „Market Ticker Ultra“, v zázname „⚙ Nastavenia“.

| Entita | Popis |
|---|---|
| `sensor.<instrument>` | Jeden na inštrument. Stav je posledná cena v mene inštrumentu - pri indexe v bodoch. |
| `sensor.<instrument>_position_value` | Iba inštrumenty v portfóliu, z ktorých sa niečo drží. Hodnota toho, čo sa drží, v mene inštrumentu. |
| `sensor.<instrument>_gain` | Tie isté inštrumenty. Zisk alebo strata z toho, čo sa drží, v mene inštrumentu. |
| `binary_sensor.<instrument>_alert_below` / `_alert_above` | Jeden na každý nastavený limit. `on`, kým je cena na limite alebo za ním. |
| `sensor.market_ticker_ultra_<portfolio>_value` / `_gain` | Jedna dvojica na portfólio, v základnej mene. |
| `sensor.market_ticker_ultra_total_value` / `_total_gain` | Všetky portfóliá spolu, v základnej mene. Nedostupné, kým sa nikde nič nedrží. |
| `sensor.market_ticker_ultra_last_update` | Kedy zdroje naposledy odpovedali, ako časová značka. Diagnostická. |

## Atribúty senzora ceny

| Atribút | Popis |
|---|---|
| `symbol`, `isin` | Symbol v jeho zdroji a ISIN, ak je známy. |
| `source` | Zdroj, z ktorého kurz pochádza - vlastný zdroj inštrumentu alebo ten, ktorý ho tentoraz zastupuje. |
| `change`, `change_percent` | Zmena oproti predchádzajúcemu záveru, ako suma a v percentách. |
| `previous_close`, `day_low`, `day_high` | Predchádzajúci záver a dnešné rozpätie. |
| `fifty_two_week_low`, `fifty_two_week_high` | Rozpätie za posledných 52 týždňov. |
| `volume` | Dnes zobchodované kusy. |
| `market_state` | Či je trh otvorený, zatvorený, pred otvorením alebo po zatvorení. |
| `quote_time` | Z akého času kurz pochádza, formát ISO. |
| `trend`, `trend_change` | Ako sa cena pohla pri poslednej aktualizácii - `up`, `down` alebo `flat` - a o koľko. Nie je to zmena oproti predchádzajúcemu záveru. |
| `exchange`, `instrument_type`, `instrument_name` | Burza, druh inštrumentu (`EQUITY`, `ETF`, `INDEX`, `CURRENCY`, `CRYPTOCURRENCY`, ...) a jeho názov v zdroji. |

## Atribúty ostatných senzorov

| Senzor | Atribúty |
|---|---|
| `..._position_value` | `quantity`, `average_price`, `cost` |
| `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._alert_below` / `_alert_above` | `limit`, `price`, `currency` |
| `..._value` portfólia a celkový | `cost`, `day_change`, `positions`, `not_converted` (pozície bez výmenného kurzu), `rates_date` (deň použitých kurzov ECB) |
| `..._gain` portfólia a celkový | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._last_update` | `error` (posledná chyba, ak nejaká je), `instruments` (koľko ich je) |
