---
title: "Valutor och utveckling"
description: "Basvalutan som innehaven summeras i, och hur en portföljs utveckling mäts."
---

## Basvaluta

Varje innehav summeras i basvalutan från [Inställningar](../settings/). Ett innehav i en annan valuta räknas om enligt Europeiska centralbankens dagliga referenskurs; portföljens värdesensor anger vilken dags kurser den använde och vilka innehav som inte kunde räknas om. Ett instruments egna sensorer förblir i dess egen valuta – om det inte [visas i basvalutan](../instruments/#en-annan-notering-en-annan-valuta).

När du ändrar basvalutan rensas långtidsstatistiken för varje sensor som stod i den gamla – portföljernas summor, spotmetaller, omräknade instrument – och börjar om. Några minuter efter varje start och varje ändring av inställningarna kontrollerar integrationen dessutom om statistiken för någon av dess sensorer fortfarande står i en annan enhet än den sensorn rapporterar, och rensar den: Home Assistant skriver ingenting till en sådan serie.

## Utveckling

[Portföljformatet](../card-portfolio/) ritar portföljens avkastning under en period – en dag till hela perioden – bredvid indexet som är inställt för dess grupp. Det är en **tidsviktad avkastning**: ett köp eller en försäljning mitt i perioden räknas inte som vinst eller förlust, så linjen jämför hur innehaven har gått, inte hur mycket pengar som sattes in. Ett instrument utan kursserie utelämnas och nämns under diagrammet.
