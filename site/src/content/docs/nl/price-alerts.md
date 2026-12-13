---
title: "Koersalarmen"
description: "Grenzen per instrument, wie bericht krijgt, wat het bericht zegt, en de gebeurtenis voor je eigen automatiseringen."
---

Elk instrument kan een ondergrens - **Op of onder** - en een bovengrens - **Op of boven** - hebben, ingesteld onder 🔔 **Koersalarmen** in zijn [menu](../instruments/#een-instrument-wijzigen) of vanaf de kaart. Laat een veld leeg voor geen grens.

- Elke grens krijgt een **binaire sensor** die aan is zolang de koers op of voorbij de grens staat.
- Een alarm bericht zijn ontvangers **één keer, wanneer het afgaat**. Het staat pas weer op scherp nadat de koers de grens heeft verlaten, zodat een koers die rond de grens blijft hangen niet bij elke update een bericht stuurt.
- Elk alarm vuurt ook de gebeurtenis **`market_ticker_ultra_alert`** af, voor je eigen automatiseringen.

## Wie bericht krijgt

**Configureer → 🔔 Koersalarmen: ontvangers** bij het item "⚙ Instellingen":

| Instelling | Wat ze doet |
|---|---|
| **Melding in Home Assistant** | Een melding in Home Assistant zelf. Aan, tenzij je haar uitschakelt. |
| **Koersalarmen melden aan** | Notify-entiteiten - bijvoorbeeld een telefoon met de Companion App. |
| **Notify-diensten voor koersalarmen** | Diensten zoals `notify.whatsapp` of `notify.mail`, voor messengers en e-mail. Kies uit de lijst of typ een naam. |
| **Koersalarmen aankondigen op** | Speakers waarop het alarm wordt voorgelezen - bijvoorbeeld een Sonos. |
| **Stem voor aankondigingen** | De tekst-naar-spraakstem waarmee het alarm wordt uitgesproken. Leeg neemt de eerste die er is. |

Eén ontvanger die faalt - een speaker die uit staat, een dienst die weg is - verhindert niet dat de anderen bericht krijgen; het wordt in het logboek genoteerd.

## Wat het zegt

**Configureer → ✏️ Koersalarmen: teksten** stelt de titel, het bericht en de aankondiging in. Een leeg veld krijgt weer de standaardtekst.

| Variabele | Wordt vervangen door | Voorbeeld |
|---|---|---|
| `{name}` | De naam van het instrument | Apple |
| `{symbol}` | Het symbool | AAPL |
| `{price}` | De koers, met valuta | 344.80 USD |
| `{limit}` | De grens die is bereikt, met valuta | 345.00 USD |
| `{currency}` | Alleen de valuta | USD |
| `{direction}` | "op of onder" of "op of boven" | op of onder |
| `{change}` | De verandering van de dag in procent | -1.90 % |

De standaardteksten luiden *Koersalarm* als titel, *{name}: {price} - {direction} {limit}* als bericht, en *Koersalarm. {name} staat op {price}, {direction} {limit}.* als aankondiging. Een index staat in punten, dus de koers en de grens ervan hebben geen valuta.

## Gebruik in je eigen automatiseringen

De gebeurtenis bevat alles over het alarm:

| Veld | Beschrijving |
|---|---|
| `instrument` | De id van het instrument. |
| `name`, `symbol` | De naam en het symbool. |
| `side` | `below` of `above`. |
| `price`, `limit` | De koers en de grens, als getallen. |
| `currency` | De valuta, of `null` voor een index. |
| `title`, `message` | De teksten zoals ze zijn verstuurd. |

```yaml
automation:
  - alias: "Laat de lampen in de woonkamer knipperen bij een koersalarm"
    triggers:
      - trigger: event
        event_type: market_ticker_ultra_alert
        event_data:
          side: below
    actions:
      - action: light.turn_on
        target:
          entity_id: light.living_room
        data:
          flash: short
      - action: notify.mobile_app_phone
        data:
          title: "{{ trigger.event.data.title }}"
          message: "{{ trigger.event.data.message }}"
```

De binaire sensoren werken ook als triggers: `binary_sensor.apple_alert_below` die `on` wordt.

## Op de kaart

De [weergave Koersalarmen](../card-formats/#koersalarmen) van de kaart toont elk instrument met zijn grenzen en waar de koers daartussen staat.
