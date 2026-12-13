---
title: "Configuração"
description: "A primeira configuração com as configurações compartilhadas, e os grupos: carteiras e watchlists."
---

## Primeira configuração

Na primeira vez em que você vai a **Configurações → Dispositivos e serviços → Adicionar integração → "Market Ticker Ultra"**, ela pede as configurações que todos os grupos compartilham:

| Configuração | O que faz |
|---|---|
| **Intervalo de atualização** | Com que frequência as cotações são buscadas enquanto um mercado está aberto - 5 minutos, a menos que você diga outra coisa, de 1 a 120. Com todos os mercados fechados, são buscadas no máximo a cada 30 minutos. |
| **Moeda base** | A moeda em que todas as posições são somadas, como código de três letras - USD, EUR, CHF. |
| **Logos** | Cada ativo com seu logo no cartão. Desativado, o cartão mostra iniciais - e os seus [logos próprios](../instruments/#logo-próprio-cor-e-link-do-tradingview). |
| **Fontes** | De onde as cotações podem vir - veja [Fontes de dados](../data-sources/). É necessária pelo menos uma. |

Isso cria a entrada **"⚙ Configurações"**, junto com uma primeira carteira e uma primeira watchlist. Tudo aqui pode ser alterado depois, em [Configurações](../settings/).

## Grupos: carteiras e watchlists

Todo ativo pertence a um grupo, e um grupo é de um de dois tipos:

- Uma **carteira** soma o que você possui. Os ativos dela ganham sensores de posição, e a carteira ganha um valor e um ganho próprios.
- Uma **watchlist** é só acompanhada. As compras informadas em um ativo de uma watchlist são mantidas com ele, mas não entram em nenhuma soma.

Adicione outro grupo com **Adicionar grupo** na página da integração - um nome, o tipo e, para uma carteira, o **Índice de comparação**: o índice ao lado do qual o [desempenho](../currencies/#desempenho) dela aparece no cartão. Escolha um da lista, ou digite qualquer símbolo do Yahoo Finance, como `^GSPC` para o S&P 500 ou `^IXIC` para o Nasdaq Composite. **Configurar** no grupo altera os três depois; transformar uma carteira em watchlist retira as somas dela de novo.

A seguir: [adicione seus ativos](../instruments/).
