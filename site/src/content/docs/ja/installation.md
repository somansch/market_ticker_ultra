---
title: "インストール"
description: "Marketplace (HACS) から、または手動で Market Ticker Ultra をインストールします。"
---

Home Assistant **2025.3** 以降が必要です。

## 含まれるもの

1 回のダウンロードに 2 つのものが入っています:

- **統合**本体。
- **[ダッシュボードカード](../card/)**。フロントエンドのパッケージを別にインストールする必要はありません。カードは統合に同梱されていて、**設定 → ダッシュボード → リソース** の項目も含めて自動で登録されます。統合を更新すると、Home Assistant の再起動後に、開いているすべてのダッシュボードが自動で新しいカードに切り替わります。ブラウザーの再読み込みは不要です。

## Marketplace (HACS)

おすすめの方法です。Market Ticker Ultra は Marketplace の既定のリストに入っているので、リポジトリを追加する必要はありません。Marketplace は Home Assistant 2026.11 に標準で含まれるストアで、それより前のバージョンでは HACS です:

[![My Home Assistant で Marketplace のリポジトリを開く](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=market_ticker_ultra&category=Integration)

1. 上のボタンをクリックするか、Home Assistant で Marketplace (HACS) を開いて「Market Ticker Ultra」を検索します
2. **ダウンロード** をクリックします

## 手動

[最新のリリース](https://github.com/somansch/market_ticker_ultra/releases/latest)から `market_ticker_ultra.zip` をダウンロードし、その中身を `config/custom_components/market_ticker_ultra` ディレクトリに展開します:

```bash
mkdir -p custom_components/market_ticker_ultra
cd custom_components/market_ticker_ultra
wget https://github.com/somansch/market_ticker_ultra/releases/latest/download/market_ticker_ultra.zip
unzip market_ticker_ultra.zip
rm market_ticker_ultra.zip
```

手動でインストールした場合も、カードのために Lovelace リソースを別途登録する手順は不要です。カードは同じディレクトリツリーに入っていて、統合が起動のたびに自分で配信し、登録します。
