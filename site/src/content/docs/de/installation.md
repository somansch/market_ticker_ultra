---
title: "Installation"
description: "Market Ticker Ultra über den Marketplace (HACS) oder von Hand installieren."
---

Benötigt Home Assistant **2025.3** oder neuer.

## Was du bekommst

Zwei Dinge, in einem Download:

- Die **Integration** selbst.
- Die **[Dashboard-Karte](../card/)**. Es gibt kein separates Frontend-Paket zu installieren: Sie wird mit der Integration ausgeliefert und registriert sich selbst, einschließlich des Eintrags unter **Einstellungen → Dashboards → Ressourcen**. Nach einem Update der Integration übernimmt jedes offene Dashboard die neue Karte von selbst, sobald Home Assistant neu gestartet ist – ohne den Browser neu zu laden.

## Marketplace (HACS)

Der empfohlene Weg. Market Ticker Ultra steht in der Standardliste des Marketplace – des Stores, den Home Assistant 2026.11 mitbringt, HACS in früheren Versionen –, es muss also kein Repository hinzugefügt werden:

[![Marketplace-Repository in My Home Assistant öffnen](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=market_ticker_ultra&category=Integration)

1. Klicke auf die Schaltfläche oben, oder öffne den Marketplace (HACS) in Home Assistant und suche nach „Market Ticker Ultra“
2. Klicke auf **Herunterladen**

## Manuell

Lade `market_ticker_ultra.zip` aus dem [neuesten Release](https://github.com/somansch/market_ticker_ultra/releases/latest) herunter und entpacke den Inhalt in das Verzeichnis `config/custom_components/market_ticker_ultra`:

```bash
mkdir -p custom_components/market_ticker_ultra
cd custom_components/market_ticker_ultra
wget https://github.com/somansch/market_ticker_ultra/releases/latest/download/market_ticker_ultra.zip
unzip market_ticker_ultra.zip
rm market_ticker_ultra.zip
```

Eine manuelle Installation braucht keinen separaten Lovelace-Ressourcen-Schritt für die Karte: Sie liegt im selben Verzeichnisbaum, und die Integration liefert sie aus und registriert sie bei jedem Start selbst.
