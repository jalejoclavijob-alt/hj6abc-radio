---
title: "Antena dipolo para 40 metros: medidas exactas y cómo construirla barato"
description: "Medidas, fórmula y ajuste fino para construir una antena dipolo de 40 metros barata y funcional."
pubDate: 2026-04-25
category: "HF & Antenas"
tags: ["antena", "dipolo", "40 metros", "HF", "construcción", "antena casera"]
readingTime: 15
featured: true
---

La antena dipolo de media onda es la primera antena que debería construir cualquier operador de HF. No porque sea la más sofisticada — sino porque es la más eficiente por cada peso o dólar invertido, y porque entenderla te da las bases para comprender cualquier otra antena que uses después.

En esta guía te doy las medidas exactas para 40 metros, una lista de materiales de bajo costo, y el proceso de construcción sin supuestos.

---

## La fórmula y las medidas

La longitud de media onda en el espacio libre se calcula así:

```
λ/2 (metros) = 150 / f (MHz)
```

Pero el cable real no es espacio libre. El efecto del dieléctrico del aislante, la capacitancia con el suelo, y el grosor del conductor hacen que la antena resonante real sea un poco más corta. El factor de velocidad típico para alambre de cobre aislado es **0.97**.

La fórmula práctica que uso es:

```
Longitud total (metros) = 143 / f (MHz)
```

Para 7.100 MHz (centro de la banda de 40 metros en la ITU Región 2):

```
143 / 7.100 = 20.14 metros totales
```

Cada brazo del dipolo mide la mitad:

```
Brazo = 20.14 / 2 = 10.07 metros
```

### Tabla de medidas por frecuencia en 40 metros

| Frecuencia (MHz) | Longitud total (m) | Cada brazo (m) | Uso típico |
|------------------|--------------------|----------------|------------|
| 7.000 | 20.43 | 10.21 | CW / FT8 bajo |
| 7.050 | 20.28 | 10.14 | CW / Digital |
| 7.100 | 20.14 | 10.07 | SSB bajo / Digital |
| 7.150 | 20.00 | 10.00 | SSB centro |
| 7.200 | 19.86 | 9.93 | SSB alto |
| 7.300 | 19.59 | 9.79 | SSB AM |

> **Para qué frecuencia cortar**: Corta para el centro de donde vayas a operar más. Si haces principalmente SSB, 7.100–7.150 MHz. Si haces FT8, 7.074 MHz. Siempre corta un poco largo (10 cm extra por brazo) — es más fácil acortar que alargar.

---

## Materiales

| Material | Especificación | Precio estimado (USD) |
|----------|----------------|----------------------|
| Alambre de cobre | Calibre 14 AWG aislado, 22 metros | $2.50 |
| Balun 1:1 (o sin balun, ver abajo) | Toroide o choke coaxial casero | $0 – $8 |
| Aisladores de extremo | 2 unidades (plástico o cerámica) | $0.50 |
| Conector SO-239 (UHF hembra) | Para conectar el coaxial | $0.80 |
| Cable coaxial RG-8X o RG-58 | Bajante hasta el transceptor | Variable |
| Cuerda de nylon | 10 metros para sostener los extremos | $0.50 |

**Total de la antena en sí**: $4–$12 USD dependiendo de si tienes algunos materiales o no.

### Sobre el calibre del alambre

Para 40 metros, calibre 14 AWG es el mínimo recomendado. Calibre 12 AWG es mejor (más eficiente, menos resistencia), pero es más pesado y más difícil de estirar. En Colombia, el "alambre gallinero" de cobre calibre 14 funciona perfectamente — es lo que uso.

---

## El punto de alimentación: balun o no balun

El coaxial que lleva la señal desde el transceptor hasta la antena tiene un conductor central (alma) y uno externo (malla). El dipolo necesita dos terminales simétricas. El coaxial es asimétrico. Esta incompatibilidad genera **corrientes de modo común** en la malla exterior del coaxial, que hacen que el cable bajante también irradie y reciba interferencias.

El balun (Balanced-Unbalanced) resuelve esto.

### Opción 1 — Sin balun (funciona, con limitaciones)

Conecta directamente el centro del coaxial a un brazo del dipolo, y la malla al otro brazo. Funciona y muchos operadores lo hacen así toda la vida. Las desventajas:

- El coaxial bajante puede verse afectado por RF, especialmente con potencias altas
- Puede causar RFI (interferencia de radiofrecuencia) en equipos electrónicos del shack
- El patrón de radiación puede deformarse

Para un principiante operando con 100W o menos, es aceptable empezar sin balun y añadirlo después.

### Opción 2 — Choke coaxial (balun 1:1 casero, recomendado)

El más sencillo: enrolla 8 a 10 vueltas del coaxial formando una bobina de unos 10-12 cm de diámetro en el punto de alimentación. Asegura las vueltas con bridas.

