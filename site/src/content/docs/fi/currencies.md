---
title: "Valuutat ja kehitys"
description: "Perusvaluutta, jossa omistukset lasketaan yhteen, ja miten salkun kehitys mitataan."
---

## Perusvaluutta

Jokainen omistus lasketaan yhteen [asetusten](../settings/) perusvaluutassa. Toisessa valuutassa oleva omistus muunnetaan Euroopan keskuspankin päivittäisellä viitekurssilla; salkun arvoanturi kertoo, minkä päivän kursseja se käytti ja mitä omistuksia ei voitu muuntaa. Arvopaperin omat anturit pysyvät sen omassa valuutassa - ellei sitä [näytetä perusvaluutassa](../instruments/#toinen-listaus-toinen-valuutta).

Kun vaihdat perusvaluuttaa, jokaisen vanhassa valuutassa olleen anturin - salkkujen summien, metallien spot-hintojen, muunnettujen arvopapereiden - pitkän aikavälin tilastot tyhjennetään ja ne alkavat alusta. Muutama minuutti jokaisen käynnistyksen ja jokaisen asetusten muutoksen jälkeen integraatio tarkistaa myös, ovatko jonkin sen anturin tilastot yhä eri yksikössä kuin anturi ilmoittaa, ja tyhjentää ne: Home Assistant ei kirjoita sellaiseen sarjaan mitään.

## Kehitys

[Salkku-muoto](../card-portfolio/) piirtää salkun tuoton jakson aikana - yhdestä päivästä koko jaksoon - sen ryhmälle asetetun indeksin rinnalle. Se on **aikapainotettu tuotto**: osto tai myynti kesken jakson ei ole voittoa eikä tappiota, joten viiva vertaa sitä, miten omistukset pärjäsivät, eikä sitä, kuinka paljon rahaa sijoitettiin. Arvopaperi, jolla ei ole kurssihistoriaa, jätetään pois ja nimetään kaavion alla.
