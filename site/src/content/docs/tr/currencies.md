---
title: "Para birimleri ve performans"
description: "Pozisyonların toplandığı temel para birimi ve bir portföyün performansının nasıl ölçüldüğü."
---

## Temel para birimi

Her pozisyon, [Ayarlar](../settings/) altındaki temel para biriminde toplanır. Başka para birimindeki bir pozisyon Avrupa Merkez Bankası'nın günlük referans kuruyla çevrilir; portföyün değer sensörü hangi günün kurlarını kullandığını ve hangi pozisyonların çevrilemediğini söyler. Bir enstrümanın kendi sensörleri kendi para biriminde kalır - [temel para biriminde gösterilmediği](../instruments/#başka-bir-kotasyon-başka-bir-para-birimi) sürece.

Temel para birimini değiştirdiğinizde, eskisinde olan her sensörün - portföylerin toplamları, spot metaller, çevrilmiş enstrümanlar - uzun dönem istatistikleri silinir ve baştan başlar. Her başlangıçtan ve ayarlardaki her değişiklikten birkaç dakika sonra entegrasyon ayrıca, sensörlerinden birinin istatistiklerinin hâlâ sensörün bildirdiğinden başka bir birimde olup olmadığına bakar ve onları siler: Home Assistant böyle bir seriye hiçbir şey yazmaz.

## Performans

[Portföy biçimi](../card-portfolio/), portföyün bir dönemdeki getirisini - bir günden tüm döneme kadar - grubu için ayarlanan endeksin yanında çizer. Bu bir **zaman ağırlıklı getiridir**: dönemin ortasındaki bir alış veya satış kâr ya da zarar sayılmaz; böylece çizgi, ne kadar para yatırıldığını değil, eldekilerin nasıl performans gösterdiğini karşılaştırır. Fiyat serisi olmayan bir enstrüman hesaba katılmaz ve grafiğin altında adı verilir.
