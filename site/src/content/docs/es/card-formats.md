---
title: "Formatos y animaciones"
description: "Los ocho formatos de la tarjeta, las carteras como entradas, las animaciones, las alertas de precio y la comparación."
---

| Formato | Qué muestra |
|---|---|
| **Cinta** | Una banda de activos en movimiento: logotipo, nombre, precio y variación. |
| **Fila compacta** | Un activo cada vez, con la curva del día, que pasa al siguiente. |
| **Carrusel** | Mosaicos uno junto a otro, tantos como quepan, que van pasando. |
| **Detalles** | Los [detalles](../card-details/) de un activo en la propia tarjeta, con flechas para pasar por los demás. |
| **Cartera** | Una [cartera](../card-portfolio/): sus pesos, su rentabilidad junto a su índice y sus noticias. |
| **Tabla** | Activos - o carteras enteras - como filas de una [tabla](../card-table/), con las columnas que elijas. |
| **Alertas de precio** | Cada activo con sus límites, y dónde está el precio entre ellos. |
| **Comparación** | Cada activo como una línea: su variación en porcentaje en un periodo. |

## Carteras como entradas

En la cinta, la fila compacta y el carrusel, **Entradas** se puede poner en **Carteras**: una entrada por cartera, con su valor en la moneda base en el lugar del precio, la variación de hoy y - donde el formato dibuja una - la curva de su rentabilidad durante el día. Un clic en una cartera abre los detalles de su primera posición, y las flechas de la ventana emergente llevan entonces por las posiciones de esa cartera.

## Animaciones

La fila compacta y el carrusel avanzan por sí solos, con un efecto a tu elección: **Deslizar**, **Fundido**, **Subir**, **Paletas** y **Fundido con zoom** para la fila, **Deslizar**, **Deslizamiento continuo**, **Enfoque**, **Aparición escalonada** y **Coverflow** para el carrusel. **Duración** fija cuánto dura el cambio, **Segundos por activo** cuánto se muestra cada uno, y **Bucle infinito** pone el primero justo después del último. Ambos se detienen mientras el puntero está sobre la tarjeta.

![La fila compacta avanzando con cada uno de sus cinco efectos](/market_ticker_ultra/docs/market-ticker-card-animations-compact.gif)

![El carrusel avanzando con cada uno de sus cinco efectos](/market_ticker_ultra/docs/market-ticker-card-animations-carousel.gif)

## Alertas de precio

Cada activo de la tarjeta en una línea: el símbolo de alerta, su logotipo y su nombre, el límite inferior, una barra con una marca donde está el precio, y el límite superior. El símbolo tiene tres aspectos - sin alerta fijada, alerta fijada y alerta disparada - y un límite alcanzado toma el color de la alerta. Los activos sin alerta también se listan, de modo que desde aquí se fija una alerta con un clic en el símbolo (solo para administradores).

Cómo funcionan las alertas y a quién se avisa está en la página [Alertas de precio](../price-alerts/).

## Comparación

Cada activo de la tarjeta como una línea: cuánto ha cambiado su precio desde que empezó el periodo, en porcentaje - todas empiezan en cero, de modo que activos con precios muy distintos se pueden leer unos frente a otros. La tarjeta acepta tanto una lista de seguimiento como una cartera o una selección propia en **Activos**; lo que se tiene no influye, y cada precio cuenta en la moneda de su activo.

![Una comparación de cuatro fabricantes de coches en un año: una línea para cada uno, los periodos sobre ellas y la leyenda con la variación de cada uno - un clic en una entrada oculta su línea](/market_ticker_ultra/docs/market-ticker-card-comparison.gif)

Sobre el gráfico están los periodos y la leyenda con la variación de cada activo en el periodo. Un clic en una entrada de la leyenda apaga su línea, un segundo clic la vuelve a encender, y la escala sigue a las líneas que quedan - la manera de leer unas pocas entre muchas. Cada activo se dibuja en su propio [color](../instruments/#logotipo-propio-color-y-enlace-a-tradingview), donde tiene uno. El encabezado, los periodos que se ofrecen y aquel con el que empieza la tarjeta se fijan en Contenido → Rentabilidad.
