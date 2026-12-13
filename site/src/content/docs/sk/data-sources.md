---
title: "Zdroje údajov"
description: "Ktorý zdroj dodáva aké kurzy a čo sa stane, keď je niektorý vypnutý alebo neodpovedá."
---

| Zdroj | Na čo sa používa |
|---|---|
| **Yahoo Finance** | Akcie, fondy, indexy, futures, meny a kryptomeny - a grafy, kľúčové ukazovatele, správy a dátumy výsledkov. |
| **Börse Frankfurt** | Kótovania na Xetra a vo Frankfurte, nájdené podľa ISIN. |
| **Referenčné kurzy ECB** | Menové páry, raz denne. |
| **Kraken** | Kryptomeny. |
| **gold-api.com** | Spotové ceny zlata, striebra, platiny, paládia a medi. |

Žiadny z nich nepotrebuje účet ani kľúč. Niekoľko vecí o tom, ako sa používajú:

- **Vypnutý zdroj sa nepoužíva.** Vyhľadávanie v ňom nič nenájde a inštrument pridaný z neho dostane kurz z iného zdroja, ktorý ten istý inštrument uvádza - alebo si ponechá posledný kurz.
- **Zdroj, ktorý neodpovedá,** sa zastúpi rovnako, kým to trvá: každý inštrument si ponechá posledný kurz s časom, z ktorého pochádza. Po troch neúspešných načítaniach za sebou oprava v **Nastavenia → Opravy** oznámi, o ktorý zdroj ide a prečo. Netreba nič robiť - oprava zmizne s ďalšou odpoveďou zdroja.
- **Grafy a kľúčové ukazovatele** pochádzajú z vlastného zdroja inštrumentu alebo z toho, ktorý ho zastupuje. **Správy a dátumy výsledkov** pochádzajú z Yahoo Finance; pri kótovaní z iného zdroja sa tam inštrument vyhľadá podľa ISIN.
- **Zatvorené trhy** sa nedopytujú každých pár minút na cenu, ktorá sa nemôže zmeniť: keď sú všetky trhy zatvorené, kurzy sa načítavajú najviac raz za 30 minút.

Zdroje sa zapínajú a vypínajú v časti [Nastavenia](../settings/) → 🌐 **Zdroje údajov**.
