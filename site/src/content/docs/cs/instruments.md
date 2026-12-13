---
title: "Instrumenty"
description: "Přidání instrumentu, jeho nabídka, jiná kotace nebo měna a vlastní logo, barva a odkaz na TradingView."
---

## Přidání instrumentu

Klikněte na **Přidat instrument** u skupiny, do které patří.

1. **Najít instrument** - hledejte podle názvu, symbolu nebo ISIN: *Apple*, *AAPL*, *US0378331005*, *S&P 500*, *EUR/USD*, *BTC*, *gold*. Dotaz jde najednou na každý zapnutý zdroj.
2. **Vyberte kotaci** - stejný instrument je často kotován na více burzách a zdrojích, v různých měnách. Každý řádek končí poslední cenou a jejím původem; datum za cenou znamená, že není z dneška. **Přepočítat na** vaši základní měnu zobrazí kotaci v jiné měně ve vaší - viz [Jiná kotace, jiná měna](#jiná-kotace-jiná-měna).
3. **Vaše pozice** - množství, nákupní cena za kus a volitelně datum, poplatky a daně. Nechte vše prázdné, chcete-li instrument jen sledovat.

## Změna instrumentu

Každý instrument má vlastní nabídku: **Nastavení → Zařízení a služby → Market Ticker Ultra**, tři tečky u instrumentu, **Přenastavit** - nebo tužka na [kartě](../card/#úpravy-na-kartě). Nadpis nabídky shrnuje, co držíte:

![Nabídka Apple: Přejmenovat, Změnit kotaci, Přesunout do jiné skupiny, Přidat nákup, Přidat prodej, Změnit nákup nebo prodej, Odebrat nákupy a prodeje, Cenové alarmy, Barva, Měna, Vlastní logo a Odkaz na TradingView, pod řádkem se zadanými nákupy, drženým množstvím, průměrnou cenou a tím, co bylo realizováno](../../../assets/docs/market-ticker-card-live-edit.jpg)

| Položka | Co dělá |
|---|---|
| ✏️ **Přejmenovat** | Název, jak se jmenuje jeho zařízení a jeho senzory. |
| 🏛️ **Změnit kotaci** | Jiná burza nebo zdroj pro stejný instrument - viz [níže](#jiná-kotace-jiná-měna). |
| 📂 **Přesunout do jiné skupiny** | Do jiného portfolia nebo watchlistu. Jeho senzory zůstanou stejné. |
| ➕ **Přidat nákup** | Další nákup - viz [Nákupy a prodeje](../positions/). |
| ➖ **Přidat prodej** | Prodej. Nabízí se, dokud něco držíte. |
| ✏️ **Změnit nákup nebo prodej** | Vyberte jeden z nich a opravte jeho množství, cenu, datum, poplatky nebo daně - nebo jej odeberte. |
| 🗑️ **Odebrat nákupy a prodeje** | Zaškrtněte, co se má odebrat. Po odebrání všech zůstane instrument, který se jen sleduje. |
| 🔔 **Cenové alarmy** | Dolní a horní limit - viz [Cenové alarmy](../price-alerts/). |
| 💱 **Měna** | Zobrazení v základní měně, nebo v té, ve které kotuje jeho burza - viz [níže](#jiná-kotace-jiná-měna). |
| 🎨 **Barva**, 🖼️ **Vlastní logo**, 📈 **Odkaz na TradingView** | Viz [níže](#vlastní-logo-barva-a-odkaz-na-tradingview). |

## Jiná kotace, jiná měna

Akcie je často kotována na více burzách a ne na každé se s ní hodně obchoduje: kotace s hrstkou cen za den dá graf z několika rovných tahů. K tomu slouží dvě položky nabídky.

- **Změnit kotaci** vyhledá instrument znovu - podle ISIN, je-li znám, jinak podle názvu - a nechá vás vybrat jinou burzu nebo zdroj ze stejného seznamu jako při přidávání. Jeho název, nákupy a prodeje, alarmy, barva, logo a senzory zůstávají; odkaz na TradingView se řídí novou kotací.
- **Měna** má jeden přepínač, **Přepočítat na** vaši základní měnu. Po zapnutí se instrument kotovaný v jiné měně zobrazuje ve vaší: jeho cena, předchozí závěr, denní a 52týdenní rozpětí, tržní kapitalizace a EPS podle referenčního kurzu Evropské centrální banky daného dne a každý bod jeho grafu podle kurzu svého dne. Stejný přepínač je pod seznamem kotací, takže kotaci v jiné měně lze vybrat a přepočítat v jednom kroku.

Co je dobré vědět o přepočítaném instrumentu:

- **Není to cena, za kterou se obchoduje** ve vaší měně. ECB stanovuje jeden kurz za pracovní den; mezi dvěma stanoveními se číslo pohybuje jen s akcií.
- Jeho **změna zahrnuje i změnu měny**: akcie, která získá 1 %, zatímco její měna 1 % ztratí, stojí na místě.
- Kurz pochází z referenčních kurzů eura ECB, takže jedna měna se na jinou přepočítává přes euro. Měnu, pro kterou ECB kurz nezveřejňuje, přepočítat nelze a dialog to oznámí.
- **Nákupy, prodeje a cenové alarmy se nepřepočítávají.** Jejich čísla od té chvíle platí jako měna, ve které se instrument zobrazuje - zadávejte je tak, jak je uvádí výpis vašeho brokera.
- Kde se měna instrumentu změní - přepínačem nebo kotací v jiné měně - **dlouhodobé statistiky** jeho senzorů ceny, hodnoty pozice a zisku se vymažou a začnou znovu: Home Assistant nepokračuje v řadě, jejíž jednotka se změnila.

## Vlastní logo, barva a odkaz na TradingView

- **Barva** - barva, kterou se instrument vykreslí tam, kde karta zobrazuje podíly portfolia: v prstenci, na pruhu podílů a na dlaždici. Vyberte jednu z barev Home Assistant, nebo zadejte hodnotu jako `#009999`. Je-li prázdné, barvu přidělí karta.
- **Vlastní logo** - váš vlastní obrázek, pro instrument bez loga nebo místo toho, které má: PNG, JPG, WebP, GIF nebo SVG, do 1 MB, nejlépe sedí čtvercový. Uloží se do vaší konfigurační složky, do `market_ticker_ultra/logos`, a zobrazí se i při vypnutých logech. Načíst jej může jen někdo přihlášený do Home Assistant: karta dostane adresu, kterou Home Assistant podepsal na jeden den, a včas dostane novou - takže dashboard, který zůstává otevřený celé týdny, o své obrázky nepřijde.
- **Odkaz na TradingView** - karta propojí detaily instrumentu s jeho stránkou na TradingView. Symbol pro to se odvozuje z toho, jak instrument nazývá zdroj; formulář ukazuje používaný symbol a přijme váš vlastní, jak jej píše TradingView - burza, dvojtečka, ticker, například `NASDAQ:AAPL`. Kde nelze nic odvodit, karta nezobrazí žádný odkaz, než aby vedl na špatnou stránku.
