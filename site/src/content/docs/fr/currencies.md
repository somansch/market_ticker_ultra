---
title: "Devises et performance"
description: "La devise de référence dans laquelle les positions sont additionnées, et comment la performance d'un portefeuille est mesurée."
---

## Devise de référence

Chaque position est additionnée dans la devise de référence des [Paramètres](../settings/). Une position dans une autre devise est convertie au taux de référence quotidien de la Banque centrale européenne ; le capteur de valeur du portefeuille indique les taux de quel jour il a utilisés, et quelles positions n'ont pas pu être converties. Les capteurs propres à un instrument restent dans sa devise - sauf s'il est [affiché dans la devise de référence](../instruments/#autre-cotation-autre-devise).

Quand vous changez la devise de référence, les statistiques à long terme de tous les capteurs qui étaient dans l'ancienne - les sommes des portefeuilles, les métaux au comptant, les instruments convertis - sont effacées et repartent de zéro. Quelques minutes après chaque démarrage et chaque modification des paramètres, l'intégration vérifie aussi si les statistiques de l'un de ses capteurs sont encore dans une autre unité que celle que le capteur indique, et les efface : Home Assistant n'écrit rien dans une telle série.

## Performance

Le [format Portefeuille](../card-portfolio/) trace le rendement du portefeuille sur une période - d'un jour à toute la période - à côté de l'indice défini pour son groupe. C'est un **rendement pondéré dans le temps** : un achat ou une vente au milieu de la période ne compte ni comme une plus-value ni comme une moins-value ; la ligne compare donc le comportement des positions, pas la somme d'argent investie. Un instrument sans historique de cours est laissé de côté et nommé sous le graphique.
