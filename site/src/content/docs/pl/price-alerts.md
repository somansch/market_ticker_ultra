---
title: "Alerty cenowe"
description: "Limity dla każdego instrumentu, kto jest powiadamiany, co mówi wiadomość i zdarzenie dla własnych automatyzacji."
---

Każdy instrument może mieć dolny limit - **Na poziomie lub poniżej** - i górny - **Na poziomie lub powyżej**, ustawiane w 🔔 **Alerty cenowe** w jego [menu](../instruments/#zmiana-instrumentu) albo z poziomu karty. Zostaw pole puste, aby nie ustawiać limitu.

- Każdy limit dostaje **sensor binarny**, który jest włączony, gdy cena jest na poziomie limitu lub go przekracza.
- Alert powiadamia swoich odbiorców **raz, gdy zostanie wyzwolony**. Jest uzbrajany ponownie dopiero wtedy, gdy cena opuści limit, więc cena wahająca się przy limicie nie wysyła wiadomości przy każdej aktualizacji.
- Każdy alert wywołuje też zdarzenie **`market_ticker_ultra_alert`**, dla własnych automatyzacji.

## Kto jest powiadamiany

**Konfiguruj → 🔔 Alerty cenowe: odbiorcy** przy wpisie „⚙ Ustawienia”:

| Ustawienie | Co robi |
|---|---|
| **Powiadomienie w Home Assistant** | Powiadomienie w samym Home Assistant. Włączone, dopóki go nie wyłączysz. |
| **Powiadamiaj o alertach cenowych** | Encje powiadomień - na przykład telefon z Companion App. |
| **Usługi powiadomień dla alertów cenowych** | Usługi takie jak `notify.whatsapp` lub `notify.mail`, dla komunikatorów i poczty. Wybierz z listy lub wpisz nazwę. |
| **Ogłaszaj alerty cenowe na** | Głośniki, na których alert jest odczytywany - na przykład Sonos. |
| **Głos ogłoszeń** | Głos syntezy mowy, którym odczytywany jest alert. Puste pole wybiera pierwszy dostępny. |

Jeden odbiorca, który zawiedzie - wyłączony głośnik, usługa, której już nie ma - nie przeszkadza w powiadomieniu pozostałych; jest to odnotowywane w logu.

## Co mówi alert

**Konfiguruj → ✏️ Alerty cenowe: teksty** ustawia tytuł, wiadomość i ogłoszenie. Puste pole przywraca wartość domyślną.

| Zmienna | Jest zastępowana przez | Przykład |
|---|---|---|
| `{name}` | Nazwę instrumentu | Apple |
| `{symbol}` | Jego symbol | AAPL |
| `{price}` | Cenę, z jej walutą | 344.80 USD |
| `{limit}` | Osiągnięty limit, z jego walutą | 345.00 USD |
| `{currency}` | Samą walutę | USD |
| `{direction}` | „na poziomie lub poniżej” lub „na poziomie lub powyżej” | na poziomie lub poniżej |
| `{change}` | Dzienną zmianę w procentach | -1.90 % |

Domyślne teksty to *Alert cenowy* jako tytuł, *{name}: {price} - {direction} {limit}* jako wiadomość i *Alert cenowy. {name}: cena {price}, {direction} {limit}.* jako ogłoszenie. Indeks jest podawany w punktach, więc jego cena i limit nie mają waluty.

## Użycie we własnych automatyzacjach

Zdarzenie zawiera wszystko o alercie:

| Pole | Opis |
|---|---|
| `instrument` | Identyfikator instrumentu. |
| `name`, `symbol` | Jego nazwa i symbol. |
| `side` | `below` lub `above`. |
| `price`, `limit` | Cena i limit, jako liczby. |
| `currency` | Waluta albo `null` dla indeksu. |
| `title`, `message` | Teksty w takiej postaci, w jakiej zostały wysłane. |

```yaml
automation:
  - alias: "Mignij światłami w salonie przy alercie cenowym"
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

Sensory binarne też działają jako wyzwalacze: `binary_sensor.apple_alert_below` zmieniający stan na `on`.

## Na karcie

[Format Alerty cenowe](../card-formats/#alerty-cenowe) karty wymienia każdy instrument z jego limitami i miejscem, w którym cena znajduje się między nimi.
