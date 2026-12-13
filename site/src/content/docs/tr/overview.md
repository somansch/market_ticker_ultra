---
title: "Genel bakış"
description: "Home Assistant için Market Ticker Ultra'nın ne yaptığı, kimler için olduğu ve hızlı başlangıç."
---

Hisse fiyatlarını Home Assistant'a getirmenin çoğu yolu bir yerde açılan bir hesapla ve yapıştırılacak bir API anahtarıyla, aşılmaması gereken günlük bir istek sınırıyla ve sembol başına, hâlâ bakmaya değer bir şeye dönüştürülmesi gereken bir sensörle başlar. Market Ticker Ultra bunun yerine herkese açık kaynaklara sorar - Yahoo Finance, Börse Frankfurt, Avrupa Merkez Bankası, Kraken ve gold-api.com - ve kendi kontrol paneli kartını getirir; böylece bir portföy birkaç dakikada duvarda olur.

![Kartın her biçimini içeren bir kontrol paneli: en üstte bir kayan şerit, bir kompakt satır, bir kutucuk karuseli, halkasıyla bir portföy, S&P 500'e karşı performansı ve haberleri, fiyat alarmları ve Apple'ın mum grafik, göstergeler, temel veriler ve alış ve satışlarıyla pozisyonu içeren ayrıntıları](/market_ticker_ultra/docs/market-ticker-card-overview.gif)

Kullanmak için tipik nedenler:

- **Piyasaları bir bakışta görün** - bir kayan şerit, bir kompakt satır, bir kutucuk karuseli, seçtiğiniz sütunlarla bir [tablo](card-table/) ya da tek bir enstrümanın tüm ayrıntıları; bir enstrümandan diğerine geçmek için [animasyonlarla](card-formats/#animasyonlar).
- **Her tür enstrümanı izleyin** - hisse senetleri, fonlar, ETF'ler, endeksler, vadeli işlemler, döviz çiftleri, kripto paralar ve değerli metaller; ada, sembole veya ISIN'e göre bulunur ([Enstrümanlar](instruments/)).
- **Elinizde ne olduğunu takip edin** - alışlarınızı ve satışlarınızı girin; her pozisyon değerini ve kârını sensör olarak alır, satışların gerçekleştirdiği kâr ile ödenen ücret ve vergilerle birlikte ([Alış ve satışlar](positions/)).
- **Birden çok portföy ve izleme listesi** - enstrümanlarınızı aracı kurumlarınızın yaptığı gibi gruplayın; her portföy tek bir temel para biriminde toplanır ve S&P 500 gibi seçtiğiniz bir endeksle karşılaştırılır ([Kurulum ayarları](setup/)).
- **Tüm portföyleriniz tek görünümde** - portföy başına bir satır içeren bir tablo veya kayan şerit: değeri, günün ona ne yaptığı ve ne kazandığı; pozisyonları bir tık uzakta ([Tablo](card-table/)).
- **Bir fiyata ulaşıldığında haberiniz olsun** - ikili sensör olarak [fiyat alarmları](price-alerts/); telefonunuz, bir mesajlaşma hizmeti, bir e-posta hizmeti üzerinden bildirilir ya da bir Sonos hoparlörde sesli okunur, metinlerini kendiniz yazarsınız.
- **Elinizdekilerle ilgili haberleri okuyun** - her enstrüman ve bütün bir portföy için en yeni başlıklar; henüz görmedikleriniz sayılır ve işaretlenir ([Haberler](news/)).
- **Bir sonraki çeyrek sonuçlarının ne zaman açıklanacağını bilin** - ayrıntılarda bilanço tarihi, yalnızca tahmin olduğu yerde işaretlenir.
- **Ayrıntılarının yanında bir liste** - bir tabloda, bir kayan şeritte, bir portföyde veya fiyat alarmlarında tıklama, enstrümanı yanındaki bir Ayrıntılar kartında gösterir; her listenin kendi kartı olur ([Ayrıntılar ve açılır pencere](card-details/)).
- **İzlediklerinizi karşılaştırın** - bir izleme listesinin veya portföyün her enstrümanı, bir dönemdeki değişiminin çizgisi olarak; her biri açıklamadan kapatılıp açılır ([Biçimler](card-formats/)).
- **Her şey karttan** - kontrol panelinden ayrılmadan enstrüman ekleyin, değiştirin ve kaldırın, bir alış girin veya bir alarm ayarlayın ([Kart](card/)).
- **Kartı YAML olmadan kendinize göre uyarlayın** - her renk, yazı tipi, simge ve arka plan arayüzde ayarlanır, YAML ve card-mod gerekmez ([Görsel düzenleyici](card-editor/)).

**Mimari notu:** bir portföy veya izleme listesi bir yapılandırma girdisidir ve içindeki her enstrüman o girdinin bir alt girdisidir - Home Assistant'ın alt öğeleri olan kendi entegrasyonlarında kullandığı kalıbın aynısı. Her enstrüman, kendi sensörleriyle kendi cihazıdır; **Ayarlar → Cihazlar ve hizmetler** sayfasındaki aramayla bulunur ve orada kendi menüsünden düzenlenir.

## Hızlı başlangıç

1. [Marketplace (HACS)](installation/#marketplace-hacs) üzerinden veya [elle](installation/#elle) **kurun**.
2. **Ayarlar → Cihazlar ve hizmetler → Entegrasyon ekle → "Market Ticker Ultra"** - bu, ortak ayarları kurar: güncelleme aralığı, temel para birimi, logolar ve kaynaklar ([Kurulum ayarları](setup/)). Bununla birlikte ilk portföy ve ilk izleme listesi oluşturulur.
3. Entegrasyonun sayfasında bir portföyde veya izleme listesinde **Enstrüman ekle**'ye tıklayın, onu arayın, kotasyonu seçin ve elinizde ne olduğunu girin - ya da yalnızca izlemek için hiçbir şey girmeyin ([Enstrümanlar](instruments/)).
4. [Kontrol paneli kartını](card/) ekleyin - kart seçicide "Market Ticker Ultra" arayın ya da entegrasyonun varlıklarından birini seçip onun için önerilen kartlardan birini alın.
5. Bir fiyata ulaşıldığında haberiniz olsun mu? Enstrümanda bir [fiyat alarmı](price-alerts/) ayarlayın ve alıcıları [ayarlarda](settings/) seçin.

Kurulumun tamamı budur. Diğer sayfalar tek tek özellikleri ve seçenekleri daha ayrıntılı ele alır.
