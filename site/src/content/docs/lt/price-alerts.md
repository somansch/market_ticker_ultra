---
title: "Kainos įspėjimai"
description: "Ribos kiekvienai priemonei, kam pranešama, ką sako pranešimas ir įvykis jūsų pačių automatizavimams."
---

Kiekviena priemonė gali turėti apatinę ribą - **Ties arba žemiau** - ir viršutinę - **Ties arba aukščiau**, nustatomas skiltyje 🔔 **Kainos įspėjimai** jos [meniu](../instruments/#priemonės-keitimas) arba iš kortelės. Palikite lauką tuščią, jei ribos nereikia.

- Kiekviena riba gauna **dvejetainį jutiklį**, kuris įjungtas, kol kaina yra ties ja arba už jos.
- Įspėjimas savo gavėjams praneša **vieną kartą, kai suveikia**. Jis vėl parengiamas tik tada, kai kaina pasitraukia nuo ribos, todėl ties riba svyruojanti kaina nesiunčia pranešimo per kiekvieną atnaujinimą.
- Kiekvienas įspėjimas taip pat sukelia įvykį **`market_ticker_ultra_alert`**, skirtą jūsų pačių automatizavimams.

## Kam pranešama

**Konfigūruoti → 🔔 Kainos įspėjimai: gavėjai** ties įrašu „⚙ Nustatymai“:

| Nustatymas | Ką jis daro |
|---|---|
| **Pranešimas Home Assistant** | Pranešimas pačiame Home Assistant. Įjungta, jei neišjungiate. |
| **Pranešti apie kainos įspėjimus** | Pranešimų subjektai - pavyzdžiui, telefonas su Companion App. |
| **Pranešimų paslaugos kainos įspėjimams** | Paslaugos, pvz., `notify.whatsapp` ar `notify.mail`, pokalbių programoms ir el. paštui. Pasirinkite iš sąrašo arba įveskite pavadinimą. |
| **Skelbti kainos įspėjimus per** | Garsiakalbiai, per kuriuos perskaitomas įspėjimas - pavyzdžiui, Sonos. |
| **Balsas skelbimams** | Teksto vertimo į kalbą balsas, kuriuo ištariamas įspėjimas. Tuščia - pirmasis esamas. |

Vienas neveikiantis gavėjas - išjungtas garsiakalbis, dingusi paslauga - netrukdo pranešti kitiems; tai įrašoma į žurnalą.

## Ką jis sako

**Konfigūruoti → ✏️ Kainos įspėjimai: tekstai** nustato pavadinimą, žinutę ir skelbimą. Tuščias laukas vėl naudoja numatytąjį.

| Kintamasis | Pakeičiamas į | Pavyzdys |
|---|---|---|
| `{name}` | Priemonės pavadinimas | Apple |
| `{symbol}` | Jos simbolis | AAPL |
| `{price}` | Kaina su valiuta | 344.80 USD |
| `{limit}` | Pasiekta riba su valiuta | 345.00 USD |
| `{currency}` | Tik valiuta | USD |
| `{direction}` | „ties arba žemiau“ arba „ties arba aukščiau“ | ties arba žemiau |
| `{change}` | Dienos pokytis procentais | -1.90 % |

Numatytieji tekstai yra *Kainos įspėjimas* kaip pavadinimas, *{name}: {price} – {direction} {limit}* kaip žinutė ir *Kainos įspėjimas. {name} kaina {price}, {direction} {limit}.* kaip skelbimas. Indeksas nurodomas punktais, todėl jo kaina ir riba neturi valiutos.

## Naudojimas savo automatizavimuose

Įvykis turi viską apie įspėjimą:

| Laukas | Aprašymas |
|---|---|
| `instrument` | Priemonės identifikatorius. |
| `name`, `symbol` | Jos pavadinimas ir simbolis. |
| `side` | `below` arba `above`. |
| `price`, `limit` | Kaina ir riba, skaičiais. |
| `currency` | Valiuta arba `null` indeksui. |
| `title`, `message` | Tekstai tokie, kokie buvo išsiųsti. |

```yaml
automation:
  - alias: "Sumirksėti svetainės šviesomis suveikus kainos įspėjimui"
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

Dvejetainiai jutikliai tinka ir kaip paleidikliai: `binary_sensor.apple_alert_below` persijungia į `on`.

## Kortelėje

Kortelės [formatas „Kainos įspėjimai“](../card-formats/#kainos-įspėjimai) išvardija kiekvieną priemonę su jos ribomis ir tuo, kur tarp jų yra kaina.
