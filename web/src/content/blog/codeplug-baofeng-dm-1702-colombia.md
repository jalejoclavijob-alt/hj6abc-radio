---
title: "Codeplug para Baofeng DM-1702 en Colombia: qué es y cómo conseguirlo"
description: "Qué es un codeplug para Baofeng DM-1702, cómo usarlo en Colombia y qué revisar antes de cargarlo."
pubDate: 2026-04-28
category: "Modos Digitales DMR"
tags: ["codeplug", "Baofeng DM-1702", "DMR", "Colombia", "BrandMeister", "talkgroups"]
readingTime: 10
featured: false
---

El Baofeng DM-1702 llega de fábrica con un codeplug cargado. El problema es que ese codeplug tiene canales de demostración con frecuencias aleatorias, sin talkgroups configurados, y ninguna repetidora BrandMeister de Colombia ni de ningún otro país. Es básicamente un archivo de ejemplo para mostrar que el software funciona.

Para poder hacer un QSO digital en Colombia, necesitas reemplazarlo con un codeplug real. Esta guía explica qué es exactamente un codeplug, qué debe tener uno para Colombia, y cómo cargarlo.

---

## Qué es un codeplug

En el mundo de las radios digitales profesionales (Motorola, Kenwood, Hytera), un **codeplug** es el archivo de configuración completo de la radio. Contiene absolutamente todo: frecuencias, nombres de canales, configuración de squelch, teclas programables, talkgroups, zonas, ajustes de display, y más.

Para el Baofeng DM-1702 específicamente, el codeplug es el archivo que lees y escribes con el CPS (Customer Programming Software). Tiene formato propietario pero el CPS puede exportar e importar en formato CSV para los canales.

Un codeplug de Colombia para BrandMeister contiene típicamente:

- Las frecuencias de entrada/salida de cada repetidora registrada en BrandMeister (par RX/TX)
- El **Color Code** de cada repetidora (equivalente al CTCSS/DCS en analógico)
- El **Time Slot** activo (las repetidoras BrandMeister usan TS1 o TS2)
- Los **talkgroups** disponibles en cada repetidora (Colombia nacional, regional, Latam, mundial)
- El nombre descriptivo de cada canal (ciudad, indicativo de la repetidora)

---

## Por qué el codeplug importa tanto

En analógico, configurar un canal es sencillo: frecuencia + tono CTCSS y listo. En DMR la configuración es más compleja porque el protocolo tiene más variables. Un canal mal configurado puede:

- **No acceder a la repetidora** (Color Code incorrecto)
- **Acceder pero no escuchar nada** (Time Slot incorrecto)
- **Escuchar pero transmitir en el talkgroup equivocado** (Contact mal asignado)
- **Bloquear otras conversaciones** sin saberlo (configuración de admisión incorrecta)

Un codeplug bien construido resuelve todo esto de antemano. No necesitas saber qué Color Code usa la REP-BOG-440 ni en qué Time Slot está el TG-732 — esa investigación ya está hecha.

---

## Estructura de un codeplug para Colombia

### Zonas recomendadas

Una zona en DMR es simplemente un grupo de canales con un nombre. La organización que recomiendo para Colombia:

**Zona 01 — Bogotá y Cundinamarca**
Repetidoras BrandMeister en el área metropolitana de Bogotá. Son las más activas del país.

**Zona 02 — Colombia Nacional**
Una selección de las mejores repetidoras en las principales ciudades: Medellín, Cali, Barranquilla, Bucaramanga, Pereira, Manizales.

**Zona 03 — Talkgroups mundiales**
Canales configurados para acceder directamente a talkgroups de amplio alcance: TG-1 (mundial), TG-91 (norte/sur América), TG-113 (mundo hispano).

**Zona 04 — Venezuela y Ecuador**
Repetidoras fronterizas y principales nodos BrandMeister de países vecinos.

**Zona 05 — México**
Red BrandMeister mexicana, una de las más activas en español.

**Zona 06 — España**
Red hispana con altísima actividad, especialmente en horario europeo (14:00-22:00 hora Colombia).

### Talkgroups esenciales para Colombia

| TG | Nombre | Descripción |
|----|--------|-------------|
| 732 | Colombia | Talkgroup nacional colombiano |
| 7320 | Colombia Regional | Sub-talkgroup por regiones |
| 80 | TAC-310 | Coordinación entre operadores |
| 91 | TAC-1-NA | Norte y sur América (inglés/español) |
| 113 | Worldwide Spanish | Comunidad mundial hispanohablante |
| 2222 | Latinoamérica | Talkgroup regional latinoamericano |
| 21413 | ORCA | Red de emergencias latinoamericana |

