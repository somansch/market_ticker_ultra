---
title: "Moedas e desempenho"
description: "A moeda base em que as posições são somadas, e como o desempenho de uma carteira é medido."
---

## Moeda base

Toda posição é somada na moeda base das [Configurações](../settings/). Uma posição em outra moeda é convertida pela taxa de referência diária do Banco Central Europeu; o sensor de valor da carteira diz de que dia são as taxas usadas e quais posições não puderam ser convertidas. Os sensores do próprio ativo ficam na moeda dele - a menos que ele seja [mostrado na moeda base](../instruments/#outra-listagem-outra-moeda).

Quando você altera a moeda base, as estatísticas de longo prazo de todos os sensores que estavam na antiga - as somas das carteiras, metais à vista, ativos convertidos - são apagadas e recomeçam. Alguns minutos depois de cada inicialização e de cada alteração das configurações, a integração também verifica se as estatísticas de algum de seus sensores ainda estão em uma unidade diferente da que o sensor informa, e as apaga: o Home Assistant não grava nada em uma série assim.

## Desempenho

O [formato Carteira](../card-portfolio/) desenha o retorno da carteira em um período - de um dia ao período todo - ao lado do índice definido para o grupo dela. É um **retorno ponderado pelo tempo**: uma compra ou uma venda no meio do período não conta como ganho nem como perda, então a linha compara como as posições se saíram, e não quanto dinheiro foi aplicado. Um ativo sem série de preços fica de fora e é citado abaixo do gráfico.
