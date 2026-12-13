---
title: "Entità create"
description: "Ogni sensore e sensore binario creato dall'integrazione, con i suoi attributi."
---

Ogni titolo è un dispositivo a sé, che prende il nome dal titolo, nel gruppo a cui appartiene. Le somme stanno su un unico dispositivo, "Market Ticker Ultra", della voce "⚙ Impostazioni".

| Entità | Descrizione |
|---|---|
| `sensor.<instrument>` | Uno per titolo. Lo stato è l'ultimo prezzo, nella valuta del titolo - in punti per un indice. |
| `sensor.<instrument>_position_value` | Solo titoli in un portafoglio di cui possiedi qualcosa. Il valore di ciò che possiedi, nella valuta del titolo. |
| `sensor.<instrument>_gain` | Gli stessi titoli. Il guadagno o la perdita di ciò che possiedi, nella valuta del titolo. |
| `binary_sensor.<instrument>_alert_below` / `_alert_above` | Uno per ogni limite impostato. `on` finché il prezzo è pari al limite o oltre. |
| `sensor.market_ticker_ultra_<portfolio>_value` / `_gain` | Una coppia per portafoglio, nella valuta di base. |
| `sensor.market_ticker_ultra_total_value` / `_total_gain` | Tutti i portafogli insieme, nella valuta di base. Non disponibile finché non possiedi nulla da nessuna parte. |
| `sensor.market_ticker_ultra_last_update` | Quando le fonti hanno risposto l'ultima volta, come timestamp. Diagnostico. |

## Attributi del sensore del prezzo

| Attributo | Descrizione |
|---|---|
| `symbol`, `isin` | Il simbolo presso la sua fonte, e l'ISIN dove è noto. |
| `source` | La fonte da cui proviene il prezzo - quella propria del titolo, oppure quella che la sostituisce questa volta. |
| `change`, `change_percent` | La variazione rispetto alla chiusura precedente, come importo e in percentuale. |
| `previous_close`, `day_low`, `day_high` | La chiusura precedente e l'intervallo di oggi. |
| `fifty_two_week_low`, `fifty_two_week_high` | L'intervallo delle ultime 52 settimane. |
| `volume` | Unità scambiate oggi. |
| `market_state` | Se il mercato è aperto, chiuso, in pre-market o in after hours. |
| `quote_time` | A quando risale il prezzo, in formato ISO. |
| `trend`, `trend_change` | Come si è mosso il prezzo con l'ultimo aggiornamento - `up`, `down` o `flat` - e di quanto. Non è la variazione rispetto alla chiusura precedente. |
| `exchange`, `instrument_type`, `instrument_name` | La borsa, il tipo di titolo (`EQUITY`, `ETF`, `INDEX`, `CURRENCY`, `CRYPTOCURRENCY`, ...) e il suo nome presso la fonte. |

## Attributi degli altri sensori

| Sensore | Attributi |
|---|---|
| `..._position_value` | `quantity`, `average_price`, `cost` |
| `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._alert_below` / `_alert_above` | `limit`, `price`, `currency` |
| `..._value` del portafoglio e del totale | `cost`, `day_change`, `positions`, `not_converted` (posizioni senza un tasso di cambio), `rates_date` (il giorno dei tassi BCE usati) |
| `..._gain` del portafoglio e del totale | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._last_update` | `error` (l'ultimo errore, se c'è), `instruments` (quanti sono) |
