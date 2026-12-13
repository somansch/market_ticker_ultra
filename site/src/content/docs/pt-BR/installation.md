---
title: "Instalação"
description: "Como instalar o Market Ticker Ultra pelo Marketplace (HACS) ou manualmente."
---

Requer o Home Assistant **2025.3** ou mais recente.

## O que você recebe

Duas coisas, em um só download:

- A **integração** em si.
- O **[cartão de dashboard](../card/)**. Não há pacote de frontend separado para instalar: ele vem com a integração e se registra sozinho, incluindo a entrada em **Configurações → Dashboards → Recursos**. Depois de uma atualização da integração, cada dashboard aberto passa a usar o novo cartão por conta própria assim que o Home Assistant reinicia - sem precisar recarregar o navegador.

## Marketplace (HACS)

O caminho recomendado. O Market Ticker Ultra está na lista padrão do Marketplace - a loja que o Home Assistant 2026.11 traz, HACS em versões anteriores - então não há repositório a adicionar:

[![Abrir o repositório do Marketplace no My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=market_ticker_ultra&category=Integration)

1. Clique no botão acima, ou abra o Marketplace (HACS) no Home Assistant e procure por "Market Ticker Ultra"
2. Clique em **Baixar**

## Manual

Baixe o `market_ticker_ultra.zip` da [versão mais recente](https://github.com/somansch/market_ticker_ultra/releases/latest) e extraia o conteúdo para o diretório `config/custom_components/market_ticker_ultra`:

```bash
mkdir -p custom_components/market_ticker_ultra
cd custom_components/market_ticker_ultra
wget https://github.com/somansch/market_ticker_ultra/releases/latest/download/market_ticker_ultra.zip
unzip market_ticker_ultra.zip
rm market_ticker_ultra.zip
```

Uma instalação manual não precisa de um passo separado de recurso do Lovelace para o cartão: ele fica na mesma árvore, e a integração o serve e o registra sozinha a cada inicialização.
