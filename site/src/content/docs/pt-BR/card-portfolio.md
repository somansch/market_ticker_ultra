---
title: "A carteira"
description: "O formato Carteira: participações como anel, barra ou blocos, e o desempenho ao lado de um índice."
---

O formato Carteira mostra uma carteira - o total dela na moeda base, a participação e o valor de cada posição, o [desempenho](../currencies/#desempenho) ao lado do índice dela, e as [notícias](../news/). **Visualização** decide como as participações são desenhadas:

- **Anel** - a participação de cada posição na [cor](../instruments/#logo-próprio-cor-e-link-do-tradingview) dela, o total no meio.
- **Barra de participação** - as mesmas participações como uma barra.
- **Blocos** - cada posição como um bloco do tamanho da participação dela, na cor dela, com o valor.
- **Nenhuma** - só uma lista. Com **Botão de troca** ativado, um botão no cartão a alterna entre a **Alocação** (participação e valor) e o **Ganho** (em percentual e em valor, com uma barra).

Um clique em uma parte do anel, da barra ou em um bloco abre os detalhes dessa posição.

![O formato Carteira de quatro maneiras: o anel, a barra de participação, os blocos e a lista sem visualização, uma vez com a alocação e outra com os ganhos](../../../assets/docs/market-ticker-card-portfolio.jpg)

## Desempenho

Abaixo das participações fica o **desempenho**: o retorno da carteira no período escolhido como uma linha, o índice do grupo dela como uma segunda. **Linhas** (Conteúdo → Desempenho) pode ser definido como **Posições individuais**: uma linha para cada posição no lugar da linha da carteira, na cor que a participação dela tem acima, com o retorno de cada posição na legenda. Cada uma é medida como a carteira - ponderada pelo tempo, então uma compra ou uma venda não é ganho - e uma posição comprada dentro do período começa onde foi comprada.

![O desempenho de uma carteira em um ano com uma linha para cada uma das suas cinco posições, cada uma na sua própria cor e com seu retorno na legenda](../../../assets/docs/market-ticker-card-portfolio-performance.jpg)

**O gráfico mostra** pode ser definido como **Ganho em moeda**: o gráfico, a escala e a legenda passam a indicar, no lugar do retorno, o que foi ganho na moeda da carteira - a variação do valor sem o que foi comprado ou vendido no período. O índice só é desenhado com o retorno.

![O desempenho de uma carteira em um ano como ganho em moeda, com uma linha e um valor para cada uma das cinco posições](../../../assets/docs/market-ticker-card-portfolio-gain.jpg)

**Segundo valor** coloca na legenda, atrás de cada valor, o outro entre parênteses: o ganho atrás do retorno ou o retorno atrás do ganho. Os dois não precisam andar juntos: o retorno é ponderado pelo tempo, o ganho depende de quanto dinheiro havia na carteira naquele momento.

![O desempenho de uma carteira ao lado do índice, com o ganho em moeda entre parênteses atrás do retorno da carteira](../../../assets/docs/market-ticker-card-portfolio-second-figure.jpg)

Um clique em uma entrada da legenda desliga a linha dela, um segundo a liga de novo - a carteira, o índice ou uma posição individual. A escala acompanha as linhas que restam. A escolha vale enquanto a página estiver aberta.
