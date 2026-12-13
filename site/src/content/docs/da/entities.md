---
title: "Oprettede entiteter"
description: "Hver sensor og binær sensor, integrationen opretter, med dens attributter."
---

Hvert instrument er sin egen enhed, opkaldt efter instrumentet, i den gruppe, det hører til. Summerne ligger på én enhed, "Market Ticker Ultra", under posten "⚙ Indstillinger".

| Entitet | Beskrivelse |
|---|---|
| `sensor.<instrument>` | Én pr. instrument. Tilstanden er den seneste kurs, i instrumentets valuta - i point for et indeks. |
| `sensor.<instrument>_position_value` | Kun instrumenter i en portefølje med en beholdning. Værdien af beholdningen, i instrumentets valuta. |
| `sensor.<instrument>_gain` | De samme instrumenter. Beholdningens gevinst eller tab, i instrumentets valuta. |
| `binary_sensor.<instrument>_alert_below` / `_alert_above` | Én pr. grænse, der er sat. `on`, mens kursen er på eller ud over den. |
| `sensor.market_ticker_ultra_<portfolio>_value` / `_gain` | Ét par pr. portefølje, i basisvalutaen. |
| `sensor.market_ticker_ultra_total_value` / `_total_gain` | Alle porteføljer tilsammen, i basisvalutaen. Utilgængelig, mens der ingen beholdning er nogen steder. |
| `sensor.market_ticker_ultra_last_update` | Hvornår kilderne sidst svarede, som tidsstempel. Diagnostik. |

## Kurssensorens attributter

| Attribut | Beskrivelse |
|---|---|
| `symbol`, `isin` | Symbolet hos kilden, og ISIN, hvor et er kendt. |
| `source` | Den kilde, kursen kommer fra - instrumentets egen eller den, der træder til for den denne gang. |
| `change`, `change_percent` | Ændringen i forhold til forrige luk, som beløb og i procent. |
| `previous_close`, `day_low`, `day_high` | Forrige luk og dagens spænd. |
| `fifty_two_week_low`, `fifty_two_week_high` | Spændet for de seneste 52 uger. |
| `volume` | Antal handlet i dag. |
| `market_state` | Om markedet er åbent, lukket, i førmarked eller i eftermarked. |
| `quote_time` | Hvornår kursen er fra, ISO-format. |
| `trend`, `trend_change` | Hvordan kursen bevægede sig ved seneste opdatering - `up`, `down` eller `flat` - og hvor meget. Ikke ændringen i forhold til forrige luk. |
| `exchange`, `instrument_type`, `instrument_name` | Børsen, typen af instrument (`EQUITY`, `ETF`, `INDEX`, `CURRENCY`, `CRYPTOCURRENCY`, ...) og dets navn hos kilden. |

## De andre sensorers attributter

| Sensor | Attributter |
|---|---|
| `..._position_value` | `quantity`, `average_price`, `cost` |
| `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._alert_below` / `_alert_above` | `limit`, `price`, `currency` |
| Portefølje og samlet `..._value` | `cost`, `day_change`, `positions`, `not_converted` (positioner uden valutakurs), `rates_date` (dagen for de anvendte ECB-kurser) |
| Portefølje og samlet `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._last_update` | `error` (den seneste fejl, hvis der er en), `instruments` (hvor mange der er) |
