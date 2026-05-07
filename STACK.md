# STACK.md — Infraestructura Técnica del Proyecto Radioafición DX

## Arquitectura General

```
┌─────────────────────────────────────────────────────────┐
│                    CAPA DE PRESENTACIÓN                  │
│  Astro.js (SSG) + Tailwind CSS → Vercel (hosting)       │
│  Blog (markdown) + Landing pages + Herramientas web     │
└──────────────────────┬──────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────┐
│                  CAPA DE HERRAMIENTAS                    │
│  FastAPI (Python 3.11+) → VPS Hetzner ARM64             │
│  - /api/antenna-calc     (calculadora antenas)          │
│  - /api/propagation      (semáforo NOAA)                │
│  - /api/codeplug-gen     (generador codeplugs DMR)      │
│  - /api/station-diag     (diagnóstico de estación)      │
└──────────────────────┬──────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────┐
│                    CAPA DE DATOS                         │
│  Supabase (PostgreSQL)                                   │
│  - leads (email, fuente, fecha)                          │
│  - propagation_cache (datos NOAA, TTL 3h)               │
│  - codeplug_versions (BrandMeister snapshots)            │
│  - analytics_events (uso herramientas)                   │
│  - orders (ventas, webhook Gumroad)                      │
└──────────────────────┬──────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────┐
│                 CAPA DE AUTOMATIZACIÓN                   │
│  n8n self-hosted (VPS Hetzner)                           │
│  - YouTube upload → Blog post generation (Claude/Codex)  │
│  - New lead → Welcome email sequence                     │
│  - Cron: NOAA scraper (cada 3h)                          │
│  - Cron: BrandMeister snapshot (semanal)                 │
│  - Webhook: Lemon/Gumroad sale → Supabase + Discord notif│
└─────────────────────────────────────────────────────────┘
```

## APIs Externas Clave

### 1. NOAA Space Weather Prediction Center
- **URL**: `https://services.swpc.noaa.gov/json/`
- **Endpoints relevantes**:
  - `/planetary_k_index_1m.json` — Índice K planetario (últimos datos)
  - `/solar-cycle/predicted-solar-cycle.json` — Predicción del ciclo solar
  - `/f107_cm_flux.json` — Flujo solar 10.7 cm
  - `/alerts.json` — Alertas activas de tormenta geomagnética
- **Autenticación**: Ninguna (API pública)
- **Rate limit**: No documentado oficialmente. Recomendación: máx. 1 request/hora por endpoint. Cachear en Supabase con TTL de 3 horas.
- **Uso en el proyecto**: Alimentar el "semáforo de bandas" que muestra qué bandas HF están óptimas para DX en tiempo real.

### 2. BrandMeister API
- **URL**: `https://api.brandmeister.network/v2/`
- **Endpoints relevantes**:
  - `/device/` — Lista de repetidoras por país
  - `/device/{id}` — Detalle de repetidora (frecuencia, color code, talkgroups)
  - `/talkgroup/` — Lista de talkgroups activos
- **Autenticación**: API key (gratuita, registro en brandmeister.network)
- **Rate limit**: 100 requests/minuto
- **Uso en el proyecto**: Generar archivos codeplug (CSV) actualizados automáticamente con todas las repetidoras DMR activas en Colombia, Venezuela, México, Argentina, España.

### 3. Lemon Squeezy / Gumroad API (ventas e infoproductos)
- **Lemon Squeezy**: opción prioritaria a validar por merchant of record, soporte internacional y webhooks.
- **Gumroad**: plan B operativo si la verificación o entrega resulta más simple.
- **Webhooks**: cada venta → n8n captura → registra en Supabase + notifica Discord/email.
- **Uso**: Entrega automatizada de PDFs y codeplugs después de la compra.

### 4. IA para producción editorial (Claude / Codex)
- **Modelo**: usar el modelo disponible con mejor costo/calidad para borradores largos; no fijar el plan operativo a un identificador de modelo sin validarlo antes de automatizar.
- **Uso**: Generación de primeros borradores de posts de blog a partir de transcripciones de video (Descript → texto → IA → borrador estructurado → revisión humana)
- **System prompt base**: Ver sección "Prompts de Producción" abajo

