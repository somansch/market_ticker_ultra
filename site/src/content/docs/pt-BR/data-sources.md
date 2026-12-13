---
title: "Fontes de dados"
description: "Qual fonte cota o quê, e o que acontece quando uma é desativada ou não responde."
---

| Fonte | O que se pede a ela |
|---|---|
| **Yahoo Finance** | Ações, fundos, índices, futuros, moedas e criptomoedas - e os gráficos, os indicadores, as notícias e as datas dos balanços. |
| **Börse Frankfurt** | Listagens da Xetra e de Frankfurt, encontradas por ISIN. |
| **Taxas de referência do BCE** | Pares de moedas, uma vez por dia. |
| **Kraken** | Criptomoedas. |
| **gold-api.com** | Preços à vista de ouro, prata, platina, paládio e cobre. |

Nenhuma delas precisa de conta ou de chave. Algumas coisas sobre como são usadas:

- **Uma fonte desativada não é consultada.** A busca não encontra nada nela, e um ativo adicionado a partir dela é cotado por outra fonte que liste o mesmo ativo - ou mantém sua última cotação.
- **Uma fonte que não responde** é substituída da mesma forma, enquanto isso durar: cada ativo mantém sua última cotação, com o horário de origem. Depois de três consultas seguidas sem sucesso, um reparo em **Configurações → Reparos** diz qual é a fonte e por quê. Não é preciso fazer nada - o reparo some com a próxima resposta da fonte.
- **Gráficos e indicadores** vêm da fonte do próprio ativo, ou daquela que a substitui. **Notícias e datas dos balanços** vêm do Yahoo Finance; para uma listagem de outra fonte, o ativo é procurado lá pelo ISIN.
- **Mercados fechados** não são consultados a cada poucos minutos por um preço que não pode mudar: com todos os mercados fechados, as cotações são buscadas no máximo a cada 30 minutos.

As fontes são ativadas e desativadas em [Configurações](../settings/) → 🌐 **Fontes de dados**.
