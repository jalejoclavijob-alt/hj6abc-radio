# MACROPROCESS.md — Macroprocesos, Fases y Cronograma

## Visión General

El proyecto se estructura en **7 macroprocesos** organizados en **4 fases de madurez**, diseñados para ejecutarse en un horizonte de 24 semanas con dedicación de 15-20 horas semanales distribuidas entre ambos roles (Front-End: operador HJ6ABC; Back-End: productor ejecutivo).

```
FASE 1 — FUNDACIÓN        ████████████░░░░░░░░░░░░  Sem. 1-6
FASE 2 — HERRAMIENTAS     ░░░░████████████░░░░░░░░  Sem. 5-10
FASE 3 — MONETIZACIÓN     ░░░░░░░░████████████░░░░  Sem. 9-16
FASE 4 — EXPANSIÓN        ░░░░░░░░░░░░░░░░████████  Sem. 16-24
```

---

## FASE 1: FUNDACIÓN (Semanas 1-6)

### MP1 — Infraestructura Digital y Legal

**Objetivo**: Tener toda la infraestructura técnica y legal operativa antes de publicar el primer contenido.

**Responsable principal**: Back-End (Productor Ejecutivo)

**Microprocesos**:

| # | Microproceso | Herramienta/Plataforma | Semana | Criterio de Éxito |
|---|-------------|----------------------|--------|-------------------|
| 1.1 | Registrar dominio | Namecheap/Cloudflare | 1 | Dominio activo, DNS configurado |
| 1.2 | Configurar hosting web | Vercel (free tier para Astro.js SSG) | 1 | Deploy exitoso de página placeholder |
| 1.3 | Inicializar proyecto Astro.js | VS Code + Git | 1 | Repo Git creado, estructura base |
| 1.4 | Definir entidad jurídica | Consulta contable | 1-2 | Decisión: persona natural vs. SAS (aplazar SAS hasta $500+/mes) |
| 1.5 | Configurar pasarela de pagos | Lemon Squeezy / Gumroad + ePayco | 2 | Producto de prueba creado, transacción test $1 exitosa, payout confirmado |
| 1.6 | Configurar entorno de desarrollo | Python venv, n8n Docker, VPS Hetzner | 2-3 | FastAPI hello-world corriendo en VPS |
| 1.7 | Configurar email marketing | Kit (ConvertKit), Mailchimp o Brevo | 3 | Formulario de captura embebido en blog y automatización mínima activa |
| 1.8 | Configurar analytics | GA4 + Plausible | 3 | Tracking funcionando en todas las páginas |

**Quality Gate MP1**: ¿Puedo publicar una página web, capturar un email, y cobrar $1 USD? Si la respuesta a las tres es SÍ, MP1 está completo.

---

### MP2 — Producción de Contenido Fundacional

**Objetivo**: Crear una primera cuña de contenido validable antes de intentar el ecosistema completo. Prioridad fría: DMR Colombia + Baofeng DM-1702 + codeplug, porque combina dolor inmediato, búsqueda específica y producto digital vendible.

**Responsable**: Front-End (grabación) + Back-End (edición, SEO, publicación)

**Microprocesos**:

| # | Microproceso | Responsable | Semana | Criterio de Éxito |
|---|-------------|-------------|--------|-------------------|
| 2.1 | Keyword research exhaustivo | Back-End | 1-2 | Lista de 50+ keywords con volumen y competencia |
| 2.2 | Priorización de 4-6 piezas iniciales | Conjunto | 2 | Lista ordenada por impacto SEO × facilidad de producción × conversión a SKU001 |
| 2.3 | Redacción de guiones | Back-End (IA borrador → revisión humana) | 2-4 | 4-6 guiones aprobados por el operador |
| 2.4 | Configuración de canal YouTube | Back-End | 2 | Canal con nombre, descripción, banner (indicativo HJ6ABC), trailer |
| 2.5 | Configuración de equipo de grabación | Front-End | 2 | Cámara, micrófono, iluminación básica, escenario (shack) |
| 2.6 | Grabación de videos (batch) | Front-End | 3-6 | 4-6 videos raw grabados |
| 2.7 | Edición con templates + IA | Back-End | 3-6 | 4-6 videos editados (DaVinci + Descript) |
| 2.8 | Transcripción y adaptación a blog | Back-End (Descript + IA) | 4-6 | 4 posts críticos publicados con SEO on-page |
| 2.9 | Publicación programada | Back-End | 4-6 | 1 video/semana sostenible; escalar solo con pipeline medido |
| 2.10 | Optimización de QRZ.com | Back-End | 3 | Biografía HJ6ABC con links a blog y YouTube |

**Quality Gate MP2**: ¿Hay 4 posts críticos publicados, al menos 2 videos públicos y 1 señal real de demanda (comentario técnico, lead, descarga o contacto directo)? Si SÍ, MP2 está completo para pasar a venta piloto.

---

## FASE 2: HERRAMIENTAS (Semanas 5-10)

