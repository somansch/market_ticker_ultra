---
title: "Duomenų šaltiniai"
description: "Kuris šaltinis ką kotiruoja ir kas nutinka, kai vienas išjungiamas arba neatsako."
---

| Šaltinis | Ko iš jo klausiama |
|---|---|
| **Yahoo Finance** | Akcijos, fondai, indeksai, ateities sandoriai, valiutos ir kriptovaliutos - taip pat grafikai, pagrindiniai rodikliai, naujienos ir rezultatų datos. |
| **Börse Frankfurt** | Xetra ir Frankfurto kotiravimai, randami pagal ISIN. |
| **ECB orientaciniai kursai** | Valiutų poros, kartą per dieną. |
| **Kraken** | Kriptovaliutos. |
| **gold-api.com** | Aukso, sidabro, platinos, paladžio ir vario neatidėliotinų sandorių kainos. |

Nė vienam iš jų nereikia paskyros ar rakto. Keli dalykai apie tai, kaip jie naudojami:

- **Išjungtas šaltinis neklausiamas.** Paieška jame nieko neranda, o iš jo pridėtą priemonę kotiruoja kitas šaltinis, kuriame yra ta pati priemonė, - arba ji išlaiko paskutinį kursą.
- **Neatsakantis šaltinis** pavaduojamas taip pat, kol tai trunka: kiekviena priemonė išlaiko paskutinį kursą su jo laiku. Po trijų nesėkmingų užklausų iš eilės taisymas skiltyje **Nustatymai → Remontai** nurodo, kuris tai šaltinis ir kodėl. Nieko daryti nereikia - taisymas išnyksta su kitu šaltinio atsakymu.
- **Grafikai ir pagrindiniai rodikliai** gaunami iš pačios priemonės šaltinio arba iš jį pavaduojančio. **Naujienos ir rezultatų datos** gaunamos iš Yahoo Finance; kotiravimui iš kito šaltinio priemonė ten surandama pagal ISIN.
- **Uždarytos rinkos** neklausiamos kas kelias minutes kainos, kuri negali pasikeisti: kol visos rinkos uždarytos, kursai gaunami ne dažniau kaip kas 30 minučių.

Šaltiniai įjungiami ir išjungiami skiltyje [Nustatymai](../settings/) → 🌐 **Duomenų šaltiniai**.
