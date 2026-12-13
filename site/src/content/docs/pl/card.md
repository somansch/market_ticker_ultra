---
title: "Karta"
description: "Dodawanie karty, wybór tego, co pokazuje, co robi kliknięcie, jej rozmiar, powiązane karty i edycja na żywo."
---

Market Ticker Ultra zawiera własną kartę (`custom:market-ticker-ultra-card`). Nie trzeba instalować osobnego pakietu frontendu: karta jest dostarczana z integracją i rejestruje się sama, łącznie z wpisem w **Ustawienia → Panele → Zasoby**. Po aktualizacji integracji każdy otwarty dashboard sam przejmuje nową kartę, gdy Home Assistant uruchomi się ponownie - bez przeładowywania przeglądarki.

Dodaj ją w zwykły sposób - wyszukaj „Market Ticker Ultra” w wyborze kart - albo **według encji**: po wybraniu sensora instrumentu karta jest proponowana jako jego szczegóły, jako wiersz kompaktowy lub jako jego alerty cenowe; po wybraniu jednej z sum proponowany jest pasek, portfel lub wszystkie alerty cenowe.

Kartę razem z jej edytorem możesz wypróbować na [stronie startowej](../../#playground) tej witryny.

## Co pokazuje

Karta ma osiem [formatów](../card-formats/): Pasek, Wiersz kompaktowy, Karuzela, Szczegóły, Portfel, Tabela, Alerty cenowe i Porównanie.

Które instrumenty pokazuje karta, wybiera się przez **Grupy** - jedną, kilka lub wszystkie - albo pojedynczo w **Instrumenty**, we własnej kolejności. **Kolejność** sortuje je jak na liście, według nazwy lub według dzisiejszej zmiany; tabela zaczyna posortowana według nazwy, każdy inny format jak na liście.

## Po kliknięciu

Kliknięcie instrumentu otwiera jego [szczegóły w oknie](../card-details/). **Po kliknięciu** może zamiast tego otwierać stronę instrumentu w TradingView, pokazywać go w karcie Szczegóły obok ([Powiązane karty](#powiązane-karty)) albo wybrać **Przejdź** do wybranego przez ciebie dashboardu lub widoku.

## Rozmiar karty

W widoku **sekcji** karta przyjmuje szerokość i wysokość ustawione na jej karcie **Układ**. To, co pokazuje wpis - logo, symbol, nazwa, cena, zmiana, krzywa - przełącza się w **Co pokazuje wpis** (Ustawienia → Zawartość), więc wąska karta może zrezygnować z nazwy na rzecz symbolu albo z krzywej i nadal być czytelna:

![Karty o różnych szerokościach obok siebie: wiersze z logo, nazwą lub krzywą i bez nich, wąski pasek oraz karuzele różnych rozmiarów](/market_ticker_ultra/docs/market-ticker-card-mixed-sizing.gif)

## Powiązane karty

Lista po lewej, szczegóły tego, co kliknięto, po prawej: karta w dowolnym formacie z wpisami do kliknięcia - tabela, pasek, wiersz kompaktowy, karuzela, portfel, alerty cenowe - może przekazać swój instrument karcie w formacie Szczegóły, zamiast otwierać okno.

1. W karcie listy ustaw **Po kliknięciu** na **Pokaż w karcie Szczegóły** i nadaj jej **Powiązanie**: dowolną nazwę, na przykład `watchlist`.
2. W karcie Szczegóły wpisz tę samą nazwę w **Powiązanie**.

![Tabela listy obserwowanych po lewej i karta Szczegóły po prawej: każde kliknięcie wiersza zaznacza go i pokazuje wykres, kluczowe dane i wiadomości tego instrumentu w karcie Szczegóły](/market_ticker_ultra/docs/market-ticker-card-link-cards.gif)

Pokazywany instrument jest zaznaczony na liście, a zaznaczenie podąża, gdy w karcie Szczegóły przechodzi się dalej strzałkami lub przez jej listę. Karty o różnych nazwach to różne pary: lista obserwowanych ze swoją kartą Szczegóły, a pod nią portfel z kolejną, każda pod własną nazwą. Kilka kart Szczegóły może mieć tę samą nazwę, podobnie jak kilka list.

Karta Szczegóły pokazuje instrument, który należy do jej własnych - nadaj jej te same **Grupy** lub **Instrumenty** co liście. Wybór obowiązuje tak długo, jak otwarta jest strona; po przeładowaniu karta Szczegóły zaczyna od instrumentu ustawionego w jej edytorze.

## Edycja na żywo

Dla administratorów karta ma trzy przyciski: **+** do dodania instrumentu, **ołówek** do zmiany instrumentu - całe jego [menu](../instruments/#zmiana-instrumentu), od zakupów po alerty - oraz **kosz** do usunięcia instrumentu po jednorazowym potwierdzeniu. Pojawiają się, gdy kursor jest nad instrumentem, a w szczegółach znajdują się w prawym górnym rogu. Każdy można wyłączyć i każdy ma własny symbol, kolor i rozmiar.

![Wiersz kompaktowy Apple: ołówek otwiera menu instrumentu, kliknięcie otwiera okno szczegółów, kursor nad wykresem pokazuje wartości z danego dnia, a ikony oka ukrywają wskaźniki na wykresie](/market_ticker_ultra/docs/market-ticker-card-actions.gif)
