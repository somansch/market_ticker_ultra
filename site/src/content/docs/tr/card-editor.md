---
title: "Görsel düzenleyici"
description: "Düzenleyicinin panelleri ve sekmeleri ve kartın her parçasının kendi görünümünü nasıl aldığı."
---

Kartın ne gösterdiği ve her öğesinin nasıl çizildiği - renk, yazı tipi, boyut, simge, arka plan - görsel düzenleyicide ayarlanır, YAML ve card-mod gerekmez. Bu, [Annuals](https://github.com/somansch/annuals) ve [TomTom](https://github.com/somansch/tomtom) kartlarındaki düzenleyicidir. Düzenleyici yalnızca varsayılandan farklı olanı yazar; böylece tamamen arayüzde yapılandırılan bir kart YAML'de kısa kalır. İki panele ayrılır:

| Panel | Sekme | Ne içerir |
|---|---|---|
| **Ayarlar** | **Genel** | Kart başlığı, biçim, gruplar veya portföy, enstrümanlar, öğeler, sıralama, tıklayınca ve bir Ayrıntılar kartına [bağlantı](../card/#bağlantılı-kartlar), tutarları gizle ve kartın hangi [canlı düzenleme](../card/#canlı-düzenleme) düğmelerine sahip olduğu. |
| | **İçerik** | Bir öğenin gösterdikleri, tablonun satırları ve sütunları, ayrıntıların ve portföyün gösterdikleri, grafiğin dönemleri ve türü ve haberler. |
| | **Animasyon** | Otomatik geçiş, efekt, süre, enstrüman başına saniye, sonsuz döngü. |
| **Düzen** | **Genel** | Çerçeveye uzaklık, kart başlığı, kartın ve kutucukların arka planı, kâr ve zarar renkleri, fiyat alarmı simgeleri ve canlı düzenleme düğmelerinin görünümleri. |
| | **Liste** / **Portföy** / **Fiyat alarmları** / **Tablo** / **Karşılaştırma** | Bir öğenin - ya da biçimin - her parçasının nasıl göründüğü. |
| | **Açılır pencere** / **Ayrıntılar** | Açılır pencerenin kendi arka planı - temanınkilerin yerine bir renk ve bir opaklık - ve grafiğin çizgileri dahil, ayrıntıların her parçasının nasıl göründüğü. |

Düzenleyici yalnızca seçilen biçimin kullanabildiklerini gösterir. Her satır, ne yaptığına dair bir cümle içeren bir **"i"** taşır ve logoların kaynağı orada belirtilir: *Logos by [Elbstream](https://elbstream.com)*.

Bu sitenin [başlangıç sayfasındaki](../../#playground) düzenleyici de aynısıdır.

## Kendinize göre uyarlama

Karttaki her metin parçasının - adlar, fiyatlar, değişimler, veriler, başlıklar, eksenler - kendi rengi, boyutu, kalın, italik, büyük harf, altı çizili ve harf aralığı ayarı vardır. Grafiğin çizgilerinin, ızgarasının ve hacim çubuklarının, göstergelerin, ayırıcıların, pozisyon kutusunun, alarm simgelerinin, düğmelerin ve arka planların kendi renkleri, stilleri ve boyutları vardır. Boş bırakılan bir alan, kartın açık ya da koyu temanızı izleyen kendi görünümünü korur. Bir temanın kartlarının içine kendi çerçevesini çizdiği yerde kartın içeriği ondan önce biter; **Çerçeveye uzaklık** bu uzaklığı elle belirler.

![Her kartında kendi renkleri, yazı tipleri, simgeleri ve arka planlarıyla aynı kontrol paneli](../../../assets/docs/market-ticker-card-customizing.jpg)
