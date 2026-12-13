---
title: "价格提醒"
description: "每个标的的阈值、通知谁、消息的内容，以及供您自己的自动化使用的事件。"
---

每个标的都可以有一个下阈值——**等于或低于**——和一个上阈值——**等于或高于**，在其[菜单](../instruments/#更改标的)的 🔔 **价格提醒** 下设置，或在卡片上设置。字段留空表示不设阈值。

- 每个阈值对应一个**二元传感器**，价格达到或超过阈值期间为开启状态。
- 提醒只在**触发时通知一次**接收方。只有价格离开阈值之后，它才会重新待命，因此价格在阈值附近徘徊时，不会每次更新都发送消息。
- 每次提醒还会触发事件 **`market_ticker_ultra_alert`**，供您自己的自动化使用。

## 通知谁

在“⚙ 设置”条目上点击 **配置 → 🔔 价格提醒：接收方** ：

| 设置 | 作用 |
|---|---|
| **Home Assistant 中的通知** | Home Assistant 自身中的一条通知。默认开启，除非您将它关闭。 |
| **价格提醒通知对象** | 通知实体——例如装有 Companion App 的手机。 |
| **价格提醒通知服务** | 诸如 `notify.whatsapp` 或 `notify.mail` 的服务，用于即时通讯和邮件。可从列表中选择或输入名称。 |
| **播报价格提醒的音箱** | 朗读提醒的音箱——例如 Sonos。 |
| **播报语音** | 朗读提醒所用的文字转语音声音。留空则使用第一个可用的声音。 |

某个接收方失败时——音箱已关闭、服务已不存在——不会妨碍其他接收方收到通知；失败会记录在日志中。

## 提醒的内容

**配置 → ✏️ 价格提醒：文本** 用于设置标题、消息和播报。字段留空则恢复默认值。

| 变量 | 替换为 | 示例 |
|---|---|---|
| `{name}` | 标的的名称 | Apple |
| `{symbol}` | 其代码 | AAPL |
| `{price}` | 价格，含货币 | 344.80 USD |
| `{limit}` | 已达到的阈值，含货币 | 345.00 USD |
| `{currency}` | 仅货币 | USD |
| `{direction}` | “等于或低于”或“等于或高于” | 等于或低于 |
| `{change}` | 当日涨跌幅百分比 | -1.90 % |

默认文本为：标题 *价格提醒*，消息 *{name}：{price} - {direction} {limit}*，播报 *价格提醒。{name} 现价 {price}，{direction} {limit}。* 指数以点数计，因此其价格和阈值没有货币。

## 在自己的自动化中使用

事件携带有关提醒的全部信息：

| 字段 | 说明 |
|---|---|
| `instrument` | 标的的 ID。 |
| `name`, `symbol` | 其名称和代码。 |
| `side` | `below` 或 `above`。 |
| `price`, `limit` | 价格和阈值，为数字。 |
| `currency` | 货币，指数则为 `null`。 |
| `title`, `message` | 实际发送的文本。 |

```yaml
automation:
  - alias: "价格提醒触发时让客厅的灯闪烁"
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

二元传感器也可以用作触发器：`binary_sensor.apple_alert_below` 变为 `on`。

## 在卡片上

卡片的[价格提醒样式](../card-formats/#价格提醒)会列出每个标的及其阈值，以及价格在两个阈值之间所处的位置。
