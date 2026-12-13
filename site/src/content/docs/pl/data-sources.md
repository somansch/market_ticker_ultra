---
title: "Źródła danych"
description: "Które źródło co notuje i co się dzieje, gdy któreś jest wyłączone lub nie odpowiada."
---

| Źródło | O co jest pytane |
|---|---|
| **Yahoo Finance** | Akcje, fundusze, indeksy, kontrakty terminowe, waluty i kryptowaluty - oraz wykresy, kluczowe dane, wiadomości i daty publikacji wyników. |
| **Börse Frankfurt** | Notowania Xetra i Frankfurt, wyszukiwane po ISIN. |
| **Kursy referencyjne EBC** | Pary walutowe, raz dziennie. |
| **Kraken** | Kryptowaluty. |
| **gold-api.com** | Ceny spot złota, srebra, platyny, palladu i miedzi. |

Żadne z nich nie wymaga konta ani klucza. Kilka uwag o tym, jak są używane:

- **Wyłączone źródło nie jest odpytywane.** Wyszukiwanie nic w nim nie znajdzie, a dodany z niego instrument jest notowany przez inne źródło, które ma ten sam instrument - albo zachowuje ostatnie notowanie.
- **Źródło, które nie odpowiada,** jest zastępowane w ten sam sposób, dopóki to trwa: każdy instrument zachowuje ostatnie notowanie, z czasem, z którego pochodzi. Po trzech nieudanych odpytaniach z rzędu naprawa w **Ustawienia → Problemy** podaje, które to źródło i dlaczego. Nic nie trzeba robić - naprawa znika wraz z następną odpowiedzią źródła.
- **Wykresy i kluczowe dane** pochodzą z własnego źródła instrumentu albo z tego, które je zastępuje. **Wiadomości i daty publikacji wyników** pochodzą z Yahoo Finance; dla notowania z innego źródła instrument jest tam wyszukiwany po ISIN.
- **Zamknięte rynki** nie są co kilka minut pytane o cenę, która nie może się zmienić: gdy wszystkie rynki są zamknięte, notowania są pobierane najwyżej co 30 minut.

Źródła włącza się i wyłącza w [Ustawieniach](../settings/) → 🌐 **Źródła danych**.
