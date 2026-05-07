# WEB_MACROPROCESS.md — Macroproceso de Desarrollo Web

> Documento operativo. Cubre exclusivamente el sitio (`hj6abc.com` como dominio base; `hj6abc.radio` como opción premium/redirect si precio y elegibilidad convienen). Complementa `MACROPROCESS.md` (que cubre el ecosistema completo) profundizando en las fases que tocan al sitio: MP1 (infra), MP3 (herramientas), MP4.4 (landings) y MP5 (embudos web).
>
> Horizonte: 10 semanas hasta sitio listo para vender, 14 semanas hasta sitio "completo v1". Responsable principal: Back-End / Productor Ejecutivo.

---

## 0. Decisión Estética — Paleta y Lenguaje Visual

### 0.1 Lectura de audiencia (resumen)

La audiencia primaria es **hombre técnico, +40, hispanohablante, escéptico al marketing**. El 70% es "novato frustrado" (Persona 1 — Carlos), el 20% "operador en progresión" (Persona 2 — Miguel), el 10% "veterano" (Persona 3 — Roberto). Tres consecuencias de diseño no negociables:

1. **El radioaficionado detecta el bullshit visual al instante** (CLAUDE.md, sección Tono). Cualquier estética "SaaS startup 2024" — gradientes pastel, ilustraciones isométricas, copy con emojis — destruye credibilidad antes del primer scroll.
2. **El "Elmer" proyecta figura paterna/mentora** (AUDIENCE.md §Psicología). El sitio debe sentirse como un *cuaderno de laboratorio* o *manual técnico*, no como un funnel de infoproducto.
3. **Latinoamericano, no gringo traducido** (BOTTLENECKS.md §CB10). Diferenciación frente a KC5HWB/Ham Radio en Español requiere identidad visual con peso propio, no un template Tailwind UI cualquiera.

### 0.2 Referencias visuales (mood board)

| Referencia | Qué se toma |
|------------|-------------|
| Frontal del Kenwood TS-140S (1990) | Cuerpo grafito + dial ámbar electroluminiscente |
| Osciloscopios Tektronix de los 80–90 | Verde fósforo P31 sobre fondo oscuro para datos en vivo |
| Manuales ARRL Handbook + RSGB | Tipografía slab serif para títulos, tablas densas, esquemáticos en línea |
| Hojas de datos de Motorola/HP | Jerarquía tipográfica rigurosa, monoespaciada para specs |
| `ietf.org` / `lwn.net` / `ham.stackexchange` | Densidad informativa sin ser hostil; serif para lectura larga |

**No-go visual** (descartado activamente):
- Verde militar / negro táctico (cliché prepper, aliena al HF veterano).
- Azul corporativo IBM/Cisco (sin alma, lee como telco).
- Modo oscuro pop (Vercel, Linear): técnicamente correcto pero genérico, ya saturado.
- Ilustraciones flat / 3D renders / glassmorphism: lecturas inmediatas de "venta".

### 0.3 Paleta — "Shack Nocturna"

Sistema de **dos modos coexistentes**: el sitio carga por defecto en modo **Día (manual técnico)** para máxima legibilidad SEO/blog; las **herramientas interactivas** y los dashboards de propagación viven en modo **Noche (panel de operación)**. El usuario puede alternar; el cambio refuerza la metáfora "leer documentación" vs. "operar la estación".

#### Modo Día — `Bitácora`

| Token | Hex | Uso |
|-------|-----|-----|
| `--paper` | `#F4EFE6` | Fondo principal — papel envejecido, no blanco puro (reduce fatiga en lectura larga) |
| `--ink` | `#1A1814` | Texto principal — tinta de impresora técnica, no negro puro |
| `--ink-soft` | `#4A463E` | Texto secundario, captions |
| `--rule` | `#C8C0B0` | Líneas divisorias, bordes de tabla (color de papel cebra) |
| `--graphite` | `#2B2A28` | Headers, navegación |
| `--amber` | `#D97706` | Acento primario, CTAs, links activos (ámbar dial) |
| `--amber-deep` | `#92400E` | Hover, estados pulsados |
| `--signal-red` | `#A8201A` | Alertas, tormentas geomagnéticas, regulatorio |
| `--signal-green` | `#3F6B3A` | Banda abierta, OK, "live" |

#### Modo Noche — `Panel`