## Herramientas Web — Especificaciones Técnicas

### Calculadora de Antenas

**Input del usuario**:
- Frecuencia objetivo (MHz) — slider de 1.8 a 450 MHz + campo numérico
- Tipo de antena: Dipolo (λ/2), Cuarto de onda (λ/4), End-Fed Half Wave, Yagi (driven element)
- Tipo de coaxial (para calcular longitud eléctrica): RG-58 (VF=0.66), RG-213 (VF=0.66), RG-8X (VF=0.82), LMR-400 (VF=0.85)

**Output calculado**:
- Longitud total del elemento radiante (metros y pies)
- Longitud de cada brazo (para dipolo)
- Longitud de coaxial ajustada por velocity factor
- Frecuencia de resonancia ±5%
- Diagrama visual SVG del tipo de antena seleccionado

**Fórmulas core**:
```python
# Dipolo media onda
longitud_dipolo_m = 142.65 / frecuencia_mhz

# Cuarto de onda vertical
longitud_vertical_m = 71.325 / frecuencia_mhz

# Longitud eléctrica de coaxial
longitud_coax_m = (300 / frecuencia_mhz) * velocity_factor * n_medias_ondas

# SWR estimado (simplificado)
swr = max(impedancia_antena, 50) / min(impedancia_antena, 50)
```

**Tecnología**: JavaScript puro (client-side). Sin dependencia de backend. HTML + CSS + JS en un solo archivo para máxima velocidad de carga y SEO.

### Panel de Propagación Solar (Semáforo de Bandas)

**Lógica del semáforo**:
```python
def evaluar_banda(sfi, k_index, banda_metros):
    """
    sfi: Solar Flux Index (10.7cm)
    k_index: Índice K planetario (0-9)
    banda_metros: 10, 15, 20, 40, 80, 160
    
    Returns: 'verde' | 'amarillo' | 'rojo'
    """
    if k_index >= 5:
        return 'rojo'  # Tormenta geomagnética — todas las bandas afectadas
    
    # Bandas altas (10m, 15m) necesitan SFI alto
    if banda_metros in [10, 15]:
        if sfi >= 150 and k_index <= 2:
            return 'verde'
        elif sfi >= 100:
            return 'amarillo'
        return 'rojo'
    
    # Bandas medias (20m) — las más resilientes
    if banda_metros == 20:
        if sfi >= 80 and k_index <= 3:
            return 'verde'
        elif k_index <= 4:
            return 'amarillo'
        return 'rojo'
    
    # Bandas bajas (40m, 80m, 160m) — mejor de noche, K bajo
    if banda_metros in [40, 80, 160]:
        if k_index <= 2:
            return 'verde'
        elif k_index <= 4:
            return 'amarillo'
        return 'rojo'
```

**Actualización**: Cron job cada 3 horas → fetch NOAA → calcula semáforo → guarda en Supabase → frontend lee de Supabase (no de NOAA directamente).

### Generador de Codeplugs DMR

**Flujo**:
1. Usuario selecciona: País (CO, VE, MX, AR, ES, etc.) + Radio (Baofeng DM-1702, TYT MD-380, Anytone 878)
2. Backend consulta BrandMeister API → filtra repetidoras activas del país seleccionado
3. Genera CSV con el formato específico del radio seleccionado (cada marca usa columnas distintas)
4. Incluye talkgroups recomendados según país: TG 732 (Colombia), TG 734 (Venezuela, validar red activa), TG 334 (México), TG 722 (Argentina), TG 214 (España), TG 9 (Local), TG 91 (World-wide). Validar contra BrandMeister antes de generar archivos finales.
5. Descarga automática del archivo

**Formato CSV para Baofeng DM-1702** (columnas):
```
No,Channel Name,Receive Frequency,Transmit Frequency,Channel Type,Transmit Power,Band Width,CTCSS/DCS Decode,CTCSS/DCS Encode,Contact,Contact Call Type,Radio ID,Color Code,Repeater Slot,Scan List,Receive Group List,TX Permit
```

