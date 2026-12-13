---
title: "Inštalácia"
description: "Inštalácia Market Ticker Ultra cez Marketplace (HACS) alebo ručne."
---

Vyžaduje Home Assistant **2025.3** alebo novší.

## Čo získate

Dve veci v jednom stiahnutí:

- Samotnú **integráciu**.
- **[Kartu panela](../card/)**. Netreba inštalovať žiadny samostatný frontendový balík: dodáva sa s integráciou a zaregistruje sa sama, vrátane záznamu v **Nastavenia → Panely → Prostriedky**. Po aktualizácii integrácie si každý otvorený panel sám prevezme novú kartu, len čo sa Home Assistant reštartuje - prehliadač netreba znova načítať.

## Marketplace (HACS)

Odporúčaný spôsob. Market Ticker Ultra je v predvolenom zozname Marketplace - obchodu, ktorý Home Assistant 2026.11 obsahuje, v starších verziách HACS - takže netreba pridávať žiadny repozitár:

[![Otvoriť repozitár Marketplace v My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=market_ticker_ultra&category=Integration)

1. Kliknite na tlačidlo vyššie, alebo otvorte Marketplace (HACS) v Home Assistant a vyhľadajte „Market Ticker Ultra“
2. Kliknite na **Stiahnuť**

## Manuálne

Stiahnite `market_ticker_ultra.zip` z [najnovšieho vydania](https://github.com/somansch/market_ticker_ultra/releases/latest) a rozbaľte jeho obsah do priečinka `config/custom_components/market_ticker_ultra`:

```bash
mkdir -p custom_components/market_ticker_ultra
cd custom_components/market_ticker_ultra
wget https://github.com/somansch/market_ticker_ultra/releases/latest/download/market_ticker_ultra.zip
unzip market_ticker_ultra.zip
rm market_ticker_ultra.zip
```

Manuálna inštalácia nevyžaduje pre kartu žiadny samostatný krok s prostriedkom Lovelace: karta je v tom istom strome a integrácia ju poskytuje a registruje sama pri každom spustení.