| Token | Hex | Uso |
|-------|-----|-----|
| `--panel` | `#0E0F12` | Fondo principal — gabinete de equipo |
| `--panel-raised` | `#181A1F` | Cards, módulos elevados |
| `--panel-rule` | `#2A2D34` | Bordes |
| `--phosphor` | `#7FBF6A` | Datos en vivo, valores numéricos (verde fósforo P31, no neón) |
| `--amber-glow` | `#F2A93B` | Acento primario, equivalente al `--amber` del día |
| `--text-primary` | `#E8E2D4` | Texto sobre panel — blanco crema, nunca `#FFFFFF` |
| `--text-dim` | `#9A9588` | Texto secundario |
| `--signal-red` | `#E2483D` | Alertas (más saturado que en día por contraste) |

Ambos modos comparten **una sola escala de acentos** — `amber` (CTA / acción) + `signal-red` (peligro/regulatorio) + `signal-green/phosphor` (confirmación/live). Tres colores semánticos. No más. La disciplina cromática es parte del mensaje.

### 0.4 Tipografía

| Rol | Familia | Justificación |
|-----|---------|---------------|
| Display / H1–H2 | **IBM Plex Serif** (700) | Slab serif técnico, mismo aire que un ARRL Handbook. Latin Extended completo (acentos, ñ). Open source. |
| Body / H3–H6 | **IBM Plex Sans** (400/500/600) | Pareja natural del Plex Serif, alta legibilidad pantalla, soporta español sin glifos rotos. |
| Datos / Specs / Código | **JetBrains Mono** (400/700) | Tabular nums, ideal para tablas de frecuencias, codeplugs, fórmulas. |
| Indicativo / Branding | **JetBrains Mono** (700, letterspaced) | "HJ6ABC" siempre en mono — refuerza identidad de callsign. |

Tamaños: escala modular `1.250` (mayor tercera). Body 17px (no 16) — la audiencia +40 agradece el tamaño extra. Line-height 1.65 en prosa, 1.4 en tablas.

### 0.5 Lenguaje visual de componentes

- **Cards**: borde 1px sólido (`--rule`), sin `box-shadow`. Las sombras leen como "diseño 2018".
- **Botones primarios**: fondo `--amber`, texto `--graphite`, borde inferior 2px `--amber-deep` (efecto "tecla mecánica").
- **Tablas técnicas**: rayadas (`zebra`), tabular nums, header con fondo `--graphite` + texto `--paper`.
- **Tags de banda** (10m, 20m, 40m...): pill monoespaciada con border-color según semáforo.
- **Diagramas de antena**: SVG inline en negro sobre `--paper`, estilo blueprint, no rasterizados.
- **Iconografía**: Lucide o Tabler outline 1.5px. Nada relleno. Nada con color propio — heredan `currentColor`.
- **Foto del operador**: 1 sola, en blanco y negro alto contraste, en `/about`. No fotos stock. Nunca.

### 0.6 Logo e identidad

Marca tipográfica, no símbolo:

```
HJ6ABC · radio
```

`HJ6ABC` en JetBrains Mono Bold con tracking +0.05em. Punto medio (`·`) como separador (signo Morse implícito). `radio` en IBM Plex Sans Regular minúsculas. Variante de un solo color — `--graphite` en día, `--text-primary` en noche. Sin isotipo. El indicativo *es* el logo. Esto es coherente con la cultura de radioafición donde el callsign es la identidad.

---

## 1. Arquitectura de Información

### 1.1 Mapa del sitio

```
/                           Home — propuesta de valor + 3 pilares + 3 herramientas + últimos 3 posts
├── /pilares/
│   ├── /hf-antenas/        Hub pilar 1
│   ├── /dmr-digital/       Hub pilar 2
│   └── /vhf-emergencias/   Hub pilar 3
├── /blog/
│   ├── /                   Listado paginado, filtros por pilar y tag
│   └── /[slug]/            Post individual
├── /herramientas/
│   ├── /calculadora-antenas/
│   ├── /semaforo-propagacion/
│   └── /generador-codeplug-dmr/
├── /productos/
│   ├── /                   Catálogo (4 SKUs visibles)
│   ├── /codeplugs-dmr/     SKU001
│   ├── /planos-antenas/    SKU002
│   ├── /guia-mintic/       SKU003
│   └── /pack-completo/     SKU004 (bundle)
├── /comunidad/             SKU005 — landing Discord
├── /consultoria/           SKU006 — Calendly embed
├── /sobre-hj6abc/          About — bio, equipo, filosofía
├── /recursos-gratis/       Lead magnet (tabla DMR Colombia) + descargas
├── /contacto/
└── /legal/
    ├── /terminos/
    ├── /privacidad/
    ├── /devoluciones/
    └── /disclaimer-tecnico/
```

### 1.2 Convenciones de URL

