---
title: "Käufe und Verkäufe"
description: "Käufe und Verkäufe eintragen, wie sie gezählt werden, und was eine Position zeigt."
---

Trage ein, was du hältst, wenn du [einen Wert hinzufügst](../instruments/), oder später über sein Menü: **Kauf hinzufügen**, **Verkauf hinzufügen**, **Kauf oder Verkauf ändern** und **Käufe und Verkäufe entfernen**.

Ein Kauf und ein Verkauf brauchen beide eine Stückzahl größer als null, einen Preis je Stück und, optional, Datum, Gebühren und Steuern. **Danach noch einen hinzufügen** öffnet dasselbe Formular noch einmal, für mehrere auf einmal.

- **Ein Verkauf** lässt den Bestand beim bis dahin gezahlten Durchschnittspreis, und was er über diesem Durchschnitt eingebracht hat, ist der **realisierte Gewinn**. Ein Verkauf von mehr, als im Bestand ist, wird abgelehnt. Sein Datum ist heute, wenn du kein anderes einträgst.
- **Das Datum** bestimmt die Reihenfolge, in der Käufe und Verkäufe gezählt werden: Ein Verkauf nimmt nur von dem, was vor ihm gekauft wurde. Ein Kauf ohne Datum zählt zuerst.
- **Ein Kauf in einer Watchlist** verschiebt den Wert in ein Depot – eines, das du hast, oder ein neues, das an Ort und Stelle angelegt wird, das erste oder ein weiteres. Seine Sensoren bleiben dieselben.
- **Alles zu verkaufen** fragt, wie es weitergeht: den Wert im Depot behalten, ihn in eine Watchlist verschieben oder ihn entfernen. Seine Käufe und Verkäufe gehen in jedem Fall mit ihm, und damit auch, was er eingebracht hat.
- **Eine Änderung** lässt den Eintrag, was er war – ein Kauf bleibt ein Kauf, ein Verkauf ein Verkauf. Eine Änderung, nach der ein Verkauf mehr herausnehmen würde, als an seinem Tag im Bestand war, wird abgelehnt, ebenso das Entfernen eines Kaufs, auf den sich ein späterer Verkauf stützt. Auf der [Karte](../card-details/) öffnet ein Klick auf einen Kauf oder Verkauf in den Details direkt sein Formular.

## Was eine Position zeigt

Ein Wert in einem Depot, von dem etwas im Bestand ist, bekommt einen Sensor **Positionswert** und einen Sensor **Gewinn**, in der Währung des Werts – siehe [Entitäten](../entities/). Das Depot zählt seine Positionen in der Basiswährung zusammen ([Währungen und Wertentwicklung](../currencies/)).

Auf der Karte zeigen die Details die Position mit ihren Käufen und Verkäufen einzeln:

![Meine Position für Apple: 10 Stück, ihr Wert und der Gewinn, eine Zeile mit dem Durchschnittspreis, der Änderung über eine Woche, dem Realisierten und den Gebühren, und darunter ein Verkauf und zwei Käufe mit Tag, Stückzahl, Kurs und Betrag](../../../assets/docs/market-ticker-card-purchase-sale-detail.jpg)
