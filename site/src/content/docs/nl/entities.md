---
title: "Aangemaakte entiteiten"
description: "Elke sensor en binaire sensor die de integratie aanmaakt, met de attributen."
---

Elk instrument is een eigen apparaat, genoemd naar het instrument, in de groep waartoe het behoort. De sommen staan op één apparaat, "Market Ticker Ultra", van het item "⚙ Instellingen".

| Entiteit | Beschrijving |
|---|---|
| `sensor.<instrument>` | Eén per instrument. De status is de laatste koers, in de valuta van het instrument - in punten voor een index. |
| `sensor.<instrument>_position_value` | Alleen instrumenten in een portefeuille waarvan iets in bezit is. De waarde van wat in bezit is, in de valuta van het instrument. |
| `sensor.<instrument>_gain` | Dezelfde instrumenten. De winst of het verlies van wat in bezit is, in de valuta van het instrument. |
| `binary_sensor.<instrument>_alert_below` / `_alert_above` | Eén per ingestelde grens. `on` zolang de koers op of voorbij de grens staat. |
| `sensor.market_ticker_ultra_<portfolio>_value` / `_gain` | Eén paar per portefeuille, in de basisvaluta. |
| `sensor.market_ticker_ultra_total_value` / `_total_gain` | Alle portefeuilles samen, in de basisvaluta. Niet beschikbaar zolang nergens iets in bezit is. |
| `sensor.market_ticker_ultra_last_update` | Wanneer de bronnen voor het laatst hebben geantwoord, als tijdstempel. Diagnostisch. |

## Attributen van de koerssensor

| Attribuut | Beschrijving |
|---|---|
| `symbol`, `isin` | Het symbool bij de bron, en de ISIN waar die bekend is. |
| `source` | De bron waar de koers vandaan komt - de eigen bron van het instrument, of de bron die haar deze keer vervangt. |
| `change`, `change_percent` | De verandering ten opzichte van het vorige slot, als bedrag en in procent. |
| `previous_close`, `day_low`, `day_high` | Het vorige slot en het bereik van vandaag. |
| `fifty_two_week_low`, `fifty_two_week_high` | Het bereik van de laatste 52 weken. |
| `volume` | Stuks die vandaag verhandeld zijn. |
| `market_state` | Of de markt open of gesloten is, of in de voorbeurs of de nabeurs zit. |
| `quote_time` | Van wanneer de koers is, in ISO-formaat. |
| `trend`, `trend_change` | Hoe de koers bij de laatste update bewoog - `up`, `down` of `flat` - en met hoeveel. Niet de verandering ten opzichte van het vorige slot. |
| `exchange`, `instrument_type`, `instrument_name` | De beurs, het soort instrument (`EQUITY`, `ETF`, `INDEX`, `CURRENCY`, `CRYPTOCURRENCY`, ...) en de naam bij de bron. |

## Attributen van de andere sensoren

| Sensor | Attributen |
|---|---|
| `..._position_value` | `quantity`, `average_price`, `cost` |
| `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._alert_below` / `_alert_above` | `limit`, `price`, `currency` |
| Portefeuille en totaal `..._value` | `cost`, `day_change`, `positions`, `not_converted` (posities zonder wisselkoers), `rates_date` (de dag van de gebruikte ECB-koersen) |
| Portefeuille en totaal `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._last_update` | `error` (de laatste fout, als die er is), `instruments` (hoeveel er zijn) |
