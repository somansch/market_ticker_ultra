---
title: "Opprettede entiteter"
description: "Hver sensor og binærsensor integrasjonen oppretter, med attributtene."
---

Hvert instrument er sin egen enhet, oppkalt etter instrumentet, i gruppen det hører til. Summene ligger på én enhet, «Market Ticker Ultra», i oppføringen «⚙ Innstillinger».

| Entitet | Beskrivelse |
|---|---|
| `sensor.<instrument>` | Én per instrument. Tilstanden er den siste kursen, i instrumentets valuta – i poeng for en indeks. |
| `sensor.<instrument>_position_value` | Bare instrumenter i en portefølje der noe eies. Verdien av det som eies, i instrumentets valuta. |
| `sensor.<instrument>_gain` | De samme instrumentene. Gevinsten eller tapet på det som eies, i instrumentets valuta. |
| `binary_sensor.<instrument>_alert_below` / `_alert_above` | Én per grense som er satt. `on` mens kursen er på eller forbi den. |
| `sensor.market_ticker_ultra_<portfolio>_value` / `_gain` | Ett par per portefølje, i basisvalutaen. |
| `sensor.market_ticker_ultra_total_value` / `_total_gain` | Alle porteføljer samlet, i basisvalutaen. Utilgjengelig mens ingenting eies noe sted. |
| `sensor.market_ticker_ultra_last_update` | Når kildene sist svarte, som et tidsstempel. Diagnostikk. |

## Attributter for kurssensoren

| Attributt | Beskrivelse |
|---|---|
| `symbol`, `isin` | Symbolet hos kilden, og ISIN der en er kjent. |
| `source` | Kilden kursen kommer fra – instrumentets egen, eller den som trer inn for den denne gangen. |
| `change`, `change_percent` | Endringen siden forrige sluttkurs, som beløp og i prosent. |
| `previous_close`, `day_low`, `day_high` | Forrige sluttkurs og dagens spenn. |
| `fifty_two_week_low`, `fifty_two_week_high` | Spennet de siste 52 ukene. |
| `volume` | Antall handlet i dag. |
| `market_state` | Om markedet er åpent, stengt, før åpning eller etter stengning. |
| `quote_time` | Når kursen er fra, i ISO-format. |
| `trend`, `trend_change` | Hvordan kursen beveget seg ved siste oppdatering – `up`, `down` eller `flat` – og hvor mye. Ikke endringen siden forrige sluttkurs. |
| `exchange`, `instrument_type`, `instrument_name` | Børsen, typen instrument (`EQUITY`, `ETF`, `INDEX`, `CURRENCY`, `CRYPTOCURRENCY`, ...) og navnet hos kilden. |

## Attributter for de andre sensorene

| Sensor | Attributter |
|---|---|
| `..._position_value` | `quantity`, `average_price`, `cost` |
| `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._alert_below` / `_alert_above` | `limit`, `price`, `currency` |
| Portefølje og samlet `..._value` | `cost`, `day_change`, `positions`, `not_converted` (posisjoner uten valutakurs), `rates_date` (dagen for ESB-kursene som ble brukt) |
| Portefølje og samlet `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._last_update` | `error` (den siste feilen, om det er noen), `instruments` (hvor mange det er) |