- Todo en español, sin acentos, con guiones: `/blog/como-programar-baofeng-dm-1702/`.
- Sin extensiones (`.html`), sin trailing slash variable — Astro genera `index.html` por carpeta.
- `/herramientas/...` en lugar de `/tools/...` — refuerza identidad hispana (BOTTLENECKS.md §CB10).
- URLs estables: una vez publicado un post, la URL no cambia. Si hay que renombrar, redirect 301.

### 1.3 Jerarquía de plantillas (layouts)

```
BaseLayout                      <html>, <head>, GA4, fonts, theme switcher
├── PageLayout                  Header + Footer + main centrado 720px
├── BlogLayout                  PageLayout + sidebar TOC + bio del autor + related
├── ToolLayout                  PageLayout + modo Noche forzado + telemetría de uso
├── ProductLayout               PageLayout + sticky CTA + countdown opcional + FAQ
└── PillarHubLayout             PageLayout + grid de posts del pilar + CTA herramienta + CTA producto
```

---

## 2. Macroprocesos del Sitio (MPW1–MPW8)

### MPW1 — Cimientos Técnicos (Semana 1)

Objetivo: repo, hosting, dominio, pipeline CI/CD, theming. **Sin contenido**, solo máquina.

| # | Microproceso | Deliverable | Criterio de éxito |
|---|--------------|-------------|-------------------|
| 1.1 | Registrar dominio | `hj6abc.com` como dominio base. Evaluar `hj6abc.radio` solo si el precio anual, disponibilidad y validación como callsign convienen. | DNS apuntando a Vercel |
| 1.2 | Crear repo Git | GitHub privado `radioaficion-web` | `main` protegida, PR-only |
| 1.3 | `npm create astro@latest` | Astro 5.x + TypeScript strict + Tailwind 4 | `astro dev` corre sin warnings |
| 1.4 | Conectar Vercel | Deploy automático desde `main`; previews en PRs | Push → URL pública en <60s |
| 1.5 | Configurar Tailwind con paleta v0.3 | `tailwind.config.ts` con tokens `paper`, `ink`, `amber`, `phosphor`, etc. | `bg-paper text-ink` renderiza valores correctos |
| 2.6 | Instalar fuentes self-hosted | IBM Plex Sans/Serif + JetBrains Mono vía `@fontsource-variable` | LCP fuente <800ms, sin FOIT |
| 1.7 | Theme switcher día/noche | `localStorage` + `prefers-color-scheme`; CSS vars conmutadas en `<html data-theme>` | Cambio sin parpadeo en navegación |
| 1.8 | Layout base + Header + Footer | `BaseLayout.astro`, `PageLayout.astro` | Lighthouse mobile ≥95 en página vacía |
| 1.9 | Configurar GA4 + Plausible | Plausible como primario (privacy-first, lee bien para radioaficionados europeos), GA4 como secundario | Eventos de pageview en ambos |
| 1.10 | Instalar `astro-seo` | Componente `<SEO/>` reusable con OG, Twitter, canonical | `view-source` muestra meta tags correctos |

**Quality Gate QGW1**: `https://hj6abc.com` (o dominio definitivo) carga una home placeholder con header/footer/theme switcher, Lighthouse mobile ≥95, fuentes self-hosted, analytics activos. **No hay contenido todavía** — y está bien.

---

### MPW2 — Sistema de Diseño (Semana 1–2)

Objetivo: librería de componentes documentada antes de tocar páginas reales. Evita rehacer cosas en MPW3–MPW5.

| # | Microproceso | Deliverable |
|---|--------------|-------------|
| 2.1 | Tokens CSS exportados | `src/styles/tokens.css` con `--paper`, `--amber`, etc. + clases Tailwind equivalentes |
| 2.2 | Componente `Button` | Variantes: `primary`, `secondary`, `ghost`, `danger`. Estado de carga. |
| 2.3 | Componente `Card` | Variantes: `default`, `tool`, `product`, `post`. Borde sólido, sin sombra. |
| 2.4 | Componente `Table` | Tabular nums, zebra, header oscuro. Slot para "actualizado: fecha". |
| 2.5 | Componente `Callout` | Variantes: `info`, `warning`, `regulatory`, `tip`. Para disclaimers y notas técnicas. |
| 2.6 | Componente `BandTag` | Pill `40m`, `20m`, etc. con color semafórico inyectable. |
| 2.7 | Componente `SpecRow` | Fila clave/valor en mono, perfecta para hojas de datos de equipos. |
| 2.8 | Componente `CodeBlock` | Para fórmulas, snippets de codeplug, ejemplos CSV. Resaltado con Shiki. |
| 2.9 | Componente `Newsletter` | Form de captura email reusable. Variantes: inline, sidebar, modal-exit-intent. |
| 2.10 | Componente `ProductCTA` | CTA sticky que aparece en posts del blog enlazando al SKU del pilar. |
| 2.11 | Documentación | `/dev/components` (página solo accesible en `import.meta.env.DEV`) que renderiza todos los componentes |

