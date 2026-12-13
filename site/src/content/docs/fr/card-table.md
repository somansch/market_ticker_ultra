---
title: "Le tableau"
description: "Le format Tableau : colonnes, points de départ, tri et recherche, et les portefeuilles comme lignes."
---

Le tableau liste les instruments de la carte en lignes et affiche les colonnes de votre choix. Plus large que sa carte, il se déplace latéralement.

![Trois cartes Tableau, chacune avec son champ de recherche et son bouton d'actualisation : Classique sur toute la largeur du tableau de bord avec dix colonnes, et en dessous Portefeuille et Compact côte à côte avec cinq colonnes chacun, une ligne de total sous les positions](../../../assets/docs/market-ticker-card-table.jpg)

## Colonnes

Chaque colonne a une **valeur**, facultativement une seconde valeur plus petite en dessous comme **sous-titre**, et un **en-tête** - le nom de la valeur tant que vous n'en écrivez pas un autre. Les colonnes s'ajoutent, se suppriment et se déplacent dans l'éditeur. Ce qu'une colonne peut afficher :

| | Valeurs |
|---|---|
| **L'instrument** | Nom avec son logo, nom seul, symbole, bourse, symbole et bourse |
| **Son cours** | Cours, clôture précédente, plus haut et plus bas du jour, plus bas et plus haut sur 52 semaines, volume, heure du cours |
| **Son évolution** | La variation du jour en montant et en pourcentage, la variation sur les cinq dernières séances en montant et en pourcentage, et la **tendance** : une flèche indiquant comment le cours a bougé à la dernière mise à jour |
| **Courbes** | Une petite courbe de la journée, des cinq dernières séances et du dernier mois |
| **Symboles** | Le symbole de l'alerte de cours - un clic règle les alertes - et le symbole des nouveaux titres, qui les ouvre |
| **Ce qui est détenu** | Quantité, prix moyen, les deux réunis, valeur, part, plus-value du jour en montant et en pourcentage, et plus-value depuis l'achat en montant et en pourcentage |

Ce qui est détenu est proposé quand la carte affiche un portefeuille. Chaque valeur dessinée dans la couleur de plus-value ou de moins-value peut s'afficher **en pastille**, colonne par colonne ; une colonne de pastilles est centrée.

## Points de départ

**Compact** est une liste de suivi en cinq colonnes, **Portefeuille** un portefeuille en cinq colonnes, et les deux tiennent dans une carte d'environ 500 pixels de large sans déplacement latéral. **Classique** a dix colonnes, pour une carte sur toute la largeur du tableau de bord. **Automatique** prend Portefeuille quand la carte n'affiche que des portefeuilles, et Compact sinon. Modifiez une colonne, et les colonnes sont désormais celles de la carte.

## Dans le tableau

Un clic sur un en-tête trie selon cette colonne - en ordre décroissant, croissant au deuxième clic, et de nouveau dans l'ordre de la carte au troisième. Le **champ de recherche** à côté de l'en-tête du nom filtre les lignes par nom ou par symbole au fil de la saisie. Le **bouton d'actualisation** en haut à droite récupère à nouveau les cours et indique depuis combien de temps ils ont été récupérés. Avec un portefeuille dans la carte, une dernière ligne affiche le **total** : valeur, variation du jour et plus-value dans la devise de référence. Chacun d'eux a son propre interrupteur.

## Portefeuilles comme lignes

Avec **Lignes** réglé sur **Portefeuilles**, le tableau a une ligne par portefeuille et, en dessous, le total de tous : nom, nombre de positions, valeur, part du total, plus-value du jour et plus-value depuis les achats - en montants et en pourcentage - et de petites courbes de sa [performance](../currencies/#performance) sur la journée, les cinq dernières séances et le dernier mois. Ces colonnes se choisissent dans une liste à part. Un clic sur un portefeuille affiche ses instruments dans le même tableau, avec une flèche de retour dans la ligne de titre.

## Son apparence

Sous **Mise en page → Tableau**, chaque partie du tableau a sa propre apparence : le bouton d'actualisation avec son symbole et son fond, les en-têtes de colonnes, les séparateurs - couleur, style, épaisseur, ou aucun -, les logos, les valeurs, les sous-titres, les pastilles, les flèches de tendance et la ligne de total.
