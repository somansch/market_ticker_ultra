---
title: "Formats et animations"
description: "Les huit formats de la carte, les portefeuilles comme entrées, les animations, les alertes de cours et la comparaison."
---

| Format | Ce qu'il affiche |
|---|---|
| **Bandeau** | Une bande défilante d'instruments : logo, nom, cours et variation. |
| **Ligne compacte** | Un instrument à la fois, avec la courbe du jour, puis le suivant. |
| **Carrousel** | Des tuiles côte à côte, autant qu'il en tient, qui avancent. |
| **Détails** | Les [détails](../card-details/) d'un instrument sur la carte elle-même, avec des flèches pour parcourir les autres. |
| **Portefeuille** | Un [portefeuille](../card-portfolio/) : ses parts, sa performance à côté de son indice, et ses actualités. |
| **Tableau** | Des instruments - ou des portefeuilles entiers - comme lignes d'un [tableau](../card-table/), avec les colonnes de votre choix. |
| **Alertes de cours** | Chaque instrument avec ses seuils, et la place du cours entre eux. |
| **Comparaison** | Chaque instrument sous forme de ligne : sa variation en pourcentage sur une période. |

## Portefeuilles comme entrées

Dans le bandeau, la ligne compacte et le carrousel, **Entrées** peut être réglé sur **Portefeuilles** : une entrée par portefeuille, avec sa valeur dans la devise de référence à la place du cours, la variation du jour, et - là où le format en trace une - la courbe de sa performance sur la journée. Un clic sur un portefeuille ouvre les détails de sa première position, et les flèches du pop-up mènent ensuite à travers les positions de ce portefeuille.

## Animations

La ligne compacte et le carrousel avancent d'eux-mêmes, avec l'effet de votre choix : **Glissement**, **Fondu enchaîné**, **Défilement vertical**, **Volets** et **Fondu zoomé** pour la ligne, **Glissement**, **Glissement continu**, **Focus**, **Apparition échelonnée** et **Coverflow** pour le carrousel. **Durée** règle le temps que prend le changement, **Secondes par instrument** le temps que chacun reste affiché, et **Boucle infinie** place le premier juste après le dernier. Les deux se mettent en pause tant que le pointeur est sur la carte.

![La ligne compacte qui avance avec chacun de ses cinq effets](/market_ticker_ultra/docs/market-ticker-card-animations-compact.gif)

![Le carrousel qui avance avec chacun de ses cinq effets](/market_ticker_ultra/docs/market-ticker-card-animations-carousel.gif)

## Alertes de cours

Chaque instrument de la carte sur une ligne : le symbole d'alerte, son logo et son nom, le seuil bas, une piste avec un repère à la place du cours, et le seuil haut. Le symbole a trois apparences - aucune alerte définie, une alerte définie, et une alerte déclenchée - et un seuil atteint prend la couleur de l'alerte. Les instruments sans alerte sont listés eux aussi ; une alerte se définit donc d'ici en un clic sur le symbole (administrateurs uniquement).

Le fonctionnement des alertes et les destinataires sont décrits sur la page [Alertes de cours](../price-alerts/).

## Comparaison

Chaque instrument de la carte sous forme de ligne : comment son cours a varié depuis le début de la période, en pourcentage - toutes partant de zéro, pour que des instruments à des cours très différents puissent se lire les uns par rapport aux autres. La carte accepte une liste de suivi aussi bien qu'un portefeuille ou un choix à vous sous **Instruments** ; ce qui est détenu ne joue aucun rôle, et chaque cours compte dans la devise de son instrument.

![Une comparaison de quatre constructeurs automobiles sur un an : une ligne pour chacun, les périodes au-dessus, et la légende avec la variation de chacun - un clic sur une entrée masque sa ligne](/market_ticker_ultra/docs/market-ticker-card-comparison.gif)

Au-dessus du graphique se trouvent les périodes et la légende avec la variation de chaque instrument sur la période. Un clic sur une entrée de la légende masque sa ligne, un second la réaffiche, et l'échelle suit les lignes qui restent - la façon d'en lire quelques-unes parmi beaucoup. Chaque instrument est dessiné dans sa propre [couleur](../instruments/#logo-personnel-couleur-et-lien-tradingview), quand il en a une. L'intitulé, les périodes proposées et celle par laquelle la carte commence se règlent sous Contenu → Performance.
