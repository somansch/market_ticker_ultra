---
title: "Instalace"
description: "Instalace Market Ticker Ultra přes Marketplace (HACS) nebo ručně."
---

Vyžaduje Home Assistant **2025.3** nebo novější.

## Co získáte

Dvě věci v jednom stažení:

- Samotnou **integraci**.
- **[Kartu pro dashboard](../card/)**. Není potřeba instalovat žádný samostatný balíček pro frontend: karta se dodává s integrací a registruje se sama, včetně položky v **Nastavení → Ovládací panely → Zdroje**. Po aktualizaci integrace převezme každý otevřený dashboard novou kartu sám, jakmile se Home Assistant restartuje - bez opětovného načtení prohlížeče.

## Marketplace (HACS)

Doporučený způsob. Market Ticker Ultra je ve výchozím seznamu Marketplace - obchodu, který je součástí Home Assistant 2026.11, ve starších verzích HACS - takže není potřeba přidávat žádný repozitář:

[![Otevřít repozitář Marketplace v My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=market_ticker_ultra&category=Integration)

1. Klikněte na tlačítko výše, nebo v Home Assistant otevřete Marketplace (HACS) a vyhledejte „Market Ticker Ultra“
2. Klikněte na stažení (**Download**)

## Ručně

Stáhněte `market_ticker_ultra.zip` z [nejnovějšího vydání](https://github.com/somansch/market_ticker_ultra/releases/latest) a rozbalte jeho obsah do adresáře `config/custom_components/market_ticker_ultra`:

```bash
mkdir -p custom_components/market_ticker_ultra
cd custom_components/market_ticker_ultra
wget https://github.com/somansch/market_ticker_ultra/releases/latest/download/market_ticker_ultra.zip
unzip market_ticker_ultra.zip
rm market_ticker_ultra.zip
```

Ruční instalace nevyžaduje pro kartu žádný samostatný krok se zdrojem Lovelace: karta leží ve stejném stromu a integrace ji poskytuje a registruje sama při každém spuštění.
