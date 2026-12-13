---
title: "Hintahälytykset"
description: "Rajat arvopaperia kohti, kenelle ilmoitetaan, mitä viesti sanoo ja tapahtuma omia automaatioitasi varten."
---

Jokaisella arvopaperilla voi olla alaraja - **Enintään** - ja yläraja - **Vähintään**; ne asetetaan sen [valikon](../instruments/#arvopaperin-muuttaminen) kohdassa 🔔 **Hintahälytykset** tai kortilta. Jätä kenttä tyhjäksi, jos et halua rajaa.

- Jokainen raja saa **binäärianturin**, joka on päällä niin kauan kuin kurssi on rajalla tai mennyt sen ohi.
- Hälytys ilmoittaa vastaanottajilleen **kerran, kun se laukeaa**. Se viritetään uudelleen vasta, kun kurssi on poistunut rajalta, joten rajan tuntumassa pysyvä kurssi ei lähetä viestiä jokaisella päivityksellä.
- Jokainen hälytys laukaisee myös tapahtuman **`market_ticker_ultra_alert`** omia automaatioitasi varten.

## Kenelle ilmoitetaan

**Määrittele → 🔔 Hintahälytykset: vastaanottajat** merkinnässä "⚙ Asetukset":

| Asetus | Mitä se tekee |
|---|---|
| **Ilmoitus Home Assistantissa** | Ilmoitus itse Home Assistantissa. Päällä, ellet kytke sitä pois. |
| **Ilmoita hintahälytyksistä** | Ilmoitusentiteetit - esimerkiksi puhelin, jossa on Companion App. |
| **Ilmoituspalvelut hintahälytyksille** | Palvelut, kuten `notify.whatsapp` tai `notify.mail`, pikaviestimille ja sähköpostille. Valitse listasta tai kirjoita nimi. |
| **Kuuluta hintahälytykset kaiuttimista** | Kaiuttimet, joista hälytys luetaan ääneen - esimerkiksi Sonos. |
| **Kuulutusten ääni** | Puhesynteesin ääni, jolla hälytys luetaan. Tyhjänä käytetään ensimmäistä saatavilla olevaa. |

Yksi epäonnistuva vastaanottaja - sammutettu kaiutin, kadonnut palvelu - ei estä muita saamasta ilmoitusta; siitä jää merkintä lokiin.

## Mitä se sanoo

**Määrittele → ✏️ Hintahälytykset: tekstit** asettaa otsikon, viestin ja kuulutuksen. Tyhjä kenttä palauttaa oletuksen.

| Muuttuja | Korvataan tällä | Esimerkki |
|---|---|---|
| `{name}` | Arvopaperin nimi | Apple |
| `{symbol}` | Sen symboli | AAPL |
| `{price}` | Kurssi valuuttoineen | 344.80 USD |
| `{limit}` | Saavutettu raja valuuttoineen | 345.00 USD |
| `{currency}` | Pelkkä valuutta | USD |
| `{direction}` | "enintään" tai "vähintään" | enintään |
| `{change}` | Päivän muutos prosentteina | -1.90 % |

Oletukset ovat *Hintahälytys* otsikkona, *{name}: {price} - {direction} {limit}* viestinä ja *Hintahälytys. {name}: kurssi on {price}, {direction} {limit}.* kuulutuksena. Indeksi ilmoitetaan pisteinä, joten sen kurssilla ja rajalla ei ole valuuttaa.

## Käyttö omissa automaatioissa

Tapahtuma sisältää kaiken hälytyksestä:

| Kenttä | Kuvaus |
|---|---|
| `instrument` | Arvopaperin tunniste. |
| `name`, `symbol` | Sen nimi ja symboli. |
| `side` | `below` tai `above`. |
| `price`, `limit` | Kurssi ja raja lukuina. |
| `currency` | Valuutta, tai `null` indeksille. |
| `title`, `message` | Tekstit sellaisina kuin ne lähetettiin. |

```yaml
automation:
  - alias: "Välkytä olohuoneen valoja hintahälytyksen lauetessa"
    triggers:
      - trigger: event
        event_type: market_ticker_ultra_alert
        event_data:
          side: below
    actions:
      - action: light.turn_on
        target:
          entity_id: light.living_room
        data:
          flash: short
      - action: notify.mobile_app_phone
        data:
          title: "{{ trigger.event.data.title }}"
          message: "{{ trigger.event.data.message }}"
```

Myös binäärianturit toimivat laukaisimina: `binary_sensor.apple_alert_below` muuttuu tilaan `on`.

## Kortilla

Kortin [Hintahälytykset-muoto](../card-formats/#hintahälytykset) listaa jokaisen arvopaperin rajoineen ja sen, missä kohtaa niiden välillä kurssi on.
