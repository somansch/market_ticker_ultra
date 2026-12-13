---
title: "Configuración inicial"
description: "La primera configuración con los ajustes compartidos, y los grupos: carteras y listas de seguimiento."
---

## Primera configuración

La primera vez que vas a **Configuración → Dispositivos y servicios → Añadir integración → "Market Ticker Ultra"**, pregunta por los ajustes que comparten todos los grupos:

| Ajuste | Qué hace |
|---|---|
| **Intervalo de actualización** | Con qué frecuencia se obtienen las cotizaciones mientras un mercado está abierto - 5 minutos si no dices otra cosa, de 1 a 120. Con todos los mercados cerrados, se obtienen como mucho cada 30 minutos. |
| **Moneda base** | La moneda en la que se suman todas las posiciones, como código de tres letras - USD, EUR, CHF. |
| **Logotipos** | Cada activo con su logotipo en la tarjeta. Desactivado, la tarjeta muestra iniciales - y tus [propios logotipos](../instruments/#logotipo-propio-color-y-enlace-a-tradingview). |
| **Fuentes** | De dónde pueden venir las cotizaciones - consulta [Fuentes de datos](../data-sources/). Se necesita al menos una. |

Eso crea la entrada **"⚙ Configuración"**, junto con una primera cartera y una primera lista de seguimiento. Todo lo de aquí se puede cambiar después, en [Configuración](../settings/).

## Grupos: carteras y listas de seguimiento

Cada activo pertenece a un grupo, y un grupo es de uno de dos tipos:

- Una **cartera** suma lo que se posee. Sus activos reciben sensores de posición, y la cartera recibe un valor y una ganancia propios.
- Una **lista de seguimiento** solo se observa. Las compras introducidas en un activo de una lista de seguimiento se conservan con él, pero no cuentan en ninguna suma.

Añade otro grupo con **Añadir grupo** en la página de la integración - un nombre, el tipo y, para una cartera, el **Índice de comparación**: el índice junto al que se pone su [rentabilidad](../currencies/#rentabilidad) en la tarjeta. Elige uno de la lista o escribe cualquier símbolo de Yahoo Finance, como `^GSPC` para el S&P 500 o `^IXIC` para el Nasdaq Composite. **Configurar** en el grupo cambia los tres después; convertir una cartera en una lista de seguimiento le vuelve a quitar sus sumas.

Siguiente: [añade tus activos](../instruments/).