**Quality Gate QGW2**: Cualquier nueva página se construye combinando componentes existentes. Cero CSS one-off.

---

### MPW3 — Esqueleto de Contenido (Semana 2–3)

Objetivo: todas las rutas existen con contenido placeholder pero estructura final. Esto desbloquea SEO técnico (sitemap, schema) y permite que el operador grabe sabiendo dónde aterriza cada video.

| # | Microproceso | Deliverable |
|---|--------------|-------------|
| 3.1 | Home | Hero con propuesta + 3 pilares (cards) + 3 herramientas (cards) + últimos posts + CTA newsletter |
| 3.2 | 3 Hubs de pilar | `/pilares/hf-antenas/`, etc. Cada uno: intro del pilar, lista de posts del pilar, herramienta asociada, producto asociado |
| 3.3 | Blog index + post template | Markdown/MDX con frontmatter (`title`, `slug`, `pilar`, `tags`, `keyword_principal`, `fecha`, `actualizado`, `og_image`) |
| 3.4 | Páginas de herramientas (placeholder) | UI lista, lógica viene en MPW5 |
| 3.5 | Páginas de producto | Una por SKU, copy real (ver §3.4 abajo) |
| 3.6 | About / Sobre HJ6ABC | Bio + foto B/N + filosofía + equipo (Kenwood TS-140S, Baofeng DM-1702, Motorola PRO 5100) |
| 3.7 | Recursos gratis | Lead magnet "Tabla frecuencias DMR Colombia" — formulario captura |
| 3.8 | Páginas legales | 4 documentos: términos, privacidad, devoluciones, disclaimer técnico (texto base en REGULATORY.md §Disclaimers) |
| 3.9 | `sitemap.xml` + `robots.txt` | Generado automático por `@astrojs/sitemap` |
| 3.10 | `og:image` generador | Script que genera OG dinámico por post (tipografía + indicativo + título) |

**Quality Gate QGW3**: Crawl con Screaming Frog (free <500 URLs) — 0 errores 4xx/5xx, 0 títulos duplicados, todos los meta description <160 chars.

---

### MPW4 — Producción de los Primeros 4 Posts (Semana 3–4)

Estos no son posts cualquiera. Son los **4 que ocupan keywords críticas antes que KC5HWB** (BOTTLENECKS.md §CB10).

| Post | Keyword principal | Pilar | URL | Por qué primero |
|------|-------------------|-------|-----|-----------------|
| 1 | `cómo programar baofeng dm-1702 windows 11` | DMR | `/blog/programar-baofeng-dm-1702-windows-11/` | Vol 400-600/mes, competencia muy baja, pain point #1 (PRODUCTS.md menciona "Radio read Fail!") |
| 2 | `error radio read fail baofeng dm-1702` | DMR | `/blog/error-radio-read-fail-baofeng-dm-1702/` | Vol 300-500/mes, competencia nula, intent altísimo de compra de codeplug |
| 3 | `antena dipolo 40 metros medidas` | HF | `/blog/antena-dipolo-40-metros-medidas/` | Vol 300-500/mes, ata directamente a la calculadora (MPW5) |
| 4 | `codeplug baofeng dm-1702 colombia` | DMR | `/blog/codeplug-baofeng-dm-1702-colombia/` | Vol 50-100/mes pero competencia nula y conversión a SKU001 directa |

Cada post incluye:
- 1.500–2.500 palabras (CONTENT_STRATEGY.md §Prompts).
- ≥1 tabla técnica.
- ≥1 imagen original (captura de la pantalla del software o esquemático).
- ≥1 link interno a herramienta.
- ≥1 link interno a producto relacionado (CTA al final).
- Schema `Article` + `HowTo` cuando aplique.
- Sección "Última actualización: YYYY-MM-DD" visible (señal de freshness para Google y para usuarios).

**Quality Gate QGW4**: Los 4 posts publicados, indexados (verificar con `site:dominio-definitivo` en 7 días), Search Console sin errores. Al menos 1 post recibe ≥10 impresiones orgánicas en 14 días.

---

### MPW5 — Herramientas Interactivas (Semana 4–7)

