---
title: "Inštrumenty"
description: "Pridanie inštrumentu, jeho menu, iné kótovanie alebo mena a vlastné logo, farba a odkaz na TradingView."
---

## Pridanie inštrumentu

Kliknite na **Pridať inštrument** pri skupine, do ktorej patrí.

1. **Nájsť inštrument** - hľadajte podľa názvu, symbolu alebo ISIN: *Apple*, *AAPL*, *US0378331005*, *S&P 500*, *EUR/USD*, *BTC*, *zlato*. Naraz sa prehľadajú všetky zapnuté zdroje.
2. **Vyberte kótovanie** - ten istý inštrument je často kótovaný na viacerých burzách a vo viacerých zdrojoch, v rôznych menách. Každý riadok končí poslednou cenou a jej zdrojom; dátum za cenou znamená, že nie je z dneška. **Prepočítať na** vašu základnú menu zobrazí kótovanie v inej mene vo vašej - pozri [Iné kótovanie, iná mena](#iné-kótovanie-iná-mena).
3. **Vaša pozícia** - množstvo, nákupná cena za kus a voliteľne dátum, poplatky a dane. Nechajte všetko prázdne, ak chcete inštrument iba sledovať.

## Zmena inštrumentu

Každý inštrument má vlastné menu: **Nastavenia → Zariadenia a služby → Market Ticker Ultra**, tri bodky pri inštrumente, **Rekonfigurácia** - alebo ceruzka na [karte](../card/#úpravy-naživo). Nadpis menu zhŕňa, čo sa drží:

![Menu pre Apple: Premenovať, Zmeniť kótovanie, Presunúť do inej skupiny, Pridať nákup, Pridať predaj, Zmeniť nákup alebo predaj, Odstrániť nákupy a predaje, Cenové upozornenia, Farba, Mena, Vlastné logo a Odkaz na TradingView, pod riadkom so zadanými nákupmi, množstvom v držbe, priemernou cenou a tým, čo bolo realizované](../../../assets/docs/market-ticker-card-live-edit.jpg)

| Položka | Čo robí |
|---|---|
| ✏️ **Premenovať** | Názov, ktorým sa volajú jeho zariadenie a senzory. |
| 🏛️ **Zmeniť kótovanie** | Iná burza alebo zdroj pre ten istý inštrument - pozri [nižšie](#iné-kótovanie-iná-mena). |
| 📂 **Presunúť do inej skupiny** | Do iného portfólia alebo zoznamu sledovaných. Jeho senzory zostanú rovnaké. |
| ➕ **Pridať nákup** | Ďalší nákup - pozri [Nákupy a predaje](../positions/). |
| ➖ **Pridať predaj** | Predaj. Ponúka sa, kým sa niečo drží. |
| ✏️ **Zmeniť nákup alebo predaj** | Vyberte jeden z nich a opravte jeho množstvo, cenu, dátum, poplatky alebo dane - alebo ho odstráňte. |
| 🗑️ **Odstrániť nákupy a predaje** | Označte, čo sa má odstrániť. Ak odstránite všetko, zostane inštrument, ktorý sa iba sleduje. |
| 🔔 **Cenové upozornenia** | Dolný a horný limit - pozri [Cenové upozornenia](../price-alerts/). |
| 💱 **Mena** | Zobrazenie v základnej mene alebo v tej, v ktorej ho kótuje jeho burza - pozri [nižšie](#iné-kótovanie-iná-mena). |
| 🎨 **Farba**, 🖼️ **Vlastné logo**, 📈 **Odkaz na TradingView** | Pozri [nižšie](#vlastné-logo-farba-a-odkaz-na-tradingview). |

## Iné kótovanie, iná mena

Akcia je často kótovaná na viacerých burzách a nie na každej sa s ňou veľa obchoduje: kótovanie s niekoľkými cenami za deň dá graf z pár rovných čiar. Na to slúžia dve položky menu.

- **Zmeniť kótovanie** vyhľadá inštrument znova - podľa ISIN, ak je známy, inak podľa názvu - a umožní vám vybrať inú burzu alebo zdroj z toho istého zoznamu ako pri pridávaní. Jeho názov, nákupy a predaje, upozornenia, farba, logo a senzory zostávajú; odkaz na TradingView sa riadi novým kótovaním.
- **Mena** má jeden prepínač, **Prepočítať na** vašu základnú menu. Po zapnutí sa inštrument kótovaný v inej mene zobrazuje vo vašej: jeho cena, predchádzajúci záver, denné a 52-týždňové rozpätie, trhová kapitalizácia a EPS podľa referenčného kurzu Európskej centrálnej banky daného dňa a každý bod jeho grafu podľa kurzu svojho dňa. Ten istý prepínač je pod zoznamom kótovaní, takže kótovanie v inej mene možno vybrať a prepočítať v jednom kroku.

Čo treba vedieť o prepočítanom inštrumente:

- **Nie je to cena, za ktorú sa obchoduje** vo vašej mene. ECB určuje jeden kurz na pracovný deň; medzi dvoma určeniami sa údaj hýbe iba s akciou.
- Jeho **zmena zahŕňa aj zmenu meny**: akcia, ktorá získa 1 %, kým jej mena stratí 1 %, stojí na mieste.
- Kurz pochádza z referenčných kurzov eura ECB, takže jedna mena sa na inú prepočítava cez euro. Menu, pre ktorú ECB nezverejňuje kurz, nemožno prepočítať a dialóg to oznámi.
- **Nákupy, predaje a cenové upozornenia sa neprepočítavajú.** Ich čísla odvtedy platia v mene, v ktorej sa inštrument zobrazuje - zadávajte ich tak, ako ich má výpis vášho brokera.
- Keď sa mena inštrumentu zmení - prepínačom alebo kótovaním v inej mene - **dlhodobé štatistiky** jeho senzorov ceny, hodnoty pozície a zisku sa vymažú a začnú odznova: Home Assistant nepokračuje v rade, ktorého jednotka sa zmenila.

## Vlastné logo, farba a odkaz na TradingView

- **Farba** - farba, ktorou sa inštrument kreslí tam, kde karta zobrazuje podiely portfólia: v prstenci, na pruhu podielov a na dlaždici. Vyberte jednu z farieb Home Assistant alebo zadajte hodnotu ako `#009999`. Ak je prázdne, karta farbu pridelí sama.
- **Vlastné logo** - vlastný obrázok, pre inštrument bez loga alebo namiesto toho, ktoré má: PNG, JPG, WebP, GIF alebo SVG, najviac 1 MB, najlepšie sa hodí štvorcový. Uloží sa do vášho konfiguračného priečinka pod `market_ticker_ultra/logos` a zobrazí sa aj pri vypnutých logách. Načítať ho môže iba niekto prihlásený do Home Assistant: karta dostane adresu, ktorú Home Assistant podpísal na jeden deň, a včas dostane novú - takže panel, ktorý zostane otvorený celé týždne, si svoje obrázky udrží.
- **Odkaz na TradingView** - karta prepojí detaily inštrumentu s jeho stránkou na TradingView. Symbol na to sa odvodí z toho, ako inštrument nazýva zdroj; formulár ukazuje používaný symbol a prijme váš vlastný v zápise TradingView - burza, dvojbodka, ticker, napríklad `NASDAQ:AAPL`. Ak sa nedá odvodiť nič, karta nezobrazí žiadny odkaz namiesto odkazu na nesprávnu stránku.
