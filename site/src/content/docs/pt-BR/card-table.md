---
title: "A tabela"
description: "O formato Tabela: colunas, pontos de partida, ordenação e busca, e carteiras como linhas."
---

A tabela lista os ativos do cartão como linhas e mostra as colunas que você escolher. Quando é mais larga que o cartão, ela é movida para os lados.

![Três cartões de tabela, cada um com seu campo de busca e seu botão de atualizar: Clássico em toda a largura do dashboard com dez colunas, e abaixo Carteira e Compacto lado a lado com cinco colunas cada, uma linha de total abaixo das posições](../../../assets/docs/market-ticker-card-table.jpg)

## Colunas

Cada coluna tem um **valor**, opcionalmente um segundo valor, menor, abaixo dele como **subtítulo**, e um **título** - o nome do valor, até você escrever outro. As colunas são adicionadas, removidas e movidas no editor. O que uma coluna pode mostrar:

| | Valores |
|---|---|
| **O ativo** | Nome com o logo, só o nome, símbolo, bolsa, símbolo e bolsa |
| **O preço dele** | Preço, fechamento anterior, a máxima e a mínima do dia, a mínima e a máxima de 52 semanas, volume, o horário do preço |
| **Como ele se moveu** | A variação do dia em valor e em percentual, a variação nos últimos cinco pregões em valor e em percentual, e a **tendência**: uma seta para como o preço se moveu na última atualização |
| **Curvas** | Uma pequena curva do dia, dos últimos cinco pregões e do último mês |
| **Símbolos** | O símbolo do alerta de preço - um clique define os alertas - e o símbolo de manchetes novas, que as abre |
| **O que você possui** | Quantidade, preço médio, os dois juntos, valor, participação, o ganho de hoje em valor e em percentual, e o ganho desde a compra em valor e em percentual |

O que você possui é oferecido quando o cartão mostra uma carteira. Todo valor desenhado na cor de ganho ou de perda pode aparecer **como pílula**, por coluna; uma coluna de pílulas é centralizada.

## Pontos de partida

**Compacto** é uma watchlist em cinco colunas, **Carteira** uma carteira em cinco, e ambos cabem em um cartão de cerca de 500 pixels de largura sem mover para os lados. **Clássico** tem dez colunas, para um cartão em toda a largura do dashboard. **Automático** usa Carteira quando o cartão mostra só carteiras, e Compacto nos outros casos. Altere uma coluna e as colunas passam a ser as do próprio cartão.

## Na tabela

Um clique em um título ordena por essa coluna - em ordem decrescente, crescente com o segundo clique, e de volta à ordem do próprio cartão com o terceiro. O **campo de busca** ao lado do título da coluna do nome filtra as linhas por nome ou símbolo enquanto você digita. O **botão de atualizar** no canto superior direito busca os preços de novo e diz há quanto tempo foram buscados. Com uma carteira no cartão, uma última linha mostra o **total**: valor, variação de hoje e ganho na moeda base. Cada um deles tem seu próprio interruptor.

## Carteiras como linhas

Com **Linhas** definido como **Carteiras**, a tabela tem uma linha por carteira e, abaixo, o total de todas: nome, número de posições, valor, participação no total, o ganho de hoje e o ganho desde as compras - em valor e em percentual - e pequenas curvas do [desempenho](../currencies/#desempenho) dela ao longo do dia, nos últimos cinco pregões e no último mês. Essas colunas são escolhidas em uma lista própria. Um clique em uma carteira mostra os ativos dela na mesma tabela, com uma seta de volta na linha do título.

## A aparência

Em **Layout → Tabela**, cada parte da tabela tem sua própria aparência: o botão de atualizar com seu símbolo e fundo, os títulos das colunas, as divisórias - cor, estilo, espessura, ou nenhuma -, os logos, os valores, os subtítulos, as pílulas, as setas da tendência e a linha do total.
