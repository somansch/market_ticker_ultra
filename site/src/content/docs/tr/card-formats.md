---
title: "Biçimler ve animasyonlar"
description: "Kartın sekiz biçimi, öğe olarak portföyler, animasyonlar, fiyat alarmları ve karşılaştırma."
---

| Biçim | Ne gösterir |
|---|---|
| **Kayan şerit** | Enstrümanların kayan bir bandı: logo, ad, fiyat ve değişim. |
| **Kompakt satır** | Her seferinde tek bir enstrüman, günün eğrisiyle; sonrakine ilerler. |
| **Karusel** | Sığdığı kadar yan yana kutucuk; ilerler. |
| **Ayrıntılar** | Tek bir enstrümanın [ayrıntıları](../card-details/) kartın kendisinde, diğerlerine geçmek için oklarla. |
| **Portföy** | Tek bir [portföy](../card-portfolio/): payları, endeksinin yanında performansı ve haberleri. |
| **Tablo** | Enstrümanlar - ya da bütün portföyler - seçtiğiniz sütunlarla bir [tablonun](../card-table/) satırları olarak. |
| **Fiyat alarmları** | Her enstrüman limitleriyle ve fiyatın bunların arasında nerede durduğuyla. |
| **Karşılaştırma** | Her enstrüman bir çizgi olarak: bir dönemdeki yüzde değişimi. |

## Öğe olarak portföyler

Kayan şeritte, kompakt satırda ve karuselde **Öğeler**, **Portföyler** olarak ayarlanabilir: portföy başına bir öğe; fiyatın yerinde temel para birimindeki değeri, bugünkü değişimi ve - biçimin eğri çizdiği yerde - gün içindeki performansının eğrisiyle. Bir portföye tıklamak ilk pozisyonunun ayrıntılarını açar ve açılır pencerenin okları o portföyün pozisyonları arasında ilerler.

## Animasyonlar

Kompakt satır ve karusel, seçtiğiniz bir efektle kendiliğinden ilerler: satır için **Kaydırma**, **Çapraz geçiş**, **Yukarı yuvarlanma**, **Çevirmeli pano** ve **Yakınlaşarak solma**; karusel için **Kaydırma**, **Sürekli kayma**, **Odak**, **Kademeli belirme** ve **Coverflow**. **Süre** geçişin ne kadar sürdüğünü, **Enstrüman başına saniye** her birinin ne kadar durduğunu belirler; **Sonsuz döngü** de sonuncudan hemen sonra ilkini getirir. İşaretçi kartın üzerindeyken ikisi de durur.

![Beş efektinin her biriyle ilerleyen kompakt satır](/market_ticker_ultra/docs/market-ticker-card-animations-compact.gif)

![Beş efektinin her biriyle ilerleyen karusel](/market_ticker_ultra/docs/market-ticker-card-animations-carousel.gif)

## Fiyat alarmları

Kartın her enstrümanı bir satırda: alarm simgesi, logosu ve adı, alt limit, fiyatın durduğu yerde bir işaret taşıyan bir bant ve üst limit. Simgenin üç görünümü vardır - alarm ayarlı değil, alarm ayarlı ve alarm tetiklendi - ve ulaşılan bir limit alarmın rengini alır. Alarmı olmayan enstrümanlar da listelenir; böylece buradan simgeye tek tıklamayla bir alarm ayarlanır (yalnızca yöneticiler).

Alarmların nasıl çalıştığı ve kime haber verildiği [Fiyat alarmları](../price-alerts/) sayfasındadır.

## Karşılaştırma

Kartın her enstrümanı bir çizgi olarak: fiyatının dönemin başından bu yana yüzde olarak nasıl değiştiği - hepsi sıfırdan başlar; böylece çok farklı fiyatlardaki enstrümanlar birbirine karşı okunabilir. Kart bir izleme listesini de, bir portföyü de ya da **Enstrümanlar** altındaki kendi seçiminizi de alır; elde tutulanın bir rolü yoktur ve her fiyat, enstrümanının kendi para biriminde sayılır.

![Dört otomobil üreticisinin bir yıllık karşılaştırması: her biri için bir çizgi, üstlerinde dönemler ve her birinin değişimini içeren açıklama - bir öğeye tıklama çizgisini gizler](/market_ticker_ultra/docs/market-ticker-card-comparison.gif)

Grafiğin üstünde dönemler ve her enstrümanın dönemdeki değişimini içeren açıklama durur. Açıklamadaki bir öğeye tıklamak çizgisini kapatır, ikinci tıklama yeniden açar ve ölçek kalan çizgileri izler - çok sayıda enstrümandan birkaçını okumanın yolu. Her enstrüman, varsa kendi [renginde](../instruments/#özel-logo-renk-ve-tradingview-bağlantısı) çizilir. Başlık, sunulan dönemler ve kartın başladığı dönem İçerik → Performans altında ayarlanır.
