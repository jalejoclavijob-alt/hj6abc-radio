# CLAUDE.md — Proyecto Radioafición DX (HJ6ABC)

## Identidad del Proyecto

Este es un ecosistema digital de monetización centrado en el micronicho de **radioafición técnica en español**. Tres verticales: Antenas/DX (HF), Modos Digitales (DMR), y VHF/Emergencias (EmComm).

El modelo es **100% autárquico** — la monetización proviene exclusivamente de propiedad intelectual digital (infoproductos, membresías, consultoría). No se importa hardware ni se hace afiliación de tiendas.

## Equipo Operativo

| Rol | Descripción |
|-----|-------------|
| **Front-End / "Elmer"** | Operador HJ6ABC (54 años). Exclusivamente on-camera/micrófono. Credibilidad empírica, pedagogía técnica, narrativa de progresión de categoría (HJ → HK). |
| **Back-End / Productor Ejecutivo** | Desarrollo de infraestructura digital, programación web, automatización Python, edición audiovisual, gestión de embudos y monetización. Estación i5/24GB RAM. |

## Regla Fundamental — Separación On-Air / Off-Air

**NUNCA** mencionar actividad comercial durante transmisiones en bandas de aficionados (Parte 97.113 FCC / marco MinTIC Colombia compilado en Decreto 1078/Decreto 963). Toda actividad lucrativa se confina a plataformas digitales fuera del aire (YouTube, Blog, Discord, correo). QRZ.com es el único puente legítimo.

## Stack Tecnológico

- **Web**: Astro.js o Next.js (SSG, SEO-first) + Tailwind CSS
- **Backend herramientas**: FastAPI (Python) en VPS Hetzner ARM64
- **DB**: Supabase (PostgreSQL)
- **Automatización**: n8n self-hosted + cron jobs Python
- **Pagos**: Gumroad / Lemon Squeezy (infoproductos) + Calendly+Stripe (consultoría)
- **Email**: ConvertKit o Mailchimp (lead magnet + nurture sequences)
- **Analytics**: Google Analytics 4 + Plausible
- **Edición video**: DaVinci Resolve + Descript (IA para cortes y transcripción)
- **IA**: Claude/Codex API para borradores de guiones y contenido de blog, con revisión humana técnica

## Archivos de Contexto Disponibles

| Archivo | Contenido |
|---------|-----------|
| `STACK.md` | Detalle técnico completo del stack, APIs, configuración de scrapers |
| `CONTENT_STRATEGY.md` | Pilares de contenido, keywords SEO, calendario editorial |
| `PRODUCTS.md` | Definición de SKUs, pricing, plataformas de entrega |
| `REGULATORY.md` | Cumplimiento regulatorio FCC/MinTIC, protocolo de transmisión |
| `HARDWARE.md` | Inventario de equipos disponibles con specs técnicas |
| `AUDIENCE.md` | Perfiles de audiencia, TAM, embudo de conversión |
| `BOTTLENECKS.md` | Cuellos de botella identificados con mitigaciones |
| `MACROPROCESS.md` | 7 macroprocesos, 4 fases, cronograma de 24 semanas |
| `WEB_MACROPROCESS.md` | Macroproceso específico del sitio web |

## Convenciones de Código

- Python: PEP 8, type hints, docstrings en español
- JavaScript/TypeScript: ESLint + Prettier, camelCase
- Archivos de configuración: YAML preferido sobre JSON cuando sea posible
- Commits: formato convencional (`feat:`, `fix:`, `docs:`, `chore:`)
- Nombres de archivos de contenido: `YYYY-MM-DD_slug-descriptivo.md`

## Precios en USD

Todos los productos se precian y cobran en USD para proteger contra devaluación del COP y acceder al poder adquisitivo global. La pasarela debe soportar tarjetas internacionales.

## Tono de Comunicación

- **En video/contenido público**: Pedagógico, paciente, técnico pero accesible. El "Elmer" habla como un mentor experimentado que explica sin condescendencia.
- **En copy de venta**: Directo, orientado a problema→solución. Sin hype vacío. El radioaficionado detecta el bullshit inmediatamente.
- **En comunidad (Discord)**: Técnico, colaborativo, horizontal. El operador y los miembros son colegas, no gurú y seguidores.
