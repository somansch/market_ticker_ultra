---
title: "De kaart"
description: "De kaart toevoegen, kiezen wat ze toont, wat een klik doet, haar grootte, gekoppelde kaarten en live bewerken."
---

Market Ticker Ultra brengt zijn eigen kaart mee (`custom:market-ticker-ultra-card`). Er is geen apart frontendpakket om te installeren: de kaart wordt met de integratie meegeleverd en registreert zichzelf, inclusief de vermelding onder **Instellingen → Dashboards → Bronnen**. Na een update van de integratie neemt elk geopend dashboard de nieuwe kaart vanzelf over zodra Home Assistant opnieuw is opgestart - de browser hoeft niet opnieuw te laden.

Voeg haar op de gewone manier toe - zoek naar "Market Ticker Ultra" in de kaartkiezer - of **op entiteit**: kies je de sensor van een instrument, dan wordt de kaart aangeboden als de details ervan, als compacte rij of als de koersalarmen ervan; kies je een van de sommen, dan worden de ticker, de portefeuille of alle koersalarmen aangeboden.

Je kunt de kaart, met haar editor, uitproberen op de [startpagina](../../#playground) van deze site.

## Wat de kaart toont

De kaart heeft acht [weergaven](../card-formats/): Ticker, Compacte rij, Carrousel, Details, Portefeuille, Tabel, Koersalarmen en Vergelijking.

Welke instrumenten een kaart toont, kies je met **Groepen** - één, meerdere of alle - of één voor één onder **Instrumenten**, in je eigen volgorde. **Volgorde** sorteert ze zoals in de lijst, op naam of op de verandering van vandaag; een tabel begint gesorteerd op naam, elke andere weergave zoals in de lijst.

## Bij klikken

Een klik op een instrument opent de [details in een pop-up](../card-details/). Met **Bij klikken** kan de klik in plaats daarvan de pagina van het instrument op TradingView openen, het in een Details-kaart ernaast tonen ([Gekoppelde kaarten](#gekoppelde-kaarten)), of met **Navigeer** naar een dashboard of een dashboardweergave naar keuze gaan.

## Kaartgrootte

In een weergave van het type **secties** neemt de kaart de breedte en hoogte die ze op haar tabblad **Indeling** krijgt. Wat een item toont - logo, symbool, naam, koers, verandering, curve - schakel je onder **Wat een item toont** (Instellingen → Inhoud), zodat een smalle kaart de naam kan weglaten ten gunste van het symbool, of de curve, en toch goed leesbaar blijft:

![Kaarten van verschillende breedtes naast elkaar: rijen met en zonder logo, naam of curve, een smalle ticker, en carrousels van verschillende groottes](/market_ticker_ultra/docs/market-ticker-card-mixed-sizing.gif)

## Gekoppelde kaarten

Links een lijst, rechts de details van waarop geklikt wordt: een kaart in elke weergave met items om op te klikken - de tabel, de ticker, de compacte rij, de carrousel, de portefeuille, de koersalarmen - kan haar instrument doorgeven aan een kaart in de weergave Details in plaats van de pop-up te openen.

1. Zet in de kaart van de lijst **Bij klikken** op **Tonen in Details-kaart** en geef haar een **Koppeling**: een naam naar keuze, zoals `watchlist`.
2. Voer in de Details-kaart dezelfde naam in onder **Koppeling**.

![Links een tabel van een watchlist en rechts een Details-kaart: elke klik op een rij markeert die en toont de grafiek, de kerncijfers en het nieuws van dat instrument in de Details-kaart](/market_ticker_ultra/docs/market-ticker-card-link-cards.gif)

Het getoonde instrument is in de lijst gemarkeerd, en de markering volgt wanneer je in de Details-kaart verder bladert met haar pijlen of haar lijst. Kaarten met verschillende namen zijn verschillende paren: een watchlist met haar Details-kaart en, daaronder, een portefeuille met een andere, elk onder een eigen naam. Meerdere Details-kaarten mogen dezelfde naam dragen, en meerdere lijsten ook.

De Details-kaart toont een instrument dat een van haar eigen instrumenten is - geef haar dezelfde **Groepen** of **Instrumenten** als de lijst. Wat gekozen is, geldt zolang de pagina open is; na opnieuw laden begint de Details-kaart met het instrument dat in haar editor is ingesteld.

## Live bewerken

Voor beheerders heeft de kaart drie knoppen: een **+** om een instrument toe te voegen, een **potlood** om er een te wijzigen - het hele [menu](../instruments/#een-instrument-wijzigen), van aankopen tot alarmen - en een **prullenbak** om er een na één bevestiging te verwijderen. Ze verschijnen zolang de aanwijzer boven een instrument staat, en staan rechtsboven in de details. Elke knop kan worden uitgeschakeld en heeft een eigen symbool, kleur en grootte.

![Een compacte rij van Apple: het potlood opent het menu van het instrument, een klik opent de Details-pop-up, de aanwijzer boven de grafiek toont de waarden van die dag, en de ogen verbergen indicatoren in de grafiek](/market_ticker_ultra/docs/market-ticker-card-actions.gif)
