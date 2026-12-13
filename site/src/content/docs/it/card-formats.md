---
title: "Formati e animazioni"
description: "Gli otto formati della scheda, i portafogli come voci, le animazioni, gli avvisi di prezzo e il confronto."
---

| Formato | Cosa mostra |
|---|---|
| **Ticker** | Un nastro scorrevole di titoli: logo, nome, prezzo e variazione. |
| **Riga compatta** | Un titolo alla volta, con la curva della giornata, che passa al successivo. |
| **Carosello** | Riquadri uno accanto all'altro, quanti ce ne stanno, che avanzano. |
| **Dettagli** | I [dettagli](../card-details/) di un titolo sulla scheda stessa, con frecce per scorrere gli altri. |
| **Portafoglio** | Un [portafoglio](../card-portfolio/): i suoi pesi, la sua performance accanto al suo indice, e le sue notizie. |
| **Tabella** | Titoli - o interi portafogli - come righe di una [tabella](../card-table/), con le colonne che scegli tu. |
| **Avvisi di prezzo** | Ogni titolo con i suoi limiti, e dove si trova il prezzo tra di essi. |
| **Confronto** | Ogni titolo come linea: la sua variazione in percentuale in un periodo. |

## Portafogli come voci

Nel ticker, nella riga compatta e nel carosello, **Voci** si può impostare su **Portafogli**: una voce per portafoglio, con il suo valore nella valuta di base al posto del prezzo, la variazione di oggi e - dove il formato ne disegna una - la curva della sua performance nella giornata. Un clic su un portafoglio apre i dettagli della sua prima posizione, e le frecce del pop-up portano poi attraverso le posizioni di quel portafoglio.

## Animazioni

La riga compatta e il carosello avanzano da soli, con un effetto a tua scelta: **Scorrimento**, **Dissolvenza**, **Scorrimento verso l'alto**, **Tabellone a palette** e **Dissolvenza con zoom** per la riga, **Scorrimento**, **Scorrimento continuo**, **Messa a fuoco**, **Comparsa scaglionata** e **Coverflow** per il carosello. **Durata** imposta quanto dura il passaggio, **Secondi per titolo** quanto resta ciascuno, e **Ciclo continuo** mette il primo subito dopo l'ultimo. Entrambi si fermano mentre il puntatore è sopra la scheda.

![La riga compatta che avanza con ciascuno dei suoi cinque effetti](/market_ticker_ultra/docs/market-ticker-card-animations-compact.gif)

![Il carosello che avanza con ciascuno dei suoi cinque effetti](/market_ticker_ultra/docs/market-ticker-card-animations-carousel.gif)

## Avvisi di prezzo

Ogni titolo della scheda in una riga: il simbolo dell'avviso, il suo logo e il suo nome, il limite inferiore, una barra con un segno dove si trova il prezzo, e il limite superiore. Il simbolo ha tre aspetti - nessun avviso impostato, un avviso impostato, e un avviso scattato - e un limite raggiunto prende il colore dell'avviso. Sono elencati anche i titoli senza avviso, così da qui un avviso si imposta con un clic sul simbolo (solo per gli amministratori).

Come funzionano gli avvisi e chi viene informato si trova nella pagina [Avvisi di prezzo](../price-alerts/).

## Confronto

Ogni titolo della scheda come linea: come è cambiato il suo prezzo dall'inizio del periodo, in percentuale - tutti a partire da zero, così titoli con prezzi molto diversi si possono leggere l'uno rispetto all'altro. La scheda accetta una watchlist così come un portafoglio o una tua scelta in **Titoli**; ciò che possiedi non ha alcun ruolo, e ogni prezzo conta nella valuta del proprio titolo.

![Un confronto di quattro case automobilistiche in un anno: una linea per ciascuna, i periodi sopra di esse, e la legenda con la variazione di ciascuna - un clic su una voce nasconde la sua linea](/market_ticker_ultra/docs/market-ticker-card-comparison.gif)

Sopra il grafico stanno i periodi e la legenda con la variazione di ogni titolo nel periodo. Un clic su una voce della legenda disattiva la sua linea, un secondo la riattiva, e la scala segue le linee rimaste - il modo per leggerne poche tra tante. Ogni titolo è disegnato nel proprio [colore](../instruments/#logo-personale-colore-e-link-tradingview), dove ne ha uno. L'intestazione, i periodi offerti e quello con cui parte la scheda si impostano in Contenuto → Performance.
