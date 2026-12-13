---
title: "Tabuľka"
description: "Formát Tabuľka: stĺpce, východiská, zoraďovanie a vyhľadávanie a portfóliá ako riadky."
---

Tabuľka vypíše inštrumenty karty ako riadky a zobrazí stĺpce, ktoré si vyberiete. Ak je širšia ako jej karta, posúva sa do strán.

![Tri karty s tabuľkou, každá s vyhľadávacím poľom a tlačidlom obnovenia: Klasické cez celý panel s desiatimi stĺpcami a pod ním Portfólio a Kompaktné vedľa seba, každé s piatimi stĺpcami, s riadkom súčtu pod pozíciami](../../../assets/docs/market-ticker-card-table.jpg)

## Stĺpce

Každý stĺpec má **hodnotu**, voliteľne druhú, menšiu hodnotu pod ňou ako **podtitul**, a **nadpis** - názov hodnoty, kým nenapíšete iný. Stĺpce sa pridávajú, odstraňujú a presúvajú v editore. Čo môže stĺpec zobraziť:

| | Hodnoty |
|---|---|
| **Inštrument** | Názov s logom, samotný názov, symbol, burza, symbol a burza |
| **Jeho cena** | Cena, predchádzajúci záver, denné maximum a minimum, 52-týždňové minimum a maximum, objem, čas ceny |
| **Ako sa pohol** | Denná zmena ako suma a v percentách, zmena za posledných päť obchodných dní ako suma a v percentách, a **trend**: šípka podľa toho, ako sa cena pohla pri poslednej aktualizácii |
| **Krivky** | Malá krivka dňa, posledných piatich obchodných dní a posledného mesiaca |
| **Symboly** | Symbol cenového upozornenia - kliknutím sa upozornenia nastavia - a symbol nových titulkov, ktorý ich otvorí |
| **Čo sa drží** | Množstvo, priemerná cena, oboje v jednom, hodnota, podiel, dnešný zisk ako suma a v percentách a zisk od nákupu ako suma a v percentách |

To, čo sa drží, sa ponúka tam, kde karta zobrazuje portfólio. Každá hodnota kreslená farbou zisku alebo straty môže byť v danom stĺpci zobrazená **ako štítok**; stĺpec so štítkami je zarovnaný na stred.

## Východiská

**Kompaktné** je zoznam sledovaných v piatich stĺpcoch, **Portfólio** portfólio v piatich, a oboje sa zmestí do karty širokej približne 500 pixelov bez posúvania do strán. **Klasické** má desať stĺpcov, pre kartu cez celý panel. **Automaticky** použije Portfólio tam, kde karta zobrazuje iba portfóliá, a inak Kompaktné. Zmeňte jeden stĺpec a stĺpce sú odvtedy vlastné stĺpce karty.

## V tabuľke

Kliknutie na nadpis zoradí podľa daného stĺpca - zostupne, druhým kliknutím vzostupne a tretím späť na vlastné poradie karty. **Vyhľadávacie pole** vedľa nadpisu stĺpca Názov filtruje riadky podľa názvu alebo symbolu počas písania. **Tlačidlo obnovenia** vpravo hore znova načíta ceny a ukazuje, pred akým časom boli načítané. Ak je v karte portfólio, posledný riadok zobrazí **súčet**: hodnota, dnešná zmena a zisk v základnej mene. Každý z nich má vlastný prepínač.

## Portfóliá ako riadky

Keď sú **Riadky** nastavené na **Portfóliá**, tabuľka má jeden riadok na portfólio a pod nimi súčet všetkých: názov, počet pozícií, hodnota, podiel na celku, dnešný zisk a zisk od nákupov - ako sumy a v percentách - a malé krivky jeho [výkonnosti](../currencies/#výkonnosť) počas dňa, za posledných päť obchodných dní a za posledný mesiac. Tieto stĺpce sa vyberajú vo vlastnom zozname. Kliknutie na portfólio zobrazí jeho inštrumenty v tej istej tabuľke, so šípkou späť v riadku nadpisu.

## Jej vzhľad

V časti **Rozloženie → Tabuľka** má každá časť tabuľky vlastný vzhľad: tlačidlo obnovenia so svojím symbolom a pozadím, nadpisy stĺpcov, oddeľovacie čiary - farba, štýl, hrúbka, alebo žiadne -, logá, hodnoty, podtituly, štítky, šípky trendu a riadok súčtu.
