---
title: "Avvisi di prezzo"
description: "Limiti per titolo, chi viene informato, cosa dice il messaggio, e l'evento per le tue automazioni."
---

Ogni titolo può avere un limite inferiore - **Pari o inferiore a** - e uno superiore - **Pari o superiore a**, impostati in 🔔 **Avvisi di prezzo** nel suo [menu](../instruments/#modificare-un-titolo) oppure dalla scheda. Lascia un campo vuoto per nessun limite.

- Ogni limite riceve un **sensore binario** che è attivo finché il prezzo è pari al limite o oltre.
- Un avviso informa i suoi destinatari **una volta, quando scatta**. Viene riarmato solo dopo che il prezzo ha lasciato il limite, così un prezzo che oscilla intorno al limite non invia un messaggio a ogni aggiornamento.
- Ogni avviso genera anche l'evento **`market_ticker_ultra_alert`**, per le tue automazioni.

## Chi viene informato

**Configura → 🔔 Avvisi di prezzo: destinatari** sulla voce "⚙ Impostazioni":

| Impostazione | Cosa fa |
|---|---|
| **Notifica in Home Assistant** | Una notifica in Home Assistant stesso. Attiva, a meno che tu la disattivi. |
| **Notifica gli avvisi di prezzo a** | Entità di notifica - un telefono con la Companion App, per esempio. |
| **Servizi di notifica per gli avvisi di prezzo** | Servizi come `notify.whatsapp` o `notify.mail`, per messaggistica e posta. Scegli dall'elenco o digita un nome. |
| **Annuncia gli avvisi di prezzo su** | Gli altoparlanti su cui viene letto l'avviso - un Sonos, per esempio. |
| **Voce per gli annunci** | La voce di sintesi vocale con cui viene pronunciato l'avviso. Vuoto usa la prima disponibile. |

Un destinatario che fallisce - un altoparlante spento, un servizio che non c'è più - non impedisce agli altri di essere informati; viene annotato nel registro.

## Cosa dice

**Configura → ✏️ Avvisi di prezzo: testi** imposta il titolo, il messaggio e l'annuncio. Un campo vuoto riprende il testo predefinito.

| Variabile | Viene sostituita da | Esempio |
|---|---|---|
| `{name}` | Il nome del titolo | Apple |
| `{symbol}` | Il suo simbolo | AAPL |
| `{price}` | Il prezzo, con la sua valuta | 344,80 USD |
| `{limit}` | Il limite che è stato raggiunto, con la sua valuta | 345,00 USD |
| `{currency}` | La sola valuta | USD |
| `{direction}` | "pari o inferiore a" oppure "pari o superiore a" | pari o inferiore a |
| `{change}` | La variazione del giorno in percentuale | -1,90 % |

I testi predefiniti sono *Avviso di prezzo* come titolo, *{name}: {price} - {direction} {limit}* come messaggio, e *Avviso di prezzo. {name} è a {price}, {direction} {limit}.* come annuncio. Un indice è espresso in punti, quindi il suo prezzo e il suo limite non hanno valuta.

## Uso nelle tue automazioni

L'evento porta con sé tutto ciò che riguarda l'avviso:

| Campo | Descrizione |
|---|---|
| `instrument` | L'id del titolo. |
| `name`, `symbol` | Il suo nome e il suo simbolo. |
| `side` | `below` oppure `above`. |
| `price`, `limit` | Il prezzo e il limite, come numeri. |
| `currency` | La valuta, oppure `null` per un indice. |
| `title`, `message` | I testi così come sono stati inviati. |

```yaml
automation:
  - alias: "Fai lampeggiare le luci del soggiorno a un avviso di prezzo"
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

Anche i sensori binari funzionano come trigger: `binary_sensor.apple_alert_below` che passa a `on`.

## Sulla scheda

Il [formato Avvisi di prezzo](../card-formats/#avvisi-di-prezzo) della scheda elenca ogni titolo con i suoi limiti e dove si trova il prezzo tra di essi.