Las tres herramientas son el **moat técnico** frente a competidores de solo video (BOTTLENECKS.md §CB9). Aunque la calculadora es la más fácil de construir, v1 comercial no debe esperar a tener las tres: si solo se prioriza una herramienta para validar venta, debe ser el generador DMR Colombia conectado a SKU001.

#### MPW5.1 — Calculadora de Antenas (Semana 4)

Stack: **JS puro client-side**. Sin backend. Sin framework. `<script>` inline en la página Astro.

| # | Subtarea | Deliverable |
|---|----------|-------------|
| 5.1.1 | Form de input | Slider 1.8–450 MHz + campo numérico sincronizado, select tipo antena, select coaxial |
| 5.1.2 | Motor de cálculo | Funciones `dipolo()`, `verticalCuartoOnda()`, `efhw()`, `yagiDriven()`, `coaxLength()` (fórmulas en STACK.md §Calculadora) |
| 5.1.3 | Output panel | Longitud total, longitud por brazo (dipolo), longitud coax, frecuencia resonancia ±5% |
| 5.1.4 | Diagrama SVG dinámico | Re-renderiza el tipo seleccionado con medidas etiquetadas |
| 5.1.5 | Botón "Exportar PDF" | `window.print()` con `@media print` optimizado (entrega valor sin pedir email) |
| 5.1.6 | Telemetría | Evento Plausible `tool_used` con `{tool: 'antenna', freq, type}` |
| 5.1.7 | CTA contextual | Si el usuario calcula una antena de 40m, banner sutil: "¿Quieres los planos completos? → SKU002" |
| 5.1.8 | Tests unitarios | Vitest sobre las 5 funciones de cálculo (caso conocido: dipolo 40m → 142.65/7.1 = 20.09m) |

#### MPW5.2 — Semáforo de Propagación (Semana 5–6)

Stack: **Cron Python en VPS Hetzner** → Supabase → **fetch client-side al render** (no a NOAA directo).

| # | Subtarea | Deliverable |
|---|----------|-------------|
| 5.2.1 | Tabla `propagation_cache` en Supabase | Columnas: `timestamp`, `sfi`, `k_index`, `alerts_json` |
| 5.2.2 | Scraper `noaa_scraper.py` | Pull de los 4 endpoints NOAA (STACK.md §API NOAA) |
| 5.2.3 | Cron Hetzner cada 3h | systemd timer (no crontab — más debuggeable) |
| 5.2.4 | Función `evaluar_banda()` | Implementada en Python (fuente de verdad), cacheada como columnas precomputadas |
| 5.2.5 | Endpoint público Supabase | RLS read-only sobre la última fila |
| 5.2.6 | Frontend Astro + 1 hidrato JS mínimo | Tarjetas para 6 bandas (160/80/40/20/15/10m) con color semafórico + valores numéricos en mono |
| 5.2.7 | Tooltip educativo | Hover sobre SFI/K explica qué significa el valor — convierte la herramienta en contenido educativo SEO |
| 5.2.8 | Modo Noche forzado | El semáforo vive en panel oscuro siempre — refuerza la metáfora "operación" |
| 5.2.9 | Test sintético del scraper | pytest + fixture del response shape — si NOAA cambia el JSON, falla el cron y dispara alerta Telegram (BOTTLENECKS.md §CB7) |

#### MPW5.3 — Generador de Codeplugs DMR (Semana 6–7)

Stack: **FastAPI en Hetzner** + endpoint público con rate limit + frontend Astro.

| # | Subtarea | Deliverable |
|---|----------|-------------|
| 5.3.1 | Cliente BrandMeister API | Módulo Python con cacheado en Supabase 24h |
| 5.3.2 | Generadores por radio | `baofeng_dm1702.py`, `tyt_md380.py`, `anytone_878.py` — cada uno produce el CSV con su columna específica (STACK.md §Generador) |
| 5.3.3 | Endpoint `POST /api/codeplug` | Input `{country, radio}`. Output CSV streaming + `Content-Disposition: attachment` |
| 5.3.4 | Rate limit | 5 generaciones/IP/hora — fuerza email signup para más (lead capture indirecto) |
| 5.3.5 | Frontend | Form simple: 2 selects + botón "Generar". Loader honesto ("Consultando 142 repetidoras de Colombia..."). |
| 5.3.6 | Versión gratuita vs premium | El endpoint público da codeplug "limpio" (solo BrandMeister). El SKU001 incluye la curación humana — diferenciador documentado en la propia página |
| 5.3.7 | CTA fuerte al SKU001 | Tras descarga del codeplug gratis, sección "¿Y si quieres talkgroups curados, zonas geográficas y guía de instalación? → SKU001" |
| 5.3.8 | Cron semanal de regeneración | Para los SKU001 vendidos, regeneración automática y email "tu codeplug se actualizó" (BOTTLENECKS.md §CB7) |

