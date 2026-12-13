---
title: "Datakilder"
description: "Hvilken kilde som gir kurs på hva, og hva som skjer når en er slått av eller ikke svarer."
---

| Kilde | Hva den blir spurt om |
|---|---|
| **Yahoo Finance** | Aksjer, fond, indekser, futures, valutaer og kryptovaluta – og diagrammene, nøkkeltallene, nyhetene og rapportdatoene. |
| **Börse Frankfurt** | Noteringer på Xetra og i Frankfurt, funnet via ISIN. |
| **ESBs referansekurser** | Valutapar, én gang om dagen. |
| **Kraken** | Kryptovaluta. |
| **gold-api.com** | Spotpriser på gull, sølv, platina, palladium og kobber. |

Ingen av dem trenger en konto eller en nøkkel. Noen ting om hvordan de brukes:

- **En kilde som er slått av, blir ikke spurt.** Søket finner ingenting der, og et instrument som ble lagt til derfra, får kurs fra en annen kilde som har det samme instrumentet – eller beholder sin siste kurs.
- **En kilde som ikke svarer**, erstattes på samme måte så lenge det varer: hvert instrument beholder sin siste kurs, med tidspunktet den er fra. Etter tre mislykkede forespørsler på rad sier en reparasjon under **Innstillinger → Reparasjoner** hvilken kilde det er, og hvorfor. Du trenger ikke gjøre noe – reparasjonen forsvinner med kildens neste svar.
- **Diagrammer og nøkkeltall** kommer fra instrumentets egen kilde, eller fra den som trer inn for den. **Nyheter og rapportdatoer** kommer fra Yahoo Finance; for en notering fra en annen kilde slås instrumentet opp der via ISIN.
- **Stengte markeder** blir ikke spurt med noen minutters mellomrom om en kurs som ikke kan endre seg: mens alle markeder er stengt, hentes kursene høyst hvert 30. minutt.

Kildene slås av og på under [Innstillinger](../settings/) → 🌐 **Datakilder**.
