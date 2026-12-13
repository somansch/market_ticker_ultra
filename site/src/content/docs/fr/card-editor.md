---
title: "L'éditeur visuel"
description: "Les panneaux et onglets de l'éditeur, et comment chaque partie de la carte reçoit sa propre apparence."
---

Ce que la carte affiche et la façon dont chacun de ses éléments est dessiné - couleur, police, taille, symbole, fond - se règle dans l'éditeur visuel, sans YAML et sans card-mod. C'est l'éditeur des cartes [Annuals](https://github.com/somansch/annuals) et [TomTom](https://github.com/somansch/tomtom). L'éditeur n'écrit que ce qui diffère des valeurs par défaut ; une carte entièrement configurée dans l'interface reste donc courte en YAML. Il est divisé en deux panneaux :

| Panneau | Onglet | Ce qu'il contient |
|---|---|---|
| **Paramètres** | **Général** | Titre de la carte, format, groupes ou portefeuille, instruments, entrées, ordre, au clic et la [liaison](../card/#cartes-liées) avec une carte Détails, masquer les montants, et quels boutons d'[édition directe](../card/#édition-directe) la carte porte. |
| | **Contenu** | Le contenu d'une entrée, les lignes et les colonnes du tableau, ce que montrent les détails et le portefeuille, les périodes et le type du graphique, et les actualités. |
| | **Animation** | Défilement automatique, effet, durée, secondes par instrument, boucle infinie. |
| **Mise en page** | **Général** | La distance au cadre, le titre de la carte, le fond de la carte et des tuiles, les couleurs de plus-value et de moins-value, les symboles des alertes de cours, et l'apparence des boutons d'édition directe. |
| | **Liste** / **Portefeuille** / **Alertes de cours** / **Tableau** / **Comparaison** | L'apparence de chaque partie d'une entrée - ou du format. |
| | **Pop-up** / **Détails** | Le fond propre au pop-up - une couleur et une opacité à la place de celles du thème -, et l'apparence de chaque partie des détails, lignes du graphique comprises. |

L'éditeur n'affiche que ce que le format choisi peut utiliser. Chaque ligne porte un **« i »** avec une phrase sur ce qu'elle fait, et les logos y sont crédités : *Logos by [Elbstream](https://elbstream.com)*.

L'éditeur de la [page d'accueil](../../#playground) de ce site est le même.

## À votre image

Chaque texte de la carte - noms, cours, variations, chiffres, titres, axes - a sa propre couleur, sa taille, son gras, son italique, ses majuscules, son soulignement et son espacement des lettres. Les lignes, le quadrillage et les barres de volume du graphique, les indicateurs, les séparateurs, l'encadré de la position, les symboles d'alerte, les boutons et les fonds ont leurs propres couleurs, styles et tailles. Un champ laissé vide garde l'apparence propre à la carte, qui suit votre thème, clair ou sombre. Quand un thème dessine son propre cadre à l'intérieur de ses cartes, le contenu de la carte s'arrête avant lui ; **Distance au cadre** règle cette distance à la main.

![Le même tableau de bord avec ses propres couleurs, polices, symboles et fonds sur chaque carte](../../../assets/docs/market-ticker-card-customizing.jpg)
