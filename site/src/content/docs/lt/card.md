---
title: "Kortelė"
description: "Kortelės pridėjimas, pasirinkimas, ką ji rodo, ką daro spustelėjimas, jos dydis, susietos kortelės ir tiesioginis redagavimas."
---

Market Ticker Ultra turi savo kortelę (`custom:market-ticker-ultra-card`). Atskiro sąsajos paketo diegti nereikia: ji pateikiama kartu su integracija ir užsiregistruoja pati, įskaitant įrašą skiltyje **Nustatymai → Prietaisų skydeliai → Ištekliai**. Atnaujinus integraciją, kiekvienas atidarytas prietaisų skydelis pats perima naują kortelę, kai tik Home Assistant paleidžiamas iš naujo - naršyklės perkrauti nereikia.

Pridėkite ją įprastu būdu - kortelių parinkiklyje ieškokite „Market Ticker Ultra“ - arba **pagal subjektą**: pasirinkus priemonės jutiklį, kortelė siūloma kaip jos išsami informacija, kaip kompaktiška eilutė arba kaip jos kainos įspėjimai; pasirinkus vieną iš sumų, siūloma bėganti eilutė, portfelis arba visi kainos įspėjimai.

Kortelę kartu su jos redaktoriumi galite išbandyti šios svetainės [pradžios puslapyje](../../#playground).

## Ką ji rodo

Kortelė turi aštuonis [formatus](../card-formats/): Bėganti eilutė, Kompaktiška eilutė, Karuselė, Išsami informacija, Portfelis, Lentelė, Kainos įspėjimai ir Palyginimas.

Kurias priemones rodo kortelė, pasirenkama per **Grupės** - vieną, kelias arba visas - arba po vieną skiltyje **Priemonės**, jūsų pačių tvarka. **Tvarka** jas rikiuoja kaip sąraše, pagal pavadinimą arba pagal šiandienos pokytį; lentelė pradeda surikiuota pagal pavadinimą, visi kiti formatai - kaip sąraše.

## Spustelėjus

Spustelėjus priemonę, atsiveria jos [išsami informacija iššokančiame lange](../card-details/). **Spustelėjus** gali vietoj to atverti priemonės puslapį TradingView, parodyti ją šalia esančioje išsamios informacijos kortelėje ([Susietos kortelės](#susietos-kortelės)) arba **Naršyti** į jūsų pasirinktą prietaisų skydelį ar rodinį.

## Kortelės dydis

**Sekcijų** rodinyje kortelė užima tokį plotį ir aukštį, kokie jai nurodyti skirtuke **Išdėstymas**. Ką rodo įrašas - logotipą, simbolį, pavadinimą, kainą, pokytį, kreivę - perjungiama skiltyje **Ką rodo įrašas** (Nustatymai → Turinys), todėl siaura kortelė gali atsisakyti pavadinimo vietoj simbolio arba kreivės ir vis tiek būti gerai skaitoma:

![Skirtingo pločio kortelės greta: eilutės su logotipu, pavadinimu ar kreive ir be jų, siaura bėganti eilutė ir skirtingo dydžio karuselės](/market_ticker_ultra/docs/market-ticker-card-mixed-sizing.gif)

## Susietos kortelės

Sąrašas kairėje, o to, kas spustelėta, išsami informacija dešinėje: bet kurio formato kortelė su spustelėjamais įrašais - lentelė, bėganti eilutė, kompaktiška eilutė, karuselė, portfelis, kainos įspėjimai - gali perduoti savo priemonę formato „Išsami informacija“ kortelei, užuot atvėrusi iššokantį langą.

1. Sąrašo kortelėje nustatykite **Spustelėjus** į **Rodyti išsamios informacijos kortelėje** ir suteikite jai **Susiejimas**: jūsų pasirinktą pavadinimą, pvz., `watchlist`.
2. Išsamios informacijos kortelėje įveskite tą patį pavadinimą lauke **Susiejimas**.

![Stebimų sąrašo lentelė kairėje ir išsamios informacijos kortelė dešinėje: kiekvienas eilutės spustelėjimas ją pažymi ir išsamios informacijos kortelėje parodo tos priemonės grafiką, pagrindinius rodiklius ir naujienas](/market_ticker_ultra/docs/market-ticker-card-link-cards.gif)

Rodoma priemonė pažymima sąraše, ir žymė seka, kai išsamios informacijos kortelėje pereinama jos rodyklėmis arba per jos sąrašą. Kortelės su skirtingais pavadinimais yra skirtingos poros: stebimų sąrašas su savo išsamios informacijos kortele ir po juo portfelis su kita, kiekviena savo pavadinimu. Kelios išsamios informacijos kortelės gali turėti tą patį pavadinimą, kaip ir keli sąrašai.

Išsamios informacijos kortelė rodo priemonę, kuri yra viena iš jos pačios priemonių - nurodykite jai tas pačias **Grupės** arba **Priemonės**, kaip ir sąrašui. Tai, kas pasirinkta, galioja, kol puslapis atidarytas; perkrovus puslapį, išsamios informacijos kortelė pradeda nuo jos redaktoriuje nustatytos priemonės.

## Tiesioginis redagavimas

Administratoriams kortelė turi tris mygtukus: **+** priemonei pridėti, **pieštuką** jai keisti - visas jos [meniu](../instruments/#priemonės-keitimas), nuo pirkimų iki įspėjimų - ir **šiukšliadėžę** jai pašalinti, vieną kartą paklausus. Jie atsiranda, kol žymeklis yra virš priemonės, ir yra išsamios informacijos viršuje dešinėje. Kiekvieną galima išjungti, ir kiekvienas turi savo simbolį, spalvą ir dydį.

![Apple kompaktiška eilutė: jos pieštukas atveria priemonės meniu, spustelėjimas atveria išsamios informacijos langą, žymeklis virš grafiko rodo tos dienos reikšmes, o akys paslepia indikatorius grafike](/market_ticker_ultra/docs/market-ticker-card-actions.gif)
