---
title: "Kurslarm"
description: "Gränser per instrument, vem som meddelas, vad meddelandet säger, och händelsen för dina egna automationer."
---

Varje instrument kan ha en nedre gräns – **På eller under** – och en övre – **På eller över**, som ställs in under 🔔 **Kurslarm** i dess [meny](../instruments/#ändra-ett-instrument) eller från kortet. Lämna ett fält tomt för ingen gräns.

- Varje gräns får en **binär sensor** som är på så länge kursen ligger på eller bortom den.
- Ett larm meddelar sina mottagare **en gång, när det utlöses**. Det skärps igen först när kursen har lämnat gränsen, så en kurs som pendlar vid gränsen skickar inte ett meddelande vid varje uppdatering.
- Varje larm utlöser även händelsen **`market_ticker_ultra_alert`**, för dina egna automationer.

## Vem som meddelas

**Konfigurera → 🔔 Kurslarm: mottagare** på posten ”⚙ Inställningar”:

| Inställning | Vad den gör |
|---|---|
| **Avisering i Home Assistant** | En avisering i själva Home Assistant. På om du inte stänger av den. |
| **Meddela om kurslarm** | Notify-entiteter – till exempel en telefon med Companion App. |
| **Aviseringstjänster för kurslarm** | Tjänster som `notify.whatsapp` eller `notify.mail`, för meddelandeappar och e-post. Välj i listan eller skriv ett namn. |
| **Läs upp kurslarm på** | Högtalare som larmet läses upp på – till exempel en Sonos. |
| **Röst för uppläsningar** | Text-till-tal-rösten som larmet läses upp med. Tomt tar den första som finns. |

En mottagare som inte fungerar – en avstängd högtalare, en tjänst som försvunnit – hindrar inte att de andra meddelas; det noteras i loggen.

## Vad det säger

**Konfigurera → ✏️ Kurslarm: texter** ställer in titeln, meddelandet och uppläsningen. Ett tomt fält tar standardtexten igen.

| Variabel | Ersätts med | Exempel |
|---|---|---|
| `{name}` | Instrumentets namn | Apple |
| `{symbol}` | Dess symbol | AAPL |
| `{price}` | Kursen, med sin valuta | 344.80 USD |
| `{limit}` | Gränsen som nåddes, med sin valuta | 345.00 USD |
| `{currency}` | Bara valutan | USD |
| `{direction}` | ”på eller under” eller ”på eller över” | på eller under |
| `{change}` | Dagens förändring i procent | -1.90 % |

Standardtexterna är *Kurslarm* som titel, *{name}: {price} - {direction} {limit}* som meddelande och *Kurslarm. {name} ligger på {price}, {direction} {limit}.* som uppläsning. Ett index står i punkter, så dess kurs och gräns har ingen valuta.

## Använd i egna automationer

Händelsen innehåller allt om larmet:

| Fält | Beskrivning |
|---|---|
| `instrument` | Instrumentets id. |
| `name`, `symbol` | Dess namn och symbol. |
| `side` | `below` eller `above`. |
| `price`, `limit` | Kursen och gränsen, som tal. |
| `currency` | Valutan, eller `null` för ett index. |
| `title`, `message` | Texterna så som de skickades. |

```yaml
automation:
  - alias: "Blinka med vardagsrummets lampor vid ett kurslarm"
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

De binära sensorerna fungerar också som utlösare: `binary_sensor.apple_alert_below` som blir `on`.

## På kortet

Kortets [format Kurslarm](../card-formats/#kurslarm) listar varje instrument med dess gränser och var kursen står mellan dem.