## Prompts de Producción (Claude / Codex)

### Blog Post desde Transcripción de Video
```
Eres un redactor técnico especializado en radioafición. Tu audiencia son operadores hispanohablantes de nivel intermedio.

Contexto del proyecto: [ver CLAUDE.md o AGENTS.md]

Tarea: Convierte la siguiente transcripción de video de YouTube en un artículo de blog optimizado para SEO.

Reglas:
- Título H1 con keyword principal al inicio
- Introducción de 2-3 párrafos que enganchen con el problema que resuelve
- Subtítulos H2 cada 300 palabras
- Incluir al menos 1 tabla de datos técnicos
- Incluir mención natural a las herramientas del sitio (calculadora, codeplug generator)
- CTA al final: link al producto de pago relacionado
- Tono: técnico pero accesible, como un "Elmer" experimentado
- Longitud: 1,500-2,500 palabras
- No inventar datos técnicos — si la transcripción no cubre algo, omitirlo

Transcripción:
{transcripcion}
```

### Generación de Guion de Video
```
Eres un guionista técnico para un canal de YouTube sobre radioafición en español.

El presentador es un operador con indicativo HJ6ABC, 54 años, estilo pedagógico paciente. Habla como un mentor ("Elmer") que guía al espectador paso a paso.

Estructura del guion:
1. Hook (15 seg): Problema o pregunta que el espectador tiene
2. Intro (30 seg): Qué vamos a resolver hoy
3. Desarrollo (5-8 min): Explicación paso a paso con pausas para B-roll
4. Demo práctica (3-5 min): Operación real con el equipo
5. Cierre (30 seg): Resumen + CTA al blog/herramienta
6. Outro (15 seg): "73 y nos vemos en la próxima"

Tema del video: {tema}
Equipo involucrado: {equipo}
Keyword SEO objetivo: {keyword}
```

## Monitoreo y Alertas

- **UptimeRobot**: Monitoreo cada 5 minutos de las 3 herramientas web + blog
- **Cron health check**: Si el scraper NOAA falla 3 veces consecutivas → alerta Telegram
- **Gumroad webhook fail**: Si n8n no recibe webhook en 24h post-venta → alerta manual
- **Tests automáticos**: pytest para scrapers (NOAA response shape, BrandMeister response shape) — ejecutar semanalmente

## Estructura de Directorios del Proyecto

```
radioaficion-project/
├── CLAUDE.md                    # Contexto master para sesiones IA
├── STACK.md                     # Este archivo
├── CONTENT_STRATEGY.md          # Estrategia de contenido y SEO
├── PRODUCTS.md                  # Definición de SKUs
├── REGULATORY.md                # Cumplimiento regulatorio
├── HARDWARE.md                  # Inventario de equipos
├── AUDIENCE.md                  # Perfiles de audiencia
├── BOTTLENECKS.md               # Cuellos de botella
├── MACROPROCESS.md              # Cronograma y fases
├── WEB_MACROPROCESS.md          # Macroproceso del sitio
├── web/                         # Astro.js project
│   ├── src/
│   │   ├── pages/
│   │   │   ├── blog/            # Posts en markdown
│   │   │   ├── tools/           # Herramientas interactivas
│   │   │   └── products/        # Landing pages de productos
│   │   ├── components/
│   │   └── layouts/
│   └── astro.config.mjs
├── api/                         # FastAPI backend
│   ├── app/
│   │   ├── routers/
│   │   │   ├── propagation.py
│   │   │   ├── codeplug.py
│   │   │   └── antenna.py
│   │   ├── scrapers/
│   │   │   ├── noaa_scraper.py
│   │   │   └── brandmeister.py
│   │   └── main.py
│   ├── tests/
│   └── requirements.txt
├── automation/                  # n8n workflows + cron scripts
│   ├── workflows/
│   └── cron/
└── products/                    # Archivos fuente de infoproductos
    ├── codeplugs/
    ├── antenna-plans/
    └── study-guide/
```
