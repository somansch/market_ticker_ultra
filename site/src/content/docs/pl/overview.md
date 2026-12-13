---
title: "Przegląd"
description: "Co robi Market Ticker Ultra dla Home Assistant, dla kogo jest i szybki start."
---

Większość sposobów na sprowadzenie cen akcji do Home Assistant zaczyna się od konta w jakimś serwisie i klucza API do wklejenia, dziennego limitu zapytań, którego trzeba pilnować, i jednego sensora na symbol, z którego dopiero trzeba zrobić coś wartego oglądania. Market Ticker Ultra pyta zamiast tego publiczne źródła - Yahoo Finance, Börse Frankfurt, Europejski Bank Centralny, Kraken i gold-api.com - i ma własną kartę dashboardu, więc portfel wisi na ścianie po kilku minutach.

![Jeden dashboard ze wszystkimi formatami karty: przewijany pasek u góry, wiersz kompaktowy, karuzela kafelków, portfel z pierścieniem, wynikami na tle S&P 500 i wiadomościami, alerty cenowe oraz szczegóły Apple ze świecami, wskaźnikami, kluczowymi danymi i pozycją z jej zakupami i sprzedażami](/market_ticker_ultra/docs/market-ticker-card-overview.gif)

Typowe powody, żeby z niej korzystać:

- **Rynki na pierwszy rzut oka** - przewijany pasek, wiersz kompaktowy, karuzela kafelków, [tabela](card-table/) z wybranymi przez ciebie kolumnami albo pełne szczegóły jednego instrumentu, z [animacjami](card-formats/#animacje) przy przechodzeniu od jednego instrumentu do następnego.
- **Obserwowanie instrumentów każdego rodzaju** - akcje, fundusze, ETF-y, indeksy, kontrakty terminowe, pary walutowe, kryptowaluty i metale szlachetne, wyszukiwane po nazwie, symbolu lub ISIN ([Instrumenty](instruments/)).
- **Kontrola nad tym, co posiadasz** - wpisz swoje zakupy i sprzedaże, a każda pozycja dostanie wartość i zysk jako sensory, razem z tym, co zrealizowały sprzedaże i ile zapłacono opłat i podatków ([Zakupy i sprzedaże](positions/)).
- **Kilka portfeli i list obserwowanych** - pogrupuj instrumenty tak, jak robią to twoi brokerzy; każdy portfel jest sumowany w jednej walucie bazowej i porównywany z wybranym przez ciebie indeksem, na przykład S&P 500 ([Konfiguracja](setup/)).
- **Wszystkie portfele w jednym widoku** - tabela lub pasek z jednym wierszem na portfel: jego wartość, co zrobił z nim dzień i ile zyskał, a jedno kliknięcie dalej jego pozycje ([Tabela](card-table/)).
- **Wiadomość, gdy cena zostanie osiągnięta** - [alerty cenowe](price-alerts/) jako sensory binarne, ogłaszane przez telefon, komunikator, usługę pocztową albo odczytywane na głośniku Sonos, z tekstami, które piszesz samodzielnie.
- **Wiadomości o tym, co posiadasz** - najnowsze nagłówki dla każdego instrumentu i dla całego portfela, a te, których jeszcze nie widziałeś, są policzone i oznaczone ([Wiadomości](news/)).
- **Termin kolejnych wyników kwartalnych** - data publikacji wyników w szczegółach, oznaczona tam, gdzie jest tylko szacunkowa.
- **Lista obok szczegółów** - kliknięcie w tabeli, na pasku, w portfelu lub w alertach cenowych pokazuje instrument w karcie Szczegóły obok; każda lista ma własną ([Szczegóły i okno](card-details/)).
- **Porównanie tego, co obserwujesz** - każdy instrument listy obserwowanych lub portfela jako linia jego zmiany w danym okresie, każdą wyłącza się i włącza w legendzie ([Formaty](card-formats/)).
- **Wszystko z poziomu karty** - dodawaj, zmieniaj i usuwaj instrumenty, wpisz zakup albo ustaw alert bez opuszczania dashboardu ([Karta](card/)).
- **Karta dostosowana do siebie bez YAML** - każdy kolor, czcionkę, symbol i tło ustawia się w interfejsie, bez YAML i bez card-mod ([Edytor wizualny](card-editor/)).

**Uwaga o architekturze:** portfel lub lista obserwowanych to wpis konfiguracji, a każdy instrument w nim to podwpis tego wpisu - ten sam wzorzec, którego Home Assistant używa we własnych integracjach z elementami podrzędnymi. Każdy instrument jest osobnym urządzeniem z własnymi sensorami; znajdziesz go przez wyszukiwanie w **Ustawienia → Urządzenia oraz usługi** i edytujesz tam z jego własnego menu.

## Szybki start

1. **Zainstaluj** przez [Marketplace (HACS)](installation/#marketplace-hacs) albo [ręcznie](installation/#ręcznie).
2. **Ustawienia → Urządzenia oraz usługi → Dodaj integrację → „Market Ticker Ultra”** - to konfiguruje wspólne ustawienia: interwał aktualizacji, walutę bazową, logo i źródła ([Konfiguracja](setup/)). Razem z nimi powstają pierwszy portfel i pierwsza lista obserwowanych.
3. Na stronie integracji kliknij **Dodaj instrument** przy portfelu lub liście obserwowanych, wyszukaj go, wybierz notowanie i wpisz, co posiadasz - albo nic, aby tylko go obserwować ([Instrumenty](instruments/)).
4. Dodaj [kartę dashboardu](card/) - wyszukaj „Market Ticker Ultra” w wyborze kart albo wybierz jedną z encji integracji i weź jedną z zaproponowanych dla niej kart.
5. Chcesz dostać wiadomość, gdy cena zostanie osiągnięta? Ustaw [alert cenowy](price-alerts/) dla instrumentu i wybierz odbiorców w [ustawieniach](settings/).

To cała konfiguracja. Pozostałe strony opisują poszczególne funkcje i opcje dokładniej.
