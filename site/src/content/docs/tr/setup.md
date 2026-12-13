---
title: "Kurulum ayarları"
description: "Ortak ayarlarla ilk kurulum ve gruplar: portföyler ve izleme listeleri."
---

## İlk kurulum

**Ayarlar → Cihazlar ve hizmetler → Entegrasyon ekle → "Market Ticker Ultra"** yoluna ilk gidişinizde, her grubun paylaştığı ayarlar sorulur:

| Ayar | Ne yapar |
|---|---|
| **Güncelleme aralığı** | Bir piyasa açıkken fiyatların ne sıklıkla alındığı - siz başka bir şey söylemedikçe 5 dakika, 1 ile 120 arası. Tüm piyasalar kapalıyken en fazla 30 dakikada bir alınır. |
| **Temel para birimi** | Tüm pozisyonların toplandığı para birimi, üç harfli kod olarak - USD, EUR, CHF. |
| **Logolar** | Kartta her enstrüman logosuyla. Kapalıyken kart baş harfleri - ve [kendi logolarınızı](../instruments/#özel-logo-renk-ve-tradingview-bağlantısı) gösterir. |
| **Kaynaklar** | Fiyatların nereden gelebileceği - bkz. [Veri kaynakları](../data-sources/). En az biri gerekir. |

Bu, ilk portföy ve ilk izleme listesiyle birlikte **"⚙ Ayarlar"** girdisini oluşturur. Buradaki her şey daha sonra [Ayarlar](../settings/) altında değiştirilebilir.

## Gruplar: portföyler ve izleme listeleri

Her enstrüman bir gruba aittir ve bir grup iki türden biridir:

- Bir **portföy**, elde tutulanları toplar. Enstrümanları pozisyon sensörleri alır, portföyün de kendi değeri ve kârı olur.
- Bir **izleme listesi** yalnızca izlenir. İzleme listesindeki bir enstrümana girilen alışlar onunla birlikte saklanır, ama hiçbir toplama katılmaz.

Entegrasyonun sayfasında **Grup ekle** ile başka bir grup ekleyin - bir ad, tür ve portföy için **Karşılaştırma endeksi**: kartta [performansının](../currencies/#performans) yanına konan endeks. Listeden birini seçin ya da herhangi bir Yahoo Finance sembolü yazın; örneğin S&P 500 için `^GSPC` veya Nasdaq Composite için `^IXIC`. Gruptaki **Yapılandır** üçünü de sonradan değiştirir; bir portföyü izleme listesine çevirmek toplamlarını yeniden kaldırır.

Sıradaki: [enstrümanlarınızı ekleyin](../instruments/).
