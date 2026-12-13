---
title: "Sources de données"
description: "Quelle source cote quoi, et ce qui se passe quand l'une d'elles est désactivée ou ne répond pas."
---

| Source | Ce qu'on lui demande |
|---|---|
| **Yahoo Finance** | Actions, fonds, indices, contrats à terme, devises et cryptomonnaies - ainsi que les graphiques, les chiffres clés, les actualités et les dates de résultats. |
| **Börse Frankfurt** | Les cotations Xetra et Francfort, trouvées par ISIN. |
| **Taux de référence BCE** | Paires de devises, une fois par jour. |
| **Kraken** | Cryptomonnaies. |
| **gold-api.com** | Cours au comptant de l'or, de l'argent, du platine, du palladium et du cuivre. |

Aucune ne demande de compte ni de clé. Quelques précisions sur leur utilisation :

- **Une source désactivée n'est pas interrogée.** La recherche n'y trouve rien, et un instrument ajouté depuis celle-ci est coté par une autre source qui liste le même instrument - ou garde son dernier cours.
- **Une source qui ne répond pas** est remplacée de la même façon, tant que cela dure : chaque instrument garde son dernier cours, avec l'heure dont il date. Après trois interrogations échouées de suite, une réparation sous **Paramètres → Corrections** indique de quelle source il s'agit et pourquoi. Il n'y a rien à faire - la réparation disparaît à la prochaine réponse de la source.
- **Les graphiques et les chiffres clés** viennent de la source propre à l'instrument, ou de celle qui la remplace. **Les actualités et les dates de résultats** viennent de Yahoo Finance ; pour une cotation issue d'une autre source, l'instrument y est recherché par son ISIN.
- **Les marchés fermés** ne sont pas interrogés toutes les quelques minutes pour un cours qui ne peut pas changer : quand tous les marchés sont fermés, les cours sont récupérés au plus toutes les 30 minutes.

Les sources s'activent et se désactivent sous [Paramètres](../settings/) → 🌐 **Sources de données**.
