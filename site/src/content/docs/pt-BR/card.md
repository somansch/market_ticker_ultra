---
title: "O cartão"
description: "Adicionar o cartão, escolher o que ele mostra, o que um clique faz, o tamanho dele, cartões vinculados e edição direta."
---

O Market Ticker Ultra traz seu próprio cartão (`custom:market-ticker-ultra-card`). Não há pacote de frontend separado para instalar: ele vem com a integração e se registra sozinho, incluindo a entrada em **Configurações → Dashboards → Recursos**. Depois de uma atualização da integração, cada dashboard aberto passa a usar o novo cartão por conta própria assim que o Home Assistant reinicia - sem precisar recarregar o navegador.

Adicione-o da forma normal - procure por "Market Ticker Ultra" no seletor de cartões - ou **por entidade**: escolher o sensor de um ativo oferece o cartão como os detalhes dele, como uma linha compacta ou como os alertas de preço dele; escolher uma das somas oferece o ticker, a carteira ou todos os alertas de preço.

Você pode experimentar o cartão, com o editor dele, na [página inicial](../../#playground) deste site.

## O que ele mostra

O cartão tem oito [formatos](../card-formats/): Ticker, Linha compacta, Carrossel, Detalhes, Carteira, Tabela, Alertas de preço e Comparação.

Quais ativos um cartão mostra é escolhido por **Grupos** - um, vários ou todos - ou um a um em **Ativos**, na sua própria ordem. **Ordem** os ordena como listados, por nome ou pela variação de hoje; uma tabela começa ordenada por nome, todos os outros formatos como listados.

## Ao clicar

Um clique em um ativo abre os [detalhes dele em um pop-up](../card-details/). **Ao clicar** pode fazer com que ele abra a página do ativo no TradingView, mostre-o em um cartão Detalhes ao lado ([Cartões vinculados](#cartões-vinculados)), ou use **Navegar** para ir a um dashboard ou a uma vista à sua escolha.

## Tamanho do cartão

Em uma vista de **seções**, o cartão ocupa a largura e a altura que recebe na aba **Layout** dele. O que uma entrada mostra - logo, símbolo, nome, preço, variação, curva - é ligado e desligado em **O que uma entrada mostra** (Configurações → Conteúdo), então um cartão estreito pode trocar o nome pelo símbolo, ou dispensar a curva, e continuar fácil de ler:

![Cartões de larguras diferentes lado a lado: linhas com e sem logo, nome ou curva, um ticker estreito e carrosséis de tamanhos diferentes](/market_ticker_ultra/docs/market-ticker-card-mixed-sizing.gif)

## Cartões vinculados

Uma lista à esquerda, os detalhes do que for clicado à direita: um cartão em qualquer formato com entradas clicáveis - a tabela, o ticker, a linha compacta, o carrossel, a carteira, os alertas de preço - pode passar seu ativo a um cartão no formato Detalhes em vez de abrir o pop-up.

1. No cartão da lista, defina **Ao clicar** como **Mostrar no cartão Detalhes** e dê a ele um **Vínculo**: um nome à sua escolha, como `watchlist`.
2. No cartão Detalhes, informe o mesmo nome em **Vínculo**.

![Uma tabela de uma watchlist à esquerda e um cartão Detalhes à direita: cada clique em uma linha a marca e mostra o gráfico, os indicadores e as notícias desse ativo no cartão Detalhes](/market_ticker_ultra/docs/market-ticker-card-link-cards.gif)

O ativo em exibição é marcado na lista, e a marca acompanha quando o cartão Detalhes é percorrido com as setas ou com a lista dele. Cartões com nomes diferentes são pares diferentes: uma watchlist com seu cartão Detalhes e, abaixo, uma carteira com outro, cada um com seu próprio nome. Vários cartões Detalhes podem ter o mesmo nome, e várias listas também.

O cartão Detalhes mostra um ativo que seja um dos seus - dê a ele os mesmos **Grupos** ou **Ativos** da lista. O que foi escolhido vale enquanto a página estiver aberta; depois de recarregar, o cartão Detalhes começa com o ativo definido no editor dele.

## Edição direta

Para administradores, o cartão traz três botões: um **+** para adicionar um ativo, um **lápis** para alterar um - o [menu](../instruments/#alterar-um-ativo) inteiro dele, das compras aos alertas - e uma **lixeira** para remover um após uma confirmação. Eles aparecem enquanto o ponteiro está sobre um ativo, e ficam no canto superior direito dos detalhes. Cada um pode ser desativado, e tem seu próprio símbolo, cor e tamanho.

![Uma linha compacta da Apple: o lápis abre o menu do ativo, um clique abre o pop-up de detalhes, o ponteiro sobre o gráfico mostra os valores daquele dia, e os olhos ocultam indicadores técnicos do gráfico](/market_ticker_ultra/docs/market-ticker-card-actions.gif)
