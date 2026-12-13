---
title: "L'editor visivo"
description: "I pannelli e le schede dell'editor, e come ogni parte della scheda riceve il proprio aspetto."
---

Cosa mostra la scheda e come viene disegnato ogni suo elemento - colore, carattere, dimensione, simbolo, sfondo - si imposta nell'editor visivo, senza YAML e senza card-mod. È l'editor che hanno le schede [Annuals](https://github.com/somansch/annuals) e [TomTom](https://github.com/somansch/tomtom). L'editor scrive solo ciò che differisce dal valore predefinito, così una scheda configurata interamente nell'interfaccia resta breve in YAML. È diviso in due pannelli:

| Pannello | Scheda | Cosa contiene |
|---|---|---|
| **Impostazioni** | **Generale** | Titolo della scheda, formato, gruppi o portafoglio, titoli, voci, ordine, al clic e il [collegamento](../card/#schede-collegate) a una scheda Dettagli, nascondi importi, e quali pulsanti di [modifica dal vivo](../card/#modifica-dal-vivo) ha la scheda. |
| | **Contenuto** | Cosa mostra una voce, le righe e le colonne della tabella, cosa mostrano i dettagli e il portafoglio, i periodi e il tipo di grafico, e le notizie. |
| | **Animazione** | Avanzamento automatico, effetto, durata, secondi per titolo, ciclo continuo. |
| **Layout** | **Generale** | La distanza dal bordo, il titolo della scheda, lo sfondo della scheda e dei riquadri, i colori di guadagno e perdita, i simboli degli avvisi di prezzo, e l'aspetto dei pulsanti di modifica dal vivo. |
| | **Elenco** / **Portafoglio** / **Avvisi di prezzo** / **Tabella** / **Confronto** | Che aspetto ha ogni parte di una voce - o del formato. |
| | **Pop-up** / **Dettagli** | Lo sfondo proprio del pop-up - un colore e un'opacità al posto di quelli del tema -, e che aspetto ha ogni parte dei dettagli, comprese le linee del grafico. |

L'editor mostra solo ciò che il formato scelto può usare. Ogni riga ha una **"i"** con una frase su ciò che fa, e lì sono citati i loghi: *Logos by [Elbstream](https://elbstream.com)*.

L'editor nella [pagina iniziale](../../#playground) di questo sito è lo stesso.

## Renderla tua

Ogni testo sulla scheda - nomi, prezzi, variazioni, i dati, le notizie, gli assi - ha il proprio colore, dimensione, grassetto, corsivo, maiuscolo, sottolineato e spaziatura delle lettere. Le linee del grafico, la griglia e le barre del volume, gli indicatori, i divisori, il box della posizione, i simboli degli avvisi, i pulsanti e gli sfondi hanno i propri colori, stili e dimensioni. Un campo lasciato vuoto mantiene l'aspetto proprio della scheda, che segue il tuo tema, chiaro o scuro. Dove un tema disegna una propria cornice dentro le sue schede, il contenuto della scheda si ferma prima di essa; **Distanza dal bordo** imposta quella distanza a mano.

![La stessa dashboard con colori, caratteri, simboli e sfondi propri su ogni scheda](../../../assets/docs/market-ticker-card-customizing.jpg)
