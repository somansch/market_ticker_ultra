---
title: "安装"
description: "通过 Marketplace (HACS) 或手动安装 Market Ticker Ultra。"
---

需要 Home Assistant **2025.3** 或更新版本。

## 包含的内容

一次下载，包含两样东西：

- **集成**本身。
- **[仪表盘卡片](../card/)**。无需另外安装前端包：它随集成一起提供并自行注册，包括 **设置 → 仪表盘 → 资源** 下的条目。集成更新后，只要 Home Assistant 已重启，每个打开的仪表盘都会自动换用新卡片——无需重新加载浏览器。

## Marketplace (HACS)

推荐的方式。Market Ticker Ultra 已在 Marketplace 的默认列表中——Marketplace 是 Home Assistant 2026.11 自带的商店，更早的版本上是 HACS——因此无需添加存储库：

[![在 My Home Assistant 上打开 Marketplace 存储库](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=market_ticker_ultra&category=Integration)

1. 点击上方的按钮，或在 Home Assistant 中打开 Marketplace (HACS) 并搜索“Market Ticker Ultra”
2. 点击 **下载**

## 手动安装

从[最新版本](https://github.com/somansch/market_ticker_ultra/releases/latest)下载 `market_ticker_ultra.zip`，并将其内容解压到 `config/custom_components/market_ticker_ultra` 目录：

```bash
mkdir -p custom_components/market_ticker_ultra
cd custom_components/market_ticker_ultra
wget https://github.com/somansch/market_ticker_ultra/releases/latest/download/market_ticker_ultra.zip
unzip market_ticker_ultra.zip
rm market_ticker_ultra.zip
```

手动安装时，卡片也不需要单独的 Lovelace 资源步骤：它位于同一个目录树中，集成在每次启动时都会自行提供并注册它。
