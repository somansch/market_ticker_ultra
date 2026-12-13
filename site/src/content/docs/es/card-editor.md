---
title: "El editor visual"
description: "Los paneles y las pestañas del editor, y cómo cada parte de la tarjeta recibe su propio aspecto."
---

Lo que muestra la tarjeta y cómo se dibuja cada uno de sus elementos - color, fuente, tamaño, símbolo, fondo - se ajusta en el editor visual, sin YAML y sin card-mod. Es el editor que tienen las tarjetas de [Annuals](https://github.com/somansch/annuals) y [TomTom](https://github.com/somansch/tomtom). El editor solo escribe lo que difiere del valor predeterminado, así que una tarjeta configurada por completo en la interfaz sigue siendo corta en YAML. Está dividido en dos paneles:

| Panel | Pestaña | Qué contiene |
|---|---|---|
| **Configuración** | **General** | Título de la tarjeta, formato, grupos o cartera, activos, entradas, orden, al hacer clic y el [vínculo](../card/#tarjetas-vinculadas) con una tarjeta Detalles, ocultar importes, y qué botones de [edición en directo](../card/#edición-en-directo) tiene la tarjeta. |
| | **Contenido** | Qué muestra una entrada, las filas y columnas de la tabla, qué muestran los detalles y la cartera, los periodos y el tipo del gráfico, y las noticias. |
| | **Animación** | Cambio automático, efecto, duración, segundos por activo, bucle infinito. |
| **Diseño** | **General** | La distancia al marco, el título de la tarjeta, el fondo de la tarjeta y el de los mosaicos, los colores de ganancia y pérdida, los símbolos de las alertas de precio y el aspecto de los botones de edición en directo. |
| | **Lista** / **Cartera** / **Alertas de precio** / **Tabla** / **Comparación** | Cómo se ve cada parte de una entrada - o del formato. |
| | **Ventana emergente** / **Detalles** | El fondo propio de la ventana emergente - un color y una opacidad en lugar de los del tema -, y cómo se ve cada parte de los detalles, incluidas las líneas del gráfico. |

El editor solo muestra lo que el formato elegido puede usar. Cada fila lleva una **"i"** con una frase sobre lo que hace, y allí se cita la fuente de los logotipos: *Logos by [Elbstream](https://elbstream.com)*.

El editor de la [página de inicio](../../#playground) de este sitio es el mismo.

## Hacerla tuya

Cada texto de la tarjeta - nombres, precios, variaciones, los datos, los titulares, los ejes - tiene su propio color, tamaño, negrita, cursiva, mayúsculas, subrayado y espaciado entre letras. Las líneas del gráfico, la cuadrícula y las barras de volumen, los indicadores, los separadores, el recuadro de la posición, los símbolos de alerta, los botones y los fondos tienen sus propios colores, estilos y tamaños. Un campo que se deja vacío mantiene el aspecto propio de la tarjeta, que sigue a tu tema, claro u oscuro. Donde un tema dibuja un marco propio dentro de sus tarjetas, el contenido de la tarjeta termina antes de él; **Distancia al marco** fija esa distancia a mano.

![El mismo panel con sus propios colores, fuentes, símbolos y fondos en cada tarjeta](../../../assets/docs/market-ticker-card-customizing.jpg)
