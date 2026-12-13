---
title: "Tabela"
description: "Format Tabela: kolumny, punkty wyjścia, sortowanie i wyszukiwanie oraz portfele jako wiersze."
---

Tabela wymienia instrumenty karty jako wiersze i pokazuje wybrane przez ciebie kolumny. Gdy jest szersza niż jej karta, przesuwa się ją na boki.

![Trzy karty z tabelą, każda z polem wyszukiwania i przyciskiem odświeżania: Klasyczna na całą szerokość dashboardu z dziesięcioma kolumnami, a pod nią Portfel i Kompaktowa obok siebie, każda z pięcioma kolumnami, z wierszem sumy pod pozycjami](../../../assets/docs/market-ticker-card-table.jpg)

## Kolumny

Każda kolumna ma **wartość**, opcjonalnie drugą, mniejszą wartość pod nią jako **podtytuł**, oraz **nagłówek** - nazwę wartości, dopóki nie wpiszesz innego. Kolumny dodaje się, usuwa i przesuwa w edytorze. Co może pokazywać kolumna:

| | Wartości |
|---|---|
| **Instrument** | Nazwa z logo, sama nazwa, symbol, giełda, symbol i giełda |
| **Jego cena** | Cena, poprzednie zamknięcie, maksimum i minimum dnia, minimum i maksimum z 52 tygodni, wolumen, godzina ceny |
| **Jak się zmieniał** | Zmiana dnia jako kwota i w procentach, zmiana z ostatnich pięciu dni sesyjnych jako kwota i w procentach oraz **trend**: strzałka pokazująca, jak cena zmieniła się przy ostatniej aktualizacji |
| **Krzywe** | Mała krzywa dnia, ostatnich pięciu dni sesyjnych i ostatniego miesiąca |
| **Symbole** | Symbol alertu cenowego - kliknięcie ustawia alerty - oraz symbol nowych nagłówków, który je otwiera |
| **Co posiadasz** | Ilość, średnia cena, obie razem, wartość, udział, dzisiejszy zysk jako kwota i w procentach oraz zysk od zakupu jako kwota i w procentach |

To, co posiadasz, jest dostępne tam, gdzie karta pokazuje portfel. Każda wartość rysowana w kolorze zysku lub straty może być pokazana **jako plakietka**, osobno dla każdej kolumny; kolumna plakietek jest wyśrodkowana.

## Punkty wyjścia

**Kompaktowa** to lista obserwowanych w pięciu kolumnach, **Portfel** to portfel w pięciu, i obie mieszczą się na karcie o szerokości około 500 pikseli bez przesuwania na boki. **Klasyczna** ma dziesięć kolumn, dla karty na całą szerokość dashboardu. **Automatycznie** wybiera Portfel tam, gdzie karta pokazuje tylko portfele, a w pozostałych przypadkach Kompaktową. Zmień kolumnę, a kolumny są odtąd własnymi kolumnami karty.

## W tabeli

Kliknięcie nagłówka sortuje według tej kolumny - malejąco, przy drugim kliknięciu rosnąco, a przy trzecim wraca własna kolejność karty. **Pole wyszukiwania** obok nagłówka nazwy filtruje wiersze według nazwy lub symbolu podczas pisania. **Przycisk odświeżania** w prawym górnym rogu ponownie pobiera ceny i pokazuje, jak dawno je pobrano. Gdy w karcie jest portfel, ostatni wiersz pokazuje **sumę**: wartość, dzisiejszą zmianę i zysk w walucie bazowej. Każdy z tych elementów ma własny przełącznik.

## Portfele jako wiersze

Gdy **Wiersze** są ustawione na **Portfele**, tabela ma jeden wiersz na portfel, a pod nimi sumę wszystkich: nazwa, liczba pozycji, wartość, udział w sumie, dzisiejszy zysk i zysk od zakupów - jako kwoty i w procentach - oraz małe krzywe jego [wyników](../currencies/#wyniki) w ciągu dnia, z ostatnich pięciu dni sesyjnych i z ostatniego miesiąca. Te kolumny wybiera się na osobnej liście. Kliknięcie portfela pokazuje jego instrumenty w tej samej tabeli, ze strzałką powrotu w wierszu tytułu.

## Wygląd

W **Wygląd → Tabela** każda część tabeli ma własny wygląd: przycisk odświeżania z jego symbolem i tłem, nagłówki kolumn, linie oddzielające - kolor, styl, grubość albo brak -, logo, wartości, podtytuły, plakietki, strzałki trendu i wiersz sumy.
