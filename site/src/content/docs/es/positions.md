---
title: "Compras y ventas"
description: "Introducir compras y ventas, cómo se cuentan y qué muestra una posición."
---

Introduce lo que tienes al [añadir un activo](../instruments/), o después desde su menú: **Añadir una compra**, **Añadir una venta**, **Cambiar una compra o venta** y **Eliminar compras y ventas**.

Tanto una compra como una venta llevan una cantidad mayor que cero, un precio por unidad y, opcionalmente, una fecha, comisiones e impuestos. **Añadir otra después de esta** abre de nuevo el mismo formulario, para introducir varias de una vez.

- **Una venta** deja la posición al precio medio pagado hasta entonces, y lo que aportó por encima de ese precio medio es la **ganancia realizada**. Una venta de más de lo que se tiene se rechaza. Su fecha es hoy si no introduces otra.
- **La fecha** decide el orden en el que se cuentan compras y ventas: una venta solo saca de lo que se compró antes de ella. Una compra sin fecha cuenta la primera.
- **Una compra en una lista de seguimiento** mueve el activo a una cartera - una que ya tienes o una nueva creada en el momento, la primera o una más. Sus sensores siguen siendo los mismos.
- **Venderlo todo** pregunta qué pasa después: mantener el activo en la cartera, moverlo a una lista de seguimiento o eliminarlo. Sus compras y ventas van con él en todos los casos, y también lo que ha ganado.
- **Cambiar una de ellas** la deja como lo que era - una compra sigue siendo una compra, una venta una venta. Un cambio tras el cual una venta sacaría más de lo que se tenía ese día se rechaza, y también eliminar la compra de la que depende una venta posterior. En la [tarjeta](../card-details/), un clic en una compra o en una venta de los detalles abre directamente su formulario.

## Qué muestra una posición

Un activo de una cartera del que se tiene algo recibe un sensor de **valor de la posición** y uno de **ganancia**, en la moneda del activo - consulta [Entidades](../entities/). La cartera suma sus posiciones en la moneda base ([Monedas y rentabilidad](../currencies/)).

En la tarjeta, los detalles muestran la posición con sus compras y ventas una a una:

![Mi posición de Apple: 10 unidades, su valor y la ganancia, una línea con el precio medio, la variación en una semana, lo realizado y las comisiones, y debajo una venta y dos compras con día, cantidad, precio e importe](../../../assets/docs/market-ticker-card-purchase-sale-detail.jpg)
