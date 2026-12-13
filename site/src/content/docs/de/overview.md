---
title: "Überblick"
description: "Was Market Ticker Ultra für Home Assistant kann, für wen es gedacht ist, und der Schnellstart."
---

Die meisten Wege, Aktienkurse in Home Assistant zu bekommen, beginnen mit einem Konto irgendwo und einem API-Schlüssel zum Einfügen, einem täglichen Abruflimit, das einzuhalten ist, und einem Sensor je Symbol, aus dem erst noch etwas Ansehnliches werden muss. Market Ticker Ultra fragt stattdessen öffentliche Quellen – Yahoo Finance, Börse Frankfurt, die Europäische Zentralbank, Kraken und gold-api.com – und bringt seine eigene Dashboard-Karte mit, sodass ein Depot in wenigen Minuten an der Wand hängt.

![Ein Dashboard mit jedem Format der Karte: oben ein durchlaufendes Laufband, eine kompakte Zeile, ein Karussell aus Kacheln, ein Depot mit seinem Ring, der Wertentwicklung neben dem S&P 500 und seinen Nachrichten, die Kursalarme und die Details von Apple mit Kerzen, Indikatoren, Kennzahlen und der Position mit ihren Käufen und Verkäufen](/market_ticker_ultra/docs/market-ticker-card-overview.gif)

Typische Gründe, es zu nutzen:

- **Die Märkte auf einen Blick** – ein durchlaufendes Laufband, eine kompakte Zeile, ein Karussell aus Kacheln, eine [Tabelle](card-table/) mit den Spalten deiner Wahl oder die vollständigen Details eines Werts, mit [Animationen](card-formats/#animationen) für den Wechsel von einem Wert zum nächsten.
- **Jede Art von Wert beobachten** – Aktien, Fonds, ETFs, Indizes, Futures, Währungspaare, Coins und Edelmetalle, gefunden über Name, Symbol oder ISIN ([Werte](instruments/)).
- **Im Blick behalten, was du besitzt** – trage deine Käufe und Verkäufe ein, und jede Position bekommt Wert und Gewinn als Sensoren, dazu, was Verkäufe realisiert haben und was an Gebühren und Steuern gezahlt wurde ([Käufe und Verkäufe](positions/)).
- **Mehrere Depots und Watchlists** – ordne deine Werte so, wie deine Broker es tun, jedes Depot in einer Basiswährung zusammengerechnet und mit einem Index deiner Wahl verglichen, etwa dem S&P 500 ([Einrichtung](setup/)).
- **Alle deine Depots in einer Ansicht** – eine Tabelle oder ein Laufband mit einer Zeile je Depot: sein Wert, was der Tag gebracht hat und was es gewonnen hat, und einen Klick von seinen Positionen entfernt ([Die Tabelle](card-table/)).
- **Bescheid bekommen, wenn ein Kurs erreicht ist** – [Kursalarme](price-alerts/) als Binärsensoren, gemeldet aufs Handy, über einen Messenger oder Mail-Dienst oder vorgelesen auf einem Sonos-Lautsprecher, mit Texten, die du selbst schreibst.
- **Die Nachrichten zu dem lesen, was du hältst** – die neuesten Meldungen zu jedem Wert und zu einem ganzen Depot; die, die du noch nicht gesehen hast, werden gezählt und markiert ([Nachrichten](news/)).
- **Wissen, wann die nächsten Quartalszahlen anstehen** – der Termin in den Details, gekennzeichnet, wo er nur geschätzt ist.
- **Eine Liste neben ihren Details** – ein Klick in einer Tabelle, einem Laufband, einem Depot oder den Kursalarmen zeigt den Wert in einer Details-Karte daneben; jede Liste hat ihre eigene ([Details und das Pop-up](card-details/)).
- **Vergleichen, was du beobachtest** – jeder Wert einer Watchlist oder eines Depots als Linie seiner Änderung über einen Zeitraum, jede über die Legende aus- und einschaltbar ([Formate](card-formats/)).
- **Alles von der Karte aus** – Werte hinzufügen, ändern und entfernen, einen Kauf eintragen oder einen Alarm setzen, ohne das Dashboard zu verlassen ([Die Karte](card/)).
- **Mach die Karte zu deiner, ohne YAML** – jede Farbe, Schrift, jedes Symbol und jeder Hintergrund wird in der Oberfläche eingestellt, ohne YAML und ohne card-mod ([Der visuelle Editor](card-editor/)).

**Hinweis zur Architektur:** Ein Depot oder eine Watchlist ist ein Konfigurationseintrag, und jeder Wert darin ist ein Untereintrag dieses Eintrags – dasselbe Muster, das Home Assistant für seine eigenen Integrationen mit Unterelementen verwendet. Jeder Wert ist ein eigenes Gerät mit eigenen Sensoren, zu finden über die Suche unter **Einstellungen → Geräte & Dienste**, und wird dort über sein eigenes Menü bearbeitet.

## Schnellstart

1. **Installiere** über den [Marketplace (HACS)](installation/#marketplace-hacs) oder [manuell](installation/#manuell).
2. **Einstellungen → Geräte & Dienste → Integration hinzufügen → „Market Ticker Ultra“** – das legt die gemeinsamen Einstellungen fest: Aktualisierungsintervall, Basiswährung, Logos und Quellen ([Einrichtung](setup/)). Dabei werden ein erstes Depot und eine erste Watchlist angelegt.
3. Klicke auf der Seite der Integration bei einem Depot oder einer Watchlist auf **Wert hinzufügen**, suche ihn, wähle den Handelsplatz und trage ein, was du hältst – oder nichts, um ihn nur zu beobachten ([Werte](instruments/)).
4. Füge die [Dashboard-Karte](card/) hinzu – suche in der Kartenauswahl nach „Market Ticker Ultra“, oder wähle eine der Entitäten der Integration und nimm eine der Karten, die dafür vorgeschlagen werden.
5. Du willst Bescheid bekommen, wenn ein Kurs erreicht ist? Setze einen [Kursalarm](price-alerts/) am Wert und wähle die Empfänger in den [Einstellungen](settings/).

Das ist die ganze Einrichtung. Die anderen Seiten behandeln die einzelnen Funktionen und Optionen ausführlicher.
