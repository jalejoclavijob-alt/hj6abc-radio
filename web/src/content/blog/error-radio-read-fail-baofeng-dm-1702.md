---
title: "Error \"Radio Read Fail\" en Baofeng DM-1702: causas comunes y solución"
description: "Por qué aparece el error Radio Read Fail al programar el Baofeng DM-1702 y los pasos que resuelven la mayoría de casos comunes. Sin rodeos."
pubDate: 2026-04-20
category: "Modos Digitales DMR"
tags: ["Baofeng DM-1702", "DMR", "Radio Read Fail", "error", "driver", "CPS"]
readingTime: 8
featured: false
---

El mensaje es frustrante precisamente porque no dice nada útil. "Radio Read Fail". ¿Falla qué? ¿El radio? ¿El cable? ¿El software? La mayoría de los foros en inglés sugieren reinstalar el CPS, cambiar el cable, o formatear el PC. Nada de eso toca la causa real.

En esta entrada te explico exactamente qué está fallando cuando aparece ese error y los tres caminos de solución, ordenados por probabilidad.

---

## Qué significa el error técnicamente

"Radio Read Fail" significa que el CPS inició la comunicación serial con el radio pero **no recibió una respuesta válida** dentro del tiempo esperado. Puede ocurrir en dos momentos:

- **Inmediatamente al hacer clic en Read**: El PC no logra abrir el puerto COM o el radio no responde al handshake inicial
- **Durante la lectura (barra se detiene)**: La comunicación empezó pero se interrumpió antes de completarse

Cada caso tiene una causa diferente.

---

## Causa 1 — Error inmediato: driver o puerto COM

Si la barra de progreso no avanza en absoluto (o aparece el error antes de que empiece), el problema está en la capa de comunicación: el driver USB-serial o la configuración del puerto.

### Diagnóstico rápido

1. Abre el **Administrador de dispositivos** (Win+X → Administrador de dispositivos)
2. Expande "Puertos (COM y LPT)"
3. Busca el cable de programación conectado

Lo que puedes ver:

| Lo que aparece | Qué significa |
|----------------|---------------|
| `USB-SERIAL CH340 (COM3)` sin ícono de error | Driver instalado, puerto abierto — OK |
| Puerto con triángulo amarillo ⚠️ | Driver mal instalado |
| Ningún puerto aparece | Windows no reconoce el cable en absoluto |
| Puerto aparece y desaparece al conectar | Cable defectuoso o puerto USB inestable |

### Solución

**Si el driver está mal**: Descarga el instalador CH341SER desde `wch.cn/downloads/CH341SER_EXE.html` y ejecútalo como administrador. Reinicia.

**Si no aparece nada**: Prueba otro puerto USB del PC (preferiblemente USB 2.0, no 3.0). Si sigue sin aparecer, prueba otro cable — los cables genéricos de programación tienen una tasa de falla considerable.

**Si el CPS está viendo el puerto equivocado**: En el CPS ve a Options → Set COM Port y selecciona el puerto que ves en el Administrador de dispositivos.

---

## Causa 2 — Error al ~3-5%: radio no está en modo programación

Esta es la causa más frecuente y la menos documentada. El DM-1702 tiene un modo de operación especial para la programación que **debe activarse explícitamente**.

Cuando el radio no está en modo programación, acepta el handshake inicial (por eso la barra avanza unos pocos por ciento) pero luego responde con datos inválidos o no responde al segundo comando, y el CPS lo interpreta como falla.

### Cómo activar el modo programación correctamente

El procedimiento correcto es este, en este orden exacto:

1. **Apaga el radio** — botón lateral superior, espera a que la pantalla quede negra
2. **Conecta el cable de programación** al radio (conector 3.5mm + 2.5mm)
3. **Conecta el cable al PC**
4. **Enciende el radio** mientras el cable ya está conectado

Al encender con el cable, el radio debe mostrar una pantalla diferente a la normal — en algunos firmware muestra `PROGRAM MODE` o simplemente una pantalla con menos íconos. Esto confirma que el modo está activo.

> **Error común**: Conectar el cable con el radio ya encendido. El radio no detecta el cable en caliente para activar el modo de programación en todas las versiones de firmware. Siempre enciende el radio con el cable ya puesto.

---

## Causa 3 — Error durante la lectura: batería baja o interferencia USB

Si la lectura empieza bien pero se cae a mitad de camino (30%, 60%, cualquier punto intermedio), el problema suele ser uno de dos:

### Batería insuficiente

El radio consume más corriente durante la transmisión al modo de programación que en espera normal. Con batería por debajo del 30%, la tensión puede caer lo suficiente como para que el circuito de comunicación pierda estabilidad.

Solución: Carga el radio completamente y vuelve a intentar.

### Interferencia en el bus USB

Los hubs USB activos, los puertos frontales de los gabinetes de PC, y los puertos USB 3.0 de alta velocidad pueden introducir ruido en la comunicación serial. El cable CH341 es sensible a esto.

Solución: Conecta el cable directamente a un **puerto USB 2.0 del panel trasero del PC** (los puertos traseros están directamente en la placa madre, con menos interferencia).

Si no tienes puertos USB 2.0 traseros disponibles (PCs modernos solo tienen USB 3.0), prueba añadir un hub USB 2.0 con alimentación externa entre el PC y el cable de programación. Suena contradictorio, pero el hub actúa como buffer y aísla el ruido del bus.

---

## Checklist de diagnóstico rápido

Si no sabes por dónde empezar, sigue este orden:

1. ☐ ¿El puerto COM aparece en el Administrador de dispositivos sin error? → Si no, instala el driver CH341
2. ☐ ¿El CPS tiene configurado ese puerto COM exacto? → Verifica en Options → Set COM Port
3. ☐ ¿Apagaste el radio ANTES de conectar el cable? → Si no, repite el proceso
4. ☐ ¿El radio muestra modo programación al encender? → Si no, busca en el menú del radio la opción de programación
5. ☐ ¿La batería tiene más del 50%? → Si no, carga y vuelve a intentar
6. ☐ ¿Estás usando un puerto USB trasero del PC directamente? → Si no, cambia el puerto

Con estos seis puntos se resuelve la mayoría de casos comunes que aparecen en comunidades de DMR en español.

---

## Si nada de lo anterior funciona

Hay un escenario menos común pero real: el firmware del radio está corrupto o hay una incompatibilidad entre una versión específica de CPS y una versión específica de firmware del DM-1702.

Baofeng ha lanzado varias revisiones del DM-1702, y algunas versiones de hardware (identificables por el número de lote en la etiqueta trasera) requieren una versión específica del CPS. Si llegaste hasta aquí sin solución, anota el número de lote de tu radio y busca en el foro de `radioid.net` si hay reportes de problemas con ese lote específico.

Para la programación completa paso a paso del DM-1702, incluyendo cómo configurar canales, zonas y talkgroups una vez que la lectura funciona, lee la guía: [Cómo programar el Baofeng DM-1702 en Windows 11 paso a paso](/blog/programar-baofeng-dm-1702-windows-11/).
