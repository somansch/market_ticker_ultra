---
title: "La carte"
description: "Ajouter la carte, choisir ce qu'elle affiche, ce que fait un clic, sa taille, les cartes liées et l'édition directe."
---

Market Ticker Ultra embarque sa propre carte (`custom:market-ticker-ultra-card`). Il n'y a pas de paquet frontend séparé à installer : elle est livrée avec l'intégration et s'enregistre elle-même, y compris l'entrée sous **Paramètres → Tableaux de bord → Ressources**. Après une mise à jour de l'intégration, chaque tableau de bord ouvert prend la nouvelle carte de lui-même une fois Home Assistant redémarré - sans recharger le navigateur.

Ajoutez-la de la façon habituelle - recherchez « Market Ticker Ultra » dans le sélecteur de cartes - ou **par entité** : choisir le capteur d'un instrument propose la carte sous forme de ses détails, d'une ligne compacte ou de ses alertes de cours ; choisir l'une des sommes propose le bandeau, le portefeuille ou toutes les alertes de cours.

Vous pouvez essayer la carte, avec son éditeur, sur la [page d'accueil](../../#playground) de ce site.

## Ce qu'elle affiche

La carte a huit [formats](../card-formats/) : Bandeau, Ligne compacte, Carrousel, Détails, Portefeuille, Tableau, Alertes de cours et Comparaison.

Les instruments qu'une carte affiche se choisissent par **Groupes** - un, plusieurs ou tous - ou un par un sous **Instruments**, dans l'ordre que vous voulez. **Ordre** les trie selon l'ordre de la liste, par nom ou par variation du jour ; un tableau commence trié par nom, tous les autres formats dans l'ordre de la liste.

## Au clic

Un clic sur un instrument ouvre ses [détails dans un pop-up](../card-details/). **Au clic** peut à la place lui faire ouvrir la page de l'instrument sur TradingView, l'afficher dans une carte Détails placée à côté ([Cartes liées](#cartes-liées)), ou **Naviguer** vers un tableau de bord ou une vue de votre choix.

## Taille de la carte

Dans une vue en **sections**, la carte prend la largeur et la hauteur qui lui sont données dans son onglet **Mise en page**. Ce qu'une entrée affiche - logo, symbole, nom, cours, variation, courbe - s'active sous **Contenu d'une entrée** (Paramètres → Contenu) ; une carte étroite peut ainsi abandonner le nom au profit du symbole, ou la courbe, et rester lisible :

![Des cartes de différentes largeurs côte à côte : des lignes avec et sans logo, nom ou courbe, un bandeau étroit, et des carrousels de différentes tailles](/market_ticker_ultra/docs/market-ticker-card-mixed-sizing.gif)

## Cartes liées

Une liste à gauche, les détails de ce qui est cliqué à droite : une carte dans n'importe quel format à entrées cliquables - le tableau, le bandeau, la ligne compacte, le carrousel, le portefeuille, les alertes de cours - peut transmettre son instrument à une carte au format Détails au lieu d'ouvrir le pop-up.

1. Dans la carte de la liste, réglez **Au clic** sur **Afficher dans la carte Détails** et donnez-lui une **Liaison** : un nom de votre choix, comme `watchlist`.
2. Dans la carte Détails, saisissez le même nom sous **Liaison**.

![Un tableau d'une liste de suivi à gauche et une carte Détails à droite : chaque clic sur une ligne la marque et affiche le graphique, les chiffres clés et les actualités de cet instrument dans la carte Détails](/market_ticker_ultra/docs/market-ticker-card-link-cards.gif)

L'instrument affiché est marqué dans la liste, et la marque suit quand on parcourt la carte Détails avec ses flèches ou sa liste. Des cartes aux noms différents forment des paires différentes : une liste de suivi avec sa carte Détails et, en dessous, un portefeuille avec une autre, chacune sous son propre nom. Plusieurs cartes Détails peuvent porter le même nom, et plusieurs listes aussi.

La carte Détails affiche un instrument qui fait partie des siens - donnez-lui les mêmes **Groupes** ou **Instruments** qu'à la liste. Ce qui a été choisi vaut tant que la page reste ouverte ; après un rechargement, la carte Détails commence par l'instrument défini dans son éditeur.

## Édition directe

Pour les administrateurs, la carte porte trois boutons : un **+** pour ajouter un instrument, un **crayon** pour en modifier un - tout son [menu](../instruments/#modifier-un-instrument), des achats aux alertes - et une **corbeille** pour en supprimer un après une seule demande de confirmation. Ils apparaissent tant que le pointeur est sur un instrument, et se trouvent en haut à droite des détails. Chacun peut être désactivé, et a son propre symbole, sa couleur et sa taille.

![Une ligne compacte d'Apple : son crayon ouvre le menu de l'instrument, un clic ouvre le pop-up de détails, le pointeur sur le graphique montre les valeurs de ce jour, et les yeux masquent des indicateurs dans le graphique](/market_ticker_ultra/docs/market-ticker-card-actions.gif)
