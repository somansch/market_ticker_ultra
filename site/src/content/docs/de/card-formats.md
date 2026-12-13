---
title: "Formate und Animationen"
description: "Die acht Formate der Karte, Depots als Einträge, die Animationen, die Kursalarme und der Vergleich."
---

| Format | Was es zeigt |
|---|---|
| **Laufband** | Ein durchlaufendes Band von Werten: Logo, Name, Kurs und Veränderung. |
| **Kompakte Zeile** | Ein Wert nach dem anderen, mit der Kurve des Tages, der dann dem nächsten Platz macht. |
| **Karussell** | Kacheln nebeneinander, so viele, wie hineinpassen, die weiterlaufen. |
| **Details** | Die [Details](../card-details/) eines Werts auf der Karte selbst, mit Pfeilen, die durch die anderen blättern. |
| **Depot** | Ein [Depot](../card-portfolio/): seine Anteile, seine Wertentwicklung neben seinem Index und seine Nachrichten. |
| **Tabelle** | Werte – oder ganze Depots – als Zeilen einer [Tabelle](../card-table/), mit den Spalten deiner Wahl. |
| **Kursalarme** | Jeder Wert mit seinen Grenzen, und wo der Kurs zwischen ihnen steht. |
| **Vergleich** | Jeder Wert als Linie: seine Änderung in Prozent über einen Zeitraum. |

## Depots als Einträge

Im Laufband, in der kompakten Zeile und im Karussell lässt sich **Einträge** auf **Depots** stellen: ein Eintrag je Depot, mit seinem Wert in der Basiswährung an der Stelle des Kurses, der heutigen Veränderung und – wo das Format eine zeichnet – der Kurve seiner Wertentwicklung über den Tag. Ein Klick auf ein Depot öffnet die Details seiner ersten Position, und die Pfeile des Pop-ups führen dann durch die Positionen dieses Depots.

## Animationen

Die kompakte Zeile und das Karussell laufen von selbst weiter, mit einem Effekt deiner Wahl: **Schieben**, **Überblenden**, **Von unten nachrücken**, **Fallblatt** und **Zoom-Überblendung** für die Zeile, **Schieben**, **Durchgleiten**, **Fokus**, **Gestaffelt einblenden** und **Coverflow** für das Karussell. **Dauer** legt fest, wie lange der Wechsel dauert, **Sekunden je Wert**, wie lange jeder stehen bleibt, und **Endlosschleife** lässt auf den letzten direkt wieder den ersten folgen. Beide pausieren, solange die Maus über der Karte steht.

![Die kompakte Zeile, die mit jedem ihrer fünf Effekte weiterläuft](/market_ticker_ultra/docs/market-ticker-card-animations-compact.gif)

![Das Karussell, das mit jedem seiner fünf Effekte weiterläuft](/market_ticker_ultra/docs/market-ticker-card-animations-carousel.gif)

## Kursalarme

Jeder Wert der Karte in einer Zeile: das Alarmsymbol, sein Logo und Name, die untere Grenze, eine Leiste mit einer Marke dort, wo der Kurs steht, und die obere Grenze. Das Symbol hat drei Erscheinungen – kein Alarm gesetzt, ein Alarm gesetzt und ein Alarm ausgelöst –, und eine erreichte Grenze nimmt die Farbe des Alarms an. Werte ohne Alarm werden ebenfalls aufgeführt, sodass sich ein Alarm von hier aus mit einem Klick auf das Symbol setzen lässt (nur Administratoren).

Wie Alarme funktionieren und wer benachrichtigt wird, steht auf der Seite [Kursalarme](../price-alerts/).

## Vergleich

Jeder Wert der Karte als Linie: wie sich sein Kurs seit Beginn des Zeitraums verändert hat, in Prozent – alle beginnen bei null, sodass sich Werte mit sehr unterschiedlichen Kursen gegeneinander lesen lassen. Die Karte nimmt eine Watchlist ebenso wie ein Depot oder eine eigene Auswahl unter **Werte**; was im Bestand ist, spielt keine Rolle, und jeder Kurs zählt in der eigenen Währung seines Werts.

![Ein Vergleich von vier Autoherstellern über ein Jahr: eine Linie für jeden, darüber die Zeiträume und die Legende mit der Änderung jedes einzelnen – ein Klick auf einen Eintrag blendet seine Linie aus](/market_ticker_ultra/docs/market-ticker-card-comparison.gif)

Über dem Diagramm stehen die Zeiträume und die Legende mit der Änderung jedes Werts über den Zeitraum. Ein Klick auf einen Eintrag der Legende schaltet seine Linie aus, ein zweiter wieder ein, und die Skala folgt den Linien, die übrig sind – so liest man einige wenige von vielen. Jeder Wert wird in seiner eigenen [Farbe](../instruments/#eigenes-logo-farbe-und-tradingview-link) gezeichnet, wo er eine hat. Die Überschrift, die angebotenen Zeiträume und der, mit dem die Karte beginnt, werden unter Inhalt → Wertentwicklung eingestellt.
