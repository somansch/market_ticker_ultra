---
title: "Achats et ventes"
description: "Saisir des achats et des ventes, comment ils sont comptabilisés, et ce que montre une position."
---

Saisissez ce que vous détenez lors de l'[ajout d'un instrument](../instruments/), ou plus tard depuis son menu : **Ajouter un achat**, **Ajouter une vente**, **Modifier un achat ou une vente** et **Supprimer des achats et ventes**.

Un achat comme une vente demandent une quantité supérieure à zéro, un prix unitaire et, facultativement, une date, des frais et des taxes. **En ajouter un autre ensuite** rouvre le même formulaire, pour en saisir plusieurs à la suite.

- **Une vente** laisse la position au prix moyen payé jusque-là, et ce qu'elle a rapporté au-delà de ce prix moyen est la **plus-value réalisée**. Une vente supérieure à ce qui est détenu est refusée. Sa date est celle d'aujourd'hui, sauf si vous en saisissez une autre.
- **La date** détermine l'ordre dans lequel les achats et les ventes sont comptabilisés : une vente ne puise que dans ce qui a été acheté avant elle. Un achat sans date compte en premier.
- **Un achat dans une liste de suivi** fait passer l'instrument dans un portefeuille - l'un des vôtres, ou un nouveau créé sur-le-champ, le premier ou un de plus. Ses capteurs restent les mêmes.
- **Tout vendre** demande ce qui se passe ensuite : garder l'instrument dans le portefeuille, le déplacer vers une liste de suivi, ou le supprimer. Ses achats et ses ventes le suivent dans tous les cas, et avec eux ce qu'il a rapporté.
- **Modifier l'un d'eux** le laisse ce qu'il était - un achat reste un achat, une vente une vente. Une modification après laquelle une vente retirerait plus que ce qui était détenu à sa date est refusée, tout comme la suppression de l'achat dont dépend une vente ultérieure. Sur la [carte](../card-details/), un clic sur un achat ou une vente dans les détails ouvre directement son formulaire.

## Ce que montre une position

Un instrument d'un portefeuille dont quelque chose est détenu reçoit un capteur de **valeur de la position** et un capteur de **plus-value**, dans la devise de l'instrument - voir [Entités](../entities/). Le portefeuille additionne ses positions dans la devise de référence ([Devises et performance](../currencies/)).

Sur la carte, les détails montrent la position avec ses achats et ses ventes un par un :

![Ma position pour Apple : 10 unités, leur valeur et la plus-value, une ligne avec le prix moyen, la variation sur une semaine, ce qui a été réalisé et les frais, et en dessous une vente et deux achats avec jour, quantité, prix et montant](../../../assets/docs/market-ticker-card-purchase-sale-detail.jpg)
