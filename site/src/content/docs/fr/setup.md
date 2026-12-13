---
title: "Configuration"
description: "La première configuration avec les paramètres communs, et les groupes : portefeuilles et listes de suivi."
---

## Première configuration

La première fois que vous passez par **Paramètres → Appareils et services → Ajouter une intégration → « Market Ticker Ultra »**, l'intégration demande les paramètres que tous les groupes partagent :

| Paramètre | Ce qu'il fait |
|---|---|
| **Intervalle de mise à jour** | La fréquence de récupération des cours pendant qu'un marché est ouvert - 5 minutes sauf indication contraire, de 1 à 120. Quand tous les marchés sont fermés, ils sont récupérés au plus toutes les 30 minutes. |
| **Devise de référence** | La devise dans laquelle toutes les positions sont additionnées, en code à trois lettres - USD, EUR, CHF. |
| **Logos** | Chaque instrument avec son logo sur la carte. Désactivé, la carte affiche les initiales - et vos [propres logos](../instruments/#logo-personnel-couleur-et-lien-tradingview). |
| **Sources** | D'où peuvent provenir les cours - voir [Sources de données](../data-sources/). Au moins une est nécessaire. |

Cela crée l'entrée **« ⚙ Paramètres »**, ainsi qu'un premier portefeuille et une première liste de suivi. Tout ce qui se règle ici peut être modifié plus tard, sous [Paramètres](../settings/).

## Groupes : portefeuilles et listes de suivi

Chaque instrument appartient à un groupe, et un groupe est de l'un de ces deux types :

- Un **portefeuille** additionne ce qui est détenu. Ses instruments reçoivent des capteurs de position, et le portefeuille reçoit une valeur et une plus-value qui lui sont propres.
- Une **liste de suivi** sert uniquement à suivre. Les achats saisis sur un instrument d'une liste de suivi sont conservés avec lui, mais ils n'entrent dans aucune somme.

Ajoutez un autre groupe avec **Ajouter un groupe** sur la page de l'intégration - un nom, le type, et pour un portefeuille l'**Indice de comparaison** : l'indice à côté duquel sa [performance](../currencies/#performance) est placée sur la carte. Choisissez-en un dans la liste, ou saisissez n'importe quel symbole de Yahoo Finance, comme `^GSPC` pour le S&P 500 ou `^IXIC` pour le Nasdaq Composite. **Configurer** sur le groupe permet de modifier les trois plus tard ; transformer un portefeuille en liste de suivi lui retire ses sommes.

Ensuite : [ajoutez vos instruments](../instruments/).
