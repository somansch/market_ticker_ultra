---
title: "Portföy"
description: "Portföy biçimi: halka, çubuk veya kutucuklar olarak paylar ve bir endeksin yanında performans."
---

Portföy biçimi tek bir portföyü gösterir - temel para birimindeki toplamı, her pozisyonun payı ve değeri, endeksinin yanında [performansı](../currencies/#performans) ve [haberleri](../news/). **Görselleştirme**, payların nasıl çizileceğini belirler:

- **Halka** - her pozisyonun payı kendi [renginde](../instruments/#özel-logo-renk-ve-tradingview-bağlantısı), toplam ortada.
- **Pay çubuğu** - aynı paylar tek bir çubuk olarak.
- **Kutucuklar** - her pozisyon, payının büyüklüğünde, kendi renginde ve değeriyle bir kutucuk olarak.
- **Yok** - yalnızca bir liste. **Geçiş düğmesi** açıkken karttaki bir düğme listeyi **Dağılım** (pay ve değer) ile **Kâr** (yüzde ve tutar olarak, bir çubukla) arasında değiştirir.

Halkanın bir parçasına, çubuğa veya bir kutucuğa tıklamak o pozisyonun ayrıntılarını açar.

![Portföy biçimi dört şekilde: halka, pay çubuğu, kutucuklar ve görselleştirmesiz liste, bir kez dağılımla ve bir kez kârlarla](../../../assets/docs/market-ticker-card-portfolio.jpg)

## Performans

Payların altında **performans** durur: portföyün seçilen dönemdeki getirisi bir çizgi olarak, grubunun endeksi ikinci bir çizgi olarak. **Çizgiler** (İçerik → Performans), **Tek tek pozisyonlar** olarak ayarlanabilir: portföyün çizgisi yerine her pozisyon için bir çizgi, payının yukarıda taşıdığı renkte, açıklamada her pozisyonun getirisiyle. Her biri portföyle aynı şekilde ölçülür - zaman ağırlıklı, yani bir alış veya satış kâr değildir - ve dönem içinde alınan bir pozisyon alındığı yerde başlar.

![Bir portföyün bir yıllık performansı; beş pozisyonunun her biri için bir çizgi, her biri kendi renginde ve açıklamada getirisiyle](../../../assets/docs/market-ticker-card-portfolio-performance.jpg)

**Grafik gösterir**, **Para birimiyle kâr** olarak ayarlanabilir: grafik, ölçeği ve gösterge o zaman getiri yerine portföyün para biriminde ne kadar kazanıldığını gösterir - dönem içinde alınan veya satılanlar hariç değerdeki değişim. Endeks yalnızca getiriyle birlikte çizilir.

![Bir portföyün bir yıllık performansı para birimiyle kâr olarak, beş pozisyonunun her biri için bir çizgi ve bir tutarla](../../../assets/docs/market-ticker-card-portfolio-gain.jpg)

**İkinci değer**, göstergede her değerin arkasına diğerini parantez içinde ekler: getirinin arkasına kârı veya kârın arkasına getiriyi. İkisi aynı şekilde hareket etmek zorunda değildir: getiri zaman ağırlıklıdır, kâr ise o sırada portföyde ne kadar para olduğuna bağlıdır.

![Bir portföyün endeksinin yanındaki performansı, portföyün getirisinin arkasında parantez içinde para birimiyle kâr](../../../assets/docs/market-ticker-card-portfolio-second-figure.jpg)

Açıklamadaki bir öğeye tıklamak çizgisini kapatır, ikinci tıklama yeniden açar - portföy, endeks veya tek bir pozisyon. Ölçek kalan çizgileri izler. Seçim, sayfa açık kaldığı sürece geçerlidir.
