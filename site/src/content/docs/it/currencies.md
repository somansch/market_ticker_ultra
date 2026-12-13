---
title: "Valute e performance"
description: "La valuta di base in cui vengono sommate le posizioni, e come si misura la performance di un portafoglio."
---

## Valuta di base

Ogni posizione viene sommata nella valuta di base delle [Impostazioni](../settings/). Una posizione in un'altra valuta viene convertita al tasso di riferimento giornaliero della Banca centrale europea; il sensore del valore del portafoglio dice di quale giorno sono i tassi usati, e quali posizioni non è stato possibile convertire. I sensori propri di un titolo restano nella sua valuta - a meno che sia [mostrato nella valuta di base](../instruments/#unaltra-quotazione-unaltra-valuta).

Quando cambi la valuta di base, le statistiche a lungo termine di ogni sensore che era in quella vecchia - le somme dei portafogli, i metalli spot, i titoli convertiti - vengono cancellate e ripartono da capo. Pochi minuti dopo ogni avvio e ogni modifica delle impostazioni, l'integrazione controlla inoltre se le statistiche di uno dei suoi sensori sono ancora in un'unità diversa da quella che il sensore riporta, e le cancella: Home Assistant non scrive nulla in una serie del genere.

## Performance

Il [formato Portafoglio](../card-portfolio/) disegna il rendimento del portafoglio in un periodo - da un giorno all'intero periodo - accanto all'indice impostato per il suo gruppo. È un **rendimento ponderato per il tempo**: un acquisto o una vendita a metà del periodo non conta come guadagno o perdita, quindi la linea confronta come sono andate le posizioni, non quanto denaro è stato versato. Un titolo senza una serie di prezzi viene escluso e nominato sotto il grafico.
