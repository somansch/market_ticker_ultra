---
title: "Apžvalga"
description: "Ką daro Market Ticker Ultra, skirta Home Assistant, kam ji skirta ir greita pradžia."
---

Dauguma būdų gauti akcijų kainas į Home Assistant prasideda nuo paskyros kur nors ir API rakto, kurį reikia įklijuoti, dienos užklausų ribos, kurios negalima viršyti, ir vieno jutiklio kiekvienam simboliui, kurį dar reikia paversti kuo nors, į ką verta žiūrėti. Market Ticker Ultra vietoj to klausia viešų šaltinių - Yahoo Finance, Börse Frankfurt, Europos Centrinio Banko, Kraken ir gold-api.com - ir turi savo prietaisų skydelio kortelę, todėl portfelis ant sienos atsiranda per kelias minutes.

![Vienas prietaisų skydelis su visais kortelės formatais: bėganti eilutė viršuje, kompaktiška eilutė, plytelių karuselė, portfelis su žiedu, grąža, palyginta su S&P 500, ir jo naujienos, kainos įspėjimai ir Apple išsami informacija su žvakėmis, indikatoriais, pagrindiniais rodikliais ir pozicija su jos pirkimais ir pardavimais](/market_ticker_ultra/docs/market-ticker-card-overview.gif)

Tipinės priežastys ją naudoti:

- **Matyti rinkas iš pirmo žvilgsnio** - bėganti eilutė, kompaktiška eilutė, plytelių karuselė, [lentelė](card-table/) su jūsų pasirinktais stulpeliais arba vienos priemonės visa išsami informacija, su [animacijomis](card-formats/#animacijos) pereinant nuo vienos priemonės prie kitos.
- **Stebėti bet kokios rūšies priemonę** - akcijas, fondus, ETF, indeksus, ateities sandorius, valiutų poras, kriptovaliutas ir tauriuosius metalus, randamus pagal pavadinimą, simbolį arba ISIN ([Priemonės](instruments/)).
- **Sekti, ką turite** - įveskite savo pirkimus ir pardavimus, ir kiekviena pozicija gaus savo vertę ir pelną kaip jutiklius, kartu su tuo, kas realizuota pardavimais ir kiek sumokėta komisinių bei mokesčių ([Pirkimai ir pardavimai](positions/)).
- **Keli portfeliai ir stebimų sąrašai** - grupuokite priemones taip, kaip tai daro jūsų brokeriai; kiekvienas portfelis susumuojamas viena bazine valiuta ir lyginamas su jūsų pasirinktu indeksu, pvz., S&P 500 ([Nustatymas](setup/)).
- **Visi jūsų portfeliai viename rodinyje** - lentelė arba bėganti eilutė su viena eilute kiekvienam portfeliui: jo vertė, ką jam padarė diena ir kiek jis uždirbo, o jo pozicijos - už vieno spustelėjimo ([Lentelė](card-table/)).
- **Sužinoti, kai kaina pasiekta** - [kainos įspėjimai](price-alerts/) kaip dvejetainiai jutikliai, apie kuriuos pranešama į telefoną, per pokalbių programą, el. pašto paslaugą arba kurie perskaitomi per Sonos garsiakalbį, su jūsų pačių parašytais tekstais.
- **Skaityti naujienas apie tai, ką turite** - naujausios antraštės apie kiekvieną priemonę ir apie visą portfelį; tos, kurių dar nematėte, suskaičiuojamos ir pažymimos ([Naujienos](news/)).
- **Žinoti, kada bus skelbiami kiti ketvirčio rezultatai** - rezultatų data išsamioje informacijoje, pažymėta ten, kur ji tik numatoma.
- **Sąrašas šalia savo išsamios informacijos** - spustelėjus lentelėje, bėgančioje eilutėje, portfelyje ar kainos įspėjimuose, priemonė parodoma šalia esančioje išsamios informacijos kortelėje; kiekvienas sąrašas turi savąją ([Išsami informacija ir iššokantis langas](card-details/)).
- **Palyginti tai, ką stebite** - kiekviena stebimų sąrašo ar portfelio priemonė kaip jos pokyčio per laikotarpį linija, kiekviena išjungiama ir įjungiama legendoje ([Formatai](card-formats/)).
- **Viskas iš kortelės** - pridėkite, keiskite ir šalinkite priemones, įveskite pirkimą ar nustatykite įspėjimą nepalikdami prietaisų skydelio ([Kortelė](card/)).
- **Pritaikyti kortelę sau be YAML** - kiekviena spalva, šriftas, simbolis ir fonas nustatomi sąsajoje, nereikia nei YAML, nei card-mod ([Vizualusis redaktorius](card-editor/)).

**Pastaba apie architektūrą:** portfelis arba stebimų sąrašas yra konfigūracijos įrašas, o kiekviena jame esanti priemonė yra to įrašo poįrašis - tas pats modelis, kurį Home Assistant naudoja savo integracijoms su poelementais. Kiekviena priemonė yra atskiras įrenginys su savo jutikliais, randamas per paiešką skiltyje **Nustatymai → Prietaisai ir paslaugos** ir redaguojamas ten pat iš savo meniu.

## Greita pradžia

1. **Įdiekite** per [Marketplace (HACS)](installation/#marketplace-hacs) arba [rankiniu būdu](installation/#rankiniu-būdu).
2. **Nustatymai → Prietaisai ir paslaugos → Pridėti integraciją → „Market Ticker Ultra“** - taip nustatomi bendri nustatymai: atnaujinimo intervalas, bazinė valiuta, logotipai ir šaltiniai ([Nustatymas](setup/)). Kartu sukuriamas pirmasis portfelis ir pirmasis stebimų sąrašas.
3. Integracijos puslapyje spustelėkite **Pridėti priemonę** ties portfeliu arba stebimų sąrašu, suraskite ją, pasirinkite kotiravimą ir įveskite, ką turite - arba nieko, kad ją tik stebėtumėte ([Priemonės](instruments/)).
4. Pridėkite [prietaisų skydelio kortelę](card/) - kortelių parinkiklyje ieškokite „Market Ticker Ultra“ arba pasirinkite vieną iš integracijos subjektų ir paimkite vieną iš jam siūlomų kortelių.
5. Norite sužinoti, kai kaina pasiekta? Nustatykite priemonei [kainos įspėjimą](price-alerts/) ir pasirinkite gavėjus [nustatymuose](settings/).

Tai ir visas nustatymas. Kituose puslapiuose atskiros funkcijos ir parinktys aprašomos išsamiau.
