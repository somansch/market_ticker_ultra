---
title: "Установка"
description: "Установка Market Ticker Ultra через Marketplace (HACS) или вручную."
---

Требуется Home Assistant **2025.3** или новее.

## Что вы получаете

Две вещи в одной загрузке:

- Саму **интеграцию**.
- **[Карточку для панели](../card/)**. Отдельный пакет для интерфейса устанавливать не нужно: она поставляется с интеграцией и регистрируется сама, включая запись в разделе **Настройки → Панели → Ресурсы**. После обновления интеграции каждая открытая панель сама подхватывает новую карточку, как только Home Assistant перезапустится, — перезагружать страницу в браузере не нужно.

## Marketplace (HACS)

Рекомендуемый способ. Market Ticker Ultra есть в списке по умолчанию Marketplace — магазина, который поставляется с Home Assistant 2026.11, а в более ранних версиях это HACS, — поэтому добавлять репозиторий не нужно:

[![Открыть репозиторий Marketplace в My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=market_ticker_ultra&category=Integration)

1. Нажмите кнопку выше или откройте Marketplace (HACS) в Home Assistant и найдите «Market Ticker Ultra»
2. Нажмите кнопку загрузки (**Download**)

## Вручную

Скачайте `market_ticker_ultra.zip` из [последнего релиза](https://github.com/somansch/market_ticker_ultra/releases/latest) и распакуйте его содержимое в каталог `config/custom_components/market_ticker_ultra`:

```bash
mkdir -p custom_components/market_ticker_ultra
cd custom_components/market_ticker_ultra
wget https://github.com/somansch/market_ticker_ultra/releases/latest/download/market_ticker_ultra.zip
unzip market_ticker_ultra.zip
rm market_ticker_ultra.zip
```

При ручной установке отдельный шаг с ресурсом Lovelace для карточки не нужен: она лежит в том же дереве каталогов, а интеграция сама отдаёт и регистрирует её при каждом запуске.
