---
title: "Cómo programar el Baofeng DM-1702 en Windows 11 paso a paso"
description: "Guía paso a paso para programar el Baofeng DM-1702 en Windows 11: drivers, CPS, codeplug y errores comunes."
pubDate: 2026-04-15
category: "Modos Digitales DMR"
tags: ["Baofeng DM-1702", "DMR", "codeplug", "Windows 11", "programación"]
readingTime: 12
featured: true
---

Llevas media hora intentando conectar el Baofeng DM-1702 a la computadora y Windows 11 no lo reconoce. El CPS se abre pero el botón de lectura aparece en gris. O peor: el software inicia la lectura, baja al 3% y aparece el infame mensaje **"Radio Read Fail"**.

En muchos casos no es falla del radio: suele ser un problema de driver, cable, modo de programación o versión de software. En esta guía te doy un orden de diagnóstico que evita perder tiempo cambiando cosas al azar.

---

## Lo que necesitas antes de empezar

- Cable USB de programación original (el que vino con el radio, o uno CH341 genérico)
- Computadora con Windows 10 u 11
- Baofeng DM-1702 con batería cargada al menos al 50%
- Unos 20 minutos

> **Importante**: No uses el cable de carga rápida Tipo-C que viene en algunas versiones del kit. Ese cable es solo para carga. El cable de programación tiene un conector de 3.5mm + 2.5mm en el extremo del radio.

---

## Paso 1 — Instalar el driver CH341 correcto

El DM-1702 usa un chip serial CH341 para comunicarse con el PC. El problema en Windows 11 es que el sistema instala automáticamente una versión genérica de ese driver que **no funciona** con el protocolo DMR de Baofeng.

### ¿Cómo sé qué driver tengo?

1. Conecta el cable al radio y al PC
2. Abre el **Administrador de dispositivos** (botón derecho en el menú Inicio)
3. Busca en "Puertos (COM y LPT)" — deberías ver algo como `USB-SERIAL CH340 (COM3)` o similar
4. Si aparece con un triángulo amarillo de advertencia, el driver está mal

### Instalar el driver correcto

1. Descarga el driver CH341 directamente desde el sitio del fabricante chino WCH: `https://www.wch.cn/downloads/CH341SER_EXE.html`
2. Ejecuta el instalador como **administrador**
3. Haz clic en "INSTALL"
4. Reinicia el computador

Después del reinicio, vuelve al Administrador de dispositivos. Ahora el puerto COM debe aparecer **sin** triángulo amarillo. Anota el número de puerto (COM3, COM4, etc.) — lo necesitas en el siguiente paso.

---

## Paso 2 — Instalar la versión correcta del CPS

El CPS (Customer Programming Software) es el software de Baofeng para programar el radio. El problema es que existen varias versiones flotando en internet, y la mayoría no son compatibles con el DM-1702 específicamente.

### Versión compatible

Usa una versión de CPS específica para el DM-1702. En muchas unidades funciona **CPS V2.01.08** o superior, pero algunas revisiones de hardware/firmware pueden requerir otra versión compatible. No uses versiones del DM-1801 ni del DM-5R aunque se vean iguales — el protocolo de comunicación puede ser diferente.

Puedes encontrar el CPS oficial buscando en el sitio de soporte de Baofeng o en la comunidad de RadioID.net.

### Configuración inicial del CPS

Al abrir el CPS por primera vez:

1. Ve a **Options → Set COM Port**
2. Selecciona el puerto COM que viste en el Administrador de dispositivos
3. Velocidad (Baud Rate): **9600**
4. Haz clic en OK

---

## Paso 3 — Poner el radio en modo programación

Este paso lo omite el 90% de la gente y es el que causa el "Radio Read Fail".

El DM-1702 tiene un modo de programación separado que se activa así:

1. **Apaga el radio completamente**
2. Conecta el cable de programación al radio (antes de encenderlo)
3. Enciende el radio — debería aparecer en pantalla el mensaje `PROGRAM` o una pantalla de inicio diferente a la normal
4. **No toques ningún botón** después de esto

Si el radio no muestra nada diferente al encender con el cable conectado, puede que necesites activar el modo de programación desde el menú:
- En el radio encendido: **Menu → 38 (PROG)** → confirma con la tecla lateral

---

## Paso 4 — Leer el codeplug actual

Con el radio en modo programación y el CPS configurado:

