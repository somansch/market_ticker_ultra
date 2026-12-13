---
title: "Veri kaynakları"
description: "Hangi kaynağın neyi fiyatladığı ve biri kapatıldığında ya da yanıt vermediğinde ne olduğu."
---

| Kaynak | Ne için sorulur |
|---|---|
| **Yahoo Finance** | Hisse senetleri, fonlar, endeksler, vadeli işlemler, dövizler ve kripto paralar - ayrıca grafikler, temel veriler, haberler ve bilanço tarihleri. |
| **Börse Frankfurt** | Xetra ve Frankfurt kotasyonları, ISIN ile bulunur. |
| **AMB referans kurları** | Döviz çiftleri, günde bir kez. |
| **Kraken** | Kripto paralar. |
| **gold-api.com** | Altın, gümüş, platin, paladyum ve bakır spot fiyatları. |

Hiçbiri hesap veya anahtar istemez. Nasıl kullanıldıklarına dair birkaç not:

- **Kapalı bir kaynağa sorulmaz.** Arama orada bir şey bulmaz ve oradan eklenmiş bir enstrüman, aynı enstrümanı listeleyen başka bir kaynaktan fiyat alır - ya da son fiyatını korur.
- **Yanıt vermeyen bir kaynağın** yeri, sürdüğü müddetçe aynı şekilde doldurulur: her enstrüman son fiyatını, ait olduğu zamanla birlikte korur. Art arda üç başarısız sorgudan sonra **Ayarlar → Onarımlar** altındaki bir onarım, hangi kaynak olduğunu ve nedenini söyler. Bir şey yapmanız gerekmez - onarım, kaynağın bir sonraki yanıtıyla kaybolur.
- **Grafikler ve temel veriler** enstrümanın kendi kaynağından ya da onun yerini tutan kaynaktan gelir. **Haberler ve bilanço tarihleri** Yahoo Finance'ten gelir; başka bir kaynaktan gelen bir kotasyon için enstrüman orada ISIN'iyle aranır.
- **Kapalı piyasalara**, değişemeyecek bir fiyat için birkaç dakikada bir sorulmaz: tüm piyasalar kapalıyken fiyatlar en fazla 30 dakikada bir alınır.

Kaynaklar [Ayarlar](../settings/) → 🌐 **Veri kaynakları** altında açılıp kapatılır.
