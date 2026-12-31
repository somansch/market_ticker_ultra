---
title: "Le portefeuille"
description: "Le format Portefeuille : les parts en anneau, en barre ou en tuiles, et la performance à côté d'un indice."
---

Le format Portefeuille affiche un portefeuille - son total dans la devise de référence, la part et la valeur de chaque position, sa [performance](../currencies/#performance) à côté de son indice, et ses [actualités](../news/). **Visualisation** détermine comment les parts sont dessinées :

- **Anneau** - la part de chaque position dans sa [couleur](../instruments/#logo-personnel-couleur-et-lien-tradingview), le total au milieu.
- **Barre des parts** - les mêmes parts en une seule barre.
- **Tuiles** - chaque position sous forme de tuile de la taille de sa part, dans sa couleur, avec sa valeur.
- **Aucune** - une liste seulement. Avec **Bouton de bascule** activé, un bouton sur la carte la fait basculer entre la **Répartition** (part et valeur) et la **Plus-value** (en pourcentage et en montant, avec une barre).

Un clic sur une partie de l'anneau, de la barre ou sur une tuile ouvre les détails de cette position.

![Le format Portefeuille de quatre façons : l'anneau, la barre des parts, les tuiles, et la liste sans visualisation, une fois avec la répartition et une fois avec les plus-values](../../../assets/docs/market-ticker-card-portfolio.jpg)

## Performance

Sous les parts se trouve la **performance** : le rendement du portefeuille sur la période choisie sous forme de ligne, l'indice de son groupe en seconde ligne. **Lignes** (Contenu → Performance) peut être réglé sur **Positions individuelles** : une ligne pour chaque position à la place de celle du portefeuille, dans la couleur que sa part a au-dessus, avec le rendement de chaque position dans la légende. Chacune est mesurée comme le portefeuille - pondérée dans le temps, de sorte qu'un achat ou une vente n'est pas une plus-value - et une position achetée pendant la période commence là où elle a été achetée.

![La performance d'un portefeuille sur un an avec une ligne pour chacune de ses cinq positions, chacune dans sa propre couleur et avec son rendement dans la légende](../../../assets/docs/market-ticker-card-portfolio-performance.jpg)

**Le graphique affiche** peut être réglé sur **Plus-value en devise** : le graphique, son échelle et la légende indiquent alors, à la place du rendement, ce qui a été gagné dans la devise du portefeuille - la variation de la valeur sans ce qui a été acheté ou vendu pendant la période. L'indice n'est tracé qu'avec le rendement.

![La performance d'un portefeuille sur un an sous forme de plus-value en devise, avec une ligne et un montant pour chacune de ses cinq positions](../../../assets/docs/market-ticker-card-portfolio-gain.jpg)

**Second chiffre** place dans la légende, derrière chaque chiffre, l'autre entre parenthèses : la plus-value derrière le rendement, ou le rendement derrière la plus-value. Les deux n'évoluent pas forcément de la même façon : le rendement est pondéré dans le temps, la plus-value dépend de la somme qui se trouvait alors dans le portefeuille.

![La performance d'un portefeuille à côté de son indice, avec la plus-value en devise entre parenthèses derrière le rendement du portefeuille](../../../assets/docs/market-ticker-card-portfolio-second-figure.jpg)

Un clic sur une entrée de la légende masque sa ligne, un second la réaffiche - le portefeuille, l'indice ou une position individuelle. L'échelle suit les lignes qui restent. Le choix vaut tant que la page reste ouverte.
