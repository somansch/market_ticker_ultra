---
title: "Formaty i animacje"
description: "Osiem formatów karty, portfele jako wpisy, animacje, alerty cenowe i porównanie."
---

| Format | Co pokazuje |
|---|---|
| **Pasek** | Przewijany pasek instrumentów: logo, nazwa, cena i zmiana. |
| **Wiersz kompaktowy** | Jeden instrument naraz, z krzywą dnia, przechodzący do następnego. |
| **Karuzela** | Kafelki obok siebie, tyle, ile się mieści, przechodzące dalej. |
| **Szczegóły** | [Szczegóły](../card-details/) jednego instrumentu na samej karcie, ze strzałkami do przechodzenia przez pozostałe. |
| **Portfel** | Jeden [portfel](../card-portfolio/): jego udziały, jego wyniki obok jego indeksu i jego wiadomości. |
| **Tabela** | Instrumenty - albo całe portfele - jako wiersze [tabeli](../card-table/), z wybranymi przez ciebie kolumnami. |
| **Alerty cenowe** | Każdy instrument z jego limitami i miejscem, w którym cena znajduje się między nimi. |
| **Porównanie** | Każdy instrument jako linia: jego zmiana w procentach w danym okresie. |

## Portfele jako wpisy

Na pasku, w wierszu kompaktowym i w karuzeli **Wpisy** można ustawić na **Portfele**: jeden wpis na portfel, z jego wartością w walucie bazowej w miejscu ceny, dzisiejszą zmianą i - tam, gdzie format ją rysuje - krzywą jego wyników w ciągu dnia. Kliknięcie portfela otwiera szczegóły jego pierwszej pozycji, a strzałki okna prowadzą potem przez pozycje tego portfela.

## Animacje

Wiersz kompaktowy i karuzela same przechodzą dalej, z wybranym przez ciebie efektem: **Przesunięcie**, **Przenikanie**, **Przewijanie w górę**, **Tablica klapkowa** i **Zbliżenie z zanikaniem** dla wiersza, **Przesunięcie**, **Płynny przesuw**, **Fokus**, **Stopniowe pojawianie** i **Coverflow** dla karuzeli. **Czas trwania** ustawia, ile trwa przejście, **Sekundy na instrument** - jak długo każdy jest widoczny, a **Nieskończona pętla** stawia pierwszy od razu po ostatnim. Oba wstrzymują się, gdy kursor jest nad kartą.

![Wiersz kompaktowy przechodzący dalej z każdym ze swoich pięciu efektów](/market_ticker_ultra/docs/market-ticker-card-animations-compact.gif)

![Karuzela przechodząca dalej z każdym ze swoich pięciu efektów](/market_ticker_ultra/docs/market-ticker-card-animations-carousel.gif)

## Alerty cenowe

Każdy instrument karty w jednym wierszu: symbol alertu, jego logo i nazwa, dolny limit, ścieżka ze znacznikiem w miejscu, w którym jest cena, i górny limit. Symbol ma trzy wyglądy - brak alertu, alert ustawiony i alert wyzwolony - a osiągnięty limit przyjmuje kolor alertu. Instrumenty bez alertu też są wymienione, więc alert ustawia się stąd jednym kliknięciem symbolu (tylko administratorzy).

Jak działają alerty i kto jest powiadamiany, opisuje strona [Alerty cenowe](../price-alerts/).

## Porównanie

Każdy instrument karty jako linia: jak zmieniła się jego cena od początku okresu, w procentach - wszystkie zaczynają od zera, więc instrumenty o bardzo różnych cenach można odczytywać względem siebie. Karta przyjmuje zarówno listę obserwowanych, jak i portfel albo twój własny wybór w **Instrumenty**; to, co posiadasz, nie gra roli, a każda cena liczy się we własnej walucie swojego instrumentu.

![Porównanie czterech producentów samochodów w ciągu roku: linia dla każdego, nad nimi okresy i legenda ze zmianą każdego z nich - kliknięcie wpisu ukrywa jego linię](/market_ticker_ultra/docs/market-ticker-card-comparison.gif)

Nad wykresem znajdują się okresy i legenda ze zmianą każdego instrumentu w danym okresie. Kliknięcie wpisu legendy wyłącza jego linię, drugie włącza ją ponownie, a skala podąża za liniami, które zostały - to sposób na odczytanie kilku spośród wielu. Każdy instrument jest rysowany we własnym [kolorze](../instruments/#własne-logo-kolor-i-link-do-tradingview), jeśli go ma. Nagłówek, dostępne okresy i ten, od którego karta zaczyna, ustawia się w Zawartość → Wyniki.
