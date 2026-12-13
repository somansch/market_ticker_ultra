---
title: "Oluşturulan varlıklar"
description: "Entegrasyonun oluşturduğu her sensör ve ikili sensör, öznitelikleriyle birlikte."
---

Her enstrüman, ait olduğu grupta, enstrümanın adını taşıyan kendi cihazıdır. Toplamlar, "⚙ Ayarlar" girdisinin tek bir cihazında, "Market Ticker Ultra"da durur.

| Varlık | Açıklama |
|---|---|
| `sensor.<instrument>` | Enstrüman başına bir tane. Durumu, enstrümanın para biriminde son fiyattır - bir endeks için puan olarak. |
| `sensor.<instrument>_position_value` | Yalnızca bir portföyde olup elde bir şey bulunan enstrümanlar. Elde tutulanın değeri, enstrümanın para biriminde. |
| `sensor.<instrument>_gain` | Aynı enstrümanlar. Elde tutulanın kârı veya zararı, enstrümanın para biriminde. |
| `binary_sensor.<instrument>_alert_below` / `_alert_above` | Ayarlanan her limit için bir tane. Fiyat limitte veya ötesindeyken `on`. |
| `sensor.market_ticker_ultra_<portfolio>_value` / `_gain` | Portföy başına bir çift, temel para biriminde. |
| `sensor.market_ticker_ultra_total_value` / `_total_gain` | Tüm portföyler birlikte, temel para biriminde. Hiçbir yerde elde bir şey yokken kullanılamaz. |
| `sensor.market_ticker_ultra_last_update` | Kaynakların en son ne zaman yanıt verdiği, zaman damgası olarak. Tanılama. |

## Fiyat sensörünün öznitelikleri

| Öznitelik | Açıklama |
|---|---|
| `symbol`, `isin` | Kaynağındaki sembol ve biliniyorsa ISIN. |
| `source` | Fiyatın geldiği kaynak - enstrümanın kendi kaynağı ya da bu kez onun yerini tutan kaynak. |
| `change`, `change_percent` | Önceki kapanışa göre değişim, tutar ve yüzde olarak. |
| `previous_close`, `day_low`, `day_high` | Önceki kapanış ve bugünkü aralık. |
| `fifty_two_week_low`, `fifty_two_week_high` | Son 52 haftanın aralığı. |
| `volume` | Bugün işlem gören adet. |
| `market_state` | Piyasanın açık, kapalı, seans öncesinde veya seans sonrasında olduğu. |
| `quote_time` | Fiyatın ait olduğu zaman, ISO biçiminde. |
| `trend`, `trend_change` | Fiyatın son güncellemeyle nasıl hareket ettiği - `up`, `down` veya `flat` - ve ne kadar. Önceki kapanışa göre değişim değildir. |
| `exchange`, `instrument_type`, `instrument_name` | Borsa, enstrümanın türü (`EQUITY`, `ETF`, `INDEX`, `CURRENCY`, `CRYPTOCURRENCY`, ...) ve kaynaktaki adı. |

## Diğer sensörlerin öznitelikleri

| Sensör | Öznitelikler |
|---|---|
| `..._position_value` | `quantity`, `average_price`, `cost` |
| `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._alert_below` / `_alert_above` | `limit`, `price`, `currency` |
| Portföy ve toplam `..._value` | `cost`, `day_change`, `positions`, `not_converted` (döviz kuru olmayan pozisyonlar), `rates_date` (kullanılan AMB kurlarının günü) |
| Portföy ve toplam `..._gain` | `gain_percent`, `realized_gain`, `fees`, `taxes` |
| `..._last_update` | `error` (varsa son hata), `instruments` (kaç tane olduğu) |
