---
title: "Zakupy i sprzedaże"
description: "Wpisywanie zakupów i sprzedaży, sposób ich liczenia i to, co pokazuje pozycja."
---

To, co posiadasz, wpisujesz przy [dodawaniu instrumentu](../instruments/) albo później z jego menu: **Dodaj zakup**, **Dodaj sprzedaż**, **Zmień zakup lub sprzedaż** oraz **Usuń zakupy i sprzedaże**.

Zakup i sprzedaż przyjmują ilość większą od zera, cenę za jednostkę oraz, opcjonalnie, datę, opłaty i podatki. **Potem dodaj kolejny** otwiera ten sam formularz ponownie, dla kilku wpisów naraz.

- **Sprzedaż** pozostawia pozycję po średniej cenie zapłaconej do tej pory, a to, co przyniosła ponad tę średnią, jest **zrealizowanym zyskiem**. Sprzedaż większej ilości, niż posiadasz, jest odrzucana. Jej datą jest dzisiaj, jeśli nie wpiszesz innej.
- **Data** decyduje o kolejności liczenia zakupów i sprzedaży: sprzedaż bierze tylko z tego, co kupiono przed nią. Zakup bez daty liczy się jako pierwszy.
- **Zakup na liście obserwowanych** przenosi instrument do portfela - już istniejącego albo nowego, tworzonego na miejscu, pierwszego lub kolejnego. Jego sensory pozostają te same.
- **Sprzedaż wszystkiego** pyta, co dalej: zostawić instrument w portfelu, przenieść go na listę obserwowanych czy go usunąć. Jego zakupy i sprzedaże idą z nim w każdym przypadku, a wraz z nimi to, co zarobił.
- **Zmiana wpisu** zachowuje to, czym był - zakup zostaje zakupem, sprzedaż sprzedażą. Zmiana, po której sprzedaż obejmowałaby więcej, niż w jej dniu było w pozycji, jest odrzucana, tak samo jak usunięcie zakupu, na którym opiera się późniejsza sprzedaż. Na [karcie](../card-details/) kliknięcie zakupu lub sprzedaży w szczegółach otwiera od razu jego formularz.

## Co pokazuje pozycja

Instrument w portfelu, którego coś posiadasz, dostaje sensor **wartości pozycji** i sensor **zysku**, w walucie instrumentu - zobacz [Encje](../entities/). Portfel sumuje swoje pozycje w walucie bazowej ([Waluty i wyniki](../currencies/)).

Na karcie szczegóły pokazują pozycję z jej zakupami i sprzedażami, jedna po drugiej:

![Moja pozycja dla Apple: 10 szt., ich wartość i zysk, wiersz ze średnią ceną, zmianą w ciągu tygodnia, tym, co zrealizowano, i opłatami, a pod nim sprzedaż i dwa zakupy z dniem, ilością, ceną i kwotą](../../../assets/docs/market-ticker-card-purchase-sale-detail.jpg)
