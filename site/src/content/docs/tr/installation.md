---
title: "Kurulum"
description: "Market Ticker Ultra'yı Marketplace (HACS) üzerinden veya elle kurma."
---

Home Assistant **2025.3** veya daha yenisi gerekir.

## Neler gelir

Tek indirmede iki şey:

- **Entegrasyonun** kendisi.
- **[Kontrol paneli kartı](../card/)**. Kurulacak ayrı bir ön yüz paketi yoktur: entegrasyonla birlikte gelir ve kendini kaydeder, **Ayarlar → Kontrol panelleri → Kaynaklar** altındaki kayıt da buna dahildir. Entegrasyonun bir güncellemesinden sonra, Home Assistant yeniden başladığında açık olan her kontrol paneli yeni kartı kendiliğinden alır - tarayıcıyı yeniden yüklemek gerekmez.

## Marketplace (HACS)

Önerilen yol. Market Ticker Ultra, Marketplace'in varsayılan listesindedir - Home Assistant 2026.11 ile gelen mağaza, daha eski sürümlerde HACS - bu yüzden eklenecek bir depo yoktur:

[![Marketplace deposunu My Home Assistant'ta aç](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=market_ticker_ultra&category=Integration)

1. Yukarıdaki düğmeye tıklayın ya da Home Assistant'ta Marketplace'i (HACS) açıp "Market Ticker Ultra" arayın
2. **Download**'a tıklayın

## Elle

[Son sürümden](https://github.com/somansch/market_ticker_ultra/releases/latest) `market_ticker_ultra.zip` dosyasını indirin ve içeriğini `config/custom_components/market_ticker_ultra` dizinine çıkarın:

```bash
mkdir -p custom_components/market_ticker_ultra
cd custom_components/market_ticker_ultra
wget https://github.com/somansch/market_ticker_ultra/releases/latest/download/market_ticker_ultra.zip
unzip market_ticker_ultra.zip
rm market_ticker_ultra.zip
```

Elle kurulumda kart için ayrı bir Lovelace kaynağı adımı gerekmez: kart aynı klasör ağacında durur ve entegrasyon onu her başlangıçta kendisi sunar ve kaydeder.
