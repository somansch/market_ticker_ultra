---
title: "Portfolio"
description: "Formát Portfolio: podíly jako prstenec, pruh nebo dlaždice a výkonnost vedle indexu."
---

Formát Portfolio zobrazuje jedno portfolio - jeho součet v základní měně, podíl a hodnotu každé pozice, jeho [výkonnost](../currencies/#výkonnost) vedle jeho indexu a jeho [zprávy](../news/). **Vizualizace** určuje, jak se podíly vykreslí:

- **Prstenec** - podíl každé pozice v její [barvě](../instruments/#vlastní-logo-barva-a-odkaz-na-tradingview), součet uprostřed.
- **Pruh podílů** - stejné podíly jako jeden pruh.
- **Dlaždice** - každá pozice jako dlaždice o velikosti jejího podílu, v její barvě, s její hodnotou.
- **Žádná** - jen seznam. Je-li zapnutý **Přepínač**, tlačítko na kartě jej přepíná mezi volbami **Alokace** (podíl a hodnota) a **Zisk** (v procentech a jako částka, s pruhem).

Kliknutí na část prstence, pruhu nebo na dlaždici otevře detaily dané pozice.

![Formát Portfolio čtyřmi způsoby: prstenec, pruh podílů, dlaždice a seznam bez vizualizace, jednou s alokací a jednou se zisky](../../../assets/docs/market-ticker-card-portfolio.jpg)

## Výkonnost

Pod podíly je **výkonnost**: výnos portfolia za zvolené období jako čára, index jeho skupiny jako druhá. **Čáry** (Obsah → Výkonnost) lze nastavit na **Jednotlivé pozice**: čára pro každou pozici na místě čáry portfolia, v barvě, jakou má její podíl nahoře, s výnosem každé pozice v legendě. Každá se měří stejně jako portfolio - časově váženě, takže nákup ani prodej není zisk - a pozice nakoupená během období začíná tam, kde byla nakoupena.

![Výkonnost portfolia za jeden rok s čárou pro každou z jeho pěti pozic, každá ve vlastní barvě a se svým výnosem v legendě](../../../assets/docs/market-ticker-card-portfolio-performance.jpg)

**Graf zobrazuje** lze nastavit na **Zisk v měně**: graf, jeho stupnice a legenda pak místo výnosu uvádějí, kolik bylo získáno v měně portfolia – změnu hodnoty bez toho, co bylo v období nakoupeno nebo prodáno. Index se kreslí jen u výnosu.

![Výkonnost portfolia za jeden rok jako zisk v měně, s čárou a částkou pro každou z jeho pěti pozic](../../../assets/docs/market-ticker-card-portfolio-gain.jpg)

**Druhý údaj** přidá v legendě za každý údaj ten druhý v závorce: zisk za výnos, nebo výnos za zisk. Oba se nemusí vyvíjet stejně: výnos je časově vážený, zisk závisí na tom, kolik peněz v portfoliu právě bylo.

![Výkonnost portfolia vedle jeho indexu, se ziskem v měně v závorce za výnosem portfolia](../../../assets/docs/market-ticker-card-portfolio-second-figure.jpg)

Kliknutí na položku legendy její čáru vypne, druhé ji opět zapne - portfolio, index nebo jednotlivou pozici. Stupnice se řídí čarami, které zbývají. Výběr platí, dokud je stránka otevřená.
