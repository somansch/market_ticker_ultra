---
title: "Cenové alarmy"
description: "Limity pro každý instrument, kdo dostane zprávu, co zpráva říká, a událost pro vaše vlastní automatizace."
---

Každý instrument může mít dolní limit - **Na nebo pod** - a horní limit - **Na nebo nad**, nastavené pod 🔔 **Cenové alarmy** v jeho [nabídce](../instruments/#změna-instrumentu) nebo z karty. Prázdné pole znamená žádný limit.

- Každý limit dostane **binární senzor**, který je zapnutý, dokud je cena na limitu nebo za ním.
- Alarm dá svým příjemcům vědět **jednou, když se spustí**. Znovu se aktivuje až poté, co cena limit opustí, takže cena kolísající kolem limitu neposílá zprávu při každé aktualizaci.
- Každý alarm také vyvolá událost **`market_ticker_ultra_alert`** pro vaše vlastní automatizace.

## Kdo dostane zprávu

**Nastavit → 🔔 Cenové alarmy: příjemci** u položky „⚙ Nastavení“:

| Nastavení | Co dělá |
|---|---|
| **Oznámení v Home Assistant** | Oznámení přímo v Home Assistant. Zapnuto, dokud je nevypnete. |
| **Informovat o cenových alarmech** | Entity notify - například telefon s Companion App. |
| **Služby notify pro cenové alarmy** | Služby jako `notify.whatsapp` nebo `notify.mail` pro komunikátory a e-mail. Vyberte ze seznamu nebo zadejte název. |
| **Hlásit cenové alarmy na** | Reproduktory, na kterých se alarm přečte - například Sonos. |
| **Hlas pro hlášení** | Hlas převodu textu na řeč, kterým se alarm vysloví. Prázdné použije první dostupný. |

Jeden příjemce, který selže - vypnutý reproduktor, zmizelá služba - nebrání tomu, aby zprávu dostali ostatní; zaznamená se to do protokolu.

## Co zpráva říká

**Nastavit → ✏️ Cenové alarmy: texty** nastavuje nadpis, zprávu a hlášení. Prázdné pole znovu použije výchozí text.

| Proměnná | Nahradí se | Příklad |
|---|---|---|
| `{name}` | Název instrumentu | Apple |
| `{symbol}` | Jeho symbol | AAPL |
| `{price}` | Cena s měnou | 344.80 USD |
| `{limit}` | Dosažený limit s měnou | 345.00 USD |
| `{currency}` | Samotná měna | USD |
| `{direction}` | „na nebo pod“ nebo „na nebo nad“ | na nebo pod |
| `{change}` | Denní změna v procentech | -1.90 % |

Výchozí texty znějí *Cenový alarm* jako nadpis, *{name}: {price} - {direction} {limit}* jako zpráva a *Cenový alarm. {name} je na {price}, {direction} {limit}.* jako hlášení. Index se uvádí v bodech, takže jeho cena a limit nemají měnu.

## Použití ve vlastních automatizacích

Událost nese vše o alarmu:

| Pole | Popis |
|---|---|
| `instrument` | ID instrumentu. |
| `name`, `symbol` | Jeho název a symbol. |
| `side` | `below` nebo `above`. |
| `price`, `limit` | Cena a limit, jako čísla. |
| `currency` | Měna, nebo `null` u indexu. |
| `title`, `message` | Texty tak, jak byly odeslány. |

```yaml
automation:
  - alias: "Při cenovém alarmu zablikat světly v obývacím pokoji"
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

Jako spouštěče fungují i binární senzory: `binary_sensor.apple_alert_below` přecházející na `on`.

## Na kartě

[Formát Cenové alarmy](../card-formats/#cenové-alarmy) karty vypíše každý instrument s jeho limity a s tím, kde mezi nimi stojí cena.
