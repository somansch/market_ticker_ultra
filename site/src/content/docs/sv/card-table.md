---
title: "Tabellen"
description: "Formatet Tabell: kolumner, utgångslägen, sortering och sökning, och portföljer som rader."
---

Tabellen listar kortets instrument som rader och visar de kolumner du väljer. Är den bredare än sitt kort flyttas den i sidled.

![Tre tabellkort, vart och ett med sitt sökfält och sin uppdateringsknapp: Klassisk tvärs över dashboarden med tio kolumner, och därunder Portfölj och Kompakt sida vid sida med fem kolumner var, en summarad under innehaven](../../../assets/docs/market-ticker-card-table.jpg)

## Kolumner

Varje kolumn har ett **värde**, om du vill ett andra, mindre värde under det som **underrad**, och en **överskrift** – värdets namn tills du skriver en annan. Kolumner läggs till, tas bort och flyttas i redigeraren. Vad en kolumn kan visa:

| | Värden |
|---|---|
| **Instrumentet** | Namn med logotyp, bara namn, symbol, börs, symbol och börs |
| **Dess kurs** | Kurs, föregående stängning, dagens högsta och lägsta, 52 veckors lägsta och högsta, volym, tiden för kursen |
| **Hur det rörde sig** | Dagens förändring som belopp och i procent, förändringen de senaste fem handelsdagarna som belopp och i procent, och **trenden**: en pil för hur kursen rörde sig vid senaste uppdateringen |
| **Kurvor** | En liten kurva över dagen, över de senaste fem handelsdagarna och över den senaste månaden |
| **Symboler** | Kurslarmens symbol – ett klick ställer in larmen – och symbolen för nya rubriker, som öppnar dem |
| **Vad som ägs** | Antal, snittkurs, båda i ett, värde, andel, dagens vinst som belopp och i procent, och vinsten sedan köpet som belopp och i procent |

Vad som ägs erbjuds där kortet visar en portfölj. Varje värde som ritas i vinst- eller förlustfärgen kan stå **som bricka**, per kolumn; en kolumn med brickor centreras.

## Utgångslägen

**Kompakt** är en bevakningslista i fem kolumner, **Portfölj** en portfölj i fem, och båda får plats på ett kort som är ungefär 500 pixlar brett utan att flyttas i sidled. **Klassisk** har tio kolumner, för ett kort tvärs över dashboarden. **Automatisk** tar Portfölj där kortet bara visar portföljer, och Kompakt annars. Ändra en kolumn, så är kolumnerna kortets egna från och med då.

## I tabellen

Ett klick på en överskrift sorterar efter den kolumnen – fallande, stigande med det andra klicket, och tillbaka till kortets egen ordning med det tredje. **Sökfältet** bredvid namnets överskrift filtrerar raderna efter namn eller symbol medan du skriver. **Uppdateringsknappen** uppe till höger hämtar kurserna igen och säger hur länge sedan de hämtades. Med en portfölj på kortet visar en sista rad **summan**: värde, dagens förändring och vinst i basvalutan. Var och en av dem har en egen brytare.

## Portföljer som rader

Med **Rader** inställt på **Portföljer** har tabellen en rad per portfölj och summan av alla under dem: namn, antal innehav, värde, andel av summan, dagens vinst och vinsten sedan köpen – som belopp och i procent – och små kurvor över dess [utveckling](../currencies/#utveckling) under dagen, de senaste fem handelsdagarna och den senaste månaden. De här kolumnerna väljs i en egen lista. Ett klick på en portfölj visar dess instrument i samma tabell, med en pil tillbaka i titelraden.

## Utseende

Under **Layout → Tabell** har varje del av tabellen sitt eget utseende: uppdateringsknappen med dess symbol och bakgrund, kolumnöverskrifterna, skiljelinjerna – färg, stil, bredd, eller inga –, logotyperna, värdena, underraderna, brickorna, trendens pilar och summaraden.
