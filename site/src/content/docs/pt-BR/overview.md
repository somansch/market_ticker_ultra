---
title: "Visão geral"
description: "O que o Market Ticker Ultra para o Home Assistant faz, para quem ele é, e o início rápido."
---

A maioria das formas de levar cotações de ações para o Home Assistant começa com uma conta em algum lugar e uma chave de API para colar, um limite diário de requisições a respeitar e um sensor por símbolo que ainda precisa ser transformado em algo que valha a pena olhar. O Market Ticker Ultra consulta fontes públicas - Yahoo Finance, Börse Frankfurt, o Banco Central Europeu, Kraken e gold-api.com - e traz seu próprio cartão de dashboard, de modo que uma carteira está na parede em poucos minutos.

![Um dashboard com todos os formatos do cartão: um ticker em movimento no topo, uma linha compacta, um carrossel de blocos, uma carteira com seu anel, o desempenho em relação ao S&P 500 e suas notícias, os alertas de preço e os detalhes da Apple com candles, indicadores técnicos, indicadores e a posição com suas compras e vendas](/market_ticker_ultra/docs/market-ticker-card-overview.gif)

Motivos típicos para usá-lo:

- **Ver os mercados num relance** - um ticker em movimento, uma linha compacta, um carrossel de blocos, uma [tabela](card-table/) com as colunas que você escolher ou os detalhes completos de um ativo, com [animações](card-formats/#animações) para passar de um ativo ao próximo.
- **Acompanhar qualquer tipo de ativo** - ações, fundos, ETFs, índices, futuros, pares de moedas, criptomoedas e metais preciosos, encontrados por nome, símbolo ou ISIN ([Ativos](instruments/)).
- **Saber o que você possui** - informe suas compras e vendas, e cada posição ganha seu valor e seu ganho como sensores, com o que as vendas realizaram e o que foi pago em taxas e impostos ([Compras e vendas](positions/)).
- **Várias carteiras e watchlists** - agrupe seus ativos como suas corretoras fazem, cada carteira somada em uma moeda base e comparada com um índice à sua escolha, como o S&P 500 ([Configuração](setup/)).
- **Todas as suas carteiras em uma só visão** - uma tabela ou um ticker com uma linha por carteira: o valor dela, o que o dia fez com ela e o que ela ganhou, a um clique das posições dela ([A tabela](card-table/)).
- **Ser avisado quando um preço é atingido** - [alertas de preço](price-alerts/) como sensores binários, anunciados pelo seu celular, por um mensageiro, por um serviço de e-mail ou lidos em um alto-falante Sonos, com textos que você mesmo escreve.
- **Ler as notícias sobre o que você possui** - as manchetes mais recentes de cada ativo e de uma carteira inteira, com as que você ainda não viu contadas e marcadas ([Notícias](news/)).
- **Saber quando saem os próximos resultados trimestrais** - a data do balanço nos detalhes, marcada quando é apenas uma estimativa.
- **Uma lista ao lado dos detalhes** - um clique em uma tabela, um ticker, uma carteira ou nos alertas de preço mostra o ativo em um cartão Detalhes ao lado; cada lista tem o seu ([Detalhes e o pop-up](card-details/)).
- **Comparar o que você acompanha** - cada ativo de uma watchlist ou de uma carteira como uma linha da variação dele em um período, cada uma desligada e ligada pela legenda ([Formatos](card-formats/)).
- **Tudo a partir do cartão** - adicione, altere e remova ativos, informe uma compra ou defina um alerta sem sair do dashboard ([O cartão](card/)).
- **Deixar o cartão do seu jeito sem YAML** - cada cor, fonte, símbolo e fundo é definido na interface, sem YAML e sem card-mod ([O editor visual](card-editor/)).

**Nota de arquitetura:** uma carteira ou watchlist é uma entrada de configuração, e cada ativo nela é uma subentrada dessa entrada - o mesmo padrão que o Home Assistant usa em suas próprias integrações com subitens. Cada ativo é um dispositivo próprio com seus próprios sensores, encontrado pela busca em **Configurações → Dispositivos e serviços** e editado pelo seu próprio menu ali.

## Início rápido

1. **Instale** pelo [Marketplace (HACS)](installation/#marketplace-hacs) ou [manualmente](installation/#manual).
2. **Configurações → Dispositivos e serviços → Adicionar integração → "Market Ticker Ultra"** - isso define as configurações compartilhadas: intervalo de atualização, moeda base, logos e fontes ([Configuração](setup/)). Uma primeira carteira e uma primeira watchlist são criadas junto.
3. Na página da integração, clique em **Adicionar ativo** em uma carteira ou em uma watchlist, busque-o, escolha a listagem e informe o que você possui - ou nada, para apenas acompanhá-lo ([Ativos](instruments/)).
4. Adicione o [cartão de dashboard](card/) - procure por "Market Ticker Ultra" no seletor de cartões, ou escolha uma das entidades da integração e use um dos cartões sugeridos para ela.
5. Quer ser avisado quando um preço for atingido? Defina um [alerta de preço](price-alerts/) no ativo e escolha os destinatários nas [configurações](settings/).

Essa é toda a configuração. As outras páginas tratam de cada recurso e opção com mais profundidade.
