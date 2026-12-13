---
title: "Nastavení integrace"
description: "První nastavení se společnými nastaveními a skupiny: portfolia a watchlisty."
---

## První nastavení

Když poprvé přejdete na **Nastavení → Zařízení a služby → Přidat integraci → „Market Ticker Ultra“**, integrace se zeptá na nastavení, která sdílejí všechny skupiny:

| Nastavení | Co dělá |
|---|---|
| **Interval aktualizace** | Jak často se načítají kurzy, dokud je některý trh otevřen - 5 minut, pokud neurčíte jinak, 1 až 120. Když jsou všechny trhy zavřené, načítají se nejvýše jednou za 30 minut. |
| **Základní měna** | Měna, ve které se sčítají všechny pozice, jako třípísmenný kód - USD, EUR, CHF. |
| **Loga** | Každý instrument na kartě s jeho logem. Po vypnutí karta zobrazí iniciály - a vaše [vlastní loga](../instruments/#vlastní-logo-barva-a-odkaz-na-tradingview). |
| **Zdroje** | Odkud mohou kurzy pocházet - viz [Zdroje dat](../data-sources/). Je potřeba alespoň jeden. |

Tím se vytvoří položka **„⚙ Nastavení“** spolu s prvním portfoliem a prvním watchlistem. Vše zde lze později změnit v [Nastavení](../settings/).

## Skupiny: portfolia a watchlisty

Každý instrument patří do skupiny a skupina je jednoho ze dvou druhů:

- **Portfolio** sčítá to, co držíte. Jeho instrumenty dostanou senzory pozice a portfolio dostane vlastní hodnotu a zisk.
- **Watchlist** se jen sleduje. Nákupy zadané u instrumentu ve watchlistu se u něj uchovávají, ale nezapočítávají se do žádného součtu.

Další skupinu přidáte pomocí **Přidat skupinu** na stránce integrace - název, druh a u portfolia **Index pro srovnání**: index, vedle kterého se na kartě zobrazí jeho [výkonnost](../currencies/#výkonnost). Vyberte jeden ze seznamu, nebo zadejte libovolný symbol Yahoo Finance, například `^GSPC` pro S&P 500 nebo `^IXIC` pro Nasdaq Composite. **Nastavit** u skupiny všechny tři údaje později změní; změnou portfolia na watchlist jeho součty opět zmizí.

Dále: [přidejte své instrumenty](../instruments/).
