---
title: "Titoli"
description: "Aggiungere un titolo, il suo menu, un'altra quotazione o valuta, e il suo logo personale, colore e link TradingView."
---

## Aggiungere un titolo

Fai clic su **Aggiungi titolo** nel gruppo a cui appartiene.

1. **Trova un titolo** - cerca per nome, per simbolo o per ISIN: *Apple*, *AAPL*, *US0378331005*, *S&P 500*, *EUR/USD*, *BTC*, *oro*. Tutte le fonti attive vengono interrogate insieme.
2. **Scegli la quotazione** - lo stesso titolo è spesso quotato su più borse e fonti, in valute diverse. Ogni riga termina con l'ultimo prezzo lì e la sua provenienza; una data dopo un prezzo indica che non è di oggi. **Converti in** con la tua valuta di base mostra nella tua una quotazione in un'altra valuta - vedi [Un'altra quotazione, un'altra valuta](#unaltra-quotazione-unaltra-valuta).
3. **La tua posizione** - la quantità, il prezzo di acquisto unitario e, facoltativamente, la data, le commissioni e le tasse. Lascia tutto vuoto per osservare soltanto il titolo.

## Modificare un titolo

Ogni titolo ha il proprio menu: **Impostazioni → Dispositivi e servizi → Market Ticker Ultra**, i tre puntini sul titolo, **Riconfigura** - oppure la matita sulla [scheda](../card/#modifica-dal-vivo). L'intestazione del menu riassume ciò che possiedi:

![Il menu di Apple: Rinomina, Cambia quotazione, Sposta in un altro gruppo, Aggiungi un acquisto, Aggiungi una vendita, Modifica un acquisto o una vendita, Rimuovi acquisti e vendite, Avvisi di prezzo, Colore, Valuta, Logo personale e Link TradingView, sotto una riga con gli acquisti inseriti, la quantità posseduta, il prezzo medio di carico e quanto è stato realizzato](../../../assets/docs/market-ticker-card-live-edit.jpg)

| Voce | Cosa fa |
|---|---|
| ✏️ **Rinomina** | Il nome con cui si chiamano il suo dispositivo e i suoi sensori. |
| 🏛️ **Cambia quotazione** | Un'altra borsa o fonte per lo stesso titolo - vedi [sotto](#unaltra-quotazione-unaltra-valuta). |
| 📂 **Sposta in un altro gruppo** | In un altro portafoglio o in un'altra watchlist. I suoi sensori restano gli stessi. |
| ➕ **Aggiungi un acquisto** | Un acquisto in più - vedi [Acquisti e vendite](../positions/). |
| ➖ **Aggiungi una vendita** | Una vendita. Offerta finché possiedi qualcosa. |
| ✏️ **Modifica un acquisto o una vendita** | Scegline uno e correggine quantità, prezzo, data, commissioni o tasse - oppure toglilo. |
| 🗑️ **Rimuovi acquisti e vendite** | Spunta ciò che va rimosso. Rimuovendoli tutti resta un titolo solo osservato. |
| 🔔 **Avvisi di prezzo** | Un limite inferiore e uno superiore - vedi [Avvisi di prezzo](../price-alerts/). |
| 💱 **Valuta** | Mostrato nella valuta di base, oppure in quella in cui lo quota la sua borsa - vedi [sotto](#unaltra-quotazione-unaltra-valuta). |
| 🎨 **Colore**, 🖼️ **Logo personale**, 📈 **Link TradingView** | Vedi [sotto](#logo-personale-colore-e-link-tradingview). |

## Un'altra quotazione, un'altra valuta

Un'azione è spesso quotata su più borse, e non tutte la scambiano molto: una quotazione con una manciata di prezzi al giorno dà un grafico di pochi tratti dritti. Due voci del menu servono a questo.

- **Cambia quotazione** cerca di nuovo il titolo - per ISIN dove è noto, altrimenti per nome - e ti lascia scegliere un'altra borsa o fonte dallo stesso elenco di quando l'hai aggiunto. Nome, acquisti e vendite, avvisi, colore, logo e sensori restano; il link TradingView segue la nuova quotazione.
- **Valuta** ha un solo interruttore, **Converti in** con la tua valuta di base. Se attivo, un titolo quotato in un'altra valuta è mostrato nella tua: prezzo, chiusura precedente, intervallo del giorno e a 52 settimane, capitalizzazione ed EPS al tasso di riferimento della Banca centrale europea del giorno, e ogni punto del suo grafico al tasso del proprio giorno. Lo stesso interruttore si trova sotto l'elenco delle quotazioni, così una quotazione in un'altra valuta si può scegliere e convertire in un solo passaggio.

Cosa sapere su un titolo convertito:

- **Non è il prezzo a cui viene scambiato** nella tua valuta. La BCE fissa un tasso per giorno lavorativo; tra due fissazioni la cifra si muove solo con l'azione.
- La sua **variazione include quella della valuta**: un'azione che guadagna l'1 % mentre la sua valuta perde l'1 % resta ferma.
- Il tasso viene dai tassi di riferimento dell'euro della BCE, quindi una valuta viene convertita in un'altra passando per l'euro. Una valuta per cui la BCE non pubblica un tasso non può essere convertita, e la finestra di dialogo lo dice.
- **Acquisti, vendite e avvisi di prezzo non vengono convertiti.** Le loro cifre valgono, da quel momento, nella valuta in cui il titolo è mostrato - inseriscile come le riporta l'estratto del tuo broker.
- Dove la valuta di un titolo cambia - con l'interruttore o con una quotazione in un'altra valuta - le **statistiche a lungo termine** dei suoi sensori di prezzo, valore della posizione e guadagno vengono cancellate e ripartono da capo: Home Assistant non prosegue una serie la cui unità è cambiata.

## Logo personale, colore e link TradingView

- **Colore** - il colore con cui il titolo viene disegnato dove la scheda mostra i pesi di un portafoglio: nell'anello, sulla barra di allocazione e su un riquadro. Scegli uno dei colori di Home Assistant, oppure digita un valore come `#009999`. Se vuoto, la scheda ne sceglie uno.
- **Logo personale** - un'immagine tua, per un titolo senza logo o al posto di quello che ha: PNG, JPG, WebP, GIF o SVG, fino a 1 MB; un'immagine quadrata è l'ideale. Viene conservata nella tua cartella di configurazione, in `market_ticker_ultra/logos`, e mostrata anche con i loghi disattivati. Può recuperarla solo chi ha effettuato l'accesso a Home Assistant: la scheda riceve un indirizzo che Home Assistant ha firmato per un giorno, e ne ottiene uno nuovo per tempo - così una dashboard che resta aperta per settimane mantiene le sue immagini.
- **Link TradingView** - la scheda collega i dettagli di un titolo alla sua pagina su TradingView. Il simbolo viene ricavato da come la fonte chiama il titolo; il modulo mostra quello in uso, e accetta il tuo come lo scrive TradingView - la borsa, i due punti, il ticker, come `NASDAQ:AAPL`. Dove non si può ricavare nulla, la scheda non mostra alcun link piuttosto che uno a una pagina sbagliata.
