---
title: "La scheda"
description: "Aggiungere la scheda, scegliere cosa mostra, cosa fa un clic, le sue dimensioni, le schede collegate e la modifica dal vivo."
---

Market Ticker Ultra include la propria scheda (`custom:market-ticker-ultra-card`). Non c'è un pacchetto frontend separato da installare: è fornita con l'integrazione e si registra da sola, compresa la voce in **Impostazioni → Plance → Risorse**. Dopo un aggiornamento dell'integrazione, ogni dashboard aperta prende da sola la nuova scheda una volta riavviato Home Assistant - senza ricaricare il browser.

Aggiungila nel modo consueto - cerca "Market Ticker Ultra" nel selettore delle schede - oppure **per entità**: scegliendo il sensore di un titolo, la scheda viene proposta come i suoi dettagli, come riga compatta o come i suoi avvisi di prezzo; scegliendo una delle somme vengono proposti il ticker, il portafoglio o tutti gli avvisi di prezzo.

Puoi provare la scheda, con il suo editor, nella [pagina iniziale](../../#playground) di questo sito.

## Cosa mostra

La scheda ha otto [formati](../card-formats/): Ticker, Riga compatta, Carosello, Dettagli, Portafoglio, Tabella, Avvisi di prezzo e Confronto.

Quali titoli mostra una scheda si sceglie con **Gruppi** - uno, alcuni o tutti - oppure uno per uno in **Titoli**, nell'ordine che vuoi tu. **Ordine** li ordina come elencati, per nome o per variazione di oggi; una tabella parte ordinata per nome, ogni altro formato come elencati.

## Al clic

Un clic su un titolo apre i suoi [dettagli in un pop-up](../card-details/). Con **Al clic** può invece aprire la pagina del titolo su TradingView, mostrarlo in una scheda Dettagli lì accanto ([Schede collegate](#schede-collegate)), oppure portare - **Vai a** - a una dashboard o a una vista a tua scelta.

## Dimensioni della scheda

In una vista **a sezioni** la scheda prende la larghezza e l'altezza che le vengono date nella sua scheda **Layout**. Cosa mostra una voce - logo, simbolo, nome, prezzo, variazione, curva - si attiva e disattiva in **Cosa mostra una voce** (Impostazioni → Contenuto), così una scheda stretta può rinunciare al nome in favore del simbolo, o alla curva, e restare ben leggibile:

![Schede di larghezze diverse una accanto all'altra: righe con e senza logo, nome o curva, un ticker stretto, e caroselli di dimensioni diverse](/market_ticker_ultra/docs/market-ticker-card-mixed-sizing.gif)

## Schede collegate

Un elenco a sinistra, i dettagli di ciò su cui si fa clic a destra: una scheda in qualsiasi formato con voci su cui fare clic - la tabella, il ticker, la riga compatta, il carosello, il portafoglio, gli avvisi di prezzo - può passare il suo titolo a una scheda nel formato Dettagli invece di aprire il pop-up.

1. Nella scheda dell'elenco, imposta **Al clic** su **Mostra nella scheda Dettagli** e dalle un **Collegamento**: un nome a tua scelta, come `watchlist`.
2. Nella scheda Dettagli, inserisci lo stesso nome in **Collegamento**.

![Una tabella di una watchlist a sinistra e una scheda Dettagli a destra: ogni clic su una riga la evidenzia e mostra il grafico, i dati chiave e le notizie di quel titolo nella scheda Dettagli](/market_ticker_ultra/docs/market-ticker-card-link-cards.gif)

Il titolo mostrato è evidenziato nell'elenco, e l'evidenziazione segue quando si scorre la scheda Dettagli con le sue frecce o con il suo elenco. Schede con nomi diversi sono coppie diverse: una watchlist con la sua scheda Dettagli e, sotto, un portafoglio con un'altra, ciascuna con il proprio nome. Più schede Dettagli possono avere lo stesso nome, e così più elenchi.

La scheda Dettagli mostra un titolo che è uno dei suoi - dalle gli stessi **Gruppi** o **Titoli** dell'elenco. Ciò che è stato scelto vale finché la pagina resta aperta; dopo un ricaricamento la scheda Dettagli parte con il titolo impostato nel suo editor.

## Modifica dal vivo

Per gli amministratori, la scheda ha tre pulsanti: un **+** per aggiungere un titolo, una **matita** per modificarne uno - il suo intero [menu](../instruments/#modificare-un-titolo), dagli acquisti agli avvisi - e un **cestino** per rimuoverne uno dopo una conferma. Compaiono mentre il puntatore è su un titolo, e stanno in alto a destra nei dettagli. Ognuno può essere disattivato, e ha il proprio simbolo, colore e dimensione.

![Una riga compatta di Apple: la sua matita apre il menu del titolo, un clic apre il pop-up dei dettagli, il puntatore sul grafico mostra i valori di quel giorno, e gli occhi nascondono gli indicatori dal grafico](/market_ticker_ultra/docs/market-ticker-card-actions.gif)
