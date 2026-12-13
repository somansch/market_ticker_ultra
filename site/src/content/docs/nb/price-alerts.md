---
title: "Kursvarsler"
description: "Grenser per instrument, hvem som får beskjed, hva meldingen sier, og hendelsen for dine egne automasjoner."
---

Hvert instrument kan ha en nedre grense – **På eller under** – og en øvre – **På eller over**, satt under 🔔 **Kursvarsler** i [menyen](../instruments/#endre-et-instrument) eller fra kortet. La et felt stå tomt for ingen grense.

- Hver grense får en **binærsensor** som er på mens kursen står på eller forbi den.
- Et varsel gir mottakerne beskjed **én gang, når det utløses**. Det blir først skarpt igjen etter at kursen har forlatt grensen, så en kurs som svever ved grensen, ikke sender en melding ved hver oppdatering.
- Hvert varsel utløser også hendelsen **`market_ticker_ultra_alert`**, for dine egne automasjoner.

## Hvem som får beskjed

**Konfigurer → 🔔 Kursvarsler: mottakere** på oppføringen «⚙ Innstillinger»:

| Innstilling | Hva den gjør |
|---|---|
| **Varsling i Home Assistant** | En varsling i selve Home Assistant. På om du ikke slår den av. |
| **Gi beskjed om kursvarsler** | Varslingsentiteter – for eksempel en telefon med Companion App. |
| **Varslingstjenester for kursvarsler** | Tjenester som `notify.whatsapp` eller `notify.mail`, for meldingsapper og e-post. Velg fra listen eller skriv inn et navn. |
| **Kunngjør kursvarsler på** | Høyttalerne varselet leses opp på – for eksempel en Sonos. |
| **Stemme for kunngjøringer** | Tekst-til-tale-stemmen varselet leses opp med. Tom tar den første som finnes. |

En mottaker som svikter – en høyttaler som er slått av, en tjeneste som er borte – hindrer ikke de andre i å få beskjed; det noteres i loggen.

## Hva det sier

**Konfigurer → ✏️ Kursvarsler: tekster** setter tittelen, meldingen og kunngjøringen. Et tomt felt tar standarden igjen.

| Variabel | Erstattes av | Eksempel |
|---|---|---|
| `{name}` | Instrumentets navn | Apple |
| `{symbol}` | Symbolet | AAPL |
| `{price}` | Kursen, med valutaen | 344.80 USD |
| `{limit}` | Grensen som ble nådd, med valutaen | 345.00 USD |
| `{currency}` | Valutaen alene | USD |
| `{direction}` | «på eller under» eller «på eller over» | på eller under |
| `{change}` | Dagens endring i prosent | -1.90 % |

Standardtekstene er *Kursvarsel* som tittel, *{name}: {price} – {direction} {limit}* som melding, og *Kursvarsel. {name} står i {price}, {direction} {limit}.* som kunngjøring. En indeks står i poeng, så kursen og grensen har ingen valuta.

## Bruk i egne automasjoner

Hendelsen har med alt om varselet:

| Felt | Beskrivelse |
|---|---|
| `instrument` | Instrumentets ID. |
| `name`, `symbol` | Navnet og symbolet. |
| `side` | `below` eller `above`. |
| `price`, `limit` | Kursen og grensen, som tall. |
| `currency` | Valutaen, eller `null` for en indeks. |
| `title`, `message` | Tekstene slik de ble sendt. |

```yaml
automation:
  - alias: "Blink med lysene i stuen ved et kursvarsel"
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

Binærsensorene fungerer også som utløsere: `binary_sensor.apple_alert_below` som blir `on`.

## På kortet

Kortets [format Kursvarsler](../card-formats/#kursvarsler) lister opp hvert instrument med grensene og hvor kursen står mellom dem.
