---
title: "Fuentes de datos"
description: "Qué fuente cotiza qué, y qué pasa cuando una está desactivada o no responde."
---

| Fuente | Qué se le pregunta |
|---|---|
| **Yahoo Finance** | Acciones, fondos, índices, futuros, divisas y criptomonedas - y los gráficos, los datos clave, las noticias y las fechas de resultados. |
| **Börse Frankfurt** | Cotizaciones de Xetra y Fráncfort, encontradas por ISIN. |
| **Tipos de referencia del BCE** | Pares de divisas, una vez al día. |
| **Kraken** | Criptomonedas. |
| **gold-api.com** | Precios al contado de oro, plata, platino, paladio y cobre. |

Ninguna necesita una cuenta ni una clave. Algunas cosas sobre cómo se usan:

- **Una fuente desactivada no se consulta.** La búsqueda no encuentra nada en ella, y un activo añadido desde ella cotiza con otra fuente que tenga el mismo activo - o conserva su última cotización.
- **Una fuente que no responde** se sustituye de la misma manera mientras dure: cada activo conserva su última cotización, con la hora de la que es. Tras tres consultas fallidas seguidas, una reparación en **Configuración → Reparaciones** dice qué fuente es y por qué. No hace falta hacer nada - la reparación desaparece con la próxima respuesta de la fuente.
- **Los gráficos y los datos clave** vienen de la propia fuente del activo, o de la que la sustituye. **Las noticias y las fechas de resultados** vienen de Yahoo Finance; para una cotización de otra fuente, el activo se busca allí por su ISIN.
- **A los mercados cerrados** no se les pregunta cada pocos minutos por un precio que no puede cambiar: con todos los mercados cerrados, las cotizaciones se obtienen como mucho cada 30 minutos.

Las fuentes se activan y desactivan en [Configuración](../settings/) → 🌐 **Fuentes de datos**.
