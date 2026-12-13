---
title: "Panoramica"
description: "Cosa fa Market Ticker Ultra per Home Assistant, a chi serve, e l'avvio rapido."
---

La maggior parte dei modi per portare i prezzi delle azioni in Home Assistant comincia con un account da qualche parte e una chiave API da incollare, un limite giornaliero di richieste da non superare, e un sensore per simbolo che va ancora trasformato in qualcosa che valga la pena guardare. Market Ticker Ultra interroga invece fonti pubbliche - Yahoo Finance, Börse Frankfurt, la Banca centrale europea, Kraken e gold-api.com - e porta con sé la propria scheda per dashboard, così un portafoglio è sulla parete in pochi minuti.

![Una dashboard con tutti i formati della scheda: un ticker scorrevole in alto, una riga compatta, un carosello di riquadri, un portafoglio con il suo anello, la performance rispetto all'S&P 500 e le sue notizie, gli avvisi di prezzo, e i dettagli di Apple con candele, indicatori, dati chiave e la posizione con i suoi acquisti e le sue vendite](/market_ticker_ultra/docs/market-ticker-card-overview.gif)

Motivi tipici per usarla:

- **Vedere i mercati a colpo d'occhio** - un ticker scorrevole, una riga compatta, un carosello di riquadri, una [tabella](card-table/) con le colonne che scegli tu o i dettagli completi di un titolo, con [animazioni](card-formats/#animazioni) per passare da un titolo al successivo.
- **Osservare ogni tipo di titolo** - azioni, fondi, ETF, indici, future, coppie di valute, criptovalute e metalli preziosi, trovati per nome, simbolo o ISIN ([Titoli](instruments/)).
- **Tenere traccia di ciò che possiedi** - inserisci i tuoi acquisti e le tue vendite, e ogni posizione riceve valore e guadagno come sensori, con quanto hanno realizzato le vendite e quanto è stato pagato in commissioni e tasse ([Acquisti e vendite](positions/)).
- **Più portafogli e watchlist** - raggruppa i tuoi titoli come fanno i tuoi broker, ogni portafoglio sommato in una valuta di base e confrontato con un indice a tua scelta, come l'S&P 500 ([Configurazione](setup/)).
- **Tutti i tuoi portafogli in un'unica vista** - una tabella o un ticker con una riga per portafoglio: il suo valore, cosa gli ha fatto la giornata e quanto ha guadagnato, e a un clic dalle sue posizioni ([La tabella](card-table/)).
- **Essere avvisato quando un prezzo è raggiunto** - [avvisi di prezzo](price-alerts/) come sensori binari, annunciati tramite il telefono, un servizio di messaggistica, un servizio di posta oppure letti su un altoparlante Sonos, con testi che scrivi tu.
- **Leggere le notizie su ciò che possiedi** - le notizie più recenti per ogni titolo e per un intero portafoglio, con quelle che non hai ancora visto contate e segnalate ([Notizie](news/)).
- **Sapere quando sono attesi i prossimi risultati trimestrali** - la data dei risultati nei dettagli, segnalata dove è soltanto una stima.
- **Un elenco accanto ai suoi dettagli** - un clic in una tabella, in un ticker, in un portafoglio o negli avvisi di prezzo mostra il titolo in una scheda Dettagli lì accanto; ogni elenco ha la sua ([Dettagli e pop-up](card-details/)).
- **Confrontare ciò che osservi** - ogni titolo di una watchlist o di un portafoglio come linea della sua variazione in un periodo, ciascuna disattivata e riattivata dalla legenda ([Formati](card-formats/)).
- **Tutto dalla scheda** - aggiungi, modifica e rimuovi titoli, inserisci un acquisto o imposta un avviso senza lasciare la dashboard ([La scheda](card/)).
- **Rendere tua la scheda senza YAML** - ogni colore, carattere, simbolo e sfondo si imposta nell'interfaccia, senza YAML e senza card-mod ([L'editor visivo](card-editor/)).

**Nota sull'architettura:** un portafoglio o una watchlist è una voce di configurazione, e ogni titolo al suo interno è una sottovoce di quella voce - lo stesso schema che Home Assistant usa per le proprie integrazioni con sottoelementi. Ogni titolo è un dispositivo a sé con i propri sensori, che si trova con la ricerca in **Impostazioni → Dispositivi e servizi** e si modifica lì dal proprio menu.

## Avvio rapido

1. **Installa** tramite [Marketplace (HACS)](installation/#marketplace-hacs) oppure [manualmente](installation/#manuale).
2. **Impostazioni → Dispositivi e servizi → Aggiungi integrazione → "Market Ticker Ultra"** - questo configura le impostazioni condivise: intervallo di aggiornamento, valuta di base, loghi e fonti ([Configurazione](setup/)). Insieme vengono creati un primo portafoglio e una prima watchlist.
3. Nella pagina dell'integrazione, fai clic su **Aggiungi titolo** in un portafoglio o in una watchlist, cercalo, scegli la quotazione e inserisci ciò che possiedi - oppure nulla, per osservarlo soltanto ([Titoli](instruments/)).
4. Aggiungi la [scheda per dashboard](card/) - cerca "Market Ticker Ultra" nel selettore delle schede, oppure scegli una delle entità dell'integrazione e prendi una delle schede suggerite per essa.
5. Vuoi essere avvisato quando un prezzo è raggiunto? Imposta un [avviso di prezzo](price-alerts/) sul titolo e scegli i destinatari nelle [impostazioni](settings/).

Questa è tutta la configurazione. Le altre pagine trattano più a fondo le singole funzioni e opzioni.
