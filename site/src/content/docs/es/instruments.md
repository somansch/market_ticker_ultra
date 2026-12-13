---
title: "Activos"
description: "Añadir un activo, su menú, otra cotización u otra moneda, y su propio logotipo, color y enlace a TradingView."
---

## Añadir un activo

Haz clic en **Añadir activo** en el grupo al que debe pertenecer.

1. **Buscar un activo** - busca por nombre, por símbolo o por ISIN: *Apple*, *AAPL*, *US0378331005*, *S&P 500*, *EUR/USD*, *BTC*, *oro*. Se pregunta a la vez a todas las fuentes activadas.
2. **Elegir la cotización** - el mismo activo suele cotizar en varias bolsas y fuentes, en distintas monedas. Cada línea termina con el último precio allí y su procedencia; una fecha tras un precio significa que no es de hoy. **Convertir a** tu moneda base muestra en la tuya una cotización en otra moneda - consulta [Otra cotización, otra moneda](#otra-cotización-otra-moneda).
3. **Tu posición** - la cantidad, el precio de compra por unidad y, opcionalmente, la fecha, las comisiones y los impuestos. Déjalo todo vacío para solo seguir el activo.

## Cambiar un activo

Cada activo tiene su propio menú: **Configuración → Dispositivos y servicios → Market Ticker Ultra**, los tres puntos del activo, **Reconfigurar** - o el lápiz de la [tarjeta](../card/#edición-en-directo). El encabezado del menú resume lo que se tiene:

![El menú de Apple: Renombrar, Cambiar la cotización, Mover a otro grupo, Añadir una compra, Añadir una venta, Cambiar una compra o venta, Eliminar compras y ventas, Alertas de precio, Color, Moneda, Logotipo propio y Enlace a TradingView, bajo una línea con las compras introducidas, la cantidad que se tiene, el precio medio y lo realizado](../../../assets/docs/market-ticker-card-live-edit.jpg)

| Entrada | Qué hace |
|---|---|
| ✏️ **Renombrar** | El nombre con el que se llaman su dispositivo y sus sensores. |
| 🏛️ **Cambiar la cotización** | Otra bolsa u otra fuente para el mismo activo - consulta [más abajo](#otra-cotización-otra-moneda). |
| 📂 **Mover a otro grupo** | A otra cartera o lista de seguimiento. Sus sensores siguen siendo los mismos. |
| ➕ **Añadir una compra** | Una compra más - consulta [Compras y ventas](../positions/). |
| ➖ **Añadir una venta** | Una venta. Se ofrece mientras se tiene algo. |
| ✏️ **Cambiar una compra o venta** | Elige una de ellas y corrige su cantidad, precio, fecha, comisiones o impuestos - o quítala. |
| 🗑️ **Eliminar compras y ventas** | Marca lo que debe desaparecer. Si se eliminan todas, queda un activo que solo se sigue. |
| 🔔 **Alertas de precio** | Un límite inferior y uno superior - consulta [Alertas de precio](../price-alerts/). |
| 💱 **Moneda** | Mostrado en la moneda base o en la que cotiza su bolsa - consulta [más abajo](#otra-cotización-otra-moneda). |
| 🎨 **Color**, 🖼️ **Logotipo propio**, 📈 **Enlace a TradingView** | Consulta [más abajo](#logotipo-propio-color-y-enlace-a-tradingview). |

## Otra cotización, otra moneda

Una acción suele cotizar en varias bolsas, y no en todas se negocia mucho: una cotización con un puñado de precios al día da un gráfico de unos pocos trazos rectos. Dos entradas del menú sirven para eso.

- **Cambiar la cotización** busca de nuevo el activo - por su ISIN donde se conoce, si no por su nombre - y te deja elegir otra bolsa u otra fuente de la misma lista que al añadirlo. Su nombre, sus compras y ventas, sus alertas, su color, su logotipo y sus sensores se mantienen; el enlace a TradingView sigue a la nueva cotización.
- **Moneda** tiene un interruptor, **Convertir a** tu moneda base. Activado, un activo que cotiza en otra moneda se muestra en la tuya: su precio, el cierre anterior, el rango del día y el de 52 semanas, la capitalización bursátil y el BPA al tipo de referencia del Banco Central Europeo del día, y cada punto de su gráfico al tipo de su propio día. El mismo interruptor está bajo la lista de cotizaciones, de modo que una cotización en otra moneda se puede elegir y convertir en un solo paso.

Lo que conviene saber sobre un activo convertido:

- **No es el precio al que se negocia** en tu moneda. El BCE fija un tipo por día hábil; entre dos fijaciones la cifra solo se mueve con la acción.
- Su **variación incluye la de la moneda**: una acción que gana un 1 % mientras su moneda pierde un 1 % se queda donde estaba.
- El tipo viene de los tipos de referencia del euro del BCE, así que una moneda se convierte en otra pasando por el euro. Una moneda para la que el BCE no publica tipo no se puede convertir, y el diálogo lo dice.
- **Las compras, las ventas y las alertas de precio no se convierten.** Sus cifras cuentan desde entonces como la moneda en la que se muestra el activo - introdúcelas tal como aparecen en el extracto de tu bróker.
- Cuando cambia la moneda de un activo - por el interruptor o por una cotización en otra moneda -, las **estadísticas a largo plazo** de sus sensores de precio, de valor de la posición y de ganancia se borran y empiezan de nuevo: Home Assistant no continúa una serie cuya unidad ha cambiado.

## Logotipo propio, color y enlace a TradingView

- **Color** - el color con el que se dibuja el activo donde la tarjeta muestra los pesos de una cartera: en el anillo, en la barra de pesos y en un mosaico. Elige uno de los colores de Home Assistant o escribe un valor como `#009999`. Vacío, la tarjeta elige uno.
- **Logotipo propio** - una imagen tuya, para un activo sin logotipo o en lugar del que tiene: PNG, JPG, WebP, GIF o SVG, hasta 1 MB; una cuadrada encaja mejor. Se guarda en tu carpeta de configuración, en `market_ticker_ultra/logos`, y se muestra también con los logotipos desactivados. Solo quien ha iniciado sesión en Home Assistant puede obtenerla: la tarjeta recibe una dirección que Home Assistant ha firmado para un día, y recibe una nueva con tiempo - así, un panel que permanece abierto durante semanas conserva sus imágenes.
- **Enlace a TradingView** - la tarjeta enlaza los detalles de un activo con su página en TradingView. El símbolo para ello se deduce de cómo llama la fuente al activo; el formulario muestra el que está en uso y acepta el tuyo tal como lo escribe TradingView - la bolsa, dos puntos y el ticker, como `NASDAQ:AAPL`. Donde no se puede deducir nada, la tarjeta no muestra ningún enlace antes que uno a una página equivocada.