**Quality Gate QGW5**: El generador DMR funciona, registra descargas/leads y empuja a SKU001. Las otras herramientas pueden quedar en backlog si la venta piloto aún no está validada.

---

### MPW6 — Capa Comercial (Semana 7–9)

#### MPW6.1 — Páginas de producto (Semana 7–8)

Cada SKU tiene su propia landing. Estructura común (validada para audiencia técnica):

```
[Hero] Problema concreto en 1 frase + foto del producto físico (PDF/CSV abierto en pantalla)
[Pain points] 3 bullets con el problema específico que resuelve
[Contenido] Lista exacta de qué incluye (tablas — la audiencia las quiere)
[Diferenciador] "Por qué pagar si la herramienta web es gratis" (PRODUCTS.md ya tiene este copy)
[Specs técnicos] Tabla con formato, peso del archivo, compatibilidad
[Garantía] 7 días devolución (REGULATORY.md)
[FAQ] 5–8 preguntas reales (de comentarios del blog/YouTube cuando existan; provisionales al inicio)
[CTA sticky] Lateral en desktop, footer en mobile
[Disclaimer técnico] (REGULATORY.md §Disclaimers obligatorios)
```

Sin testimonios falsos. Cuando lleguen reviews reales (mes 4+), se incorporan.

#### MPW6.2 — Pasarela de pago internacional (Semana 8)

| # | Subtarea | Detalle |
|---|----------|---------|
| 6.2.1 | Crear cuenta Lemon Squeezy | Primera opción a validar por merchant of record y soporte amplio. Mantener Gumroad como plan B si verificación, checkout o payout funcionan mejor. |
| 6.2.2 | Configurar 4 productos | SKU001/002/003/004 con archivos físicos cargados |
| 6.2.3 | Webhook Lemon Squeezy → n8n → Supabase | Tabla `orders` registra cada venta |
| 6.2.4 | Email post-compra | n8n dispara email transaccional con descarga + invitación Discord |
| 6.2.5 | Botones "Buy" embebidos | Lemon.js overlay (no redirect) — mantiene al usuario en el sitio |
| 6.2.6 | Test transacción $1 USD | Producto sandbox con precio $1 — validar pipeline end-to-end y confirmar ruta de retiro/payout |

#### MPW6.3 — Pasarela doméstica Colombia (Semana 8–9)

| # | Subtarea | Detalle |
|---|----------|---------|
| 6.3.1 | Cuenta ePayco | Persona natural inicialmente (PRODUCTS.md §Pagos) |
| 6.3.2 | Detección geo en frontend | Si IP es CO, mostrar "Pagar con PSE/Nequi/Daviplata" además del botón internacional |
| 6.3.3 | Webhook ePayco → n8n | Mismo pipeline downstream que Lemon Squeezy |
| 6.3.4 | Conversión USD→COP | Mostrar precio aproximado en COP usando tasa pública definida y fecha visible. Evitar prometer una tasa exacta hasta confirmar pasarela y comisión real. |

#### MPW6.4 — Consultoría 1:1 (Semana 9)

- Página `/consultoria/` con copy basado en PRODUCTS.md §SKU006.
- Calendly embed (free tier permite 1 evento).
- Cobro por ePayco, Lemon Squeezy, PayPal o Stripe solo si la cuenta operativa lo permite. No asumir Stripe como disponible hasta completar prueba real.
- Capacidad limitada explícitamente: "Máx 4 sesiones/mes" (escasez real, no fabricada).

**Quality Gate QGW6**: Pueden comprarse los 4 SKUs + agendarse la consultoría. Una transacción real de $1 USD completa todo el pipeline (pago → entrega → email → registro Supabase → notificación Discord).

---

### MPW7 — Capa de Captura y Embudo (Semana 9–10)

| # | Microproceso | Deliverable |
|---|--------------|-------------|
| 7.1 | Lead magnet PDF | "Tabla de Frecuencias y Repetidoras DMR de Colombia" (15-20 páginas, diseño coherente con la paleta) |
| 7.2 | Página `/recursos-gratis/` | Captura email visible + entrega inmediata via Kit/Mailchimp/Brevo double opt-in |
| 7.3 | Formulario inline en blog | Componente `Newsletter` insertado a 60% scroll de cada post (timing óptimo) |
| 7.4 | Exit intent modal | Solo en herramientas (no en blog — interrumpe lectura). Ofrece el lead magnet. |
| 7.5 | Secuencia email 3-5 correos | (AUDIENCE.md §Etapa 3 nurture). HTML mínimo, texto plano amplificado — los radioaficionados odian los emails de marketing pesados. |
| 7.6 | Página `/comunidad/` | Pitch del Discord + qué hay dentro. CTA de pago solo cuando exista actividad real y plataforma de cobro validada. |

