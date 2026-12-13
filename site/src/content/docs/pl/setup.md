---
title: "Konfiguracja"
description: "Pierwsza konfiguracja ze wspólnymi ustawieniami oraz grupy: portfele i listy obserwowanych."
---

## Pierwsza konfiguracja

Gdy po raz pierwszy przejdziesz do **Ustawienia → Urządzenia oraz usługi → Dodaj integrację → „Market Ticker Ultra”**, integracja pyta o ustawienia wspólne dla wszystkich grup:

| Ustawienie | Co robi |
|---|---|
| **Interwał aktualizacji** | Jak często pobierane są notowania, gdy rynek jest otwarty - co 5 minut, jeśli nie ustawisz inaczej, od 1 do 120. Gdy wszystkie rynki są zamknięte, pobierane są najwyżej co 30 minut. |
| **Waluta bazowa** | Waluta, w której sumowane są wszystkie pozycje, jako trzyliterowy kod - USD, EUR, CHF. |
| **Logo** | Każdy instrument z jego logo na karcie. Po wyłączeniu karta pokazuje inicjały - oraz twoje [własne logo](../instruments/#własne-logo-kolor-i-link-do-tradingview). |
| **Źródła** | Skąd mogą pochodzić notowania - zobacz [Źródła danych](../data-sources/). Potrzebne jest co najmniej jedno. |

Tak powstaje wpis **„⚙ Ustawienia”**, razem z pierwszym portfelem i pierwszą listą obserwowanych. Wszystko to można później zmienić w [Ustawieniach](../settings/).

## Grupy: portfele i listy obserwowanych

Każdy instrument należy do grupy, a grupa jest jednego z dwóch rodzajów:

- **Portfel** sumuje to, co posiadasz. Jego instrumenty dostają sensory pozycji, a portfel dostaje własną wartość i własny zysk.
- **Lista obserwowanych** służy tylko do obserwacji. Zakupy wpisane dla instrumentu na liście obserwowanych są przy nim zachowywane, ale nie wliczają się do żadnej sumy.

Kolejną grupę dodajesz przez **Dodaj grupę** na stronie integracji - nazwa, rodzaj, a dla portfela **Indeks porównawczy**: indeks, obok którego karta pokazuje jego [wyniki](../currencies/#wyniki). Wybierz jeden z listy albo wpisz dowolny symbol z Yahoo Finance, na przykład `^GSPC` dla S&P 500 lub `^IXIC` dla Nasdaq Composite. **Konfiguruj** przy grupie zmienia później wszystkie trzy; zamiana portfela w listę obserwowanych znów odbiera mu jego sumy.

Dalej: [dodaj swoje instrumenty](../instruments/).
