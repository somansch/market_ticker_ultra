---
title: "Monedas y rentabilidad"
description: "La moneda base en la que se suman las posiciones, y cómo se mide la rentabilidad de una cartera."
---

## Moneda base

Cada posición se suma en la moneda base de la [Configuración](../settings/). Una posición en otra moneda se convierte al tipo de referencia diario del Banco Central Europeo; el sensor de valor de la cartera dice los tipos de qué día usó y qué posiciones no se pudieron convertir. Los sensores propios de un activo siguen en su propia moneda - salvo que se [muestre en la moneda base](../instruments/#otra-cotización-otra-moneda).

Cuando cambias la moneda base, las estadísticas a largo plazo de cada sensor que estaba en la anterior - las sumas de las carteras, los metales al contado, los activos convertidos - se borran y empiezan de nuevo. Unos minutos después de cada arranque y de cada cambio de la configuración, la integración comprueba además si las estadísticas de alguno de sus sensores siguen en una unidad distinta de la que comunica el sensor, y las borra: Home Assistant no escribe nada en una serie así.

## Rentabilidad

El [formato Cartera](../card-portfolio/) dibuja la rentabilidad de la cartera en un periodo - de un día a todo el periodo - junto al índice fijado para su grupo. Es una **rentabilidad ponderada en el tiempo**: una compra o una venta en mitad del periodo no cuenta como ganancia ni como pérdida, de modo que la línea compara cómo les fue a las posiciones, no cuánto dinero se puso. Un activo sin serie de precios se deja fuera y se nombra bajo el gráfico.
