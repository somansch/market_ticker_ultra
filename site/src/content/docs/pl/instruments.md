---
title: "Instrumenty"
description: "Dodawanie instrumentu, jego menu, inne notowanie lub waluta oraz własne logo, kolor i link do TradingView."
---

## Dodawanie instrumentu

Kliknij **Dodaj instrument** przy grupie, do której ma należeć.

1. **Znajdź instrument** - szukaj po nazwie, symbolu lub ISIN: *Apple*, *AAPL*, *US0378331005*, *S&P 500*, *EUR/USD*, *BTC*, *złoto*. Każde włączone źródło jest odpytywane jednocześnie.
2. **Wybierz notowanie** - ten sam instrument jest często notowany na kilku giełdach i w kilku źródłach, w różnych walutach. Każdy wiersz kończy się ostatnią ceną i jej źródłem; data przy cenie oznacza, że nie jest z dzisiaj. **Przelicz na** twoją walutę bazową pokazuje notowanie w innej walucie w twojej - zobacz [Inne notowanie, inna waluta](#inne-notowanie-inna-waluta).
3. **Twoja pozycja** - ilość, cena zakupu za jednostkę oraz, opcjonalnie, data, opłaty i podatki. Zostaw wszystko puste, aby tylko obserwować instrument.

## Zmiana instrumentu

Każdy instrument ma własne menu: **Ustawienia → Urządzenia oraz usługi → Market Ticker Ultra**, trzy kropki przy instrumencie, **Rekonfiguracja** - albo ołówek na [karcie](../card/#edycja-na-żywo). Nagłówek menu podsumowuje, co posiadasz:

![Menu Apple: Zmień nazwę, Zmień notowanie, Przenieś do innej grupy, Dodaj zakup, Dodaj sprzedaż, Zmień zakup lub sprzedaż, Usuń zakupy i sprzedaże, Alerty cenowe, Kolor, Waluta, Własne logo i Link do TradingView, pod wierszem z wprowadzonymi zakupami, posiadaną ilością, średnią ceną i tym, co zrealizowano](../../../assets/docs/market-ticker-card-live-edit.jpg)

| Pozycja menu | Co robi |
|---|---|
| ✏️ **Zmień nazwę** | Nazwa, którą noszą jego urządzenie i sensory. |
| 🏛️ **Zmień notowanie** | Inna giełda lub inne źródło dla tego samego instrumentu - zobacz [poniżej](#inne-notowanie-inna-waluta). |
| 📂 **Przenieś do innej grupy** | Do innego portfela lub na inną listę obserwowanych. Jego sensory pozostają te same. |
| ➕ **Dodaj zakup** | Jeszcze jeden zakup - zobacz [Zakupy i sprzedaże](../positions/). |
| ➖ **Dodaj sprzedaż** | Sprzedaż. Dostępna, gdy coś posiadasz. |
| ✏️ **Zmień zakup lub sprzedaż** | Wybierz jeden wpis i popraw jego ilość, cenę, datę, opłaty lub podatki - albo go usuń. |
| 🗑️ **Usuń zakupy i sprzedaże** | Zaznacz, co ma zostać usunięte. Usunięcie wszystkich pozostawia instrument tylko do obserwacji. |
| 🔔 **Alerty cenowe** | Dolny i górny limit - zobacz [Alerty cenowe](../price-alerts/). |
| 💱 **Waluta** | Pokazywany w walucie bazowej albo w tej, w której notuje go jego giełda - zobacz [poniżej](#inne-notowanie-inna-waluta). |
| 🎨 **Kolor**, 🖼️ **Własne logo**, 📈 **Link do TradingView** | Zobacz [poniżej](#własne-logo-kolor-i-link-do-tradingview). |

## Inne notowanie, inna waluta

Akcja jest często notowana na kilku giełdach i nie na każdej z nich handluje się nią dużo: notowanie z garstką cen dziennie daje wykres z kilku prostych kresek. Do tego służą dwie pozycje menu.

- **Zmień notowanie** wyszukuje instrument ponownie - po ISIN, jeśli jest znany, a w przeciwnym razie po nazwie - i pozwala wybrać inną giełdę lub inne źródło z tej samej listy co przy dodawaniu. Jego nazwa, zakupy i sprzedaże, alerty, kolor, logo i sensory zostają; link do TradingView podąża za nowym notowaniem.
- **Waluta** ma jeden przełącznik, **Przelicz na** twoją walutę bazową. Po włączeniu instrument notowany w innej walucie jest pokazywany w twojej: jego cena, poprzednie zamknięcie, zakres dnia i 52 tygodni, kapitalizacja i EPS po kursie referencyjnym Europejskiego Banku Centralnego z danego dnia, a każdy punkt wykresu po kursie swojego dnia. Ten sam przełącznik znajduje się pod listą notowań, więc notowanie w innej walucie można wybrać i przeliczyć w jednym kroku.

Co warto wiedzieć o przeliczonym instrumencie:

- To **nie jest cena, po której jest notowany** w twojej walucie. EBC ustala jeden kurs na dzień roboczy; między dwoma ustaleniami wartość zmienia się tylko razem z akcją.
- Jego **zmiana zawiera zmianę waluty**: akcja, która zyskuje 1 %, gdy jej waluta traci 1 %, stoi w miejscu.
- Kurs pochodzi z kursów referencyjnych euro EBC, więc jedna waluta jest przeliczana na drugą za pośrednictwem euro. Waluty, dla której EBC nie publikuje kursu, nie można przeliczyć, a okno dialogowe o tym informuje.
- **Zakupy, sprzedaże i alerty cenowe nie są przeliczane.** Ich kwoty liczą się odtąd w walucie, w której instrument jest pokazywany - wpisuj je tak, jak stoją w zestawieniu twojego brokera.
- Gdy waluta instrumentu się zmienia - przez przełącznik albo przez notowanie w innej walucie - **statystyki długoterminowe** jego sensorów ceny, wartości pozycji i zysku są czyszczone i zaczynają się od nowa: Home Assistant nie kontynuuje serii, której jednostka się zmieniła.

## Własne logo, kolor i link do TradingView

- **Kolor** - kolor, w którym instrument jest rysowany tam, gdzie karta pokazuje udziały w portfelu: w pierścieniu, na pasku udziałów i na kafelku. Wybierz jeden z kolorów Home Assistant albo wpisz wartość, na przykład `#009999`. Gdy pole jest puste, karta sama przydziela kolor.
- **Własne logo** - własny obraz, dla instrumentu bez logo lub zamiast istniejącego: PNG, JPG, WebP, GIF lub SVG, do 1 MB, najlepiej pasuje obraz kwadratowy. Jest przechowywany w twoim folderze konfiguracji, w `market_ticker_ultra/logos`, i pokazywany także przy wyłączonych logo. Pobrać go może tylko ktoś zalogowany w Home Assistant: karta dostaje adres, który Home Assistant podpisał na jeden dzień, i na czas otrzymuje nowy - więc dashboard, który jest otwarty tygodniami, zachowuje swoje obrazy.
- **Link do TradingView** - karta łączy szczegóły instrumentu z jego stroną w TradingView. Symbol do tego jest ustalany na podstawie tego, jak instrument nazywa źródło; formularz pokazuje używany symbol i przyjmuje twój własny, zapisany tak jak w TradingView - giełda, dwukropek, ticker, na przykład `NASDAQ:AAPL`. Gdy niczego nie da się ustalić, karta nie pokazuje żadnego linku, zamiast prowadzić na niewłaściwą stronę.
