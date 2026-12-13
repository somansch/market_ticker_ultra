---
title: "Einrichtung"
description: "Die Ersteinrichtung mit den gemeinsamen Einstellungen, und die Gruppen: Depots und Watchlists."
---

## Ersteinrichtung

Wenn du zum ersten Mal **Einstellungen → Geräte & Dienste → Integration hinzufügen → „Market Ticker Ultra“** aufrufst, werden die Einstellungen abgefragt, die für alle Gruppen gelten:

| Einstellung | Was sie tut |
|---|---|
| **Aktualisierungsintervall** | Wie oft die Kurse abgerufen werden, solange ein Markt geöffnet ist – 5 Minuten, wenn du nichts anderes angibst, 1 bis 120. Sind alle Märkte geschlossen, werden sie höchstens alle 30 Minuten abgerufen. |
| **Basiswährung** | Die Währung, in der alle Positionen zusammengezählt werden, als Kürzel mit drei Buchstaben – USD, EUR, CHF. |
| **Logos** | Jeder Wert mit seinem Logo auf der Karte. Ausgeschaltet zeigt die Karte Initialen – und deine [eigenen Logos](../instruments/#eigenes-logo-farbe-und-tradingview-link). |
| **Quellen** | Woher Kurse kommen dürfen – siehe [Datenquellen](../data-sources/). Mindestens eine wird gebraucht. |

Das legt den Eintrag **„⚙ Einstellungen“** an, zusammen mit einem ersten Depot und einer ersten Watchlist. Alles hier lässt sich später ändern, unter [Einstellungen](../settings/).

## Gruppen: Depots und Watchlists

Jeder Wert gehört zu einer Gruppe, und eine Gruppe ist eine von zwei Arten:

- Ein **Depot** summiert, was im Bestand ist. Seine Werte bekommen Positionssensoren, und das Depot bekommt einen eigenen Wert und einen eigenen Gewinn.
- Eine **Watchlist** wird nur beobachtet. Käufe, die bei einem Wert in einer Watchlist eingetragen sind, bleiben an ihm erhalten, zählen aber in keiner Summe.

Eine weitere Gruppe fügst du mit **Gruppe hinzufügen** auf der Seite der Integration hinzu – ein Name, die Art und für ein Depot der **Vergleichsindex**: der Index, neben den die Karte seine [Wertentwicklung](../currencies/#wertentwicklung) stellt. Wähle einen aus der Liste, oder tippe ein beliebiges Symbol von Yahoo Finance, etwa `^GSPC` für den S&P 500 oder `^IXIC` für den Nasdaq Composite. **Konfigurieren** an der Gruppe ändert alle drei später; wird aus einem Depot eine Watchlist, fallen seine Summen wieder weg.

Weiter: [deine Werte hinzufügen](../instruments/).
