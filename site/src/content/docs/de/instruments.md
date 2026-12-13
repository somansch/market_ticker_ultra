---
title: "Werte"
description: "Einen Wert hinzufügen, sein Menü, ein anderer Handelsplatz oder eine andere Währung, und sein eigenes Logo, seine Farbe und sein TradingView-Link."
---

## Einen Wert hinzufügen

Klicke bei der Gruppe, in die er gehört, auf **Wert hinzufügen**.

1. **Wert suchen** – suche nach Name, Symbol oder ISIN: *Apple*, *AAPL*, *US0378331005*, *S&P 500*, *EUR/USD*, *BTC*, *gold*. Jede eingeschaltete Quelle wird gleichzeitig gefragt.
2. **Handelsplatz wählen** – derselbe Wert wird oft an mehreren Börsen und bei mehreren Quellen geführt, in unterschiedlichen Währungen. Jede Zeile endet mit dem letzten Kurs dort und seiner Herkunft; ein Datum hinter einem Kurs heißt, dass er nicht von heute ist. **In** deine Basiswährung **umrechnen** zeigt einen Handelsplatz in einer anderen Währung in deiner – siehe [Anderer Handelsplatz, andere Währung](#anderer-handelsplatz-andere-währung).
3. **Dein Bestand** – die Stückzahl, der Kaufpreis je Stück und, optional, Datum, Gebühren und Steuern. Lass alles leer, um den Wert nur zu beobachten.

## Einen Wert ändern

Jeder Wert hat sein eigenes Menü: **Einstellungen → Geräte & Dienste → Market Ticker Ultra**, die drei Punkte am Wert, **Neu konfigurieren** – oder der Stift auf der [Karte](../card/#live-bearbeitung). Die Überschrift des Menüs fasst zusammen, was im Bestand ist:

![Das Menü von Apple: Umbenennen, Handelsplatz ändern, In eine andere Gruppe verschieben, Kauf hinzufügen, Verkauf hinzufügen, Kauf oder Verkauf ändern, Käufe und Verkäufe entfernen, Kursalarme, Farbe, Währung, Eigenes Logo und TradingView-Link, unter einer Zeile mit den erfassten Käufen, der Stückzahl im Bestand, dem Durchschnittspreis und dem Realisierten](../../../assets/docs/market-ticker-card-live-edit.jpg)

| Eintrag | Was er tut |
|---|---|
| ✏️ **Umbenennen** | Der Name, unter dem sein Gerät und seine Sensoren geführt werden. |
| 🏛️ **Handelsplatz ändern** | Eine andere Börse oder Quelle für denselben Wert – siehe [unten](#anderer-handelsplatz-andere-währung). |
| 📂 **In eine andere Gruppe verschieben** | In ein anderes Depot oder eine andere Watchlist. Seine Sensoren bleiben dieselben. |
| ➕ **Kauf hinzufügen** | Ein weiterer Kauf – siehe [Käufe und Verkäufe](../positions/). |
| ➖ **Verkauf hinzufügen** | Ein Verkauf. Wird angeboten, solange etwas im Bestand ist. |
| ✏️ **Kauf oder Verkauf ändern** | Wähle einen davon und korrigiere Stückzahl, Preis, Datum, Gebühren oder Steuern – oder nimm ihn heraus. |
| 🗑️ **Käufe und Verkäufe entfernen** | Hake an, was weg soll. Werden alle entfernt, bleibt ein Wert, der nur beobachtet wird. |
| 🔔 **Kursalarme** | Eine untere und eine obere Grenze – siehe [Kursalarme](../price-alerts/). |
| 💱 **Währung** | In der Basiswährung gezeigt oder in der, in der seine Börse notiert – siehe [unten](#anderer-handelsplatz-andere-währung). |
| 🎨 **Farbe**, 🖼️ **Eigenes Logo**, 📈 **TradingView-Link** | Siehe [unten](#eigenes-logo-farbe-und-tradingview-link). |

## Anderer Handelsplatz, andere Währung

Eine Aktie wird oft an mehreren Börsen geführt, und nicht an jeder wird sie viel gehandelt: Ein Handelsplatz mit einer Handvoll Kursen am Tag ergibt ein Diagramm aus ein paar geraden Strichen. Dafür gibt es zwei Einträge im Menü.

- **Handelsplatz ändern** sucht den Wert noch einmal – über seine ISIN, wo sie bekannt ist, sonst über seinen Namen – und lässt dich eine andere Börse oder Quelle aus derselben Liste wählen wie beim Hinzufügen. Name, Käufe und Verkäufe, Alarme, Farbe, Logo und Sensoren bleiben; der TradingView-Link folgt dem neuen Handelsplatz.
- **Währung** hat einen Schalter, **In** deine Basiswährung **umrechnen**. Eingeschaltet wird ein Wert, der in einer anderen Währung notiert, in deiner gezeigt: sein Kurs, der Vortagesschluss, die Tages- und die 52-Wochen-Spanne, die Marktkapitalisierung und das Ergebnis je Aktie zum Referenzkurs der Europäischen Zentralbank des Tages, und jeder Punkt seines Diagramms zum Kurs seines eigenen Tages. Derselbe Schalter steht unter der Liste der Handelsplätze, sodass sich ein Handelsplatz in einer anderen Währung in einem Schritt wählen und umrechnen lässt.

Was du über einen umgerechneten Wert wissen solltest:

- Es ist **nicht der Kurs, zu dem er** in deiner Währung **gehandelt wird**. Die EZB legt einen Kurs je Arbeitstag fest; zwischen zwei Festlegungen bewegt sich die Zahl nur mit der Aktie.
- Seine **Änderung enthält die der Währung**: Eine Aktie, die 1 % gewinnt, während ihre Währung 1 % verliert, bleibt stehen.
- Der Kurs stammt aus den Euro-Referenzkursen der EZB, eine Währung wird also über den Euro in eine andere umgerechnet. Eine Währung, für die die EZB keinen Kurs veröffentlicht, lässt sich nicht umrechnen, und der Dialog sagt das.
- **Käufe, Verkäufe und Kursalarme werden nicht umgerechnet.** Ihre Zahlen gelten ab dann als die Währung, in der der Wert gezeigt wird – trage sie so ein, wie sie in der Abrechnung deines Brokers stehen.
- Wo sich die Währung eines Werts ändert – durch den Schalter oder durch einen Handelsplatz in einer anderen Währung –, wird die **Langzeitstatistik** seiner Sensoren für Kurs, Positionswert und Gewinn gelöscht und beginnt neu: Home Assistant führt eine Reihe nicht fort, deren Einheit sich geändert hat.

## Eigenes Logo, Farbe und TradingView-Link

- **Farbe** – die Farbe, in der der Wert gezeichnet wird, wo die Karte die Anteile eines Depots zeigt: im Ring, auf dem Anteilsbalken und auf einer Kachel. Wähle eine der Farben von Home Assistant, oder tippe einen Wert wie `#009999`. Leer vergibt die Karte eine.
- **Eigenes Logo** – ein eigenes Bild, für einen Wert ohne Logo oder anstelle des vorhandenen: PNG, JPG, WebP, GIF oder SVG, bis 1 MB, am besten passt ein quadratisches. Es liegt in deinem Konfigurationsordner, unter `market_ticker_ultra/logos`, und wird auch bei ausgeschalteten Logos gezeigt. Abrufen kann es nur, wer bei Home Assistant angemeldet ist: Die Karte bekommt eine Adresse, die Home Assistant für einen Tag signiert hat, und rechtzeitig eine neue – so behält ein Dashboard, das wochenlang offen bleibt, seine Bilder.
- **TradingView-Link** – die Karte verlinkt die Details eines Werts mit seiner Seite bei TradingView. Das Symbol dafür wird aus dem ermittelt, wie die Quelle den Wert nennt; das Formular zeigt das, das gerade gilt, und nimmt dein eigenes in TradingViews Schreibweise – die Börse, ein Doppelpunkt, das Kürzel, etwa `NASDAQ:AAPL`. Wo sich nichts ermitteln lässt, zeigt die Karte lieber keinen Link als einen zu einer falschen Seite.
