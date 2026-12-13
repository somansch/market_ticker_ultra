---
title: "Resumen"
description: "Qué hace Market Ticker Ultra para Home Assistant, para quién es y el inicio rápido."
---

La mayoría de las formas de llevar precios de acciones a Home Assistant empiezan con una cuenta en algún sitio y una clave de API que pegar, un límite diario de solicitudes que no superar y un sensor por símbolo que todavía hay que convertir en algo que merezca la pena mirar. Market Ticker Ultra pregunta en su lugar a fuentes públicas - Yahoo Finance, Börse Frankfurt, el Banco Central Europeo, Kraken y gold-api.com - y trae su propia tarjeta de panel, de modo que una cartera está en la pared en pocos minutos.

![Un panel con todos los formatos de la tarjeta: una cinta en movimiento arriba, una fila compacta, un carrusel de mosaicos, una cartera con su anillo, la rentabilidad frente al S&P 500 y sus noticias, las alertas de precio y los detalles de Apple con velas, indicadores, datos clave y la posición con sus compras y ventas](/market_ticker_ultra/docs/market-ticker-card-overview.gif)

Motivos habituales para usarla:

- **Ver los mercados de un vistazo** - una cinta en movimiento, una fila compacta, un carrusel de mosaicos, una [tabla](card-table/) con las columnas que elijas o los detalles completos de un activo, con [animaciones](card-formats/#animaciones) para pasar de un activo al siguiente.
- **Seguir cualquier tipo de activo** - acciones, fondos, ETF, índices, futuros, pares de divisas, criptomonedas y metales preciosos, encontrados por nombre, símbolo o ISIN ([Activos](instruments/)).
- **Llevar la cuenta de lo que tienes** - introduce tus compras y ventas, y cada posición recibe su valor y su ganancia como sensores, con lo que han realizado las ventas y lo que se pagó en comisiones e impuestos ([Compras y ventas](positions/)).
- **Varias carteras y listas de seguimiento** - agrupa tus activos como lo hacen tus brókeres, cada cartera sumada en una moneda base y comparada con un índice a tu elección, como el S&P 500 ([Configuración inicial](setup/)).
- **Todas tus carteras en una vista** - una tabla o una cinta con una línea por cartera: su valor, lo que le hizo el día y lo que ha ganado, y a un clic de sus posiciones ([La tabla](card-table/)).
- **Recibir un aviso cuando se alcanza un precio** - [alertas de precio](price-alerts/) como sensores binarios, anunciadas a través de tu móvil, un servicio de mensajería, un servicio de correo o leídas en un altavoz Sonos, con textos que escribes tú.
- **Leer las noticias sobre lo que tienes** - los titulares más recientes de cada activo y de toda una cartera, con los que aún no has visto contados y marcados ([Noticias](news/)).
- **Saber cuándo llegan los próximos resultados trimestrales** - la fecha de resultados en los detalles, marcada cuando solo es una estimación.
- **Una lista junto a sus detalles** - un clic en una tabla, una cinta, una cartera o las alertas de precio muestra el activo en una tarjeta Detalles a su lado; cada lista tiene la suya ([Detalles y la ventana emergente](card-details/)).
- **Comparar lo que sigues** - cada activo de una lista de seguimiento o de una cartera como una línea de su variación en un periodo, cada una apagada y encendida desde la leyenda ([Formatos](card-formats/)).
- **Todo desde la tarjeta** - añade, cambia y elimina activos, introduce una compra o fija una alerta sin salir del panel ([La tarjeta](card/)).
- **Hacer tuya la tarjeta sin YAML** - cada color, fuente, símbolo y fondo se ajusta en la interfaz, sin YAML y sin card-mod ([El editor visual](card-editor/)).

**Nota sobre la arquitectura:** una cartera o una lista de seguimiento es una entrada de configuración, y cada activo que contiene es una subentrada de esa entrada - el mismo patrón que Home Assistant usa en sus propias integraciones con subelementos. Cada activo es un dispositivo propio con sus propios sensores, que se encuentra con la búsqueda de **Configuración → Dispositivos y servicios** y se edita allí desde su propio menú.

## Inicio rápido

1. **Instala** a través del [Marketplace (HACS)](installation/#marketplace-hacs) o [a mano](installation/#manual).
2. **Configuración → Dispositivos y servicios → Añadir integración → "Market Ticker Ultra"** - esto crea la configuración compartida: intervalo de actualización, moneda base, logotipos y fuentes ([Configuración inicial](setup/)). Con ella se crean una primera cartera y una primera lista de seguimiento.
3. En la página de la integración, haz clic en **Añadir activo** en una cartera o en una lista de seguimiento, búscalo, elige la cotización e introduce lo que tienes - o nada, para solo seguirlo ([Activos](instruments/)).
4. Añade la [tarjeta de panel](card/) - busca "Market Ticker Ultra" en el selector de tarjetas, o elige una de las entidades de la integración y toma una de las tarjetas que se sugieren para ella.
5. ¿Quieres recibir un aviso cuando se alcanza un precio? Fija una [alerta de precio](price-alerts/) en el activo y elige los destinatarios en la [configuración](settings/).

Esa es toda la puesta en marcha. Las demás páginas tratan con más detalle cada función y cada opción.
