---
title: "Alertas de precio"
description: "Límites por activo, a quién se avisa, qué dice el mensaje y el evento para tus propias automatizaciones."
---

Cada activo puede tener un límite inferior - **Igual o por debajo de** - y uno superior - **Igual o por encima de** -, fijados en 🔔 **Alertas de precio** de su [menú](../instruments/#cambiar-un-activo) o desde la tarjeta. Deja un campo vacío para no tener límite.

- Cada límite recibe un **sensor binario** que está activado mientras el precio alcanza o rebasa el límite.
- Una alerta avisa a sus destinatarios **una vez, cuando se dispara**. Solo vuelve a armarse después de que el precio haya dejado el límite, de modo que un precio que ronda el límite no envía un mensaje con cada actualización.
- Cada alerta lanza además el evento **`market_ticker_ultra_alert`**, para tus propias automatizaciones.

## A quién se avisa

**Configurar → 🔔 Alertas de precio: destinatarios** en la entrada "⚙ Configuración":

| Ajuste | Qué hace |
|---|---|
| **Notificación en Home Assistant** | Una notificación en el propio Home Assistant. Activado salvo que lo desactives. |
| **Avisar de alertas de precio** | Entidades de notificación - un móvil con la Companion App, por ejemplo. |
| **Servicios de notificación para alertas de precio** | Servicios como `notify.whatsapp` o `notify.mail`, para mensajería y correo. Elige de la lista o escribe un nombre. |
| **Anunciar alertas de precio en** | Altavoces en los que se lee la alerta - un Sonos, por ejemplo. |
| **Voz para los anuncios** | La voz de texto a voz con la que se dice la alerta. Vacío usa la primera que haya. |

Un destinatario que falla - un altavoz apagado, un servicio que ya no existe - no impide que se avise a los demás; queda anotado en el registro.

## Qué dice

**Configurar → ✏️ Alertas de precio: textos** fija el título, el mensaje y el anuncio. Un campo vacío vuelve a usar el texto predeterminado.

| Variable | Se sustituye por | Ejemplo |
|---|---|---|
| `{name}` | El nombre del activo | Apple |
| `{symbol}` | Su símbolo | AAPL |
| `{price}` | El precio, con su moneda | 344,80 USD |
| `{limit}` | El límite que se alcanzó, con su moneda | 345,00 USD |
| `{currency}` | La moneda sola | USD |
| `{direction}` | "igual o por debajo de" o "igual o por encima de" | igual o por debajo de |
| `{change}` | La variación del día en porcentaje | -1,90 % |

Los textos predeterminados son *Alerta de precio* como título, *{name}: {price} - {direction} {limit}* como mensaje y *Alerta de precio. {name} está en {price}, {direction} {limit}.* como anuncio. Un índice se expresa en puntos, así que su precio y su límite no tienen moneda.

## Uso en tus propias automatizaciones

El evento lleva todo lo relativo a la alerta:

| Campo | Descripción |
|---|---|
| `instrument` | El id del activo. |
| `name`, `symbol` | Su nombre y su símbolo. |
| `side` | `below` o `above`. |
| `price`, `limit` | El precio y el límite, como números. |
| `currency` | La moneda, o `null` para un índice. |
| `title`, `message` | Los textos tal como se enviaron. |

```yaml
automation:
  - alias: "Hacer parpadear las luces del salón con una alerta de precio"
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

Los sensores binarios también sirven como disparadores: `binary_sensor.apple_alert_below` al pasar a `on`.

## En la tarjeta

El [formato Alertas de precio](../card-formats/#alertas-de-precio) de la tarjeta lista cada activo con sus límites y dónde está el precio entre ellos.
