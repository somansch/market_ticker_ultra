---
title: "La tarjeta"
description: "Añadir la tarjeta, elegir qué muestra, qué hace un clic, su tamaño, las tarjetas vinculadas y la edición en directo."
---

Market Ticker Ultra incluye su propia tarjeta (`custom:market-ticker-ultra-card`). No hay ningún paquete de frontend aparte que instalar: viene con la integración y se registra sola, incluida la entrada en **Configuración → Paneles de control → Recursos**. Tras una actualización de la integración, cada panel abierto toma la tarjeta nueva por sí solo una vez que Home Assistant se ha reiniciado - sin necesidad de recargar el navegador.

Añádela de la forma habitual - busca "Market Ticker Ultra" en el selector de tarjetas - o **por entidad**: al elegir el sensor de un activo se ofrece la tarjeta como sus detalles, como fila compacta o como sus alertas de precio; al elegir una de las sumas se ofrecen la cinta, la cartera o todas las alertas de precio.

Puedes probar la tarjeta, con su editor, en la [página de inicio](../../#playground) de este sitio.

## Qué muestra

La tarjeta tiene ocho [formatos](../card-formats/): Cinta, Fila compacta, Carrusel, Detalles, Cartera, Tabla, Alertas de precio y Comparación.

Qué activos muestra una tarjeta se elige con **Grupos** - uno, varios o todos - o uno a uno en **Activos**, en tu propio orden. **Orden** los ordena como en la lista, por nombre o por la variación de hoy; una tabla empieza ordenada por nombre, todos los demás formatos como en la lista.

## Al hacer clic

Un clic en un activo abre sus [detalles en una ventana emergente](../card-details/). Con **Al hacer clic** puede abrir en su lugar la página del activo en TradingView, mostrarlo en una tarjeta Detalles a su lado ([Tarjetas vinculadas](#tarjetas-vinculadas)) o **Navegar** a un panel de control o a una vista de tu elección.

## Tamaño de la tarjeta

En una vista de **secciones**, la tarjeta toma el ancho y el alto que se le dan en su pestaña **Diseño**. Lo que muestra una entrada - logotipo, símbolo, nombre, precio, variación, curva - se activa y desactiva en **Qué muestra una entrada** (Configuración → Contenido), de modo que una tarjeta estrecha puede prescindir del nombre en favor del símbolo, o de la curva, y seguir leyéndose bien:

![Tarjetas de distintos anchos una junto a otra: filas con y sin logotipo, nombre o curva, una cinta estrecha y carruseles de distintos tamaños](/market_ticker_ultra/docs/market-ticker-card-mixed-sizing.gif)

## Tarjetas vinculadas

Una lista a la izquierda, los detalles de aquello en lo que se hace clic a la derecha: una tarjeta en cualquier formato con entradas en las que hacer clic - la tabla, la cinta, la fila compacta, el carrusel, la cartera, las alertas de precio - puede pasar su activo a una tarjeta en el formato Detalles en lugar de abrir la ventana emergente.

1. En la tarjeta de la lista, pon **Al hacer clic** en **Mostrar en tarjeta Detalles** y dale un **Vínculo**: un nombre a tu elección, como `watchlist`.
2. En la tarjeta Detalles, introduce el mismo nombre en **Vínculo**.

![Una tabla de una lista de seguimiento a la izquierda y una tarjeta Detalles a la derecha: cada clic en una fila la marca y muestra el gráfico, los datos clave y las noticias de ese activo en la tarjeta Detalles](/market_ticker_ultra/docs/market-ticker-card-link-cards.gif)

El activo que se muestra queda marcado en la lista, y la marca lo sigue cuando se avanza en la tarjeta Detalles con sus flechas o con su lista. Tarjetas con nombres distintos son parejas distintas: una lista de seguimiento con su tarjeta Detalles y, debajo, una cartera con otra, cada una con su propio nombre. Varias tarjetas Detalles pueden llevar el mismo nombre, y también varias listas.

La tarjeta Detalles muestra un activo que sea uno de los suyos - dale los mismos **Grupos** o **Activos** que a la lista. Lo elegido se mantiene mientras la página esté abierta; tras recargar, la tarjeta Detalles empieza con el activo fijado en su editor.

## Edición en directo

Para los administradores, la tarjeta lleva tres botones: un **+** para añadir un activo, un **lápiz** para cambiar uno - todo su [menú](../instruments/#cambiar-un-activo), de las compras a las alertas - y una **papelera** para eliminar uno tras preguntar una vez. Aparecen mientras el puntero está sobre un activo, y están arriba a la derecha en los detalles. Cada uno se puede desactivar, y tiene su propio símbolo, color y tamaño.

![Una fila compacta de Apple: su lápiz abre el menú del activo, un clic abre la ventana de detalles, el puntero sobre el gráfico muestra los valores de ese día, y los ojos ocultan indicadores del gráfico](/market_ticker_ultra/docs/market-ticker-card-actions.gif)
