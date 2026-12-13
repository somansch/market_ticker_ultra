---
title: "Instalación"
description: "Instalar Market Ticker Ultra a través del Marketplace (HACS) o a mano."
---

Necesita Home Assistant **2025.3** o posterior.

## Qué recibes

Dos cosas, en una sola descarga:

- La **integración** en sí.
- La **[tarjeta de panel](../card/)**. No hay ningún paquete de frontend aparte que instalar: viene con la integración y se registra sola, incluida la entrada en **Configuración → Paneles de control → Recursos**. Tras una actualización de la integración, cada panel abierto toma la tarjeta nueva por sí solo una vez que Home Assistant se ha reiniciado - sin necesidad de recargar el navegador.

## Marketplace (HACS)

La forma recomendada. Market Ticker Ultra está en la lista predeterminada del Marketplace - la tienda que incluye Home Assistant 2026.11, HACS en versiones anteriores -, así que no hay ningún repositorio que añadir:

[![Abrir el repositorio del Marketplace en My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=market_ticker_ultra&category=Integration)

1. Haz clic en el botón de arriba, o abre Marketplace (HACS) en Home Assistant y busca "Market Ticker Ultra"
2. Haz clic en **Descargar**

## Manual

Descarga `market_ticker_ultra.zip` de la [última versión](https://github.com/somansch/market_ticker_ultra/releases/latest) y extrae su contenido en el directorio `config/custom_components/market_ticker_ultra`:

```bash
mkdir -p custom_components/market_ticker_ultra
cd custom_components/market_ticker_ultra
wget https://github.com/somansch/market_ticker_ultra/releases/latest/download/market_ticker_ultra.zip
unzip market_ticker_ultra.zip
rm market_ticker_ultra.zip
```

Una instalación manual no necesita ningún paso aparte de recurso de Lovelace para la tarjeta: está en el mismo árbol, y la integración la sirve y la registra ella misma en cada arranque.
