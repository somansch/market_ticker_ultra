---
title: "La cartera"
description: "El formato Cartera: los pesos como anillo, barra o mosaicos, y la rentabilidad junto a un índice."
---

El formato Cartera muestra una cartera - su total en la moneda base, el peso y el valor de cada posición, su [rentabilidad](../currencies/#rentabilidad) junto a su índice y sus [noticias](../news/). **Visualización** decide cómo se dibujan los pesos:

- **Anillo** - el peso de cada posición en su [color](../instruments/#logotipo-propio-color-y-enlace-a-tradingview), con el total en el centro.
- **Barra de pesos** - los mismos pesos como una sola barra.
- **Mosaicos** - cada posición como un mosaico del tamaño de su peso, en su color, con su valor.
- **Ninguna** - solo una lista. Con **Botón de cambio** activado, un botón en la tarjeta la cambia entre la **Distribución** (peso y valor) y la **Ganancia** (en porcentaje y como importe, con una barra).

Un clic en una parte del anillo, de la barra o en un mosaico abre los detalles de esa posición.

![El formato Cartera de cuatro maneras: el anillo, la barra de pesos, los mosaicos y la lista sin visualización, una vez con la distribución y otra con las ganancias](../../../assets/docs/market-ticker-card-portfolio.jpg)

## Rentabilidad

Bajo los pesos está la **rentabilidad**: la rentabilidad de la cartera en el periodo elegido como una línea, y el índice de su grupo como una segunda. **Líneas** (Contenido → Rentabilidad) se puede poner en **Posiciones individuales**: una línea para cada posición en lugar de la de la cartera, en el color que tiene su peso arriba, con la rentabilidad de cada posición en la leyenda. Cada una se mide igual que la cartera - ponderada en el tiempo, de modo que una compra o una venta no es una ganancia - y una posición comprada dentro del periodo empieza donde se compró.

![La rentabilidad de una cartera en un año con una línea para cada una de sus cinco posiciones, cada una en su propio color y con su rentabilidad en la leyenda](../../../assets/docs/market-ticker-card-portfolio-performance.jpg)

**El gráfico muestra** puede ponerse en **Ganancia en moneda**: el gráfico, su escala y la leyenda indican entonces, en lugar de la rentabilidad, lo ganado en la moneda de la cartera: la variación del valor sin lo comprado o vendido en el periodo. El índice solo se dibuja con la rentabilidad.

![La rentabilidad de una cartera durante un año como ganancia en moneda, con una línea y un importe para cada una de sus cinco posiciones](../../../assets/docs/market-ticker-card-portfolio-gain.jpg)

**Segunda cifra** pone en la leyenda, detrás de cada cifra, la otra entre paréntesis: la ganancia detrás de la rentabilidad o la rentabilidad detrás de la ganancia. Las dos no tienen por qué moverse igual: la rentabilidad está ponderada en el tiempo, la ganancia depende de cuánto dinero había en la cartera en cada momento.

![La rentabilidad de una cartera junto a su índice, con la ganancia en moneda entre paréntesis detrás de la rentabilidad de la cartera](../../../assets/docs/market-ticker-card-portfolio-second-figure.jpg)

Un clic en una entrada de la leyenda apaga su línea, un segundo clic la vuelve a encender - la cartera, el índice o una posición individual. La escala sigue a las líneas que quedan. La elección se mantiene mientras la página esté abierta.
