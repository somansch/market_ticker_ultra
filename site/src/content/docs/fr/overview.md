---
title: "Vue d'ensemble"
description: "Ce que fait Market Ticker Ultra pour Home Assistant, à qui il s'adresse, et le démarrage rapide."
---

La plupart des façons d'amener des cours de bourse dans Home Assistant commencent par un compte quelque part et une clé API à coller, une limite de requêtes quotidienne à respecter, et un capteur par symbole dont il reste à faire quelque chose qui vaille le coup d'œil. Market Ticker Ultra interroge plutôt des sources publiques - Yahoo Finance, Börse Frankfurt, la Banque centrale européenne, Kraken et gold-api.com - et apporte sa propre carte de tableau de bord : un portefeuille est au mur en quelques minutes.

![Un tableau de bord avec tous les formats de la carte : un bandeau défilant en haut, une ligne compacte, un carrousel de tuiles, un portefeuille avec son anneau, sa performance face au S&P 500 et ses actualités, les alertes de cours, et les détails d'Apple avec chandeliers, indicateurs, chiffres clés et la position avec ses achats et ses ventes](/market_ticker_ultra/docs/market-ticker-card-overview.gif)

Les raisons habituelles de l'utiliser :

- **Voir les marchés d'un coup d'œil** - un bandeau défilant, une ligne compacte, un carrousel de tuiles, un [tableau](card-table/) avec les colonnes de votre choix ou les détails complets d'un instrument, avec des [animations](card-formats/#animations) pour passer d'un instrument au suivant.
- **Suivre tout type d'instrument** - actions, fonds, ETF, indices, contrats à terme, paires de devises, cryptomonnaies et métaux précieux, trouvés par nom, par symbole ou par ISIN ([Instruments](instruments/)).
- **Garder la trace de ce que vous détenez** - saisissez vos achats et vos ventes, et chaque position reçoit sa valeur et sa plus-value sous forme de capteurs, avec ce que les ventes ont réalisé et ce qui a été payé en frais et en taxes ([Achats et ventes](positions/)).
- **Plusieurs portefeuilles et listes de suivi** - regroupez vos instruments comme le font vos courtiers, chaque portefeuille additionné dans une devise de référence et comparé à un indice de votre choix, comme le S&P 500 ([Configuration](setup/)).
- **Tous vos portefeuilles en une vue** - un tableau ou un bandeau avec une ligne par portefeuille : sa valeur, ce que la journée lui a fait et ce qu'il a gagné, et ses positions à un clic ([Le tableau](card-table/)).
- **Être prévenu quand un cours est atteint** - des [alertes de cours](price-alerts/) sous forme de capteurs binaires, annoncées sur votre téléphone, par une messagerie, par un service d'e-mail ou lues sur un haut-parleur Sonos, avec des textes que vous écrivez vous-même.
- **Lire les actualités de ce que vous détenez** - les titres les plus récents pour chaque instrument et pour un portefeuille entier, ceux que vous n'avez pas encore vus étant comptés et signalés ([Actualités](news/)).
- **Savoir quand tombent les prochains résultats trimestriels** - la date des résultats dans les détails, signalée lorsqu'elle n'est qu'une estimation.
- **Une liste à côté de ses détails** - un clic dans un tableau, un bandeau, un portefeuille ou les alertes de cours affiche l'instrument dans une carte Détails placée à côté ; chaque liste a la sienne ([Les détails et le pop-up](card-details/)).
- **Comparer ce que vous suivez** - chaque instrument d'une liste de suivi ou d'un portefeuille sous forme de ligne de sa variation sur une période, chacune masquée et réaffichée depuis la légende ([Formats](card-formats/)).
- **Tout depuis la carte** - ajoutez, modifiez et supprimez des instruments, saisissez un achat ou définissez une alerte sans quitter le tableau de bord ([La carte](card/)).
- **Une carte à votre image, sans YAML** - chaque couleur, police, symbole et fond se règle dans l'interface, sans YAML et sans card-mod ([L'éditeur visuel](card-editor/)).

**Note d'architecture :** un portefeuille ou une liste de suivi est une entrée de configuration, et chaque instrument qu'il contient est une sous-entrée de cette entrée - le même schéma que Home Assistant utilise pour ses propres intégrations à sous-éléments. Chaque instrument est un appareil à part entière avec ses propres capteurs, que l'on trouve par la recherche sous **Paramètres → Appareils et services**, et que l'on modifie depuis son propre menu à cet endroit.

## Démarrage rapide

1. **Installez** via le [Marketplace (HACS)](installation/#marketplace-hacs) ou [manuellement](installation/#installation-manuelle).
2. **Paramètres → Appareils et services → Ajouter une intégration → « Market Ticker Ultra »** - cela règle les paramètres communs : intervalle de mise à jour, devise de référence, logos et sources ([Configuration](setup/)). Un premier portefeuille et une première liste de suivi sont créés en même temps.
3. Sur la page de l'intégration, cliquez sur **Ajouter un instrument** sur un portefeuille ou une liste de suivi, recherchez-le, choisissez la cotation et saisissez ce que vous détenez - ou rien, pour simplement le suivre ([Instruments](instruments/)).
4. Ajoutez la [carte de tableau de bord](card/) - recherchez « Market Ticker Ultra » dans le sélecteur de cartes, ou choisissez l'une des entités de l'intégration et prenez l'une des cartes suggérées pour elle.
5. Vous voulez être prévenu quand un cours est atteint ? Définissez une [alerte de cours](price-alerts/) sur l'instrument et choisissez les destinataires dans les [paramètres](settings/).

C'est toute la mise en place. Les autres pages décrivent plus en détail chaque fonctionnalité et chaque option.
