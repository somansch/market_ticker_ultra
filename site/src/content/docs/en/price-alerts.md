---
title: "Price alerts"
description: "Limits per instrument, who is told, what the message says, and the event for your own automations."
---

Each instrument can have a lower limit - **At or below** - and an upper one - **At or above**, set under 🔔 **Price alerts** in its [menu](../instruments/#changing-an-instrument) or from the card. Leave a field empty for no limit.

- Each limit gets a **binary sensor** that is on while the price stands at or beyond it.
- An alert tells its recipients **once, when it comes on**. It is armed again only after the price has left the limit, so a price hovering at the limit does not send a message on every update.
- Every alert also fires the event **`market_ticker_ultra_alert`**, for your own automations.

## Who is told

**Configure → 🔔 Price alerts: recipients** on the "⚙ Settings" entry:

| Setting | What it does |
|---|---|
| **Notification in Home Assistant** | A notification in Home Assistant itself. On unless you switch it off. |
| **Tell about price alerts** | Notify entities - a phone with the Companion App, for one. |
| **Notify services for price alerts** | Services such as `notify.whatsapp` or `notify.mail`, for messengers and mail. Choose from the list or type a name. |
| **Announce price alerts on** | Speakers the alert is read out on - a Sonos, for example. |
| **Voice for announcements** | The text-to-speech voice the alert is spoken with. Empty takes the first there is. |

One recipient that fails - a speaker switched off, a service gone - does not keep the others from being told; it is noted in the log.

## What it says

**Configure → ✏️ Price alerts: texts** sets the title, the message and the announcement. An empty field takes the default again.

| Variable | Is replaced by | Example |
|---|---|---|
| `{name}` | The instrument's name | Apple |
| `{symbol}` | Its symbol | AAPL |
| `{price}` | The price, with its currency | 344.80 USD |
| `{limit}` | The limit that was reached, with its currency | 345.00 USD |
| `{currency}` | The currency alone | USD |
| `{direction}` | "at or below" or "at or above" | at or below |
| `{change}` | The day's change in percent | -1.90 % |

The defaults read *Price alert* as the title, *{name}: {price} - {direction} {limit}* as the message, and *Price alert. {name} is at {price}, {direction} {limit}.* as the announcement - in Home Assistant's language; these are the English ones. An index stands in points, so its price and limit have no currency.

## Use in your own automations

The event carries everything about the alert:

| Field | Description |
|---|---|
| `instrument` | The instrument's id. |
| `name`, `symbol` | Its name and symbol. |
| `side` | `below` or `above`. |
| `price`, `limit` | The price and the limit, as numbers. |
| `currency` | The currency, or `null` for an index. |
| `title`, `message` | The texts as they were sent. |

```yaml
automation:
  - alias: "Flash the living room lights on a price alert"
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

The binary sensors work as triggers too: `binary_sensor.apple_alert_below` turning `on`.

## On the card

The card's [Price alerts format](../card-formats/#price-alerts) lists every instrument with its limits and where the price stands between them.
