---
title: "Diegimas"
description: "Market Ticker Ultra diegimas per Marketplace (HACS) arba rankiniu būdu."
---

Reikia Home Assistant **2025.3** arba naujesnės versijos.

## Ką gaunate

Du dalykus vienu atsisiuntimu:

- Pačią **integraciją**.
- **[Prietaisų skydelio kortelę](../card/)**. Atskiro sąsajos paketo diegti nereikia: ji pateikiama kartu su integracija ir užsiregistruoja pati, įskaitant įrašą skiltyje **Nustatymai → Prietaisų skydeliai → Ištekliai**. Atnaujinus integraciją, kiekvienas atidarytas prietaisų skydelis pats perima naują kortelę, kai tik Home Assistant paleidžiamas iš naujo - naršyklės perkrauti nereikia.

## Marketplace (HACS)

Rekomenduojamas būdas. Market Ticker Ultra yra numatytajame Marketplace sąraše - tai parduotuvė, kurią turi Home Assistant 2026.11, o ankstesnėse versijose - HACS, - todėl jokios saugyklos pridėti nereikia:

[![Atidaryti Marketplace saugyklą per My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=market_ticker_ultra&category=Integration)

1. Spustelėkite mygtuką aukščiau arba atidarykite Marketplace (HACS) programoje Home Assistant ir ieškokite „Market Ticker Ultra“
2. Spustelėkite **Atsisiųsti**

## Rankiniu būdu

Atsisiųskite `market_ticker_ultra.zip` iš [naujausio leidimo](https://github.com/somansch/market_ticker_ultra/releases/latest) ir išskleiskite jo turinį į katalogą `config/custom_components/market_ticker_ultra`:

```bash
mkdir -p custom_components/market_ticker_ultra
cd custom_components/market_ticker_ultra
wget https://github.com/somansch/market_ticker_ultra/releases/latest/download/market_ticker_ultra.zip
unzip market_ticker_ultra.zip
rm market_ticker_ultra.zip
```

Diegiant rankiniu būdu kortelei nereikia atskiro Lovelace ištekliaus žingsnio: ji yra tame pačiame medyje, o integracija ją pateikia ir užregistruoja pati kiekvieno paleidimo metu.
