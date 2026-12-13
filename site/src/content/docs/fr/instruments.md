---
title: "Instruments"
description: "Ajouter un instrument, son menu, une autre cotation ou devise, et son logo personnel, sa couleur et son lien TradingView."
---

## Ajouter un instrument

Cliquez sur **Ajouter un instrument** sur le groupe auquel il doit appartenir.

1. **Trouver un instrument** - recherchez par nom, par symbole ou par ISIN : *Apple*, *AAPL*, *US0378331005*, *S&P 500*, *EUR/USD*, *BTC*, *or*. Toutes les sources activées sont interrogées en même temps.
2. **Choisir la cotation** - un même instrument est souvent coté sur plusieurs bourses et sources, dans différentes devises. Chaque ligne se termine par le dernier cours à cet endroit et sa provenance ; une date après un cours signifie qu'il ne date pas d'aujourd'hui. **Convertir en** votre devise de référence affiche dans la vôtre une cotation dans une autre devise - voir [Autre cotation, autre devise](#autre-cotation-autre-devise).
3. **Votre position** - la quantité, le prix d'achat unitaire et, facultativement, la date, les frais et les taxes. Laissez tout vide pour simplement suivre l'instrument.

## Modifier un instrument

Chaque instrument a son propre menu : **Paramètres → Appareils et services → Market Ticker Ultra**, les trois points sur l'instrument, **Reconfigurer** - ou le crayon sur la [carte](../card/#édition-directe). L'en-tête du menu résume ce qui est détenu :

![Le menu d'Apple : Renommer, Changer de cotation, Déplacer vers un autre groupe, Ajouter un achat, Ajouter une vente, Modifier un achat ou une vente, Supprimer des achats et ventes, Alertes de cours, Couleur, Devise, Logo personnel et Lien TradingView, sous une ligne indiquant les achats saisis, la quantité détenue, le prix moyen et ce qui a été réalisé](../../../assets/docs/market-ticker-card-live-edit.jpg)

| Entrée | Ce qu'elle fait |
|---|---|
| ✏️ **Renommer** | Le nom que portent son appareil et ses capteurs. |
| 🏛️ **Changer de cotation** | Une autre bourse ou source pour le même instrument - voir [ci-dessous](#autre-cotation-autre-devise). |
| 📂 **Déplacer vers un autre groupe** | Vers un autre portefeuille ou une autre liste de suivi. Ses capteurs restent les mêmes. |
| ➕ **Ajouter un achat** | Un achat de plus - voir [Achats et ventes](../positions/). |
| ➖ **Ajouter une vente** | Une vente. Proposée tant que quelque chose est détenu. |
| ✏️ **Modifier un achat ou une vente** | Choisissez-en un et corrigez sa quantité, son prix, sa date, ses frais ou ses taxes - ou retirez-le. |
| 🗑️ **Supprimer des achats et ventes** | Cochez ce qui doit disparaître. Tout supprimer laisse un instrument simplement suivi. |
| 🔔 **Alertes de cours** | Un seuil bas et un seuil haut - voir [Alertes de cours](../price-alerts/). |
| 💱 **Devise** | Affiché dans la devise de référence, ou dans celle de sa bourse - voir [ci-dessous](#autre-cotation-autre-devise). |
| 🎨 **Couleur**, 🖼️ **Logo personnel**, 📈 **Lien TradingView** | Voir [ci-dessous](#logo-personnel-couleur-et-lien-tradingview). |

## Autre cotation, autre devise

Une action est souvent cotée sur plusieurs bourses, et toutes ne l'échangent pas beaucoup : une cotation avec une poignée de cours par jour donne un graphique fait de quelques traits droits. Deux entrées du menu sont là pour cela.

- **Changer de cotation** recherche à nouveau l'instrument - par son ISIN quand il est connu, sinon par son nom - et vous laisse choisir une autre bourse ou source dans la même liste que lors de l'ajout. Son nom, ses achats et ventes, ses alertes, sa couleur, son logo et ses capteurs restent ; le lien TradingView suit la nouvelle cotation.
- **Devise** n'a qu'un interrupteur, **Convertir en** votre devise de référence. Activé, un instrument coté dans une autre devise est affiché dans la vôtre : son cours, sa clôture précédente, ses fourchettes du jour et sur 52 semaines, sa capitalisation et son BPA au taux de référence du jour de la Banque centrale européenne, et chaque point de son graphique au taux de son propre jour. Le même interrupteur se trouve sous la liste des cotations, de sorte qu'une cotation dans une autre devise peut être choisie et convertie en une seule étape.

Ce qu'il faut savoir d'un instrument converti :

- Ce n'est **pas le cours auquel il se négocie** dans votre devise. La BCE fixe un taux par jour ouvré ; entre deux fixations, le chiffre ne bouge qu'avec l'action.
- Sa **variation inclut celle de la devise** : une action qui gagne 1 % pendant que sa devise perd 1 % ne bouge pas.
- Le taux provient des taux de référence de l'euro de la BCE ; une devise est donc convertie dans une autre en passant par l'euro. Une devise pour laquelle la BCE ne publie pas de taux ne peut pas être convertie, et la boîte de dialogue le dit.
- **Les achats, les ventes et les alertes de cours ne sont pas convertis.** Leurs chiffres valent désormais dans la devise dans laquelle l'instrument est affiché - saisissez-les tels qu'ils figurent sur le relevé de votre courtier.
- Quand la devise d'un instrument change - par l'interrupteur ou par une cotation dans une autre devise - les **statistiques à long terme** de ses capteurs de cours, de valeur de la position et de plus-value sont effacées et repartent de zéro : Home Assistant ne poursuit pas une série dont l'unité a changé.

## Logo personnel, couleur et lien TradingView

- **Couleur** - la couleur dans laquelle l'instrument est dessiné là où la carte montre les parts d'un portefeuille : dans l'anneau, sur la barre des parts et sur une tuile. Choisissez l'une des couleurs de Home Assistant, ou saisissez une valeur comme `#009999`. Vide, la carte en choisit une.
- **Logo personnel** - une image à vous, pour un instrument sans logo ou à la place du sien : PNG, JPG, WebP, GIF ou SVG, jusqu'à 1 Mo, une image carrée convient le mieux. Elle est conservée dans votre dossier de configuration, sous `market_ticker_ultra/logos`, et affichée même logos désactivés. Seule une personne connectée à Home Assistant peut la récupérer : la carte reçoit une adresse que Home Assistant a signée pour un jour, et en obtient une nouvelle à temps - un tableau de bord qui reste ouvert pendant des semaines garde donc ses images.
- **Lien TradingView** - la carte relie les détails d'un instrument à sa page sur TradingView. Le symbole nécessaire est déterminé à partir du nom que la source donne à l'instrument ; le formulaire indique celui qui est utilisé, et accepte le vôtre tel que TradingView l'écrit - la bourse, deux-points, le ticker, comme `NASDAQ:AAPL`. Quand rien ne peut être déterminé, la carte n'affiche aucun lien plutôt qu'un lien vers une mauvaise page.
