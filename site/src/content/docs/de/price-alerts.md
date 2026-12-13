---
title: "Kursalarme"
description: "Grenzen je Wert, wer benachrichtigt wird, was die Meldung sagt, und das Ereignis für deine eigenen Automationen."
---

Jeder Wert kann eine untere Grenze haben – **Auf oder unter** – und eine obere – **Auf oder über**, eingestellt unter 🔔 **Kursalarme** in seinem [Menü](../instruments/#einen-wert-ändern) oder von der Karte aus. Lass ein Feld leer für keine Grenze.

- Jede Grenze bekommt einen **Binärsensor**, der an ist, solange der Kurs auf oder jenseits der Grenze steht.
- Ein Alarm benachrichtigt seine Empfänger **einmal, wenn er angeht**. Scharf ist er erst wieder, nachdem der Kurs die Grenze verlassen hat, sodass ein Kurs, der an der Grenze pendelt, nicht bei jeder Aktualisierung eine Meldung schickt.
- Jeder Alarm löst außerdem das Ereignis **`market_ticker_ultra_alert`** aus, für deine eigenen Automationen.

## Wer benachrichtigt wird

**Konfigurieren → 🔔 Kursalarme: Empfänger** am Eintrag „⚙ Einstellungen“:

| Einstellung | Was sie tut |
|---|---|
| **Benachrichtigung in Home Assistant** | Eine Benachrichtigung in Home Assistant selbst. An, solange du sie nicht ausschaltest. |
| **Über Kursalarme benachrichtigen** | Benachrichtigungs-Entitäten – etwa ein Handy mit der Companion App. |
| **Benachrichtigungsdienste für Kursalarme** | Dienste wie `notify.whatsapp` oder `notify.mail`, für Messenger und Mail. Wähle aus der Liste oder tippe einen Namen. |
| **Kursalarme ansagen auf** | Lautsprecher, auf denen der Alarm vorgelesen wird – zum Beispiel ein Sonos. |
| **Stimme für Ansagen** | Die Sprachausgabe, mit der der Alarm gesprochen wird. Leer nimmt die erste, die es gibt. |

Ein Empfänger, der ausfällt – ein ausgeschalteter Lautsprecher, ein verschwundener Dienst –, hält die anderen nicht davon ab, benachrichtigt zu werden; es wird im Protokoll vermerkt.

## Was die Meldung sagt

**Konfigurieren → ✏️ Kursalarme: Texte** legt den Titel, die Meldung und die Ansage fest. Ein leeres Feld nimmt wieder den Standard.

| Variable | Wird ersetzt durch | Beispiel |
|---|---|---|
| `{name}` | Den Namen des Werts | Apple |
| `{symbol}` | Sein Symbol | AAPL |
| `{price}` | Den Kurs, mit seiner Währung | 344.80 USD |
| `{limit}` | Die erreichte Grenze, mit ihrer Währung | 345.00 USD |
| `{currency}` | Die Währung allein | USD |
| `{direction}` | „auf oder unter“ oder „auf oder über“ | auf oder unter |
| `{change}` | Die Tagesänderung in Prozent | -1.90 % |

Die Standardtexte lauten *Kursalarm* als Titel, *{name}: {price} - {direction} {limit}* als Meldung und *Kursalarm. {name} steht bei {price}, {direction} {limit}.* als Ansage. Ein Index steht in Punkten, sein Kurs und seine Grenze haben also keine Währung.

## In deinen eigenen Automationen verwenden

Das Ereignis enthält alles über den Alarm:

| Feld | Beschreibung |
|---|---|
| `instrument` | Die ID des Werts. |
| `name`, `symbol` | Sein Name und sein Symbol. |
| `side` | `below` oder `above`. |
| `price`, `limit` | Der Kurs und die Grenze, als Zahlen. |
| `currency` | Die Währung, oder `null` bei einem Index. |
| `title`, `message` | Die Texte, wie sie gesendet wurden. |

```yaml
automation:
  - alias: "Bei einem Kursalarm die Wohnzimmerlampen blinken lassen"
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

Die Binärsensoren eignen sich ebenfalls als Auslöser: `binary_sensor.apple_alert_below` wechselt auf `on`.

## Auf der Karte

Das [Format Kursalarme](../card-formats/#kursalarme) der Karte führt jeden Wert mit seinen Grenzen auf und zeigt, wo der Kurs zwischen ihnen steht.
