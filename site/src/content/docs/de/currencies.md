---
title: "Währungen und Wertentwicklung"
description: "Die Basiswährung, in der Positionen zusammengezählt werden, und wie die Wertentwicklung eines Depots gemessen wird."
---

## Basiswährung

Jede Position wird in der Basiswährung aus den [Einstellungen](../settings/) zusammengezählt. Eine Position in einer anderen Währung wird zum täglichen Referenzkurs der Europäischen Zentralbank umgerechnet; der Wert-Sensor des Depots sagt, die Kurse welchen Tages er verwendet hat und welche Positionen sich nicht umrechnen ließen. Die eigenen Sensoren eines Werts bleiben in seiner eigenen Währung – es sei denn, er wird [in der Basiswährung gezeigt](../instruments/#anderer-handelsplatz-andere-währung).

Wenn du die Basiswährung änderst, wird die Langzeitstatistik jedes Sensors, der in der alten stand – die Summen der Depots, Spot-Metalle, umgerechnete Werte –, gelöscht und beginnt neu. Einige Minuten nach jedem Start und jeder Änderung der Einstellungen prüft die Integration außerdem, ob die Statistik eines ihrer Sensoren noch in einer anderen Einheit steht, als der Sensor meldet, und löscht diese: Home Assistant schreibt in eine solche Reihe nichts.

## Wertentwicklung

Das [Format Depot](../card-portfolio/) zeichnet die Rendite des Depots über einen Zeitraum – einen Tag bis zum gesamten Zeitraum – neben dem Index, der für seine Gruppe gesetzt ist. Es ist eine **zeitgewichtete Rendite**: Ein Kauf oder ein Verkauf mitten im Zeitraum zählt nicht als Gewinn oder Verlust, die Linie vergleicht also, wie sich der Bestand entwickelt hat, nicht, wie viel Geld hineingeflossen ist. Ein Wert ohne Kursreihe wird ausgelassen und unter dem Diagramm genannt.
