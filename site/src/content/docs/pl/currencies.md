---
title: "Waluty i wyniki"
description: "Waluta bazowa, w której sumowane są pozycje, i sposób mierzenia wyników portfela."
---

## Waluta bazowa

Każda pozycja jest sumowana w walucie bazowej z [Ustawień](../settings/). Pozycja w innej walucie jest przeliczana po dziennym kursie referencyjnym Europejskiego Banku Centralnego; sensor wartości portfela podaje, z którego dnia kursów użył i których pozycji nie udało się przeliczyć. Własne sensory instrumentu zostają w jego własnej walucie - chyba że jest [pokazywany w walucie bazowej](../instruments/#inne-notowanie-inna-waluta).

Gdy zmieniasz walutę bazową, statystyki długoterminowe każdego sensora, który był w starej - sumy portfeli, metale spot, przeliczone instrumenty - są czyszczone i zaczynają się od nowa. Kilka minut po każdym uruchomieniu i każdej zmianie ustawień integracja sprawdza też, czy statystyki któregoś z jej sensorów nie są nadal w innej jednostce niż ta, którą zgłasza sensor, i je czyści: Home Assistant niczego do takiej serii nie zapisuje.

## Wyniki

[Format Portfel](../card-portfolio/) rysuje stopę zwrotu portfela w danym okresie - od jednego dnia do całego okresu - obok indeksu ustawionego dla jego grupy. Jest to **stopa zwrotu ważona czasem**: zakup lub sprzedaż w środku okresu nie liczy się jako zysk ani strata, więc linia porównuje, jak radziły sobie posiadane instrumenty, a nie ile pieniędzy wpłacono. Instrument bez serii cen jest pomijany i wymieniany pod wykresem.
