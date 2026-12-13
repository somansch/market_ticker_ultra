---
title: "Formáty a animace"
description: "Osm formátů karty, portfolia jako položky, animace, cenové alarmy a srovnání."
---

| Formát | Co zobrazuje |
|---|---|
| **Běžící pás** | Běžící pás instrumentů: logo, název, cena a změna. |
| **Kompaktní řádek** | Jeden instrument po druhém, s denní křivkou, s přechodem na další. |
| **Karusel** | Dlaždice vedle sebe, kolik se jich vejde, s přechodem dál. |
| **Detaily** | [Detaily](../card-details/) jednoho instrumentu přímo na kartě, se šipkami pro přechod k ostatním. |
| **Portfolio** | Jedno [portfolio](../card-portfolio/): jeho podíly, jeho výkonnost vedle jeho indexu a jeho zprávy. |
| **Tabulka** | Instrumenty - nebo celá portfolia - jako řádky [tabulky](../card-table/), se sloupci, které si vyberete. |
| **Cenové alarmy** | Každý instrument s jeho limity a s tím, kde mezi nimi stojí cena. |
| **Srovnání** | Každý instrument jako čára: jeho změna v procentech za období. |

## Portfolia jako položky

V běžícím pásu, kompaktním řádku a karuselu lze **Položky** nastavit na **Portfolia**: jedna položka na portfolio, s jeho hodnotou v základní měně na místě ceny, dnešní změnou a - kde ji formát kreslí - křivkou jeho výkonnosti během dne. Kliknutí na portfolio otevře detaily jeho první pozice a šipky vyskakovacího okna pak vedou přes pozice tohoto portfolia.

## Animace

Kompaktní řádek a karusel se posouvají dál samy, s efektem podle vašeho výběru: **Posun**, **Prolínání**, **Rolování nahoru**, **Překlápěcí tabule** a **Prolnutí se zoomem** pro řádek, **Posun**, **Plynulé klouzání**, **Zaostření**, **Postupné zobrazení** a **Coverflow** pro karusel. **Délka** určuje, jak dlouho přechod trvá, **Sekund na instrument**, jak dlouho každý zůstane, a **Nekonečná smyčka** zařadí první hned za poslední. Obojí se pozastaví, dokud je ukazatel nad kartou.

![Kompaktní řádek přecházející dál s každým ze svých pěti efektů](/market_ticker_ultra/docs/market-ticker-card-animations-compact.gif)

![Karusel přecházející dál s každým ze svých pěti efektů](/market_ticker_ultra/docs/market-ticker-card-animations-carousel.gif)

## Cenové alarmy

Každý instrument karty v jednom řádku: symbol alarmu, jeho logo a název, dolní limit, pruh se značkou tam, kde stojí cena, a horní limit. Symbol má tři podoby - alarm nenastaven, alarm nastaven a alarm spuštěn - a dosažený limit převezme barvu alarmu. Uvedeny jsou i instrumenty bez alarmu, takže se alarm nastaví odtud jedním kliknutím na symbol (jen pro správce).

Jak alarmy fungují a kdo dostane zprávu, je na stránce [Cenové alarmy](../price-alerts/).

## Srovnání

Každý instrument karty jako čára: jak se jeho cena změnila od začátku období, v procentech - všechny začínají na nule, takže instrumenty s velmi rozdílnými cenami lze číst jeden vůči druhému. Karta přijme watchlist stejně jako portfolio nebo váš vlastní výběr pod **Instrumenty**; to, co držíte, nehraje roli a každá cena se počítá ve vlastní měně svého instrumentu.

![Srovnání čtyř výrobců aut za jeden rok: čára pro každého, období nad nimi a legenda se změnou každého z nich - kliknutí na položku skryje její čáru](/market_ticker_ultra/docs/market-ticker-card-comparison.gif)

Nad grafem jsou období a legenda se změnou každého instrumentu za období. Kliknutí na položku legendy její čáru vypne, druhé ji opět zapne a stupnice se řídí čarami, které zbývají - způsob, jak z mnoha číst jen několik. Každý instrument se kreslí svou vlastní [barvou](../instruments/#vlastní-logo-barva-a-odkaz-na-tradingview), pokud ji má. Nadpis, nabízená období a to, se kterým karta začíná, se nastavují pod Obsah → Výkonnost.