1. En el CPS, ve a **Program → Read**
2. Haz clic en **OK** en el diálogo de confirmación
3. Espera — la barra de progreso debe avanzar de forma continua hasta el 100%

Si la barra se detiene en cualquier punto y aparece el error "Radio Read Fail", ve a la sección de solución de problemas al final de este artículo.

Una lectura exitosa te muestra el árbol completo de configuración del radio en el panel izquierdo del CPS: canales, zonas, talkgroups, ajustes generales.

---

## Paso 5 — Programar tus canales

Con el codeplug leído, puedes modificarlo o crear uno nuevo. Los elementos principales que necesitas configurar para DMR son:

### Información de la radio (Radio ID)

1. Ve a **General Settings → Radio ID**
2. Ingresa tu DMR-ID personal (regístralo gratis en `radioid.net` si aún no tienes)
3. Ingresa tu indicativo en el campo **Radio Name**

### Zonas y canales

Una **zona** es simplemente un grupo de canales. Para Colombia, yo recomiendo organizar así:

- **Zona 01 — DMR Colombia**: Todos los canales de repetidoras BrandMeister colombianas
- **Zona 02 — DMR Latam**: Venezuela, México, Argentina, España
- **Zona 03 — Analógico**: Frecuencias analógicas de uso local (si el radio las soporta)

Para cada canal DMR necesitas definir:

| Campo | Descripción | Ejemplo |
|-------|-------------|---------|
| Channel Name | Nombre descriptivo | `REP-BOG-220` |
| RX Frequency | Frecuencia de recepción | 440.200 MHz |
| TX Frequency | Frecuencia de transmisión | 445.200 MHz |
| Color Code | Identificador de la repetidora | 1 |
| Time Slot | Ranura de tiempo | 2 |
| Contact | Talkgroup al que transmites | TG-732 Colombia |

---

## Paso 6 — Escribir el codeplug al radio

Cuando hayas configurado todo:

1. Ve a **Program → Write**
2. Confirma la operación
3. **No desconectes el cable ni apagues el radio** hasta que la barra llegue al 100%
4. Al terminar, el radio se reiniciará automáticamente

---

## Solución de problemas frecuentes

### "Radio Read Fail" inmediato (barra no avanza)

Causas más comunes:
- Puerto COM incorrecto en el CPS → revisa el Administrador de dispositivos
- Driver no instalado correctamente → reinstala el CH341 como administrador
- Cable defectuoso → prueba con otro cable

### "Radio Read Fail" después del 3-5%

- El radio no está en modo programación → repite el Paso 3
- Batería baja → carga el radio y vuelve a intentar
- Interferencia USB → conecta directo a un puerto USB del chasis del PC, no a un hub

### El CPS no detecta el puerto COM

- El cable está conectado a un puerto USB 3.0 (azul) → intenta con un puerto USB 2.0
- Windows está usando el driver genérico → fuerza la actualización en el Administrador de dispositivos haciendo clic derecho → "Actualizar controlador" → "Buscar controladores en mi equipo"

### Windows 11 bloquea la instalación del driver (firma digital)

En Windows 11 con Secure Boot activo, puede bloquearse la instalación de drivers sin firma válida. Solución:

1. Abre el menú Inicio → Configuración → Sistema → Recuperación
2. Inicio avanzado → Reiniciar ahora
3. En el menú: Solucionar problemas → Opciones avanzadas → Configuración de inicio → Reiniciar
4. Presiona **F7** (Deshabilitar el cumplimiento forzado de firma de controladores)
5. Instala el driver y reinicia normalmente

---

## Próximo paso: el codeplug completo

Una vez que el radio lee y escribe sin errores, tienes la base. El siguiente desafío es tener un codeplug con todas las repetidoras BrandMeister activas en Colombia y el resto de Latinoamérica, organizadas por zona geográfica y con los talkgroups correctos configurados.

Para eso te recomiendo usar la **[herramienta gratuita de generación de codeplugs](/herramientas/generador-codeplug-dmr/)** — produce un CSV listo para importar directamente en el CPS.

Si quieres el codeplug completo ya curado (con talkgroups organizados, nombres de repetidoras en español, zonas por país) sin hacer la configuración manual, está disponible como parte del **[Pack Codeplugs DMR Colombia/Latam](/productos/codeplugs-dmr/)**.
