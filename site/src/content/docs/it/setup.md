---
title: "Configurazione"
description: "La prima configurazione con le impostazioni condivise, e i gruppi: portafogli e watchlist."
---

## Prima configurazione

La prima volta che vai in **Impostazioni → Dispositivi e servizi → Aggiungi integrazione → "Market Ticker Ultra"**, vengono chieste le impostazioni condivise da tutti i gruppi:

| Impostazione | Cosa fa |
|---|---|
| **Intervallo di aggiornamento** | Ogni quanto vengono recuperati i prezzi mentre un mercato è aperto - 5 minuti se non indichi altro, da 1 a 120. Quando tutti i mercati sono chiusi, vengono recuperati al massimo ogni 30 minuti. |
| **Valuta di base** | La valuta in cui vengono sommate tutte le posizioni, come codice di tre lettere - USD, EUR, CHF. |
| **Loghi** | Ogni titolo con il suo logo sulla scheda. Se disattivato, la scheda mostra le iniziali - e i tuoi [loghi personali](../instruments/#logo-personale-colore-e-link-tradingview). |
| **Fonti** | Da dove possono arrivare i prezzi - vedi [Fonti dati](../data-sources/). Ne serve almeno una. |

Questo crea la voce **"⚙ Impostazioni"**, insieme a un primo portafoglio e a una prima watchlist. Tutto ciò che è qui si può cambiare in seguito, in [Impostazioni](../settings/).

## Gruppi: portafogli e watchlist

Ogni titolo appartiene a un gruppo, e un gruppo è di uno di due tipi:

- Un **portafoglio** somma ciò che possiedi. I suoi titoli ricevono i sensori della posizione, e il portafoglio riceve un valore e un guadagno propri.
- Una **watchlist** è solo osservata. Gli acquisti inseriti per un titolo in una watchlist vengono conservati con esso, ma non entrano in nessuna somma.

Aggiungi un altro gruppo con **Aggiungi gruppo** nella pagina dell'integrazione - un nome, il tipo, e per un portafoglio l'**Indice di confronto**: l'indice accanto a cui la scheda mette la sua [performance](../currencies/#performance). Scegline uno dall'elenco, oppure digita un qualsiasi simbolo di Yahoo Finance, come `^GSPC` per l'S&P 500 o `^IXIC` per il Nasdaq Composite. **Configura** sul gruppo cambia tutti e tre in seguito; trasformare un portafoglio in una watchlist gli toglie di nuovo le somme.

Poi: [aggiungi i tuoi titoli](../instruments/).
