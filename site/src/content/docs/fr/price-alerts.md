---
title: "Alertes de cours"
description: "Des seuils par instrument, qui est prévenu, ce que dit le message, et l'événement pour vos propres automatisations."
---

Chaque instrument peut avoir un seuil bas - **Égal ou inférieur à** - et un seuil haut - **Égal ou supérieur à**, définis sous 🔔 **Alertes de cours** dans son [menu](../instruments/#modifier-un-instrument) ou depuis la carte. Laissez un champ vide pour aucun seuil.

- Chaque seuil reçoit un **capteur binaire**, activé tant que le cours atteint ou dépasse ce seuil.
- Une alerte prévient ses destinataires **une seule fois, quand elle se déclenche**. Elle n'est réarmée qu'après que le cours a quitté le seuil ; un cours qui oscille autour du seuil n'envoie donc pas un message à chaque mise à jour.
- Chaque alerte déclenche aussi l'événement **`market_ticker_ultra_alert`**, pour vos propres automatisations.

## Qui est prévenu

**Configurer → 🔔 Alertes de cours : destinataires** sur l'entrée « ⚙ Paramètres » :

| Paramètre | Ce qu'il fait |
|---|---|
| **Notification dans Home Assistant** | Une notification dans Home Assistant lui-même. Activée tant que vous ne la désactivez pas. |
| **Prévenir des alertes de cours** | Des entités de notification - un téléphone avec la Companion App, par exemple. |
| **Services de notification pour les alertes de cours** | Des services comme `notify.whatsapp` ou `notify.mail`, pour les messageries et l'e-mail. Choisissez dans la liste ou saisissez un nom. |
| **Annoncer les alertes de cours sur** | Les haut-parleurs sur lesquels l'alerte est lue - un Sonos, par exemple. |
| **Voix des annonces** | La voix de synthèse vocale qui énonce l'alerte. Vide, la première disponible est utilisée. |

Un destinataire qui échoue - un haut-parleur éteint, un service disparu - n'empêche pas les autres d'être prévenus ; l'échec est noté dans le journal.

## Ce que dit l'alerte

**Configurer → ✏️ Alertes de cours : textes** règle le titre, le message et l'annonce. Un champ vide reprend le texte par défaut.

| Variable | Est remplacée par | Exemple |
|---|---|---|
| `{name}` | Le nom de l'instrument | Apple |
| `{symbol}` | Son symbole | AAPL |
| `{price}` | Le cours, avec sa devise | 344.80 USD |
| `{limit}` | Le seuil atteint, avec sa devise | 345.00 USD |
| `{currency}` | La devise seule | USD |
| `{direction}` | « égal ou inférieur à » ou « égal ou supérieur à » | égal ou inférieur à |
| `{change}` | La variation du jour en pourcentage | -1.90 % |

Les textes par défaut sont *Alerte de cours* pour le titre, *{name} : {price} - {direction} {limit}* pour le message, et *Alerte de cours. {name} est à {price}, {direction} {limit}.* pour l'annonce. Un indice s'exprime en points ; son cours et son seuil n'ont donc pas de devise.

## Dans vos propres automatisations

L'événement transporte tout ce qui concerne l'alerte :

| Champ | Description |
|---|---|
| `instrument` | L'identifiant de l'instrument. |
| `name`, `symbol` | Son nom et son symbole. |
| `side` | `below` ou `above`. |
| `price`, `limit` | Le cours et le seuil, sous forme de nombres. |
| `currency` | La devise, ou `null` pour un indice. |
| `title`, `message` | Les textes tels qu'ils ont été envoyés. |

```yaml
automation:
  - alias: "Faire clignoter les lumières du salon lors d'une alerte de cours"
    triggers:
      - trigger: event
        event_type: market_ticker_ultra_alert
        event_data:
          side: below
    actions:
      - action: light.turn_on
        target:
          entity_id: light.living_room
        data:
          flash: short
      - action: notify.mobile_app_phone
        data:
          title: "{{ trigger.event.data.title }}"
          message: "{{ trigger.event.data.message }}"
```

Les capteurs binaires servent aussi de déclencheurs : `binary_sensor.apple_alert_below` passant à `on`.

## Sur la carte

Le [format Alertes de cours](../card-formats/#alertes-de-cours) de la carte liste chaque instrument avec ses seuils et la place du cours entre eux.
