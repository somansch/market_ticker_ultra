---
title: "Kart"
description: "Kartı ekleme, ne göstereceğini seçme, tıklamanın ne yaptığı, boyutu, bağlantılı kartlar ve canlı düzenleme."
---

Market Ticker Ultra kendi kartını birlikte getirir (`custom:market-ticker-ultra-card`). Kurulacak ayrı bir ön yüz paketi yoktur: entegrasyonla birlikte gelir ve kendini kaydeder, **Ayarlar → Kontrol panelleri → Kaynaklar** altındaki kayıt da buna dahildir. Entegrasyonun bir güncellemesinden sonra, Home Assistant yeniden başladığında açık olan her kontrol paneli yeni kartı kendiliğinden alır - tarayıcıyı yeniden yüklemek gerekmez.

Kartı olağan yoldan ekleyin - kart seçicide "Market Ticker Ultra" arayın - ya da **varlığa göre**: bir enstrümanın sensörünü seçmek, kartı onun ayrıntıları, kompakt bir satır veya fiyat alarmları olarak önerir; toplamlardan birini seçmek kayan şeridi, portföyü veya tüm fiyat alarmlarını önerir.

Kartı, düzenleyicisiyle birlikte bu sitenin [başlangıç sayfasında](../../#playground) deneyebilirsiniz.

## Ne gösterir

Kartın sekiz [biçimi](../card-formats/) vardır: Kayan şerit, Kompakt satır, Karusel, Ayrıntılar, Portföy, Tablo, Fiyat alarmları ve Karşılaştırma.

Bir kartın hangi enstrümanları göstereceği **Gruplar** ile - biri, birkaçı veya tümü - ya da **Enstrümanlar** altında tek tek, kendi sıranızla seçilir. **Sıralama** onları listelendiği gibi, ada göre veya bugünkü değişime göre sıralar; bir tablo ada göre sıralı başlar, diğer tüm biçimler listelendiği gibi.

## Tıklayınca

Bir enstrümana tıklamak [ayrıntılarını bir açılır pencerede](../card-details/) açar. **Tıklayınca** ile bunun yerine enstrümanın TradingView'daki sayfası açılabilir, enstrüman yanındaki bir Ayrıntılar kartında gösterilebilir ([Bağlantılı kartlar](#bağlantılı-kartlar)) ya da **Gezinme** ile seçtiğiniz bir kontrol paneline veya görünüme gidilebilir.

## Kart boyutu

Bir **bölümler** görünümünde kart, **Düzen** sekmesinde kendisine verilen genişliği ve yüksekliği alır. Bir öğenin gösterdikleri - logo, sembol, ad, fiyat, değişim, eğri - **Bir öğenin gösterdikleri** altında açılıp kapatılır (Ayarlar → İçerik); böylece dar bir kart ad yerine sembolü gösterebilir ya da eğriyi bırakabilir ve yine de iyi okunur:

![Yan yana farklı genişlikte kartlar: logolu ve logosuz, adlı ve adsız, eğrili ve eğrisiz satırlar, dar bir kayan şerit ve farklı boyutlarda karuseller](/market_ticker_ultra/docs/market-ticker-card-mixed-sizing.gif)

## Bağlantılı kartlar

Solda bir liste, sağda tıklananın ayrıntıları: tıklanacak öğeleri olan herhangi bir biçimdeki kart - tablo, kayan şerit, kompakt satır, karusel, portföy, fiyat alarmları - açılır pencereyi açmak yerine enstrümanını Ayrıntılar biçimindeki bir karta verebilir.

1. Listenin kartında **Tıklayınca** ayarını **Ayrıntılar kartında göster** yapın ve ona bir **Bağlantı** verin: `watchlist` gibi, seçtiğiniz bir ad.
2. Ayrıntılar kartında **Bağlantı** altına aynı adı girin.

![Solda bir izleme listesinin tablosu, sağda bir Ayrıntılar kartı: bir satıra her tıklama onu işaretler ve o enstrümanın grafiğini, temel verilerini ve haberlerini Ayrıntılar kartında gösterir](/market_ticker_ultra/docs/market-ticker-card-link-cards.gif)

Gösterilen enstrüman listede işaretlenir ve Ayrıntılar kartında oklarla ya da listesiyle ilerlendiğinde işaret de onu izler. Farklı adlı kartlar farklı çiftlerdir: Ayrıntılar kartıyla bir izleme listesi ve altında, başka bir Ayrıntılar kartıyla bir portföy, her biri kendi adı altında. Birkaç Ayrıntılar kartı aynı adı taşıyabilir, birkaç liste de öyle.

Ayrıntılar kartı, kendi enstrümanları arasında olan bir enstrümanı gösterir - ona listeyle aynı **Gruplar** veya **Enstrümanlar** seçimini verin. Seçilen, sayfa açık kaldığı sürece geçerlidir; yeniden yüklemeden sonra Ayrıntılar kartı, düzenleyicisinde ayarlanan enstrümanla başlar.

## Canlı düzenleme

Yöneticiler için kart üç düğme taşır: enstrüman eklemek için bir **+**, birini değiştirmek için bir **kalem** - alışlardan alarmlara tüm [menüsü](../instruments/#enstrümanı-değiştirme) - ve bir kez sorduktan sonra birini kaldırmak için bir **çöp kutusu**. İşaretçi bir enstrümanın üzerindeyken görünürler ve ayrıntılarda sağ üstte dururlar. Her biri kapatılabilir ve kendi simgesi, rengi ve boyutu vardır.

![Apple'ın kompakt satırı: kalemi enstrümanın menüsünü açar, bir tıklama ayrıntılar penceresini açar, grafiğin üzerindeki işaretçi o günün değerlerini gösterir ve gözler göstergeleri grafikten gizler](/market_ticker_ultra/docs/market-ticker-card-actions.gif)
