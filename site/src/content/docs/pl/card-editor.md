---
title: "Edytor wizualny"
description: "Panele i karty edytora oraz to, jak każda część karty dostaje własny wygląd."
---

To, co pokazuje karta i jak rysowany jest każdy jej element - kolor, czcionka, rozmiar, symbol, tło - ustawia się w edytorze wizualnym, bez YAML i bez card-mod. To ten sam edytor, który mają karty [Annuals](https://github.com/somansch/annuals) i [TomTom](https://github.com/somansch/tomtom). Edytor zapisuje tylko to, co różni się od wartości domyślnych, więc karta skonfigurowana w całości w interfejsie pozostaje krótka w YAML. Jest podzielony na dwa panele:

| Panel | Karta | Co zawiera |
|---|---|---|
| **Ustawienia** | **Ogólne** | Tytuł karty, format, grupy lub portfel, instrumenty, wpisy, kolejność, po kliknięciu i [powiązanie](../card/#powiązane-karty) z kartą Szczegóły, ukryj kwoty oraz to, które przyciski [edycji na żywo](../card/#edycja-na-żywo) ma karta. |
| | **Zawartość** | Co pokazuje wpis, wiersze i kolumny tabeli, co pokazują szczegóły i portfel, okresy i typ wykresu oraz wiadomości. |
| | **Animacja** | Automatyczna zmiana, efekt, czas trwania, sekundy na instrument, nieskończona pętla. |
| **Wygląd** | **Ogólne** | Odstęp od ramki, tytuł karty, tło karty i kafelków, kolory zysku i straty, symbole alertów cenowych oraz wygląd przycisków edycji na żywo. |
| | **Lista** / **Portfel** / **Alerty cenowe** / **Tabela** / **Porównanie** | Jak wygląda każda część wpisu - albo formatu. |
| | **Okno** / **Szczegóły** | Własne tło okna - kolor i krycie zamiast tych z motywu - oraz to, jak wygląda każda część szczegółów, łącznie z liniami wykresu. |

Edytor pokazuje tylko to, czego wybrany format może użyć. Każdy wiersz ma **„i”** ze zdaniem o tym, co robi, i tam też podane jest źródło logo: *Logos by [Elbstream](https://elbstream.com)*.

Edytor na [stronie startowej](../../#playground) tej witryny jest tym samym edytorem.

## Dostosowanie do siebie

Każdy fragment tekstu na karcie - nazwy, ceny, zmiany, dane, nagłówki, osie - ma własny kolor, rozmiar, pogrubienie, kursywę, wersaliki, podkreślenie i odstęp liter. Linie wykresu, siatka i słupki wolumenu, wskaźniki, separatory, ramka pozycji, symbole alertów, przyciski i tła mają własne kolory, style i rozmiary. Pole pozostawione puste zachowuje własny wygląd karty, który podąża za twoim motywem, jasnym lub ciemnym. Gdy motyw rysuje własną ramkę wewnątrz swoich kart, zawartość karty kończy się przed nią; **Odstęp od ramki** ustawia ten odstęp ręcznie.

![Ten sam dashboard z własnymi kolorami, czcionkami, symbolami i tłami na każdej karcie](../../../assets/docs/market-ticker-card-customizing.jpg)
