---
title: "Alertas de preço"
description: "Limites por ativo, quem é avisado, o que a mensagem diz e o evento para suas próprias automações."
---

Cada ativo pode ter um limite inferior - **Igual ou abaixo de** - e um superior - **Igual ou acima de**, definidos em 🔔 **Alertas de preço** no [menu](../instruments/#alterar-um-ativo) dele ou a partir do cartão. Deixe um campo vazio para não ter limite.

- Cada limite ganha um **sensor binário** que fica ligado enquanto o preço estiver no limite ou além dele.
- Um alerta avisa seus destinatários **uma vez, quando é disparado**. Ele só é armado de novo depois que o preço sai do limite, então um preço que oscila no limite não envia uma mensagem a cada atualização.
- Todo alerta também dispara o evento **`market_ticker_ultra_alert`**, para suas próprias automações.

## Quem é avisado

**Configurar → 🔔 Alertas de preço: destinatários** na entrada "⚙ Configurações":

| Configuração | O que faz |
|---|---|
| **Notificação no Home Assistant** | Uma notificação no próprio Home Assistant. Ativada, a menos que você a desative. |
| **Avisar sobre alertas de preço** | Entidades de notificação - um celular com o Companion App, por exemplo. |
| **Serviços de notificação para alertas de preço** | Serviços como `notify.whatsapp` ou `notify.mail`, para mensageiros e e-mail. Escolha na lista ou digite um nome. |
| **Anunciar alertas de preço em** | Alto-falantes em que o alerta é lido - um Sonos, por exemplo. |
| **Voz dos anúncios** | A voz de conversão de texto em fala que lê o alerta. Vazio usa a primeira disponível. |

Um destinatário que falha - um alto-falante desligado, um serviço que não existe mais - não impede que os outros sejam avisados; isso é anotado no log.

## O que ele diz

**Configurar → ✏️ Alertas de preço: textos** define o título, a mensagem e o anúncio. Um campo vazio volta ao padrão.

| Variável | É substituída por | Exemplo |
|---|---|---|
| `{name}` | O nome do ativo | Apple |
| `{symbol}` | O símbolo dele | AAPL |
| `{price}` | O preço, com sua moeda | 344.80 USD |
| `{limit}` | O limite que foi atingido, com sua moeda | 345.00 USD |
| `{currency}` | Só a moeda | USD |
| `{direction}` | "igual ou abaixo de" ou "igual ou acima de" | igual ou abaixo de |
| `{change}` | A variação do dia em percentual | -1.90 % |

Os padrões são *Alerta de preço* como título, *{name}: {price} - {direction} {limit}* como mensagem e *Alerta de preço. {name} está em {price}, {direction} {limit}.* como anúncio. Um índice é dado em pontos, então o preço e o limite dele não têm moeda.

## Uso em suas próprias automações

O evento traz tudo sobre o alerta:

| Campo | Descrição |
|---|---|
| `instrument` | O id do ativo. |
| `name`, `symbol` | O nome e o símbolo dele. |
| `side` | `below` ou `above`. |
| `price`, `limit` | O preço e o limite, como números. |
| `currency` | A moeda, ou `null` para um índice. |
| `title`, `message` | Os textos como foram enviados. |

```yaml
automation:
  - alias: "Piscar as luzes da sala em um alerta de preço"
    triggers:
      - trigger: event
        event_type: market_ticker_ultra_alert
        event_data:
          side: below
    actions:
      - action: light.turn_on
        target:
          entity_id: light.living_room
        data:
          flash: short
      - action: notify.mobile_app_phone
        data:
          title: "{{ trigger.event.data.title }}"
          message: "{{ trigger.event.data.message }}"
```

Os sensores binários também servem de gatilho: `binary_sensor.apple_alert_below` passando para `on`.

## No cartão

O [formato Alertas de preço](../card-formats/#alertas-de-preço) do cartão lista cada ativo com seus limites e onde o preço está entre eles.
