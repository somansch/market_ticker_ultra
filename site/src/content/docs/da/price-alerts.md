---
title: "Kursalarmer"
description: "Grænser pr. instrument, hvem der får besked, hvad beskeden siger, og hændelsen til dine egne automatiseringer."
---

Hvert instrument kan have en nedre grænse - **På eller under** - og en øvre - **På eller over**, sat under 🔔 **Kursalarmer** i dets [menu](../instruments/#rediger-et-instrument) eller fra kortet. Lad et felt være tomt for ingen grænse.

- Hver grænse får en **binær sensor**, der er slået til, mens kursen står på eller ud over den.
- En alarm giver sine modtagere besked **én gang, når den udløses**. Den er først klar igen, når kursen har forladt grænsen, så en kurs, der svæver omkring grænsen, ikke sender en besked ved hver opdatering.
- Hver alarm udløser også hændelsen **`market_ticker_ultra_alert`**, til dine egne automatiseringer.

## Hvem der får besked

**Konfigurér → 🔔 Kursalarmer: modtagere** på posten "⚙ Indstillinger":

| Indstilling | Hvad den gør |
|---|---|
| **Notifikation i Home Assistant** | En notifikation i selve Home Assistant. Slået til, medmindre du slår den fra. |
| **Giv besked om kursalarmer** | Notify-entiteter - f.eks. en telefon med Companion App. |
| **Notify-tjenester til kursalarmer** | Tjenester som `notify.whatsapp` eller `notify.mail`, til beskedtjenester og mail. Vælg på listen, eller skriv et navn. |
| **Annoncér kursalarmer på** | Højttalere, alarmen læses op på - f.eks. en Sonos. |
| **Stemme til annonceringer** | Den tekst-til-tale-stemme, alarmen læses op med. Tom bruger den første, der findes. |

En modtager, der svigter - en højttaler, der er slukket, en tjeneste, der er væk - forhindrer ikke de andre i at få besked; det noteres i loggen.

## Hvad den siger

**Konfigurér → ✏️ Kursalarmer: tekster** sætter titlen, beskeden og annonceringen. Et tomt felt bruger standarden igen.

| Variabel | Erstattes af | Eksempel |
|---|---|---|
| `{name}` | Instrumentets navn | Apple |
| `{symbol}` | Dets symbol | AAPL |
| `{price}` | Kursen med dens valuta | 344.80 USD |
| `{limit}` | Den grænse, der blev nået, med dens valuta | 345.00 USD |
| `{currency}` | Valutaen alene | USD |
| `{direction}` | "på eller under" eller "på eller over" | på eller under |
| `{change}` | Dagens ændring i procent | -1.90 % |

Standarderne lyder *Kursalarm* som titel, *{name}: {price} - {direction} {limit}* som besked og *Kursalarm. {name} står i {price}, {direction} {limit}.* som annoncering. Et indeks står i point, så dets kurs og grænse har ingen valuta.

## Brug i dine egne automatiseringer

Hændelsen indeholder alt om alarmen:

| Felt | Beskrivelse |
|---|---|
| `instrument` | Instrumentets id. |
| `name`, `symbol` | Dets navn og symbol. |
| `side` | `below` eller `above`. |
| `price`, `limit` | Kursen og grænsen, som tal. |
| `currency` | Valutaen, eller `null` for et indeks. |
| `title`, `message` | Teksterne, som de blev sendt. |

```yaml
automation:
  - alias: "Blink med lyset i stuen ved en kursalarm"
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

De binære sensorer virker også som udløsere: `binary_sensor.apple_alert_below`, der skifter til `on`.

## På kortet

Kortets [format Kursalarmer](../card-formats/#kursalarmer) viser hvert instrument med dets grænser, og hvor kursen står mellem dem.
