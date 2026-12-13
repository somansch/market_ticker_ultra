---
title: "Nákupy a prodeje"
description: "Zadávání nákupů a prodejů, jak se započítávají a co ukazuje pozice."
---

To, co držíte, zadejte při [přidávání instrumentu](../instruments/), nebo později z jeho nabídky: **Přidat nákup**, **Přidat prodej**, **Změnit nákup nebo prodej** a **Odebrat nákupy a prodeje**.

Nákup i prodej mají množství větší než nula, cenu za kus a volitelně datum, poplatky a daně. **Potom přidat další** otevře stejný formulář znovu, pro několik najednou.

- **Prodej** ponechává pozici na průměrné ceně zaplacené do té doby a to, co vynesl nad tento průměr, je **realizovaný zisk**. Prodej většího množství, než držíte, je odmítnut. Jeho datum je dnešek, pokud nezadáte jiné.
- **Datum** určuje pořadí, v jakém se nákupy a prodeje započítávají: prodej bere jen z toho, co bylo nakoupeno před ním. Nákup bez data se počítá jako první.
- **Nákup ve watchlistu** přesune instrument do portfolia - do některého, které máte, nebo do nového, vytvořeného na místě, prvního nebo dalšího. Jeho senzory zůstanou stejné.
- **Prodej všeho** se zeptá, co dál: ponechat instrument v portfoliu, přesunout jej do watchlistu, nebo jej odebrat. Jeho nákupy a prodeje jdou v každém případě s ním, a s nimi i to, co vydělal.
- **Změna některého z nich** jej ponechá tím, čím byl - nákup zůstane nákupem, prodej prodejem. Změna, po které by prodej odebral víc, než bylo v jeho den v držení, je odmítnuta, stejně jako odebrání nákupu, o který se opírá pozdější prodej. Na [kartě](../card-details/) otevře kliknutí na nákup nebo prodej v detailech přímo jeho formulář.

## Co ukazuje pozice

Instrument v portfoliu, ze kterého něco držíte, dostane senzor **Hodnota pozice** a senzor **Zisk**, v měně instrumentu - viz [Entity](../entities/). Portfolio sčítá své pozice v základní měně ([Měny a výkonnost](../currencies/)).

Na kartě ukazují detaily pozici s jejími nákupy a prodeji jeden po druhém:

![Moje pozice pro Apple: 10 kusů, jejich hodnota a zisk, řádek s průměrnou cenou, změnou za jeden týden, tím, co bylo realizováno, a poplatky, a pod ním jeden prodej a dva nákupy se dnem, množstvím, cenou a částkou](../../../assets/docs/market-ticker-card-purchase-sale-detail.jpg)