---

## Cómo obtener un codeplug para Colombia

### Opción 1 — Generador web gratuito (básico)

En este mismo sitio hay una **[herramienta de generación de codeplugs](/herramientas/generador-codeplug-dmr/)** que consulta la API de BrandMeister en tiempo real y genera un CSV con las repetidoras activas en el país que elijas.

El generador es útil para obtener una lista de repetidoras actualizada, pero el CSV resultante es básico: contiene frecuencias y Color Codes, pero no incluye talkgroups organizados, zonas geográficas, ni configuración de escáneo. Tendrás que hacer esa parte manualmente en el CPS.

### Opción 2 — Construirlo manualmente desde la API de BrandMeister

Si quieres hacerlo completamente a mano:

1. Ve a `brandmeister.network` y regístrate (es gratuito y requiere tu DMR-ID)
2. En el mapa, busca las repetidoras de Colombia
3. Para cada repetidora, anota: frecuencia RX, TX, Color Code, Time Slot activo
4. Abre el CPS del DM-1702 y crea los canales uno por uno

Esto es educativo y te enseña cómo funciona BrandMeister internamente. El problema es que toma varias horas y la información de la API cambia — repetidoras que aparecen en el mapa pueden estar offline, o pueden haber cambiado de talkgroup desde la última vez que alguien actualizó un codeplug público.

### Opción 3 — Pack codeplug curado

El **[Pack Codeplugs DMR Colombia/Latam](/productos/codeplugs-dmr/)** está diseñado para incluir un codeplug completo para el DM-1702 (y también para el TYT MD-380 y el Anytone 878), con repetidoras verificadas, zonas geográficas y talkgroups pre-configurados. La lista final debe validarse contra BrandMeister antes de cada versión publicada.

La diferencia con el codeplug generado automáticamente es que este incluye:
- Talkgroups curados con descripciones en español
- Configuración de escáneo para no perderse actividad en otras zonas
- Canales de voz privada preconfigurados
- Zonas para Venezuela, México, Argentina y España
- Actualizaciones gratuitas durante 12 meses

---

## Cómo cargar el codeplug en el DM-1702

Una vez que tienes el archivo de codeplug (formato `.rdt` del CPS, o los CSV para importar):

### Si tienes el archivo .rdt completo

1. Abre el CPS
2. File → Open → selecciona el archivo `.rdt`
3. Revisa que la configuración se vea correcta en el árbol del panel izquierdo
4. Pon el radio en modo programación (apaga, conecta cable, enciende)
5. Program → Write
6. Espera a que complete al 100%

### Si tienes los canales en CSV

1. Abre el CPS con un codeplug en blanco o con el codeplug actual del radio
2. Ve a la sección de Canales
3. Import → Browse → selecciona el CSV
4. Asigna los canales a las zonas correspondientes
5. Escribe el codeplug al radio

---

## Verificar que el codeplug funciona

Después de escribir el codeplug, verifica antes de salir a operar:

1. **Enciende el radio normalmente** (sin el cable conectado)
2. **Navega las zonas** — deben aparecer los nombres que configuraste
3. **Selecciona un canal** y verifica en el display que muestra la frecuencia correcta y el nombre del talkgroup
4. **Escucha por unos minutos** en un talkgroup activo (TG-732 Colombia o TG-113 Worldwide Spanish tienen actividad casi diaria)

Si escuchas conversaciones, el codeplug está bien. Si el display muestra error o el radio no responde, vuelve al CPS y revisa la configuración de ese canal.

---

## Registrar tu DMR-ID

Antes de transmitir, asegúrate de que:

1. Tienes un **DMR-ID registrado** en `radioid.net` — es gratuito y tarda menos de 24 horas en aprobarse
2. Ese DMR-ID está configurado en el codeplug (General Settings → Radio ID en el CPS)
3. Tienes **licencia de radioaficionado** vigente — en Colombia, la licencia del MinTIC para la categoría HJ (o HK) te habilita a operar en las repetidoras BrandMeister

Operar sin DMR-ID registrado o sin licencia no solo viola la regulación — técnicamente es posible pero la red BrandMeister puede bloquear DMR-IDs desconocidos en sus repetidoras.

Para la guía completa de programación del DM-1702 incluyendo instalación del driver y solución del error Radio Read Fail, lee: [Cómo programar el Baofeng DM-1702 en Windows 11 paso a paso](/blog/programar-baofeng-dm-1702-windows-11/).
