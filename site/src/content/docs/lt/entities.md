---
title: "Sukuriami subjektai"
description: "Kiekvienas integracijos sukuriamas jutiklis ir dvejetainis jutiklis su jo atributais."
---

Kiekviena priemonė yra atskiras įrenginys, pavadintas priemonės vardu, toje grupėje, kuriai ji priklauso. Sumos yra viename įrenginyje „Market Ticker Ultra“, priklausančiame įrašui „⚙ Nustatymai“.

| Subjektas | Aprašymas |
|---|---|
| `sensor.<instrument>` | Po vieną kiekvienai priemonei. Būsena yra paskutinė kaina priemonės valiuta - indeksui punktais. |
| `sensor.<instrument>_position_value` | Tik portfelio priemonėms, kurių kas nors turima. To, kas turima, vertė priemonės valiuta. |
| `sensor.<instrument>_gain` | Toms pačioms priemonėms. To, kas turima, pelnas arba nuostolis priemonės valiuta. |
| `binary_sensor.<instrument>_alert_below` / `_alert_above` | Po vieną kiekvienai nustatytai ribai. `on`, kol kaina yra ties ja arba už jos. |
| `sensor.market_ticker_ultra_<portfolio>_value` / `_gain` | Po vieną porą kiekvienam portfeliui, bazine valiuta. |
| `sensor.market_ticker_ultra_total_value` / `_total_gain` | Visi portfeliai kartu, bazine valiuta. Nepasiekiama, kol niekur nieko neturima. |
| `sensor.market_ticker_ultra_last_update` | Kada šaltiniai atsakė paskutinį kartą, kaip laiko žyma. Diagnostinis. |

## Kainos jutiklio atributai

| Atributas | Aprašymas |
|---|---|
| `symbol`, `isin` | Simbolis jos šaltinyje ir ISIN, kur jis žinomas. |
| `source` | Šaltinis, iš kurio gautas kursas - pačios priemonės arba šį kartą ją pavaduojantis. |
| `change`, `change_percent` | Pokytis nuo ankstesnio uždarymo, suma ir procentais. |
| `previous_close`, `day_low`, `day_high` | Ankstesnis uždarymas ir šiandienos diapazonas. |
| `fifty_two_week_low`, `fifty_two_week_high` | Paskutinių 52 savaičių diapazonas. |
| `volume` | Vienetai, kuriais šiandien prekiauta. |
| `market_state` | Ar rinka atvira, uždaryta, prieš prekybą ar po prekybos. |
| `quote_time` | Kada gautas kursas, ISO formatu. |
| `trend`, `trend_change` | Kaip kaina pasikeitė per paskutinį atnaujinimą - `up`, `down` arba `flat` - ir kiek. Tai nėra pokytis nuo ankstesnio uždarymo. |
| `exchange`, `instrument_type`, `instrument_name` | Birža, priemonės rūšis (`EQUITY`, `ETF`, `INDEX`, `CURRENCY`, `CRYPTOCURRENCY`, ...) ir jos pavadinimas šaltinyje. |

## Kitų jutiklių atributai

| Jutiklis | Atributai |
|---|---|
| `..._position_value` | `quantity`, `average_price`, `cost` |
| `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._alert_below` / `_alert_above` | `limit`, `price`, `currency` |
| Portfelio ir bendras `..._value` | `cost`, `day_change`, `positions`, `not_converted` (pozicijos be valiutos kurso), `rates_date` (naudotų ECB kursų diena) |
| Portfelio ir bendras `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._last_update` | `error` (paskutinė klaida, jei buvo), `instruments` (kiek jų yra) |
