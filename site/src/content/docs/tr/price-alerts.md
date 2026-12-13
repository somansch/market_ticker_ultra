---
title: "Fiyat alarmları"
description: "Enstrüman başına limitler, kime haber verildiği, mesajın ne söylediği ve kendi otomasyonlarınız için olay."
---

Her enstrümanın bir alt limiti - **Bu seviyede veya altında** - ve bir üst limiti - **Bu seviyede veya üstünde** - olabilir; [menüsündeki](../instruments/#enstrümanı-değiştirme) 🔔 **Fiyat alarmları** altında ya da karttan ayarlanır. Limit istemiyorsanız alanı boş bırakın.

- Her limit, fiyat limitte veya ötesinde durduğu sürece açık olan bir **ikili sensör** alır.
- Bir alarm alıcılarına **bir kez, tetiklendiğinde** haber verir. Ancak fiyat limitten uzaklaştıktan sonra yeniden kurulur; böylece limitte gidip gelen bir fiyat her güncellemede mesaj göndermez.
- Her alarm, kendi otomasyonlarınız için **`market_ticker_ultra_alert`** olayını da tetikler.

## Kime haber verilir

"⚙ Ayarlar" girdisinde **Yapılandır → 🔔 Fiyat alarmları: alıcılar**:

| Ayar | Ne yapar |
|---|---|
| **Home Assistant'ta bildirim** | Home Assistant'ın kendisinde bir bildirim. Siz kapatmadıkça açıktır. |
| **Fiyat alarmlarını bildir** | Bildirim varlıkları - örneğin Companion App yüklü bir telefon. |
| **Fiyat alarmları için bildirim hizmetleri** | Mesajlaşma ve e-posta için `notify.whatsapp` veya `notify.mail` gibi hizmetler. Listeden seçin veya bir ad yazın. |
| **Fiyat alarmlarını şurada duyur** | Alarmın sesli okunduğu hoparlörler - örneğin bir Sonos. |
| **Duyurular için ses** | Alarmın okunduğu metinden konuşmaya sesi. Boş bırakılırsa ilk bulunan kullanılır. |

Başarısız olan tek bir alıcı - kapalı bir hoparlör, artık olmayan bir hizmet - diğerlerine haber verilmesini engellemez; günlüğe not edilir.

## Ne söyler

**Yapılandır → ✏️ Fiyat alarmları: metinler** başlığı, mesajı ve duyuruyu belirler. Boş bir alan yeniden varsayılanı alır.

| Değişken | Yerine gelen | Örnek |
|---|---|---|
| `{name}` | Enstrümanın adı | Apple |
| `{symbol}` | Sembolü | AAPL |
| `{price}` | Fiyat, para birimiyle | 344.80 USD |
| `{limit}` | Ulaşılan limit, para birimiyle | 345.00 USD |
| `{currency}` | Yalnızca para birimi | USD |
| `{direction}` | "seviyesinde veya altında" veya "seviyesinde veya üstünde" | seviyesinde veya altında |
| `{change}` | Günlük yüzde değişim | -1.90 % |

Varsayılanlar başlık olarak *Fiyat alarmı*, mesaj olarak *{name}: {price} - {limit} {direction}* ve duyuru olarak *Fiyat alarmı. {name} {price} fiyatında, {limit} {direction}.* şeklindedir. Bir endeks puan olarak durur, bu yüzden fiyatının ve limitinin para birimi yoktur.

## Kendi otomasyonlarınızda kullanım

Olay, alarmla ilgili her şeyi taşır:

| Alan | Açıklama |
|---|---|
| `instrument` | Enstrümanın kimliği. |
| `name`, `symbol` | Adı ve sembolü. |
| `side` | `below` veya `above`. |
| `price`, `limit` | Fiyat ve limit, sayı olarak. |
| `currency` | Para birimi, bir endeks için `null`. |
| `title`, `message` | Gönderildikleri haliyle metinler. |

```yaml
automation:
  - alias: "Fiyat alarmında oturma odası ışıklarını yakıp söndür"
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

İkili sensörler de tetikleyici olarak çalışır: `binary_sensor.apple_alert_below` sensörünün `on` olması.

## Kartta

Kartın [Fiyat alarmları biçimi](../card-formats/#fiyat-alarmları), her enstrümanı limitleriyle ve fiyatın bunların arasında nerede durduğuyla listeler.