**Quality Gate QGW7**: Lead magnet está vivo, secuencia de 5 emails enviándose automáticamente, primera conversión real (alguien que descarga el PDF y abre el email #2) registrada.

---

### MPW8 — SEO Técnico y Performance (Semana 10, continuo)

Esto es **continuo**, pero hay un pase profundo en semana 10 antes del lanzamiento "público" (es decir, antes de empujar el sitio activamente en QRZ.com, Reddit, etc.).

| # | Subtarea | Detalle |
|---|----------|---------|
| 8.1 | Search Console + Bing Webmaster | Sitio verificado, sitemap subido |
| 8.2 | Schema markup | `Article` (posts), `HowTo` (tutoriales), `SoftwareApplication` (herramientas), `Product` (SKUs), `FAQPage` |
| 8.3 | Core Web Vitals auditoría | LCP <2.0s, INP <200ms, CLS <0.05 — Astro SSG lo facilita pero hay que verificar |
| 8.4 | Imágenes optimizadas | `astro:assets` con AVIF/WebP responsive, `loading="lazy"` por defecto |
| 8.5 | Preload de fuentes críticas | `IBM Plex Sans 400` y `JetBrains Mono 400` con `<link rel="preload">` |
| 8.6 | hreflang preparado para EN | Aún no hay traducciones, pero el `<link rel="alternate" hreflang="es">` debe estar listo (MP7 internacionalización en sem 16-20) |
| 8.7 | Internal linking audit | Cada post enlaza ≥1 herramienta + ≥1 producto + ≥2 posts del mismo pilar (CONTENT_STRATEGY.md §Internal Linking) |
| 8.8 | Robots.txt + canonical | Validar que no bloquean nada útil; `/dev/components` excluido |

**Quality Gate QGW8**: Lighthouse Performance ≥95 mobile en home, blog, herramientas y productos. PageSpeed Insights "real-world" (CrUX) muestra ≥75% Good en CWV tras 28 días de tráfico.

---

## 3. Cronograma Integrado (10 semanas)

```
Semana    1   2   3   4   5   6   7   8   9   10
MPW1      ████
MPW2      ▓██████
MPW3          ████████
MPW4              ████████
MPW5                  ████████████████
MPW6                              ████████████
MPW7                                      ████████
MPW8 (cont.)                                  ████████  → continuo
```

Bloques `█` = trabajo nuclear, `▓` = setup en paralelo.

**Camino crítico** (cualquier retraso aquí retrasa lanzamiento comercial):
`MPW1.1–1.4 → MPW2.1–2.4 → MPW3.1 → MPW4.1 → MPW6.1 → MPW6.2 → MPW7.1`

Las herramientas (MPW5) y los productos avanzados (MPW6.3–6.4) pueden retrasarse 1–2 semanas sin afectar la primera venta.

---

## 4. Mapa de Quality Gates

| QG | Semana | Criterio núcleo | Falla = bloqueo de |
|----|--------|------------------|---------------------|
| QGW1 | 1 | Sitio placeholder en producción + analytics + theming | Todo lo demás |
| QGW2 | 2 | Librería de componentes documentada | Velocidad de páginas posteriores |
| QGW3 | 3 | Esqueleto completo, 0 errores Screaming Frog | SEO técnico |
| QGW4 | 4 | 4 posts críticos publicados e indexados | Ocupación de keywords vs KC5HWB |
| QGW5 | 7 | Generador DMR funcional, medido y conectado a lead/SKU001 | Moat técnico, captura de leads |
| QGW6 | 9 | Transacción $1 end-to-end exitosa | Monetización |
| QGW7 | 10 | Lead magnet + 5 emails automatizados activos | Embudo de conversión |
| QGW8 | 10 | Lighthouse ≥95 mobile en plantillas clave | Crecimiento orgánico |

---

## 5. Stack Web Final Consolidado

| Capa | Tecnología | Justificación |
|------|------------|---------------|
| Framework | **Astro 5.x** (output: `static`) | SSG puro = SEO máximo, costo $0, simplicidad operativa (BOTTLENECKS.md §CB8) |
| Estilos | **Tailwind CSS 4** + tokens CSS custom | Velocidad de iteración, paleta como sistema |
| Contenido | **Content Collections** de Astro (MDX) | Type-safe, sin CMS externo, versionado en Git |
| Hosting frontend | **Vercel** Hobby (free) | CDN global, previews por PR, Edge functions si se necesitan |
| Backend herramientas | **FastAPI** en VPS Hetzner ARM64 (~$5/mes) | Ya en STACK.md, soporta los 3 endpoints |
| Base de datos | **Supabase** Free tier (Postgres) | 500MB suficiente Year 1, RLS, webhooks |
| Email | **Kit (ConvertKit)**, Mailchimp o Brevo | Elegir por costo real, automatización mínima y facilidad de entrega del lead magnet |
| Pagos internacional | **Lemon Squeezy** o **Gumroad** | Validar con transacción y payout antes de construir todo el embudo |
| Pagos Colombia | **ePayco** (PSE/Nequi/Daviplata) | El método que los colombianos usan realmente |
| Calendly + pasarela validada | Consultoría 1:1 | Booking + pago integrado solo tras prueba real |
| Discord | Comunidad; monetización vía Patreon/Ko-fi/Lemon/Discord si es elegible | No depender de monetización nativa de Discord al inicio |
| Analytics | **Plausible** ($9/mes) primario + **GA4** secundario | Privacy-first, datos confiables, GA4 para depth |
| Errores | **Sentry** Free tier | Errores frontend + backend FastAPI |
| Uptime | **UptimeRobot** Free | 50 monitores cada 5 min |
| CI/CD | **GitHub Actions** + Vercel auto | Lint + typecheck en PR |
| Fuentes | Self-hosted (`@fontsource-variable`) | Privacy + perf, no Google Fonts CDN |

**Costo operativo total estimado**: $30–60 USD/mes según email, analytics y dominio final (Hetzner + analytics + email + dominio). Mantenerlo bajo hasta validar primera venta.

---

## 6. Riesgos Específicos del Sitio (no cubiertos en BOTTLENECKS.md)

| Riesgo web | Mitigación |
|------------|------------|
| Sobrediseño y retraso por "perfeccionismo de paleta" | Paleta y componentes congelados al final de MPW2; cambios visuales solo en mes 4+ |
| Contenido placeholder se queda publicado y daña SEO | `<meta name="robots" content="noindex">` en cualquier página sin contenido real, hasta que se complete |
| Herramientas se rompen y no nos enteramos | UptimeRobot + Sentry + test sintético (MPW5.2.9) — alerta Telegram en <30 min |
| Codeplug generador es "demasiado bueno" gratis y canibaliza SKU001 | Diferenciador documentado: gratis = lista plana de BrandMeister; pago = curación humana, talkgroups con descripción, zonificación, escaneo optimizado, 1 año updates |
| Theme switcher rompe layout o causa FOUC | Inicialización inline en `<head>` (antes del primer paint), no como hidrato React |
| Tráfico orgánico antes de que el embudo esté listo (oportunidad perdida) | MPW7 (lead magnet + secuencia) **debe** estar terminado en sem 10. Si MPW5 se retrasa, retrasa MPW5 — no MPW7 |

---

## 7. Decisiones Pendientes (Requieren Input del Operador)

Estas son las únicas decisiones que **no** puedo cerrar yo solo. Las dejo explícitas para que las resolvamos antes de MPW1:

1. **Dominio**: `hj6abc.com` como base recomendada por costo y simplicidad. `hj6abc.radio` solo si está disponible a precio razonable y el registro por callsign es claro; puede funcionar como redirect premium.
2. **Foto del operador para `/sobre-hj6abc`**: ¿blanco y negro estilo "manual técnico" (recomendado) o color en el shack? Necesitamos 1 foto cuadrada y 1 horizontal de la estación.
3. **Voz/persona del copy del sitio**: el operador escribe en primera persona ("yo") o el sitio habla del operador en tercera ("HJ6ABC"). *Recomendación: primera persona en blog y about, tercera en producto y legal.*
4. **Contenido del lead magnet PDF**: ¿solo Colombia (más profundo, 15 páginas) o todo Latam (más amplio, 25 páginas)? *Recomendación: solo Colombia v1, expandir a Latam en mes 4 como excusa para re-emailear la lista.*

---

> **Documento vivo.** Versionar en `main`. Actualizar tras cada Quality Gate completado con `[x] QGWn — fecha`. Si un microproceso se reestructura, abrir PR documentando el porqué — no editar silenciosamente.
