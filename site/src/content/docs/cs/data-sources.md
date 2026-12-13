---
title: "Zdroje dat"
description: "Který zdroj dodává které kurzy a co se stane, když je některý vypnutý nebo neodpovídá."
---

| Zdroj | Na co se ho integrace ptá |
|---|---|
| **Yahoo Finance** | Akcie, fondy, indexy, futures, měny a kryptoměny - a grafy, klíčové ukazatele, zprávy a data výsledků. |
| **Börse Frankfurt** | Kotace Xetra a Frankfurt, nalezené podle ISIN. |
| **Referenční kurzy ECB** | Měnové páry, jednou denně. |
| **Kraken** | Kryptoměny. |
| **gold-api.com** | Spotové ceny zlata, stříbra, platiny, palladia a mědi. |

Žádný z nich nepotřebuje účet ani klíč. Několik věcí k tomu, jak se používají:

- **Na vypnutý zdroj se dotazy neposílají.** Vyhledávání v něm nic nenajde a instrumentu z něj přidanému dodává kurz jiný zdroj, který tentýž instrument uvádí - jinak si ponechá poslední kurz.
- **Zdroj, který neodpovídá**, je stejným způsobem zastoupen, dokud to trvá: každý instrument si ponechává svůj poslední kurz s časem, ze kterého pochází. Po třech neúspěšných dotazech po sobě oprava v **Nastavení → Opravy** řekne, o který zdroj jde a proč. Není nutné nic dělat - oprava zmizí s další odpovědí zdroje.
- **Grafy a klíčové ukazatele** pocházejí z vlastního zdroje instrumentu, nebo z toho, který jej zastupuje. **Zprávy a data výsledků** pocházejí z Yahoo Finance; pro kotaci z jiného zdroje se tam instrument dohledá podle ISIN.
- **Zavřené trhy** se nedotazují každých pár minut na cenu, která se nemůže změnit: když jsou všechny trhy zavřené, kurzy se načítají nejvýše jednou za 30 minut.

Zdroje se zapínají a vypínají v [Nastavení](../settings/) → 🌐 **Zdroje dat**.
