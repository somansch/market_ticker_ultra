---
title: "Die Karte"
description: "Die Karte hinzufügen, wählen, was sie zeigt, was ein Klick tut, ihre Größe, verknüpfte Karten und die Live-Bearbeitung."
---

Market Ticker Ultra bringt seine eigene Karte mit (`custom:market-ticker-ultra-card`). Es gibt kein separates Frontend-Paket zu installieren: Sie wird mit der Integration ausgeliefert und registriert sich selbst, einschließlich des Eintrags unter **Einstellungen → Dashboards → Ressourcen**. Nach einem Update der Integration übernimmt jedes offene Dashboard die neue Karte von selbst, sobald Home Assistant neu gestartet ist – ohne den Browser neu zu laden.

Füge sie auf dem üblichen Weg hinzu – suche in der Kartenauswahl nach „Market Ticker Ultra“ – oder **über eine Entität**: Wählst du den Sensor eines Werts, wird die Karte als seine Details, als kompakte Zeile oder als seine Kursalarme angeboten; wählst du eine der Summen, werden das Laufband, das Depot oder alle Kursalarme angeboten.

Du kannst die Karte, mit ihrem Editor, auf der [Startseite](../../#playground) dieser Website ausprobieren.

## Was sie zeigt

Die Karte hat acht [Formate](../card-formats/): Laufband, Kompakte Zeile, Karussell, Details, Depot, Tabelle, Kursalarme und Vergleich.

Welche Werte eine Karte zeigt, wird über **Gruppen** gewählt – eine, mehrere oder alle – oder einzeln unter **Werte**, in deiner eigenen Reihenfolge. **Reihenfolge** sortiert sie wie aufgeführt, nach Name oder nach der heutigen Veränderung; eine Tabelle beginnt nach Name sortiert, jedes andere Format wie aufgeführt.

## Beim Klick

Ein Klick auf einen Wert öffnet seine [Details in einem Pop-up](../card-details/). Mit **Beim Klick** kann er stattdessen die Seite des Werts bei TradingView öffnen, ihn in einer Details-Karte daneben zeigen ([Verknüpfte Karten](#verknüpfte-karten)) oder zu einem Dashboard oder einer Ansicht deiner Wahl **Navigieren**.

## Kartengröße

In einer Ansicht vom Typ **Abschnitte** nimmt die Karte die Breite und Höhe ein, die ihr im Reiter **Layout** gegeben werden. Was ein Eintrag zeigt – Logo, Symbol, Name, Kurs, Veränderung, Kurve –, wird unter **Was ein Eintrag zeigt** (Einstellungen → Inhalt) geschaltet, sodass eine schmale Karte den Namen zugunsten des Symbols weglassen kann, oder die Kurve, und trotzdem gut lesbar bleibt:

![Karten unterschiedlicher Breite nebeneinander: Zeilen mit und ohne Logo, Name oder Kurve, ein schmales Laufband und Karussells in verschiedenen Größen](/market_ticker_ultra/docs/market-ticker-card-mixed-sizing.gif)

## Verknüpfte Karten

Links eine Liste, rechts die Details dessen, was angeklickt wird: Eine Karte in jedem Format mit anklickbaren Einträgen – die Tabelle, das Laufband, die kompakte Zeile, das Karussell, das Depot, die Kursalarme – kann ihren Wert an eine Karte im Format Details übergeben, statt das Pop-up zu öffnen.

1. Stelle in der Karte der Liste **Beim Klick** auf **In Details-Karte zeigen** und gib ihr eine **Verknüpfung**: einen frei gewählten Namen, etwa `watchlist`.
2. Trage in der Details-Karte denselben Namen unter **Verknüpfung** ein.

![Links eine Tabelle einer Watchlist und rechts eine Details-Karte: Jeder Klick auf eine Zeile markiert sie und zeigt Diagramm, Kennzahlen und Nachrichten dieses Werts in der Details-Karte](/market_ticker_ultra/docs/market-ticker-card-link-cards.gif)

Der gezeigte Wert wird in der Liste markiert, und die Markierung folgt, wenn in der Details-Karte mit ihren Pfeilen oder ihrer Liste geblättert wird. Karten mit unterschiedlichen Namen sind unterschiedliche Paare: eine Watchlist mit ihrer Details-Karte und darunter ein Depot mit einer anderen, jedes unter seinem eigenen Namen. Mehrere Details-Karten dürfen denselben Namen tragen, mehrere Listen ebenso.

Die Details-Karte zeigt einen Wert, der zu ihren eigenen gehört – gib ihr dieselben **Gruppen** oder **Werte** wie der Liste. Die Auswahl gilt, solange die Seite offen ist; nach einem Neuladen beginnt die Details-Karte mit dem Wert, der in ihrem Editor eingestellt ist.

## Live-Bearbeitung

Für Administratoren trägt die Karte drei Schaltflächen: ein **+**, das einen Wert hinzufügt, einen **Stift**, der einen ändert – sein ganzes [Menü](../instruments/#einen-wert-ändern), von den Käufen bis zu den Alarmen –, und einen **Papierkorb**, der einen nach einer Rückfrage entfernt. Sie erscheinen, solange die Maus über einem Wert steht, und stehen oben rechts in den Details. Jede lässt sich ausschalten und hat ihr eigenes Symbol, ihre eigene Farbe und Größe.

![Eine kompakte Zeile von Apple: Ihr Stift öffnet das Menü des Werts, ein Klick öffnet das Details-Pop-up, die Maus über dem Diagramm zeigt die Werte an diesem Tag, und die Augen blenden Indikatoren im Diagramm aus](/market_ticker_ultra/docs/market-ticker-card-actions.gif)
