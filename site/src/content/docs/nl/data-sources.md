---
title: "Gegevensbronnen"
description: "Welke bron wat noteert, en wat er gebeurt als er een is uitgeschakeld of niet antwoordt."
---

| Bron | Waarvoor ze wordt geraadpleegd |
|---|---|
| **Yahoo Finance** | Aandelen, fondsen, indices, futures, valuta's en cryptomunten - en de grafieken, de kerncijfers, het nieuws en de data van de cijfers. |
| **Börse Frankfurt** | Noteringen op Xetra en Frankfurt, gevonden op ISIN. |
| **ECB-referentiekoersen** | Valutaparen, eenmaal per dag. |
| **Kraken** | Cryptomunten. |
| **gold-api.com** | Spotprijzen van goud, zilver, platina, palladium en koper. |

Geen van die bronnen heeft een account of een sleutel nodig. Een paar dingen over hoe ze worden gebruikt:

- **Een uitgeschakelde bron wordt niet geraadpleegd.** De zoekopdracht vindt daar niets, en een instrument dat via die bron is toegevoegd, krijgt zijn koers van een andere bron die hetzelfde instrument noteert - of behoudt zijn laatste koers.
- **Een bron die niet antwoordt** wordt op dezelfde manier vervangen, zolang dat duurt: elk instrument behoudt zijn laatste koers, met het bijbehorende tijdstip. Na drie mislukte pogingen achter elkaar zegt een reparatie onder **Instellingen → Reparaties** welke bron het is en waarom. Je hoeft niets te doen - de reparatie verdwijnt met het volgende antwoord van de bron.
- **Grafieken en kerncijfers** komen van de eigen bron van het instrument, of van de bron die haar vervangt. **Nieuws en de data van de cijfers** komen van Yahoo Finance; voor een notering van een andere bron wordt het instrument daar op ISIN opgezocht.
- **Gesloten markten** worden niet om de paar minuten gevraagd naar een koers die niet kan veranderen: zolang alle markten gesloten zijn, worden de koersen hoogstens elke 30 minuten opgehaald.

De bronnen schakel je in en uit onder [Instellingen](../settings/) → 🌐 **Gegevensbronnen**.