### MP3 — Desarrollo de Herramientas Web (Vibe Coding)

**Objetivo**: Publicar primero la herramienta que desbloquea validación comercial. Orden recomendado: generador codeplug DMR → calculadora de antenas → semáforo de propagación.

**Responsable**: Back-End (100% desarrollo técnico)

**Microprocesos**:

| # | Microproceso | Stack | Semana | Criterio de Éxito |
|---|-------------|-------|--------|-------------------|
| 3.1 | Generador codeplugs DMR v1.0 | Python (BrandMeister API) + FastAPI endpoint + JS frontend | 5-6 | Input: país + radio → Output: CSV descargable. Empezar con Colombia + DM-1702. |
| 3.2 | Calculadora de antenas v1.0 | HTML + CSS + JS puro (client-side) | 6-7 | Input: frecuencia → Output: medidas dipolo/EFHW/vertical. Responsive. |
| 3.3 | Panel propagación solar v1.0 | Python scraper (NOAA) + Supabase cache + JS frontend | 7-8 | Semáforo de 6 bandas actualizado cada 3h. Funcional. |
| 3.4 | Testing cross-browser | Manual + BrowserStack free | 8 | Funciona en Chrome, Firefox, Safari mobile |
| 3.5 | Monitoreo | UptimeRobot | 8 | Alertas configuradas para las 3 herramientas |
| 3.6 | Tests automáticos scrapers | pytest + cron semanal | 8 | Si NOAA o BrandMeister cambian el response, se detecta en <24h |

**Quality Gate MP3**: La primera herramienta DMR funciona, captura leads o descargas, y el flujo hacia SKU001 está medido. Las otras 2 herramientas no bloquean la primera venta.

---

### MP4 — Creación de Infoproductos (SKU1-3)

**Objetivo**: Tener al menos 3 productos de pago listos para venta con entrega automatizada.

**Responsable**: Back-End (producción) + Front-End (validación técnica del contenido)

**Microprocesos**:

| # | Microproceso | Formato | Semana | Criterio de Éxito |
|---|-------------|---------|--------|-------------------|
| 4.1 | Producción SKU001: Codeplugs DMR | ZIP (CSVs + PDF guía rápida) | 7-8 | Pack completo para 3 radios × 5 países. Probado en radio real. |
| 4.2 | Producción SKU002: Planos Antenas | PDF alta resolución (5 planos) | 8-9 | Planos validados por el operador. Incluyen lista de materiales con precios. |
| 4.3 | Producción SKU003: Guía MinTIC | PDF (120+ páginas) + Deck Anki | 9-10 | Contenido revisado contra temario oficial del MinTIC. 200 preguntas de práctica. |
| 4.4 | Diseño de landing pages por producto | Astro.js + Tailwind | 8-9 | 1 landing page por SKU con copywriting orientado a problema→solución |
| 4.5 | Configuración carrito y entrega | Lemon Squeezy/Gumroad/ePayco validado | 9 | Compra → descarga automática. Webhook a Supabase registra venta. |
| 4.6 | SKU004: Bundle pack | Misma pasarela validada | 10 | SKU001+002+003 con descuento. Upsell solo cuando existan los 3 productos reales. |

**Quality Gate MP4**: Los 4 SKUs (001-004) están publicados y comprables. Al menos 1 transacción de prueba completa exitosa por producto.

---

## FASE 3: MONETIZACIÓN (Semanas 9-16)

### MP5 — Activación de Embudos y Comunidad

**Objetivo**: Activar los mecanismos de conversión y construir la comunidad de pago.

**Responsable**: Back-End (configuración técnica) + Front-End (presencia en comunidad)

**Microprocesos**:

| # | Microproceso | Plataforma | Semana | Criterio de Éxito |
|---|-------------|-----------|--------|-------------------|
| 5.1 | Crear lead magnet | PDF "Tabla frecuencias DMR Colombia" | 9 | PDF listo + formulario email capturando |
| 5.2 | Configurar secuencia email nurture | Kit/Mailchimp/Brevo | 9-10 | 3-5 emails automatizados programados |
| 5.3 | Abrir comunidad Discord | Discord | 10 | Servidor con canales públicos; monetización solo tras validar actividad y elegibilidad |
| 5.4 | Publicar oferta consultoría 1:1 | Calendly + ePayco/Lemon/PayPal/Stripe según disponibilidad | 11 | Página de booking funcional con cobro validado |
| 5.5 | Primera campaña de venta activa | Email + YouTube description | 12 | Email blast a lista con CTA directo a productos |
| 5.6 | Validar primera venta real | Pasarela elegida | 10-14 | ≥1 venta de cualquier SKU (prueba de mercado) |
| 5.7 | Primeras ventas directas (no escalables) | WhatsApp, clubes locales, QRZ.com | 10-12 | 3-5 ventas por canales directos |

**Quality Gate MP5**: ≥1 venta real de producto completada + lista de email con ≥100 suscriptores + Discord con ≥20 miembros.

