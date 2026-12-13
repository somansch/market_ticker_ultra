---
title: "Cenové upozornenia"
description: "Limity pre každý inštrument, kto dostane správu, čo správa hovorí, a udalosť pre vaše vlastné automatizácie."
---

Každý inštrument môže mať dolný limit - **Na alebo pod** - a horný limit - **Na alebo nad**, nastavené pod 🔔 **Cenové upozornenia** v jeho [menu](../instruments/#zmena-inštrumentu) alebo z karty. Nechajte pole prázdne, ak limit nechcete.

- Každý limit dostane **binárny senzor**, ktorý je zapnutý, kým je cena na limite alebo za ním.
- Upozornenie informuje svojich príjemcov **raz, keď sa spustí**. Znova sa pripraví až po tom, čo cena limit opustí, takže cena, ktorá sa drží na limite, neposiela správu pri každej aktualizácii.
- Každé upozornenie tiež vyvolá udalosť **`market_ticker_ultra_alert`** pre vaše vlastné automatizácie.

## Kto dostane správu

**Konfigurovať → 🔔 Cenové upozornenia: príjemcovia** pri zázname „⚙ Nastavenia“:

| Nastavenie | Čo robí |
|---|---|
| **Oznámenie v Home Assistant** | Oznámenie priamo v Home Assistant. Zapnuté, pokiaľ ho nevypnete. |
| **Posielať cenové upozornenia na** | Notifikačné entity - napríklad telefón s Companion App. |
| **Notifikačné služby pre cenové upozornenia** | Služby ako `notify.whatsapp` alebo `notify.mail` pre komunikátory a e-mail. Vyberte zo zoznamu alebo zadajte názov. |
| **Ohlasovať cenové upozornenia na** | Reproduktory, na ktorých sa upozornenie prečíta - napríklad Sonos. |
| **Hlas pre ohlásenia** | Hlas prevodu textu na reč, ktorým sa upozornenie vysloví. Prázdne pole použije prvý dostupný. |

Jeden príjemca, ktorý zlyhá - vypnutý reproduktor, služba, ktorá už neexistuje - nebráni ostatným dostať správu; zaznamená sa to do logu.

## Čo správa hovorí

**Konfigurovať → ✏️ Cenové upozornenia: texty** nastavuje nadpis, správu a ohlásenie. Prázdne pole opäť použije predvolený text.

| Premenná | Nahradí sa čím | Príklad |
|---|---|---|
| `{name}` | Názov inštrumentu | Apple |
| `{symbol}` | Jeho symbol | AAPL |
| `{price}` | Cena s menou | 344.80 USD |
| `{limit}` | Dosiahnutý limit s menou | 345.00 USD |
| `{currency}` | Samotná mena | USD |
| `{direction}` | „na alebo pod“ alebo „na alebo nad“ | na alebo pod |
| `{change}` | Denná zmena v percentách | -1.90 % |

Predvolené texty znejú *Cenové upozornenie* ako nadpis, *{name}: {price} – {direction} {limit}* ako správa a *Cenové upozornenie. {name} je na {price}, {direction} {limit}.* ako ohlásenie. Index sa udáva v bodoch, takže jeho cena a limit nemajú menu.

## Použitie vo vlastných automatizáciách

Udalosť nesie všetko o upozornení:

| Pole | Popis |
|---|---|
| `instrument` | ID inštrumentu. |
| `name`, `symbol` | Jeho názov a symbol. |
| `side` | `below` alebo `above`. |
| `price`, `limit` | Cena a limit ako čísla. |
| `currency` | Mena, alebo `null` pre index. |
| `title`, `message` | Texty tak, ako boli odoslané. |

```yaml
automation:
  - alias: "Zablikať svetlami v obývačke pri cenovom upozornení"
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

Binárne senzory fungujú aj ako spúšťače: `binary_sensor.apple_alert_below` sa prepne na `on`.

## Na karte

[Formát Cenové upozornenia](../card-formats/#cenové-upozornenia) karty vypíše každý inštrument s jeho limitmi a s tým, kde medzi nimi stojí cena.
