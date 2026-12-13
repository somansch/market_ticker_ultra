---
title: "Angelegte Entitäten"
description: "Jeder Sensor und Binärsensor, den die Integration anlegt, mit seinen Attributen."
---

Jeder Wert ist ein eigenes Gerät, benannt nach dem Wert, in der Gruppe, zu der er gehört. Die Summen liegen auf einem Gerät, „Market Ticker Ultra“, des Eintrags „⚙ Einstellungen“.

| Entität | Beschreibung |
|---|---|
| `sensor.<instrument>` | Einer je Wert. Der Zustand ist der letzte Kurs, in der Währung des Werts – in Punkten bei einem Index. |
| `sensor.<instrument>_position_value` | Nur Werte in einem Depot, von denen etwas im Bestand ist. Der Wert des Bestands, in der Währung des Werts. |
| `sensor.<instrument>_gain` | Dieselben Werte. Gewinn oder Verlust des Bestands, in der Währung des Werts. |
| `binary_sensor.<instrument>_alert_below` / `_alert_above` | Einer je gesetzter Grenze. `on`, solange der Kurs auf oder jenseits der Grenze steht. |
| `sensor.market_ticker_ultra_<portfolio>_value` / `_gain` | Ein Paar je Depot, in der Basiswährung. |
| `sensor.market_ticker_ultra_total_value` / `_total_gain` | Alle Depots zusammen, in der Basiswährung. Nicht verfügbar, solange nirgends etwas im Bestand ist. |
| `sensor.market_ticker_ultra_last_update` | Wann die Quellen zuletzt geantwortet haben, als Zeitstempel. Diagnose. |

## Attribute des Kurs-Sensors

| Attribut | Beschreibung |
|---|---|
| `symbol`, `isin` | Das Symbol bei seiner Quelle, und die ISIN, wo eine bekannt ist. |
| `source` | Die Quelle, von der der Kurs stammt – die eigene des Werts oder die, die diesmal für sie einspringt. |
| `change`, `change_percent` | Die Änderung zum Vortagesschluss, als Betrag und in Prozent. |
| `previous_close`, `day_low`, `day_high` | Der Vortagesschluss und die Spanne von heute. |
| `fifty_two_week_low`, `fifty_two_week_high` | Die Spanne der letzten 52 Wochen. |
| `volume` | Heute gehandelte Stück. |
| `market_state` | Ob der Markt geöffnet oder geschlossen ist, in der Vorbörse oder in der Nachbörse. |
| `quote_time` | Von wann der Kurs ist, im ISO-Format. |
| `trend`, `trend_change` | Wie sich der Kurs mit der letzten Aktualisierung bewegt hat – `up`, `down` oder `flat` – und um wie viel. Nicht die Änderung zum Vortagesschluss. |
| `exchange`, `instrument_type`, `instrument_name` | Die Börse, die Art des Werts (`EQUITY`, `ETF`, `INDEX`, `CURRENCY`, `CRYPTOCURRENCY`, ...) und sein Name bei der Quelle. |

## Attribute der anderen Sensoren

| Sensor | Attribute |
|---|---|
| `..._position_value` | `quantity`, `average_price`, `cost` |
| `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._alert_below` / `_alert_above` | `limit`, `price`, `currency` |
| Depot und gesamt `..._value` | `cost`, `day_change`, `positions`, `not_converted` (Positionen ohne Wechselkurs), `rates_date` (der Tag der verwendeten EZB-Kurse) |
| Depot und gesamt `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._last_update` | `error` (der letzte Fehler, falls es einen gibt), `instruments` (wie viele es sind) |
