---
title: "Enstrümanlar"
description: "Enstrüman ekleme, menüsü, başka bir kotasyon veya para birimi ve özel logosu, rengi ve TradingView bağlantısı."
---

## Enstrüman ekleme

Ait olduğu grupta **Enstrüman ekle**'ye tıklayın.

1. **Enstrüman bul** - ada, sembole veya ISIN'e göre arayın: *Apple*, *AAPL*, *US0378331005*, *S&P 500*, *EUR/USD*, *BTC*, *altın*. Açık olan her kaynağa aynı anda sorulur.
2. **Kotasyonu seçin** - aynı enstrüman çoğu zaman birkaç borsada ve kaynakta, farklı para birimlerinde kote edilir. Her satır oradaki son fiyatla ve nereden geldiğiyle biter; fiyatın arkasındaki tarih, fiyatın bugüne ait olmadığını gösterir. **… cinsine çevir** (temel para biriminiz) başka para birimindeki bir kotasyonu sizinkinde gösterir - bkz. [Başka bir kotasyon, başka bir para birimi](#başka-bir-kotasyon-başka-bir-para-birimi).
3. **Pozisyonunuz** - miktar, birim alış fiyatı ve isteğe bağlı olarak tarih, ücretler ve vergiler. Enstrümanı yalnızca izlemek için hepsini boş bırakın.

## Enstrümanı değiştirme

Her enstrümanın kendi menüsü vardır: **Ayarlar → Cihazlar ve hizmetler → Market Ticker Ultra**, enstrümandaki üç nokta, **Yeniden Yapılandır** - ya da [karttaki](../card/#canlı-düzenleme) kalem. Menünün başlığı elde tutulanı özetler:

![Apple'ın menüsü: Yeniden adlandır, Kotasyonu değiştir, Başka bir gruba taşı, Alış ekle, Satış ekle, Alış veya satışı değiştir, Alış ve satışları kaldır, Fiyat alarmları, Renk, Para birimi, Özel logo ve TradingView bağlantısı; üstünde girilen alışları, eldeki miktarı, ortalama fiyatı ve gerçekleşeni içeren bir satır](../../../assets/docs/market-ticker-card-live-edit.jpg)

| Girdi | Ne yapar |
|---|---|
| ✏️ **Yeniden adlandır** | Cihazının ve sensörlerinin taşıdığı ad. |
| 🏛️ **Kotasyonu değiştir** | Aynı enstrüman için başka bir borsa veya kaynak - bkz. [aşağıda](#başka-bir-kotasyon-başka-bir-para-birimi). |
| 📂 **Başka bir gruba taşı** | Başka bir portföye veya izleme listesine. Sensörleri aynı kalır. |
| ➕ **Alış ekle** | Bir alış daha - bkz. [Alış ve satışlar](../positions/). |
| ➖ **Satış ekle** | Bir satış. Elde bir şey varken sunulur. |
| ✏️ **Alış veya satışı değiştir** | Birini seçin ve miktarını, fiyatını, tarihini, ücretlerini veya vergilerini düzeltin - ya da çıkarın. |
| 🗑️ **Alış ve satışları kaldır** | Gitmesi gerekenleri işaretleyin. Hepsini kaldırmak, yalnızca izlenen bir enstrüman bırakır. |
| 🔔 **Fiyat alarmları** | Bir alt ve bir üst limit - bkz. [Fiyat alarmları](../price-alerts/). |
| 💱 **Para birimi** | Temel para biriminde ya da borsasının kote ettiği para biriminde gösterilir - bkz. [aşağıda](#başka-bir-kotasyon-başka-bir-para-birimi). |
| 🎨 **Renk**, 🖼️ **Özel logo**, 📈 **TradingView bağlantısı** | Bkz. [aşağıda](#özel-logo-renk-ve-tradingview-bağlantısı). |

## Başka bir kotasyon, başka bir para birimi

Bir hisse çoğu zaman birkaç borsada kote edilir ve hepsinde çok işlem görmez: günde bir avuç fiyatı olan bir kotasyon, birkaç düz çizgiden oluşan bir grafik verir. Menünün iki girdisi bunun içindir.

- **Kotasyonu değiştir** enstrümanı yeniden arar - biliniyorsa ISIN'iyle, yoksa adıyla - ve eklerkenkiyle aynı listeden başka bir borsa veya kaynak seçmenizi sağlar. Adı, alış ve satışları, alarmları, rengi, logosu ve sensörleri kalır; TradingView bağlantısı yeni kotasyonu izler.
- **Para birimi**'nin tek bir anahtarı vardır: temel para biriminiz için **… cinsine çevir**. Açıkken, başka para biriminde kote edilen bir enstrüman sizinkinde gösterilir: fiyatı, önceki kapanışı, günlük ve 52 haftalık aralığı, piyasa değeri ve HBK'si Avrupa Merkez Bankası'nın günün referans kuruyla, grafiğinin her noktası kendi gününün kuruyla. Aynı anahtar kotasyon listesinin altında da durur; böylece başka para birimindeki bir kotasyon tek adımda seçilip çevrilebilir.

Çevrilmiş bir enstrüman hakkında bilinmesi gerekenler:

- Bu, sizin para biriminizde **işlem gördüğü fiyat değildir**. AMB iş günü başına tek bir kur belirler; iki belirleme arasında rakam yalnızca hisseyle birlikte hareket eder.
- **Değişimi para biriminin değişimini de içerir**: para birimi %1 kaybederken %1 kazanan bir hisse yerinde sayar.
- Kur, AMB'nin euro referans kurlarından gelir; bu yüzden bir para birimi diğerine euro üzerinden çevrilir. AMB'nin kur yayımlamadığı bir para birimi çevrilemez ve iletişim kutusu bunu söyler.
- **Alışlar, satışlar ve fiyat alarmları çevrilmez.** Rakamları o andan itibaren enstrümanın gösterildiği para birimi sayılır - onları aracı kurumunuzun ekstresinde yazdığı gibi girin.
- Bir enstrümanın para birimi değiştiğinde - anahtarla ya da başka para birimindeki bir kotasyonla - fiyat, pozisyon değeri ve kâr sensörlerinin **uzun dönem istatistikleri** silinir ve baştan başlar: Home Assistant, birimi değişmiş bir seriyi sürdürmez.

## Özel logo, renk ve TradingView bağlantısı

- **Renk** - kartın bir portföyün paylarını gösterdiği yerde enstrümanın çizildiği renk: halkada, pay çubuğunda ve bir kutucukta. Home Assistant'ın renklerinden birini seçin ya da `#009999` gibi bir değer yazın. Boş bırakılırsa kart bir renk seçer.
- **Özel logo** - kendi görseliniz; logosu olmayan bir enstrüman için veya mevcut logonun yerine: PNG, JPG, WebP, GIF veya SVG, en fazla 1 MB, kare bir görsel en iyi sonucu verir. Yapılandırma klasörünüzde, `market_ticker_ultra/logos` altında saklanır ve logolar kapalıyken de gösterilir. Onu yalnızca Home Assistant'ta oturum açmış biri alabilir: karta, Home Assistant'ın bir günlüğüne imzaladığı bir adres verilir ve kart zamanında yenisini alır - böylece haftalarca açık kalan bir kontrol paneli görsellerini korur.
- **TradingView bağlantısı** - kart, bir enstrümanın ayrıntılarını TradingView'daki sayfasına bağlar. Bunun için sembol, kaynağın enstrümana verdiği addan belirlenir; form kullanılan sembolü gösterir ve TradingView'un yazdığı biçimde kendi sembolünüzü kabul eder - borsa, iki nokta üst üste, kod; örneğin `NASDAQ:AAPL`. Hiçbir şey belirlenemediğinde kart, yanlış bir sayfaya giden bir bağlantı yerine hiç bağlantı göstermez.
