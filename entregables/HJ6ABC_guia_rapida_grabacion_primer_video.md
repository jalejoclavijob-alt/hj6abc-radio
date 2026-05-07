# HJ6ABC - Guia rapida para grabar el primer video

## Video

**Titulo:** Baofeng DM-1702: solucion al error Radio Read Fail en Windows 11  
**Duracion ideal:** 10 a 14 minutos  
**Objetivo:** ayudar al usuario a descubrir si el fallo esta en driver, puerto COM, CPS, modo de programacion, bateria, cable o USB.

---

## Antes de grabar

Tener listo sobre la mesa:

- Baofeng DM-1702 con bateria cargada.
- Cable de programacion.
- PC con Windows 10/11.
- CPS abierto.
- Administrador de dispositivos abierto.
- Si es posible, una captura o intento real del error "Radio Read Fail".

No explicar todavia todo DMR, BrandMeister ni codeplugs. Este video solo resuelve que el radio pueda leer correctamente.

---

## Estructura de grabacion

### 1. Hook - 20 segundos

Decir mirando a camara:

> Si tu Baofeng DM-1702 llega al 3%, se queda pensando y despues aparece "Radio Read Fail", no empieces comprando otro cable ni reinstalando Windows. Vamos a revisar las causas reales, en orden.

Mostrar: radio + cable.

### 2. Presentacion breve - 30 segundos

> Soy HJ6ABC, radioaficionado en Colombia. En este canal vamos a trabajar radioaficion tecnica en espanol: DMR, antenas HF y equipos reales, sin vender humo.

### 3. Mapa del diagnostico - 40 segundos

Decir:

> Este error casi siempre esta en una de cinco capas: driver, puerto COM, CPS, modo de programacion o bateria/cable/USB.

Mostrar o mencionar:

1. Driver CH340/CH341.
2. Puerto COM en Windows.
3. Puerto COM dentro del CPS.
4. Modo programacion del radio.
5. Bateria, cable y puerto USB.

### 4. Paso 1: driver y puerto COM - 2 minutos

Mostrar Administrador de dispositivos.

Decir:

- Si no aparece ningun COM, Windows no esta viendo el cable.
- Si aparece triangulo amarillo, el driver esta mal.
- Si aparece COM3, COM4 o similar sin error, anotar ese numero.
- El puerto puede cambiar si se conecta a otro USB.

Pregunta para comentarios:

> Si a ti te aparece otro nombre de dispositivo, dejalo en comentarios con tu version de Windows.

### 5. Paso 2: configurar COM en CPS - 1.5 minutos

Mostrar CPS.

Ir a:

`Options > Set COM Port`

Decir:

- El COM del CPS debe ser el mismo que aparece en Windows.
- Si Windows dice COM4 y el CPS esta en COM3, va a fallar.
- Si no funciona, cerrar y abrir el CPS despues de cambiar el puerto.

### 6. Paso 3: modo programacion - 2 minutos

Mostrar el procedimiento real:

1. Apagar el radio.
2. Conectar el cable al radio.
3. Conectar el cable al PC.
4. Encender el radio con el cable ya puesto.
5. Intentar leer desde el CPS.

Frase importante:

> Este es el punto donde mas gente se queda pegada: el radio parece encendido normal, pero no esta listo para que el CPS lo lea.

### 7. Paso 4: bateria, cable y USB - 1.5 minutos

Mostrar:

- Bateria cargada.
- Cable de programacion.
- Puerto USB del PC.

Decir:

- Usar bateria sobre 50%.
- Probar un puerto USB trasero del PC.
- Evitar hubs en el primer intento.
- No usar cable de carga como cable de programacion.

### 8. Diagnostico rapido - 1 minuto

Decir:

| Cuando falla | Revisar primero |
|-------------|-----------------|
| Falla inmediatamente | Driver, COM o cable |
| Falla al 3-5% | Modo de programacion |
| Falla a mitad de lectura | Bateria, USB o cable |

### 9. Cierre - 1 minuto

Decir:

> Cuando el radio ya lee al 100%, ahi si vale la pena hablar de canales, zonas, talkgroups y codeplug. Si todavia no lee, primero hay que lograr comunicacion estable entre PC y radio.

CTA:

> Te dejo en la descripcion la guia escrita con el checklist completo. Y el siguiente video sera como programar el DM-1702 desde cero.

Pregunta final:

> Dejame en comentarios: que Windows usas, que version del CPS tienes y en que porcentaje falla la lectura.

---

## Comentario fijado sugerido

Para ayudarte mejor, deja tu caso asi:

1. Windows:
2. Version del CPS:
3. El error aparece: inmediato / 3-5% / mitad de lectura
4. Puerto COM:
5. Cable: original o generico

73 de HJ6ABC.
