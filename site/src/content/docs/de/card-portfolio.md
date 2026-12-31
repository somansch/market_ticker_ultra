---
title: "Das Depot"
description: "Das Format Depot: Anteile als Ring, Balken oder Kacheln, und die Wertentwicklung neben einem Index."
---

Das Format Depot zeigt ein Depot – seine Gesamtsumme in der Basiswährung, Anteil und Wert jeder Position, seine [Wertentwicklung](../currencies/#wertentwicklung) neben seinem Index und seine [Nachrichten](../news/). **Visualisierung** bestimmt, wie die Anteile gezeichnet werden:

- **Ring** – der Anteil jeder Position in ihrer [Farbe](../instruments/#eigenes-logo-farbe-und-tradingview-link), die Gesamtsumme in der Mitte.
- **Anteilsbalken** – dieselben Anteile als ein Balken.
- **Kachelansicht** – jede Position als Kachel in der Größe ihres Anteils, in ihrer Farbe, mit ihrem Wert.
- **Keine** – nur eine Liste. Ist **Umschalter** eingeschaltet, schaltet ein Knopf auf der Karte sie zwischen der **Aufteilung** (Anteil und Wert) und dem **Gewinn** (in Prozent und als Betrag, mit einem Balken) um.

Ein Klick auf einen Teil des Rings, des Balkens oder auf eine Kachel öffnet die Details dieser Position.

![Das Format Depot auf vier Arten: der Ring, der Anteilsbalken, Kacheln und die Liste ohne Visualisierung, einmal mit der Aufteilung und einmal mit den Gewinnen](../../../assets/docs/market-ticker-card-portfolio.jpg)

## Wertentwicklung

Unter den Anteilen steht die **Wertentwicklung**: die Rendite des Depots über den gewählten Zeitraum als Linie, der Index seiner Gruppe als zweite. **Linien** (Inhalt → Wertentwicklung) lässt sich auf **Einzelne Positionen** stellen: eine Linie für jede Position an der Stelle der des Depots, in der Farbe, die ihr Anteil oben hat, mit der Rendite jeder Position in der Legende. Jede wird so gemessen wie das Depot – zeitgewichtet, ein Kauf oder ein Verkauf ist also kein Gewinn –, und eine Position, die innerhalb des Zeitraums gekauft wurde, beginnt dort, wo sie gekauft wurde.

![Die Wertentwicklung eines Depots über ein Jahr mit einer Linie für jede seiner fünf Positionen, jede in ihrer eigenen Farbe und mit ihrer Rendite in der Legende](../../../assets/docs/market-ticker-card-portfolio-performance.jpg)

**Diagramm zeigt** lässt sich auf **Gewinn in Währung** stellen: Diagramm, Skala und Legende nennen dann statt der Rendite, was in der Währung des Depots gewonnen wurde – die Wertänderung ohne das, was im Zeitraum gekauft oder verkauft wurde. Der Index wird nur bei der Rendite gezeichnet.

![Die Wertentwicklung eines Depots über ein Jahr als Gewinn in Währung, mit einer Linie und einem Betrag für jede seiner fünf Positionen](../../../assets/docs/market-ticker-card-portfolio-gain.jpg)

**Zweite Angabe** stellt in der Legende hinter jede Angabe die jeweils andere in Klammern: den Gewinn hinter die Rendite oder die Rendite hinter den Gewinn. Die beiden müssen nicht gleich laufen: Die Rendite ist zeitgewichtet, der Gewinn hängt davon ab, wie viel Geld gerade im Depot lag.

![Die Wertentwicklung eines Depots neben seinem Index, mit dem Gewinn in Währung in Klammern hinter der Rendite des Depots](../../../assets/docs/market-ticker-card-portfolio-second-figure.jpg)

Ein Klick auf einen Eintrag der Legende schaltet seine Linie aus, ein zweiter wieder ein – das Depot, den Index oder eine einzelne Position. Die Skala folgt den Linien, die übrig sind. Die Auswahl gilt, solange die Seite offen ist.
