---
title: "Datenquellen"
description: "Welche Quelle was liefert, und was passiert, wenn eine ausgeschaltet ist oder nicht antwortet."
---

| Quelle | Wonach sie gefragt wird |
|---|---|
| **Yahoo Finance** | Aktien, Fonds, Indizes, Futures, Währungen und Coins – und die Diagramme, die Kennzahlen, die Nachrichten und die Termine der Quartalszahlen. |
| **Börse Frankfurt** | Xetra und Frankfurt, gefunden über die ISIN. |
| **EZB-Referenzkurse** | Währungspaare, einmal täglich. |
| **Kraken** | Coins. |
| **gold-api.com** | Spotpreise für Gold, Silber, Platin, Palladium und Kupfer. |

Keine von ihnen braucht ein Konto oder einen Schlüssel. Ein paar Dinge dazu, wie sie verwendet werden:

- **Eine ausgeschaltete Quelle wird nicht gefragt.** Die Suche findet dort nichts, und ein Wert, der von ihr stammt, bekommt seinen Kurs von einer anderen Quelle, die denselben Wert führt – oder behält seinen letzten Kurs.
- **Für eine Quelle, die nicht antwortet,** springt auf dieselbe Weise eine andere ein, solange es dauert: Jeder Wert behält seinen letzten Kurs, mit seinem Zeitpunkt. Nach drei fehlgeschlagenen Abrufen in Folge sagt eine Reparatur unter **Einstellungen → Reparaturen**, welche Quelle es ist und warum. Zu tun ist nichts – die Reparatur verschwindet mit der nächsten Antwort der Quelle.
- **Diagramme und Kennzahlen** kommen von der eigenen Quelle des Werts oder von der, die für sie einspringt. **Nachrichten und Termine der Quartalszahlen** kommen von Yahoo Finance; bei einem Handelsplatz aus einer anderen Quelle wird der Wert dort über seine ISIN gesucht.
- **Geschlossene Märkte** werden nicht alle paar Minuten nach einem Kurs gefragt, der sich nicht ändern kann: Sind alle Märkte geschlossen, werden die Kurse höchstens alle 30 Minuten abgerufen.

Die Quellen werden unter [Einstellungen](../settings/) → 🌐 **Datenquellen** ein- und ausgeschaltet.
