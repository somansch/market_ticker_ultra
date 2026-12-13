---
title: "Instalacja"
description: "Instalacja Market Ticker Ultra przez Marketplace (HACS) lub ręcznie."
---

Wymaga Home Assistant **2025.3** lub nowszego.

## Co dostajesz

Dwie rzeczy w jednym pobraniu:

- Samą **integrację**.
- **[Kartę dashboardu](../card/)**. Nie trzeba instalować osobnego pakietu frontendu: karta jest dostarczana z integracją i rejestruje się sama, łącznie z wpisem w **Ustawienia → Panele → Zasoby**. Po aktualizacji integracji każdy otwarty dashboard sam przejmuje nową kartę, gdy Home Assistant uruchomi się ponownie - bez przeładowywania przeglądarki.

## Marketplace (HACS)

Zalecany sposób. Market Ticker Ultra jest na liście domyślnej Marketplace - sklepu, który ma Home Assistant 2026.11, a we wcześniejszych wersjach HACS - więc nie trzeba dodawać repozytorium:

[![Otwórz repozytorium Marketplace w My Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=somansch&repository=market_ticker_ultra&category=Integration)

1. Kliknij przycisk powyżej albo otwórz Marketplace (HACS) w Home Assistant i wyszukaj „Market Ticker Ultra”
2. Kliknij **Pobierz**

## Ręcznie

Pobierz `market_ticker_ultra.zip` z [najnowszego wydania](https://github.com/somansch/market_ticker_ultra/releases/latest) i rozpakuj jego zawartość do katalogu `config/custom_components/market_ticker_ultra`:

```bash
mkdir -p custom_components/market_ticker_ultra
cd custom_components/market_ticker_ultra
wget https://github.com/somansch/market_ticker_ultra/releases/latest/download/market_ticker_ultra.zip
unzip market_ticker_ultra.zip
rm market_ticker_ultra.zip
```

Ręczna instalacja nie wymaga osobnego kroku z zasobem Lovelace dla karty: karta leży w tym samym drzewie, a integracja sama ją udostępnia i rejestruje przy każdym uruchomieniu.
