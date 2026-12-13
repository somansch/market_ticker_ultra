---
title: "O editor visual"
description: "Os painéis e as abas do editor, e como cada parte do cartão ganha sua própria aparência."
---

O que o cartão mostra e como cada elemento dele é desenhado - cor, fonte, tamanho, símbolo, fundo - é definido no editor visual, sem YAML e sem card-mod. É o editor que os cartões [Annuals](https://github.com/somansch/annuals) e [TomTom](https://github.com/somansch/tomtom) têm. O editor grava apenas o que difere do padrão, então um cartão configurado inteiramente na interface fica curto em YAML. Ele é dividido em dois painéis:

| Painel | Aba | O que contém |
|---|---|---|
| **Configurações** | **Geral** | Título do cartão, formato, grupos ou carteira, ativos, entradas, ordem, ao clicar e o [vínculo](../card/#cartões-vinculados) com um cartão Detalhes, ocultar valores, e quais botões de [edição direta](../card/#edição-direta) o cartão tem. |
| | **Conteúdo** | O que uma entrada mostra, as linhas e colunas da tabela, o que os detalhes e a carteira mostram, os períodos e o tipo do gráfico, e as notícias. |
| | **Animação** | Troca automática, efeito, duração, segundos por ativo, loop infinito. |
| **Layout** | **Geral** | A distância até a borda, o título do cartão, o fundo do cartão e dos blocos, as cores de ganho e de perda, os símbolos dos alertas de preço e a aparência dos botões de edição direta. |
| | **Lista** / **Carteira** / **Alertas de preço** / **Tabela** / **Comparação** | A aparência de cada parte de uma entrada - ou do formato. |
| | **Pop-up** / **Detalhes** | O fundo próprio do pop-up - uma cor e uma opacidade no lugar das do tema -, e a aparência de cada parte dos detalhes, incluindo as linhas do gráfico. |

O editor mostra apenas o que o formato escolhido pode usar. Cada linha traz um **"i"** com uma frase sobre o que ela faz, e os logos são creditados ali: *Logos by [Elbstream](https://elbstream.com)*.

O editor da [página inicial](../../#playground) deste site é o mesmo.

## Deixando-o do seu jeito

Cada trecho de texto no cartão - nomes, preços, variações, os números, as manchetes, os eixos - tem sua própria cor, tamanho, negrito, itálico, maiúsculas, sublinhado e espaçamento entre letras. As linhas, a grade e as barras de volume do gráfico, os indicadores técnicos, as divisórias, a caixa da posição, os símbolos de alerta, os botões e os fundos têm suas próprias cores, estilos e tamanhos. Um campo deixado vazio mantém a aparência do próprio cartão, que segue o seu tema, claro ou escuro. Quando um tema desenha uma moldura própria dentro dos cartões, o conteúdo do cartão termina antes dela; **Distância até a borda** define essa distância manualmente.

![O mesmo dashboard com suas próprias cores, fontes, símbolos e fundos em cada cartão](../../../assets/docs/market-ticker-card-customizing.jpg)
