---
title: "Formatos e animações"
description: "Os oito formatos do cartão, carteiras como entradas, as animações, os alertas de preço e a comparação."
---

| Formato | O que mostra |
|---|---|
| **Ticker** | Uma faixa de ativos em movimento: logo, nome, preço e variação. |
| **Linha compacta** | Um ativo por vez, com a curva do dia, passando ao próximo. |
| **Carrossel** | Blocos lado a lado, quantos couberem, avançando. |
| **Detalhes** | Os [detalhes](../card-details/) de um ativo no próprio cartão, com setas para percorrer os outros. |
| **Carteira** | Uma [carteira](../card-portfolio/): as participações, o desempenho ao lado do índice dela e as notícias. |
| **Tabela** | Ativos - ou carteiras inteiras - como linhas de uma [tabela](../card-table/), com as colunas que você escolher. |
| **Alertas de preço** | Cada ativo com seus limites, e onde o preço está entre eles. |
| **Comparação** | Cada ativo como uma linha: a variação dele em percentual em um período. |

## Carteiras como entradas

No ticker, na linha compacta e no carrossel, **Entradas** pode ser definido como **Carteiras**: uma entrada por carteira, com o valor dela na moeda base no lugar do preço, a variação de hoje e - onde o formato desenha uma - a curva do desempenho dela ao longo do dia. Um clique em uma carteira abre os detalhes da primeira posição dela, e as setas do pop-up então percorrem as posições dessa carteira.

## Animações

A linha compacta e o carrossel avançam sozinhos, com um efeito à sua escolha: **Deslizar**, **Esmaecer**, **Rolar para cima**, **Painel de palhetas** e **Zoom com esmaecimento** para a linha, **Deslizar**, **Deslize contínuo**, **Foco**, **Entrada escalonada** e **Coverflow** para o carrossel. **Duração** define quanto tempo a troca leva, **Segundos por ativo** quanto tempo cada um fica, e **Loop infinito** põe o primeiro logo depois do último. Ambos pausam enquanto o ponteiro está sobre o cartão.

![A linha compacta avançando com cada um dos seus cinco efeitos](/market_ticker_ultra/docs/market-ticker-card-animations-compact.gif)

![O carrossel avançando com cada um dos seus cinco efeitos](/market_ticker_ultra/docs/market-ticker-card-animations-carousel.gif)

## Alertas de preço

Cada ativo do cartão em uma linha: o símbolo de alerta, o logo e o nome dele, o limite inferior, uma faixa com uma marca onde o preço está, e o limite superior. O símbolo tem três aparências - nenhum alerta definido, um alerta definido e um alerta ativo - e um limite atingido assume a cor do alerta. Os ativos sem alerta também são listados, então um alerta é definido daqui com um clique no símbolo (somente administradores).

Como os alertas funcionam e quem é avisado está na página [Alertas de preço](../price-alerts/).

## Comparação

Cada ativo do cartão como uma linha: quanto o preço dele variou desde o início do período, em percentual - todos partindo de zero, então ativos com preços muito diferentes podem ser lidos uns contra os outros. O cartão aceita tanto uma watchlist quanto uma carteira ou uma escolha sua em **Ativos**; o que você possui não entra na conta, e cada preço conta na moeda do próprio ativo.

![Uma comparação de quatro montadoras em um ano: uma linha para cada uma, os períodos acima delas, e a legenda com a variação de cada uma - um clique em uma entrada oculta a linha dela](/market_ticker_ultra/docs/market-ticker-card-comparison.gif)

Acima do gráfico ficam os períodos e a legenda com a variação de cada ativo no período. Um clique em uma entrada da legenda desliga a linha dela, um segundo a liga de novo, e a escala acompanha as linhas que restam - o jeito de ler algumas entre muitas. Cada ativo é desenhado na sua própria [cor](../instruments/#logo-próprio-cor-e-link-do-tradingview), quando tem uma. O título, os períodos oferecidos e aquele com que o cartão começa são definidos em Conteúdo → Desempenho.
