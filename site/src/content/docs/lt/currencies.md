---
title: "Valiutos ir grąža"
description: "Bazinė valiuta, kuria sumuojamos pozicijos, ir kaip matuojama portfelio grąža."
---

## Bazinė valiuta

Kiekviena pozicija sumuojama bazine valiuta iš [Nustatymų](../settings/). Pozicija kita valiuta perskaičiuojama pagal Europos Centrinio Banko dienos orientacinį kursą; portfelio vertės jutiklis nurodo, kurios dienos kursus jis naudojo ir kurių pozicijų perskaičiuoti nepavyko. Pačios priemonės jutikliai lieka jos valiuta - nebent ji [rodoma bazine valiuta](../instruments/#kitas-kotiravimas-kita-valiuta).

Pakeitus bazinę valiutą, kiekvieno jutiklio, kuris buvo senąja valiuta, - portfelių sumų, metalų neatidėliotinų sandorių kainų, perskaičiuotų priemonių - ilgalaikė statistika išvaloma ir pradedama iš naujo. Praėjus kelioms minutėms po kiekvieno paleidimo ir kiekvieno nustatymų pakeitimo, integracija taip pat patikrina, ar kurio nors jos jutiklio statistika vis dar nėra kitu vienetu, nei praneša jutiklis, ir tokią išvalo: Home Assistant į tokią seką nieko nerašo.

## Grąža

[Portfelio formatas](../card-portfolio/) braižo portfelio grąžą per laikotarpį - nuo vienos dienos iki viso laikotarpio - šalia jo grupei nustatyto indekso. Tai **laiku svertinė grąža**: pirkimas ar pardavimas laikotarpio viduryje nelaikomas pelnu ar nuostoliu, todėl linija lygina, kaip sekėsi tam, kas turima, o ne kiek pinigų buvo įdėta. Priemonė be kainų sekos neįskaičiuojama ir įvardijama po grafiku.
