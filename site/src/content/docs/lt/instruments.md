---
title: "Priemonės"
description: "Priemonės pridėjimas, jos meniu, kitas kotiravimas ar valiuta ir savas logotipas, spalva bei TradingView nuoroda."
---

## Priemonės pridėjimas

Spustelėkite **Pridėti priemonę** ties grupe, kuriai ji priklauso.

1. **Rasti priemonę** - ieškokite pagal pavadinimą, simbolį arba ISIN: *Apple*, *AAPL*, *US0378331005*, *S&P 500*, *EUR/USD*, *BTC*, *gold*. Vienu metu klausiami visi įjungti šaltiniai.
2. **Pasirinkite kotiravimą** - ta pati priemonė dažnai kotiruojama keliose biržose ir šaltiniuose, skirtingomis valiutomis. Kiekviena eilutė baigiasi paskutine ten esančia kaina ir jos šaltiniu; data po kainos reiškia, kad ji ne šiandienos. **Perskaičiuoti į** jūsų bazinę valiutą rodo kotiravimą kita valiuta jūsiške - žr. [Kitas kotiravimas, kita valiuta](#kitas-kotiravimas-kita-valiuta).
3. **Jūsų pozicija** - kiekis, pirkimo kaina už vienetą ir, jei norite, data, komisiniai ir mokesčiai. Palikite viską tuščią, kad priemonę tik stebėtumėte.

## Priemonės keitimas

Kiekviena priemonė turi savo meniu: **Nustatymai → Prietaisai ir paslaugos → Market Ticker Ultra**, trys taškai ties priemone, **Perkonfigūruoti** - arba pieštukas [kortelėje](../card/#tiesioginis-redagavimas). Meniu antraštėje apibendrinama, kas turima:

![Apple meniu: Pervadinti, Keisti kotiravimą, Perkelti į kitą grupę, Pridėti pirkimą, Pridėti pardavimą, Keisti pirkimą arba pardavimą, Pašalinti pirkimus ir pardavimus, Kainos įspėjimai, Spalva, Valiuta, Savas logotipas ir TradingView nuoroda, po eilute su įvestais pirkimais, turimu kiekiu, vidutine kaina ir tuo, kas realizuota](../../../assets/docs/market-ticker-card-live-edit.jpg)

| Įrašas | Ką jis daro |
|---|---|
| ✏️ **Pervadinti** | Pavadinimas, kuriuo vadinamas jos įrenginys ir jutikliai. |
| 🏛️ **Keisti kotiravimą** | Kita birža ar šaltinis tai pačiai priemonei - žr. [žemiau](#kitas-kotiravimas-kita-valiuta). |
| 📂 **Perkelti į kitą grupę** | Į kitą portfelį arba stebimų sąrašą. Jos jutikliai lieka tie patys. |
| ➕ **Pridėti pirkimą** | Dar vienas pirkimas - žr. [Pirkimai ir pardavimai](../positions/). |
| ➖ **Pridėti pardavimą** | Pardavimas. Siūloma, kol kas nors turima. |
| ✏️ **Keisti pirkimą arba pardavimą** | Pasirinkite vieną iš jų ir pataisykite jo kiekį, kainą, datą, komisinius ar mokesčius - arba pašalinkite jį. |
| 🗑️ **Pašalinti pirkimus ir pardavimus** | Pažymėkite, ką pašalinti. Pašalinus visus lieka tik stebima priemonė. |
| 🔔 **Kainos įspėjimai** | Apatinė ir viršutinė riba - žr. [Kainos įspėjimai](../price-alerts/). |
| 💱 **Valiuta** | Rodoma bazine valiuta arba ta, kuria kotiruoja jos birža - žr. [žemiau](#kitas-kotiravimas-kita-valiuta). |
| 🎨 **Spalva**, 🖼️ **Savas logotipas**, 📈 **TradingView nuoroda** | Žr. [žemiau](#savas-logotipas-spalva-ir-tradingview-nuoroda). |

## Kitas kotiravimas, kita valiuta

Akcija dažnai kotiruojama keliose biržose, ir ne kiekvienoje iš jų ja daug prekiaujama: kotiravimas su keliomis kainomis per dieną duoda grafiką iš kelių tiesių brūkšnių. Tam skirti du meniu įrašai.

- **Keisti kotiravimą** ieško priemonės dar kartą - pagal ISIN, kur jis žinomas, kitu atveju pagal pavadinimą - ir leidžia pasirinkti kitą biržą ar šaltinį iš to paties sąrašo, kaip ir ją pridedant. Jos pavadinimas, pirkimai ir pardavimai, įspėjimai, spalva, logotipas ir jutikliai lieka; TradingView nuoroda seka naują kotiravimą.
- **Valiuta** turi vieną jungiklį, **Perskaičiuoti į** jūsų bazinę valiutą. Įjungus, kita valiuta kotiruojama priemonė rodoma jūsiške: jos kaina, ankstesnis uždarymas, dienos ir 52 savaičių diapazonas, kapitalizacija ir EPS - pagal tos dienos Europos Centrinio Banko orientacinį kursą, o kiekvienas jos grafiko taškas - pagal savo dienos kursą. Tas pats jungiklis yra po kotiravimų sąrašu, todėl kotiravimą kita valiuta galima pasirinkti ir perskaičiuoti vienu žingsniu.

Ką verta žinoti apie perskaičiuotą priemonę:

- Tai **nėra kaina, kuria ja prekiaujama** jūsų valiuta. ECB nustato vieną kursą per darbo dieną; tarp dviejų nustatymų skaičius juda tik kartu su akcija.
- Jos **pokytis apima ir valiutos pokytį**: akcija, kuri pabrangsta 1 %, kai jos valiuta praranda 1 %, stovi vietoje.
- Kursas imamas iš ECB euro orientacinių kursų, todėl viena valiuta į kitą perskaičiuojama per eurą. Valiutos, kurios kurso ECB neskelbia, perskaičiuoti negalima, ir dialogas tai pasako.
- **Pirkimai, pardavimai ir kainos įspėjimai neperskaičiuojami.** Jų skaičiai nuo tada laikomi ta valiuta, kuria rodoma priemonė - įveskite juos taip, kaip jie nurodyti jūsų brokerio išraše.
- Kai priemonės valiuta pasikeičia - dėl jungiklio arba dėl kotiravimo kita valiuta - jos kainos, pozicijos vertės ir pelno jutiklių **ilgalaikė statistika** išvaloma ir pradedama iš naujo: Home Assistant netęsia sekos, kurios vienetas pasikeitė.

## Savas logotipas, spalva ir TradingView nuoroda

- **Spalva** - spalva, kuria priemonė piešiama ten, kur kortelė rodo portfelio dalis: žiede, dalių juostoje ir plytelėje. Pasirinkite vieną iš Home Assistant spalvų arba įveskite reikšmę, pvz., `#009999`. Tuščia - kortelė parenka spalvą pati.
- **Savas logotipas** - jūsų paveikslėlis priemonei, neturinčiai logotipo, arba vietoj esamo: PNG, JPG, WebP, GIF ar SVG, iki 1 MB, geriausiai tinka kvadratinis. Jis saugomas jūsų konfigūracijos aplanke, kataloge `market_ticker_ultra/logos`, ir rodomas net išjungus logotipus. Jį gauti gali tik prisijungęs prie Home Assistant asmuo: kortelei duodamas adresas, kurį Home Assistant pasirašė vienai dienai, ir ji laiku gauna naują - todėl savaites atidarytas prietaisų skydelis išlaiko savo paveikslėlius.
- **TradingView nuoroda** - kortelė susieja priemonės išsamią informaciją su jos puslapiu TradingView. Simbolis tam nustatomas pagal tai, kaip priemonę vadina šaltinis; formoje rodomas naudojamas simbolis ir priimamas jūsų pačių, taip, kaip jį rašo TradingView - birža, dvitaškis, tikeris, pvz., `NASDAQ:AAPL`. Kur nieko nustatyti nepavyksta, kortelė nerodo jokios nuorodos, užuot rodžiusi nuorodą į klaidingą puslapį.
