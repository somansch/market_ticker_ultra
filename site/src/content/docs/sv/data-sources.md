---
title: "Datakällor"
description: "Vilken källa som ger kurs för vad, och vad som händer när en är avstängd eller inte svarar."
---

| Källa | Vad den tillfrågas om |
|---|---|
| **Yahoo Finance** | Aktier, fonder, index, terminer, valutor och kryptovalutor – samt diagrammen, nyckeltalen, nyheterna och rapportdagarna. |
| **Börse Frankfurt** | Noteringar på Xetra och i Frankfurt, som hittas via ISIN. |
| **ECB:s referenskurser** | Valutapar, en gång om dagen. |
| **Kraken** | Kryptovalutor. |
| **gold-api.com** | Spotpriser för guld, silver, platina, palladium och koppar. |

Ingen av dem kräver ett konto eller en nyckel. Några saker om hur de används:

- **En avstängd källa tillfrågas inte.** Sökningen hittar inget där, och ett instrument som lades till från den får kurs från en annan källa som listar samma instrument – eller behåller sin senaste kurs.
- **En källa som inte svarar** ersätts på samma sätt så länge det varar: varje instrument behåller sin senaste kurs, med tiden den är från. Efter tre misslyckade hämtningar i rad säger en lagning under **Inställningar → Lagningar** vilken källa det gäller och varför. Inget behöver göras – lagningen försvinner med källans nästa svar.
- **Diagram och nyckeltal** kommer från instrumentets egen källa, eller från den som ersätter den. **Nyheter och rapportdagar** kommer från Yahoo Finance; för en notering från en annan källa slås instrumentet upp där via sitt ISIN.
- **Stängda marknader** tillfrågas inte med några minuters mellanrum om en kurs som inte kan ändras: när alla marknader är stängda hämtas kurserna högst var 30:e minut.

Källorna slås på och av under [Inställningar](../settings/) → 🌐 **Datakällor**.
