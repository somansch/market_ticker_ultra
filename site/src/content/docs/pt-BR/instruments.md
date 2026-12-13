---
title: "Ativos"
description: "Adicionar um ativo, o menu dele, outra listagem ou moeda, e seu logo próprio, cor e link do TradingView."
---

## Adicionar um ativo

Clique em **Adicionar ativo** no grupo a que ele pertence.

1. **Buscar um ativo** - busque por nome, por símbolo ou por ISIN: *Apple*, *AAPL*, *US0378331005*, *S&P 500*, *EUR/USD*, *BTC*, *gold*. Todas as fontes ativadas são consultadas de uma vez.
2. **Escolha a listagem** - o mesmo ativo costuma ser listado em várias bolsas e fontes, em moedas diferentes. Cada linha termina com o último preço ali e a sua origem; uma data após o preço indica que ele não é de hoje. **Converter para** a sua moeda base mostra na sua moeda uma listagem em outra - veja [Outra listagem, outra moeda](#outra-listagem-outra-moeda).
3. **Sua posição** - a quantidade, o preço de compra por unidade e, opcionalmente, a data, as taxas e os impostos. Deixe tudo vazio para apenas acompanhar o ativo.

## Alterar um ativo

Cada ativo tem seu próprio menu: **Configurações → Dispositivos e serviços → Market Ticker Ultra**, os três pontos no ativo, **Reconfigurar** - ou o lápis no [cartão](../card/#edição-direta). O título do menu resume o que você possui:

![O menu da Apple: Renomear, Alterar a listagem, Mover para outro grupo, Adicionar uma compra, Adicionar uma venda, Alterar uma compra ou venda, Remover compras e vendas, Alertas de preço, Cor, Moeda, Logo próprio e Link do TradingView, abaixo de uma linha com as compras registradas, a quantidade em posição, o preço médio e o que foi realizado](../../../assets/docs/market-ticker-card-live-edit.jpg)

| Entrada | O que faz |
|---|---|
| ✏️ **Renomear** | O nome que o dispositivo e os sensores dele recebem. |
| 🏛️ **Alterar a listagem** | Outra bolsa ou fonte para o mesmo ativo - veja [abaixo](#outra-listagem-outra-moeda). |
| 📂 **Mover para outro grupo** | Para outra carteira ou watchlist. Os sensores dele continuam os mesmos. |
| ➕ **Adicionar uma compra** | Mais uma compra - veja [Compras e vendas](../positions/). |
| ➖ **Adicionar uma venda** | Uma venda. Oferecida enquanto houver posição. |
| ✏️ **Alterar uma compra ou venda** | Escolha uma delas e corrija a quantidade, o preço, a data, as taxas ou os impostos - ou retire-a. |
| 🗑️ **Remover compras e vendas** | Marque o que deve sair. Remover todas deixa um ativo apenas acompanhado. |
| 🔔 **Alertas de preço** | Um limite inferior e um superior - veja [Alertas de preço](../price-alerts/). |
| 💱 **Moeda** | Mostrado na moeda base, ou naquela em que a bolsa dele cota - veja [abaixo](#outra-listagem-outra-moeda). |
| 🎨 **Cor**, 🖼️ **Logo próprio**, 📈 **Link do TradingView** | Veja [abaixo](#logo-próprio-cor-e-link-do-tradingview). |

## Outra listagem, outra moeda

Uma ação costuma ser listada em várias bolsas, e nem todas a negociam muito: uma listagem com um punhado de preços por dia dá um gráfico de poucos traços retos. Duas entradas do menu servem para isso.

- **Alterar a listagem** pesquisa o ativo de novo - pelo ISIN, quando ele é conhecido, senão pelo nome - e permite escolher outra bolsa ou fonte na mesma lista de quando ele foi adicionado. O nome, as compras e vendas, os alertas, a cor, o logo e os sensores permanecem; o link do TradingView segue a nova listagem.
- **Moeda** tem um interruptor, **Converter para** a sua moeda base. Ativado, um ativo cotado em outra moeda é mostrado na sua: o preço, o fechamento anterior, a faixa do dia e de 52 semanas, o valor de mercado e o LPA pela taxa de referência do Banco Central Europeu do dia, e cada ponto do gráfico pela taxa do seu próprio dia. O mesmo interruptor fica abaixo da lista de listagens, de modo que uma listagem em outra moeda pode ser escolhida e convertida em um só passo.

O que saber sobre um ativo convertido:

- **Não é o preço pelo qual ele é negociado** na sua moeda. O BCE fixa uma taxa por dia útil; entre duas fixações, o número se move apenas com a ação.
- **A variação dele inclui a da moeda**: uma ação que ganha 1 % enquanto a moeda dela perde 1 % fica parada.
- A taxa vem das taxas de referência do euro do BCE, então uma moeda é convertida em outra por meio do euro. Uma moeda para a qual o BCE não publica taxa não pode ser convertida, e o diálogo diz isso.
- **Compras, vendas e alertas de preço não são convertidos.** Os valores deles passam a valer na moeda em que o ativo é mostrado - informe-os como estão no extrato da sua corretora.
- Quando a moeda de um ativo muda - pelo interruptor ou por uma listagem em outra moeda - as **estatísticas de longo prazo** dos sensores de preço, de valor da posição e de ganho dele são apagadas e recomeçam: o Home Assistant não continua uma série cuja unidade mudou.

## Logo próprio, cor e link do TradingView

- **Cor** - a cor em que o ativo é desenhado quando o cartão mostra as participações de uma carteira: no anel, na barra de participação e em um bloco. Escolha uma das cores do Home Assistant, ou digite um valor como `#009999`. Vazio, o cartão escolhe uma.
- **Logo próprio** - uma imagem sua, para um ativo sem logo ou no lugar do que ele tem: PNG, JPG, WebP, GIF ou SVG, até 1 MB; uma imagem quadrada fica melhor. Ela é guardada na sua pasta de configuração, em `market_ticker_ultra/logos`, e aparece mesmo com os logos desativados. Só quem está conectado ao Home Assistant pode buscá-la: o cartão recebe um endereço que o Home Assistant assinou por um dia, e recebe um novo a tempo - assim, um dashboard que fica aberto por semanas mantém suas imagens.
- **Link do TradingView** - o cartão liga os detalhes de um ativo à página dele no TradingView. O símbolo para isso é determinado a partir de como a fonte chama o ativo; o formulário mostra o que está em uso e aceita o seu, como o TradingView o escreve - a bolsa, dois-pontos, o ticker, como `NASDAQ:AAPL`. Quando nada pode ser determinado, o cartão não mostra link em vez de mostrar um para a página errada.