---

### MP6 — Automatización y Escalado

**Objetivo**: Reducir la carga operativa manual mediante automatización, liberando tiempo para producción de contenido nuevo.

**Responsable**: Back-End (100%)

**Microprocesos**:

| # | Microproceso | Herramienta | Semana | Criterio de Éxito |
|---|-------------|-------------|--------|-------------------|
| 6.1 | Pipeline IA para borradores blog | n8n + Claude/Codex API | 12-13 | YouTube transcript → IA borrador → revisión humana → publicación |
| 6.2 | Cross-posting automatizado | n8n (YouTube → Twitter/X, Facebook, Discord) | 13 | Cada video publicado dispara posts en 3 plataformas automáticamente |
| 6.3 | Actualización automática de codeplugs | Python cron (BrandMeister API) | 13-14 | Codeplugs se regeneran semanalmente sin intervención manual |
| 6.4 | Dashboard de métricas | Looker Studio / Supabase dashboard / Plausible exports | 14-15 | Dashboard único con: visits, leads, sales, YouTube metrics |
| 6.5 | A/B testing landing pages | Test manual por periodos o herramienta vigente (PostHog/VWO/Optimizely si aplica) | 14-16 | 2 variantes de landing page para SKU001. Seleccionar ganadora con tráfico suficiente. |
| 6.6 | Evaluación de contratación VA | Fiverr/Upwork | 16 | Decisión: ¿contratar editor de video freelance? Solo si ingresos >$300/mes |

**Quality Gate MP6**: Pipeline de automatización reduce el tiempo de publicación de cada video de 8h a 3h. Dashboard operativo mostrando métricas en tiempo real.

---

## FASE 4: EXPANSIÓN (Semanas 16-24)

### MP7 — Expansión de Audiencia Internacional

**Objetivo**: Romper el techo del mercado hispano accediendo a la audiencia global anglófona.

**Responsable**: Back-End (subtítulos, SEO internacional) + Front-End (alianzas con clubes)

**Microprocesos**:

| # | Microproceso | Acción | Semana | Criterio de Éxito |
|---|-------------|--------|--------|-------------------|
| 7.1 | Subtitulado al inglés (YouTube) | YouTube auto-captions + revisión humana | 16-18 | 20 videos más vistos con subtítulos en inglés verificados |
| 7.2 | Herramientas web en inglés | i18n toggle en el frontend | 18-20 | Calculadora + semáforo NOAA + codeplug gen disponibles en EN |
| 7.3 | Codeplugs para mercados adicionales | BrandMeister API (US, UK, DE, BR) | 18-20 | SKU001 expandido a 10+ países |
| 7.4 | Alianzas con clubes de radioafición | Outreach a LABRE (Brasil), REA (España), JARL (Japón) | 18-22 | Al menos 1 colaboración formal (mención cruzada, guest content) |
| 7.5 | Participación en foros internacionales | QRZ.com, eHam.net, Reddit r/amateurradio | 16-24 | Participación orgánica regular. 10+ posts/respuestas con links al blog. |
| 7.6 | Evaluación: podcast técnico semanal | Anchor.fm o Spotify for Podcasters | 22-24 | Episodio piloto grabado + decisión go/no-go basada en feedback |
| 7.7 | SKU nuevo para mercado internacional | Guía de estudio FCC Technician License (en inglés) | 22-24 | Estudio de viabilidad completado. Producción solo si hay demanda validada. |

**Quality Gate MP7**: ≥500 views mensuales de audiencia no-hispana en YouTube. Herramientas web reciben ≥20% de tráfico en inglés.

---

## Resumen de Quality Gates

| Gate | Macroproceso | Criterio | Semana objetivo |
|------|-------------|----------|-----------------|
| QG1 | MP1 | Infraestructura completa: web + email + pagos | Sem. 3 |
| QG2 | MP2 | 4 posts críticos + 2 videos + señal real de demanda | Sem. 6 |
| QG3 | MP3 | Generador DMR publicado y medido; otras herramientas en cola | Sem. 8 |
| QG4 | MP4 | 4 SKUs comprables con entrega automática | Sem. 10 |
| QG5 | MP5 | Primera venta real + 100 leads + Discord activo | Sem. 14 |
| QG6 | MP6 | Pipeline automatizado, publicación en <3h/video | Sem. 16 |
| QG7 | MP7 | 20% tráfico internacional en herramientas | Sem. 24 |

## Dependencias entre Macroprocesos

```
MP1 (Infraestructura) ──→ MP2 (Contenido) ──→ MP5 (Embudos)
         │                       │                   │
         └──→ MP3 (Herramientas) ┘                   │
                    │                                 │
                    └──→ MP4 (Productos) ─────────────┘
                                                      │
                                            MP6 (Automatización) ──→ MP7 (Expansión)
```

**Camino crítico**: MP1 → MP2 → MP5 (primera venta). Todo lo demás puede ejecutarse en paralelo si hay capacidad.
