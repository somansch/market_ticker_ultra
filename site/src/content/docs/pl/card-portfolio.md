---
title: "Portfel"
description: "Format Portfel: udziały jako pierścień, pasek lub kafelki oraz wyniki obok indeksu."
---

Format Portfel pokazuje jeden portfel - jego sumę w walucie bazowej, udział i wartość każdej pozycji, jego [wyniki](../currencies/#wyniki) obok jego indeksu i jego [wiadomości](../news/). **Wizualizacja** decyduje o tym, jak rysowane są udziały:

- **Pierścień** - udział każdej pozycji w jej [kolorze](../instruments/#własne-logo-kolor-i-link-do-tradingview), suma w środku.
- **Pasek udziałów** - te same udziały jako jeden pasek.
- **Kafelki** - każda pozycja jako kafelek o wielkości jej udziału, w jej kolorze, z jej wartością.
- **Brak** - tylko lista. Gdy włączony jest **Przycisk przełączania**, przycisk na karcie przełącza ją między widokami **Alokacja** (udział i wartość) a **Zysk** (w procentach i jako kwota, z paskiem).

Kliknięcie części pierścienia, paska lub kafelka otwiera szczegóły tej pozycji.

![Format Portfel na cztery sposoby: pierścień, pasek udziałów, kafelki oraz lista bez wizualizacji, raz z alokacją i raz z zyskami](../../../assets/docs/market-ticker-card-portfolio.jpg)

## Wyniki

Pod udziałami znajdują się **wyniki**: stopa zwrotu portfela w wybranym okresie jako linia, a indeks jego grupy jako druga. **Linie** (Zawartość → Wyniki) można ustawić na **Pojedyncze pozycje**: linia dla każdej pozycji w miejscu linii portfela, w kolorze, który jej udział ma powyżej, ze stopą zwrotu każdej pozycji w legendzie. Każda jest mierzona tak jak portfel - z ważeniem czasem, więc zakup lub sprzedaż nie jest zyskiem - a pozycja kupiona w trakcie okresu zaczyna się tam, gdzie została kupiona.

![Wyniki portfela w ciągu roku z linią dla każdej z jego pięciu pozycji, każda we własnym kolorze i ze swoją stopą zwrotu w legendzie](../../../assets/docs/market-ticker-card-portfolio-performance.jpg)

**Wykres pokazuje** można ustawić na **Zysk w walucie**: wykres, jego skala i legenda podają wtedy zamiast stopy zwrotu to, ile zyskano w walucie portfela – zmianę wartości bez tego, co w danym okresie kupiono lub sprzedano. Indeks jest rysowany tylko przy stopie zwrotu.

![Wyniki portfela w ciągu roku jako zysk w walucie, z linią i kwotą dla każdej z jego pięciu pozycji](../../../assets/docs/market-ticker-card-portfolio-gain.jpg)

**Druga wartość** dodaje w legendzie za każdą wartością tę drugą w nawiasie: zysk za stopą zwrotu albo stopę zwrotu za zyskiem. Obie nie muszą zmieniać się tak samo: stopa zwrotu jest ważona czasem, a zysk zależy od tego, ile pieniędzy było wtedy w portfelu.

![Wyniki portfela obok jego indeksu, z zyskiem w walucie w nawiasie za stopą zwrotu portfela](../../../assets/docs/market-ticker-card-portfolio-second-figure.jpg)

Kliknięcie wpisu legendy wyłącza jego linię, drugie włącza ją ponownie - portfel, indeks lub pojedynczą pozycję. Skala podąża za liniami, które zostały. Wybór obowiązuje tak długo, jak otwarta jest strona.
