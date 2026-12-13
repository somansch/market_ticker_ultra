---
title: "Entités créées"
description: "Tous les capteurs et capteurs binaires que l'intégration crée, avec leurs attributs."
---

Chaque instrument est un appareil à part entière, nommé d'après l'instrument, dans le groupe auquel il appartient. Les sommes se trouvent sur un seul appareil, « Market Ticker Ultra », de l'entrée « ⚙ Paramètres ».

| Entité | Description |
|---|---|
| `sensor.<instrument>` | Un par instrument. L'état est le dernier cours, dans la devise de l'instrument - en points pour un indice. |
| `sensor.<instrument>_position_value` | Uniquement pour les instruments d'un portefeuille dont quelque chose est détenu. La valeur de ce qui est détenu, dans la devise de l'instrument. |
| `sensor.<instrument>_gain` | Mêmes instruments. La plus-value ou la moins-value de ce qui est détenu, dans la devise de l'instrument. |
| `binary_sensor.<instrument>_alert_below` / `_alert_above` | Un par seuil défini. `on` tant que le cours atteint ou dépasse ce seuil. |
| `sensor.market_ticker_ultra_<portfolio>_value` / `_gain` | Une paire par portefeuille, dans la devise de référence. |
| `sensor.market_ticker_ultra_total_value` / `_total_gain` | Tous les portefeuilles réunis, dans la devise de référence. Indisponible tant que rien n'est détenu nulle part. |
| `sensor.market_ticker_ultra_last_update` | Quand les sources ont répondu pour la dernière fois, sous forme d'horodatage. Diagnostic. |

## Attributs du capteur de cours

| Attribut | Description |
|---|---|
| `symbol`, `isin` | Le symbole auprès de sa source, et l'ISIN quand il est connu. |
| `source` | La source d'où provient le cours - celle de l'instrument, ou celle qui la remplace cette fois-ci. |
| `change`, `change_percent` | La variation par rapport à la clôture précédente, en montant et en pourcentage. |
| `previous_close`, `day_low`, `day_high` | La clôture précédente et la fourchette du jour. |
| `fifty_two_week_low`, `fifty_two_week_high` | La fourchette des 52 dernières semaines. |
| `volume` | Unités échangées aujourd'hui. |
| `market_state` | Si le marché est ouvert, fermé, en pré-ouverture ou en après clôture. |
| `quote_time` | De quand date le cours, au format ISO. |
| `trend`, `trend_change` | Comment le cours a bougé à la dernière mise à jour - `up`, `down` ou `flat` - et de combien. Ce n'est pas la variation par rapport à la clôture précédente. |
| `exchange`, `instrument_type`, `instrument_name` | La bourse, le type d'instrument (`EQUITY`, `ETF`, `INDEX`, `CURRENCY`, `CRYPTOCURRENCY`, ...) et son nom auprès de la source. |

## Attributs des autres capteurs

| Capteur | Attributs |
|---|---|
| `..._position_value` | `quantity`, `average_price`, `cost` |
| `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._alert_below` / `_alert_above` | `limit`, `price`, `currency` |
| `..._value` d'un portefeuille et du total | `cost`, `day_change`, `positions`, `not_converted` (les positions sans taux de change), `rates_date` (le jour des taux de la BCE utilisés) |
| `..._gain` d'un portefeuille et du total | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._last_update` | `error` (la dernière erreur, s'il y en a une), `instruments` (combien il y en a) |
