---
title: "Valuta's en rendement"
description: "De basisvaluta waarin posities worden opgeteld, en hoe het rendement van een portefeuille wordt gemeten."
---

## Basisvaluta

Elke positie wordt opgeteld in de basisvaluta uit de [Instellingen](../settings/). Een positie in een andere valuta wordt omgerekend tegen de dagelijkse referentiekoers van de Europese Centrale Bank; de waardesensor van de portefeuille zegt van welke dag de gebruikte koersen zijn, en welke posities niet konden worden omgerekend. De eigen sensoren van een instrument blijven in zijn eigen valuta - tenzij het [in de basisvaluta wordt getoond](../instruments/#een-andere-notering-een-andere-valuta).

Als je de basisvaluta wijzigt, worden de langetermijnstatistieken van elke sensor die in de oude stond - de sommen van de portefeuilles, spotprijzen van metalen, omgerekende instrumenten - gewist en beginnen ze opnieuw. Een paar minuten na elke start en elke wijziging van de instellingen kijkt de integratie ook of de statistieken van een van haar sensoren nog in een andere eenheid staan dan de sensor meldt, en wist ze die: Home Assistant schrijft niets naar zo'n reeks.

## Rendement

De [weergave Portefeuille](../card-portfolio/) tekent het rendement van de portefeuille over een periode - één dag tot de hele periode - naast de index die voor haar groep is ingesteld. Het is een **tijdgewogen rendement**: een aankoop of een verkoop midden in de periode telt niet als winst of verlies, dus de lijn vergelijkt hoe de posities het deden, niet hoeveel geld er is ingelegd. Een instrument zonder koersverloop wordt weggelaten en onder de grafiek genoemd.
