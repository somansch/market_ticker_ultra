---
title: "Compras e vendas"
description: "Informar compras e vendas, como elas são contadas e o que uma posição mostra."
---

Informe o que você possui ao [adicionar um ativo](../instruments/), ou depois pelo menu dele: **Adicionar uma compra**, **Adicionar uma venda**, **Alterar uma compra ou venda** e **Remover compras e vendas**.

Uma compra e uma venda pedem ambas uma quantidade acima de zero, um preço por unidade e, opcionalmente, uma data, taxas e impostos. **Adicionar outra em seguida** abre o mesmo formulário de novo, para várias de uma vez.

- **Uma venda** deixa a posição no preço médio pago até então, e o que ela rendeu acima dessa média é o **ganho realizado**. Uma venda de mais do que você possui é recusada. A data dela é hoje, a menos que você informe outra.
- **A data** decide a ordem em que compras e vendas são contadas: uma venda só tira do que foi comprado antes dela. Uma compra sem data conta primeiro.
- **Uma compra em uma watchlist** move o ativo para uma carteira - uma que você tem, ou uma nova criada na hora, a primeira ou mais uma. Os sensores dele continuam os mesmos.
- **Vender tudo** pergunta o que acontece em seguida: manter o ativo na carteira, movê-lo para uma watchlist ou removê-lo. As compras e vendas vão com ele em todos os casos, e também o que ele rendeu.
- **Alterar uma delas** a mantém como era - uma compra continua compra, uma venda continua venda. Uma alteração depois da qual uma venda tiraria mais do que havia em posição no dia dela é recusada, assim como remover a compra da qual uma venda posterior depende. No [cartão](../card-details/), um clique em uma compra ou em uma venda nos detalhes abre diretamente o formulário dela.

## O que uma posição mostra

Um ativo em uma carteira com algo em posição ganha um sensor de **valor da posição** e um de **ganho**, na moeda do ativo - veja [Entidades](../entities/). A carteira soma suas posições na moeda base ([Moedas e desempenho](../currencies/)).

No cartão, os detalhes mostram a posição com suas compras e vendas uma a uma:

![Minha posição na Apple: 10 unidades, o valor delas e o ganho, uma linha com o preço médio, a variação em uma semana, o que foi realizado e as taxas, e abaixo uma venda e duas compras com dia, quantidade, preço e valor](../../../assets/docs/market-ticker-card-purchase-sale-detail.jpg)