Costo: $0. Efectividad: suficiente para 40-20 metros con potencias hasta 200W.

### Opción 3 — Balun toroidal 1:1

Un toroide de ferrita tipo T-240-2 o T-240-43 con 10-12 bifilar vueltas de alambre. Es el balun más limpio eléctricamente. Cuesta entre $5-8 USD hacerlo, o se compra listo. Para operación DX seria, vale la inversión.

---

## Construcción paso a paso

### Preparar los brazos

1. Corta dos tramos de alambre de 10.20 metros cada uno (20 cm extra por brazo para ajuste)
2. En un extremo de cada brazo, pela 3 cm y dobla hacia atrás formando un ojo para conectar al aislador
3. Asegura el ojo con un par de vueltas apretadas del mismo alambre pelado

### Armar el punto de alimentación

1. Pela el extremo opuesto de cada brazo (3 cm)
2. Conecta un brazo al terminal central del conector SO-239
3. Conecta el otro brazo al terminal exterior (masa) del mismo conector
4. Si usas balun toroidal, conéctalo entre los brazos y el conector

El conector SO-239 actúa como el centro estructural de la antena. Muchos operadores usan un pequeño trozo de tabla o acrílico para darle rigidez al conjunto.

### Instalar los aisladores de extremo

En los extremos de cada brazo va un aislador. Su función es:
1. Aislar eléctricamente el extremo del alambre de la cuerda de soporte
2. Distribuir la tensión mecánica para que el alambre no se rompa en ese punto

Si no tienes aisladores comerciales, un trozo de PVC de 5 cm de largo con dos agujeros en los extremos funciona igual de bien.

### Colgar la antena

El dipolo funciona mejor en configuración **"V invertida"**: el punto de alimentación en el centro (en alto, mínimo 10 metros del suelo), y los brazos bajando en ángulo hacia los lados. El ángulo óptimo entre los brazos es 120°, pero cualquier ángulo entre 90° y 150° funciona bien.

Si solo tienes un punto de soporte alto (un palo, un árbol, una torre), la V invertida es tu configuración.

Si tienes dos soportes separados, el dipolo horizontal es ligeramente mejor, pero la diferencia práctica en 40 metros es de 1-2 dB — irrelevante en la práctica.

---

## Ajuste de SWR

Con las medidas de esta guía, la ROS (Relación de Onda Estacionaria) del dipolo cortado a la frecuencia central debería estar por debajo de 1.5:1 en el centro de la banda, y subir gradualmente hacia los extremos.

### Cómo ajustar sin analizador de antenas

1. Conecta el radio (en modo SSB, potencia mínima que permita medir SWR)
2. Lee la ROS en la frecuencia central
3. Si la ROS es más alta de lo esperado:
   - **ROS alta + frecuencia de resonancia más baja que la objetivo**: la antena está larga → acorta 5 cm por brazo
   - **ROS alta + frecuencia de resonancia más alta que la objetivo**: la antena está corta → alarga 5 cm por brazo

Haz ajustes en incrementos de 5 cm y re-mide. Es un proceso iterativo pero no requiere herramientas costosas.

---

## Por qué esta antena puede rendir mejor que muchas comerciales compactas

Una antena vertical multi-banda comercial económica suele incorporar compromisos de diseño para funcionar en múltiples bandas y espacios reducidos. Un dipolo resonante bien cortado para 40 metros puede acercarse a 2.15 dBi en el plano de máxima radiación y, sobre todo, evita muchas pérdidas de adaptación cuando se instala correctamente.

La diferencia real no está tanto en la ganancia (que es modesta) sino en la **eficiencia de radiación**: el dipolo de alambre de cobre tiene pérdidas ohmicas mínimas. Las antenas comerciales económicas usan aleaciones de aluminio o acero galvanizado con resistividades mucho más altas.

Hay antenas comerciales excelentes — la Hustler 5-BTV, la Cushcraft R7 y muchas verticales con radiales bien instalados pueden funcionar muy bien. El punto no es que "lo casero siempre gana", sino que en 40 metros un dipolo resonante, bien construido y bien instalado, suele dar una relación costo/rendimiento difícil de superar.

---

## Próximos pasos

Una vez que tengas el dipolo funcionando en 40 metros, el siguiente paso natural es convertirlo en un dipolo multibanda añadiendo trampas (traps) para 20 metros. Eso lo cubrimos en la guía de construcción del dipolo con trampas para 40m + 20m.

Para calcular las medidas de un dipolo para cualquier otra banda (20m, 15m, 10m), usa la **[Calculadora de Antenas](/herramientas/calculadora-antenas/)** — ajusta la frecuencia y te da las medidas exactas con el factor de velocidad correcto.
