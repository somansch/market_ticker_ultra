---
title: "Luodut entiteetit"
description: "Jokainen integraation luoma anturi ja binäärianturi attribuutteineen."
---

Jokainen arvopaperi on oma laitteensa, joka on nimetty arvopaperin mukaan ja joka on siinä ryhmässä, johon arvopaperi kuuluu. Summat ovat yhdellä laitteella, "Market Ticker Ultra", joka kuuluu merkintään "⚙ Asetukset".

| Entiteetti | Kuvaus |
|---|---|
| `sensor.<instrument>` | Yksi arvopaperia kohti. Tila on viimeisin kurssi arvopaperin valuutassa - indeksillä pisteinä. |
| `sensor.<instrument>_position_value` | Vain salkussa olevat arvopaperit, joista omistetaan jotain. Omistuksen arvo arvopaperin valuutassa. |
| `sensor.<instrument>_gain` | Samat arvopaperit. Omistuksen voitto tai tappio arvopaperin valuutassa. |
| `binary_sensor.<instrument>_alert_below` / `_alert_above` | Yksi jokaista asetettua rajaa kohti. `on`, kun kurssi on rajalla tai mennyt sen ohi. |
| `sensor.market_ticker_ultra_<portfolio>_value` / `_gain` | Yksi pari salkkua kohti, perusvaluutassa. |
| `sensor.market_ticker_ultra_total_value` / `_total_gain` | Kaikki salkut yhteensä, perusvaluutassa. Ei saatavilla, kun missään ei omisteta mitään. |
| `sensor.market_ticker_ultra_last_update` | Milloin lähteet viimeksi vastasivat, aikaleimana. Diagnostiikka. |

## Kurssianturin attribuutit

| Attribuutti | Kuvaus |
|---|---|
| `symbol`, `isin` | Symboli lähteessään ja ISIN-koodi, jos se tiedetään. |
| `source` | Lähde, josta kurssi on - arvopaperin oma tai se, joka tällä kertaa korvaa sitä. |
| `change`, `change_percent` | Muutos edellisestä päätöskurssista summana ja prosentteina. |
| `previous_close`, `day_low`, `day_high` | Edellinen päätös ja tämän päivän vaihteluväli. |
| `fifty_two_week_low`, `fifty_two_week_high` | Viimeisten 52 viikon vaihteluväli. |
| `volume` | Tänään vaihdettu kappalemäärä. |
| `market_state` | Onko markkina auki, kiinni, esimarkkinassa vai jälkimarkkinassa. |
| `quote_time` | Miltä hetkeltä kurssi on, ISO-muodossa. |
| `trend`, `trend_change` | Miten kurssi liikkui viimeisimmässä päivityksessä - `up`, `down` tai `flat` - ja kuinka paljon. Ei muutos edellisestä päätöskurssista. |
| `exchange`, `instrument_type`, `instrument_name` | Pörssi, arvopaperin laji (`EQUITY`, `ETF`, `INDEX`, `CURRENCY`, `CRYPTOCURRENCY`, ...) ja sen nimi lähteessä. |

## Muiden anturien attribuutit

| Anturi | Attribuutit |
|---|---|
| `..._position_value` | `quantity`, `average_price`, `cost` |
| `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._alert_below` / `_alert_above` | `limit`, `price`, `currency` |
| Salkun ja kokonaissumman `..._value` | `cost`, `day_change`, `positions`, `not_converted` (omistukset, joilla ei ole valuuttakurssia), `rates_date` (käytettyjen EKP:n kurssien päivä) |
| Salkun ja kokonaissumman `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._last_update` | `error` (viimeisin virhe, jos sellainen on), `instruments` (montako niitä on) |
