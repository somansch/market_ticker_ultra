---
title: "Installation"
description: "Installer Market Ticker Ultra via le Marketplace (HACS) ou à la main."
---

Nécessite Home Assistant **2025.3** ou plus récent.

## Ce que vous obtenez

Deux choses, en un seul téléchargement :

- L'**intégration** elle-même.
- La **[carte de tableau de bord](../card/)**. Il n'y a pas de paquet frontend séparé à installer : elle est livrée avec l'intégration et s'enregistre elle-même, y compris l'entrée sous **Paramètres → Tableaux de bord → Ressources**. Après une mise à jour de l'intégration, chaque tableau de bord ouvert prend la nouvelle carte de lui-même une fois Home Assistant redémarré - sans recharger le navigateur.

## Marketplace (HACS)

La méthode recommandée. Market Ticker Ultra figure dans la liste par défaut du Marketplace - la boutique livrée avec Home Assistant 2026.11, HACS sur les versions antérieures - il n'y a donc aucun dépôt à ajouter :

[![Ouvrir le dépôt du Marketplace sur My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=market_ticker_ultra&category=Integration)

1. Cliquez sur le bouton ci-dessus, ou ouvrez le Marketplace (HACS) dans Home Assistant et recherchez « Market Ticker Ultra »
2. Cliquez sur **Télécharger**

## Installation manuelle

Téléchargez `market_ticker_ultra.zip` depuis la [dernière version](https://github.com/somansch/market_ticker_ultra/releases/latest) et extrayez son contenu dans le répertoire `config/custom_components/market_ticker_ultra` :

```bash
mkdir -p custom_components/market_ticker_ultra
cd custom_components/market_ticker_ultra
wget https://github.com/somansch/market_ticker_ultra/releases/latest/download/market_ticker_ultra.zip
unzip market_ticker_ultra.zip
rm market_ticker_ultra.zip
```

Une installation manuelle ne demande aucune étape séparée de ressource Lovelace pour la carte : elle se trouve dans la même arborescence, et l'intégration la sert et l'enregistre elle-même à chaque démarrage.
