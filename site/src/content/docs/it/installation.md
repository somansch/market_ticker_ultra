---
title: "Installazione"
description: "Installare Market Ticker Ultra tramite il Marketplace (HACS) oppure a mano."
---

Richiede Home Assistant **2025.3** o successivo.

## Cosa ottieni

Due cose, in un solo download:

- L'**integrazione** stessa.
- La **[scheda per dashboard](../card/)**. Non c'è un pacchetto frontend separato da installare: è fornita con l'integrazione e si registra da sola, compresa la voce in **Impostazioni → Plance → Risorse**. Dopo un aggiornamento dell'integrazione, ogni dashboard aperta prende da sola la nuova scheda una volta riavviato Home Assistant - senza ricaricare il browser.

## Marketplace (HACS)

Il modo consigliato. Market Ticker Ultra si trova nell'elenco predefinito del Marketplace - lo store fornito con Home Assistant 2026.11, HACS nelle versioni precedenti - quindi non c'è nessun repository da aggiungere:

[![Apri il repository del Marketplace su My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=market_ticker_ultra&category=Integration)

1. Fai clic sul pulsante qui sopra, oppure apri il Marketplace (HACS) in Home Assistant e cerca "Market Ticker Ultra"
2. Fai clic su **Download**

## Manuale

Scarica `market_ticker_ultra.zip` dall'[ultima release](https://github.com/somansch/market_ticker_ultra/releases/latest) ed estraine il contenuto nella cartella `config/custom_components/market_ticker_ultra`:

```bash
mkdir -p custom_components/market_ticker_ultra
cd custom_components/market_ticker_ultra
wget https://github.com/somansch/market_ticker_ultra/releases/latest/download/market_ticker_ultra.zip
unzip market_ticker_ultra.zip
rm market_ticker_ultra.zip
```

Un'installazione manuale non richiede un passaggio separato per la risorsa Lovelace della scheda: si trova nello stesso albero, e l'integrazione la serve e la registra da sola a ogni avvio.
