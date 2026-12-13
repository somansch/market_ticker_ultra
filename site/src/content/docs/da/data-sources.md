---
title: "Datakilder"
description: "Hvilken kilde der giver kurs på hvad, og hvad der sker, når en er slået fra eller ikke svarer."
---

| Kilde | Hvad den bliver spurgt om |
|---|---|
| **Yahoo Finance** | Aktier, fonde, indeks, futures, valutaer og kryptovalutaer - og graferne, nøgletallene, nyhederne og regnskabsdatoerne. |
| **Börse Frankfurt** | Noteringer på Xetra og i Frankfurt, fundet via ISIN. |
| **ECB-referencekurser** | Valutapar, én gang om dagen. |
| **Kraken** | Kryptovalutaer. |
| **gold-api.com** | Spotpriser på guld, sølv, platin, palladium og kobber. |

Ingen af dem kræver en konto eller en nøgle. Et par ting om, hvordan de bruges:

- **En kilde, der er slået fra, bliver ikke spurgt.** Søgningen finder intet der, og et instrument, der blev tilføjet derfra, får kurs fra en anden kilde, der har samme instrument - eller beholder sin seneste kurs.
- **En kilde, der ikke svarer**, bliver afløst på samme måde, så længe det varer: hvert instrument beholder sin seneste kurs med tidspunktet, den er fra. Efter tre mislykkede forespørgsler i træk siger en reparation under **Indstillinger → Reparationer**, hvilken kilde det er og hvorfor. Du behøver ikke gøre noget - reparationen forsvinder med kildens næste svar.
- **Grafer og nøgletal** kommer fra instrumentets egen kilde eller fra den, der træder til for den. **Nyheder og regnskabsdatoer** kommer fra Yahoo Finance; for en notering fra en anden kilde slås instrumentet op der via dets ISIN.
- **Lukkede markeder** bliver ikke spurgt med få minutters mellemrum om en kurs, der ikke kan ændre sig: mens alle markeder er lukkede, hentes kurserne højst hvert 30. minut.

Kilderne slås til og fra under [Indstillinger](../settings/) → 🌐 **Datakilder**.
