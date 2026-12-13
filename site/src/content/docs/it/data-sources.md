---
title: "Fonti dati"
description: "Quale fonte quota cosa, e cosa succede quando una è disattivata o non risponde."
---

| Fonte | Cosa le viene chiesto |
|---|---|
| **Yahoo Finance** | Azioni, fondi, indici, future, valute e criptovalute - e i grafici, i dati chiave, le notizie e le date dei risultati. |
| **Börse Frankfurt** | Quotazioni di Xetra e Francoforte, trovate tramite ISIN. |
| **Tassi di riferimento BCE** | Coppie di valute, una volta al giorno. |
| **Kraken** | Criptovalute. |
| **gold-api.com** | Prezzi spot di oro, argento, platino, palladio e rame. |

Nessuna richiede un account o una chiave. Alcune cose su come vengono usate:

- **Una fonte disattivata non viene interrogata.** La ricerca non vi trova nulla, e un titolo aggiunto da essa viene quotato da un'altra fonte che elenca lo stesso titolo - altrimenti mantiene il suo ultimo prezzo.
- **Una fonte che non risponde** viene sostituita allo stesso modo, finché dura: ogni titolo mantiene il suo ultimo prezzo, con l'ora a cui risale. Dopo tre interrogazioni fallite di seguito, una riparazione in **Impostazioni → Riparazioni** dice di quale fonte si tratta e perché. Non serve fare nulla - la riparazione scompare con la prossima risposta della fonte.
- **Grafici e dati chiave** arrivano dalla fonte propria del titolo, oppure da quella che la sostituisce. **Notizie e date dei risultati** arrivano da Yahoo Finance; per una quotazione di un'altra fonte, il titolo viene cercato lì tramite il suo ISIN.
- **I mercati chiusi** non vengono interrogati ogni pochi minuti per un prezzo che non può cambiare: quando tutti i mercati sono chiusi, i prezzi vengono recuperati al massimo ogni 30 minuti.

Le fonti si attivano e disattivano in [Impostazioni](../settings/) → 🌐 **Fonti dati**.
