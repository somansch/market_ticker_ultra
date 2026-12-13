---
title: "Tworzone encje"
description: "Każdy sensor i sensor binarny, który tworzy integracja, z jego atrybutami."
---

Każdy instrument jest osobnym urządzeniem, nazwanym tak jak instrument, w grupie, do której należy. Sumy znajdują się na jednym urządzeniu, „Market Ticker Ultra”, należącym do wpisu „⚙ Ustawienia”.

| Encja | Opis |
|---|---|
| `sensor.<instrument>` | Jeden na instrument. Stanem jest ostatnia cena, w walucie instrumentu - dla indeksu w punktach. |
| `sensor.<instrument>_position_value` | Tylko instrumenty w portfelu, których coś posiadasz. Wartość tego, co posiadasz, w walucie instrumentu. |
| `sensor.<instrument>_gain` | Te same instrumenty. Zysk lub strata na tym, co posiadasz, w walucie instrumentu. |
| `binary_sensor.<instrument>_alert_below` / `_alert_above` | Jeden na każdy ustawiony limit. `on`, gdy cena jest na poziomie limitu lub go przekracza. |
| `sensor.market_ticker_ultra_<portfolio>_value` / `_gain` | Jedna para na portfel, w walucie bazowej. |
| `sensor.market_ticker_ultra_total_value` / `_total_gain` | Wszystkie portfele razem, w walucie bazowej. Niedostępny, gdy nigdzie niczego nie posiadasz. |
| `sensor.market_ticker_ultra_last_update` | Kiedy źródła ostatnio odpowiedziały, jako znacznik czasu. Diagnostyczny. |

## Atrybuty sensora ceny

| Atrybut | Opis |
|---|---|
| `symbol`, `isin` | Symbol w źródle oraz ISIN, jeśli jest znany. |
| `source` | Źródło, z którego pochodzi notowanie - własne źródło instrumentu albo to, które je tym razem zastępuje. |
| `change`, `change_percent` | Zmiana względem poprzedniego zamknięcia, jako kwota i w procentach. |
| `previous_close`, `day_low`, `day_high` | Poprzednie zamknięcie i dzisiejszy zakres. |
| `fifty_two_week_low`, `fifty_two_week_high` | Zakres z ostatnich 52 tygodni. |
| `volume` | Liczba jednostek, którymi dziś handlowano. |
| `market_state` | Czy rynek jest otwarty, zamknięty, przed sesją czy po sesji. |
| `quote_time` | Z kiedy pochodzi notowanie, w formacie ISO. |
| `trend`, `trend_change` | Jak cena zmieniła się przy ostatniej aktualizacji - `up`, `down` lub `flat` - i o ile. To nie jest zmiana względem poprzedniego zamknięcia. |
| `exchange`, `instrument_type`, `instrument_name` | Giełda, rodzaj instrumentu (`EQUITY`, `ETF`, `INDEX`, `CURRENCY`, `CRYPTOCURRENCY`, ...) i jego nazwa w źródle. |

## Atrybuty pozostałych sensorów

| Sensor | Atrybuty |
|---|---|
| `..._position_value` | `quantity`, `average_price`, `cost` |
| `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._alert_below` / `_alert_above` | `limit`, `price`, `currency` |
| `..._value` portfela i łączny | `cost`, `day_change`, `positions`, `not_converted` (pozycje bez kursu walutowego), `rates_date` (dzień użytych kursów EBC) |
| `..._gain` portfela i łączny | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._last_update` | `error` (ostatni błąd, jeśli wystąpił), `instruments` (ile ich jest) |
