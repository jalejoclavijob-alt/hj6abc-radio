# PRODUCTS.md — Catálogo de Infoproductos y Servicios

## Filosofía de Producto

El principio rector es: **cada producto resuelve un problema técnico específico que el radioaficionado no puede resolver solo con un video de YouTube**. El video atrae y educa; el producto resuelve completamente.

Todos los precios están en USD. Entrega 100% digital y automatizada. Margen bruto objetivo: >90%.

## SKU001 — Pack Codeplugs DMR Colombia/Latam

| Atributo | Detalle |
|----------|---------|
| **Precio** | $19 USD *(precio v2; validar con venta real antes de escalar promociones)* |
| **Formato** | ZIP con archivos CSV por radio + PDF de instrucciones |
| **Plataforma de venta** | Lemon Squeezy o Gumroad (internacional) + ePayco (mercado colombiano, tras prueba real de checkout) |
| **Entrega** | Descarga automática post-pago |
| **Margen estimado** | 96% |
| **Audiencia** | Dueños de Baofeng DM-1702, TYT MD-380, Anytone 878 |
| **Actualización** | Versionado mensual vía BrandMeister API. Comprador recibe updates gratuitos 1 año |

**Contenido del pack**:
- Codeplug Baofeng DM-1702 (CSV): Todas las repetidoras DMR activas en Colombia (BrandMeister + Talkgroups nacionales)
- Codeplug TYT MD-380 (CSV): Mismo contenido, formato TYT
- Codeplug Anytone 878 (CSV): Mismo contenido, formato Anytone
- Codeplugs adicionales: Venezuela, México, Argentina, España (1 archivo por país por radio)
- PDF "Guía Rápida de Instalación del Codeplug" (5 páginas con capturas de pantalla)

**Diferenciador vs. lo gratuito**: El generador web gratuito produce un codeplug básico. El pack de pago incluye talkgroups curados con descripciones, zonas geográficas organizadas, y configuración de escáneo optimizada que un principiante no sabría hacer solo.

## SKU002 — Planos de Antenas PDF

| Atributo | Detalle |
|----------|---------|
| **Precio** | $14.99 USD |
| **Formato** | PDF alta resolución (imprimible A3) + archivo DXF para CAD |
| **Plataforma de venta** | Lemon Squeezy o Gumroad |
| **Entrega** | Descarga automática |
| **Margen estimado** | 97% |
| **Audiencia** | Operadores HF que quieren construir sus propias antenas |

**Contenido del pack**:
- Plano #1: Dipolo media onda multibanda (40m + 20m) con trampa
- Plano #2: End-Fed Half Wave (EFHW) para 40m con transformador 49:1
- Plano #3: Vertical cuarto de onda para 20m con radiales
- Plano #4: Yagi de 3 elementos para 2 metros (VHF)
- Plano #5: Antena loop magnética para departamentos/espacios reducidos
- Cada plano incluye: lista de materiales con precios estimados en COP y USD, medidas exactas, diagrama de radiación simulado, instrucciones de construcción paso a paso

**Diferenciador**: Los videos de YouTube muestran el proceso de construcción. Los planos PDF son el documento de referencia imprimible que llevas al taller. Incluyen simulaciones de diagrama de radiación que no están en los videos.

## SKU003 — Guía de Estudio Examen MinTIC (Ascenso HK)

| Atributo | Detalle |
|----------|---------|
| **Precio** | $24.99 USD |
| **Formato** | PDF (120+ páginas) + set de flashcards descargables (Anki) |
| **Plataforma de venta** | Hotmart, Lemon Squeezy o Gumroad; decidir después de validar retiros, impuestos y entrega digital |
| **Entrega** | Descarga automática |
| **Margen estimado** | 95% |
| **Audiencia** | Radioaficionados colombianos con categoría HJ que quieren ascender a HK |

**Contenido**:
- Capítulo 1: Marco regulatorio colombiano (Ley 1341/2009, resoluciones MinTIC vigentes)
- Capítulo 2: Teoría de circuitos y electrónica básica
- Capítulo 3: Propagación de ondas de radio
- Capítulo 4: Antenas y líneas de transmisión
- Capítulo 5: Receptores y transmisores
- Capítulo 6: Modos de operación (SSB, CW, Digital)
- Capítulo 7: Reglamento internacional (ITU, Regiones)
- Capítulo 8: Seguridad eléctrica y EMC
- Apéndice: 200 preguntas de práctica con respuestas explicadas
- Bonus: Deck de Anki con 500 flashcards para estudio por repetición espaciada

**Diferenciador**: Hay escasez de material de estudio actualizado, pedagógico y orientado a radioaficionados colombianos. Los documentos oficiales son densos y no están diseñados como guía de aprendizaje. Evitar afirmar "primera en el mercado" hasta validar competencia real.

**Nota legal**: La guía se basa en el temario público del MinTIC pero no reproduce preguntas exactas del examen (esto sería ilegal). Se marca claramente como "material complementario no oficial".

## SKU004 — Pack Completo (Bundle)

| Atributo | Detalle |
|----------|---------|
| **Precio** | $49.99 USD (ahorro de $14 vs. individual) |
| **Contenido** | SKU001 + SKU002 + SKU003 |
| **Plataforma** | Misma pasarela elegida para SKU001-003 |
| **Estrategia** | Upsell en la página de cualquier producto individual |

## Infraestructura de Pagos (Actualizado)

### Mercado Doméstico Colombia — ePayco

**ePayco** es la pasarela preferente para el mercado colombiano. Soporta los métodos de pago que los colombianos realmente usan:

| Método | Uso en Colombia |
|--------|----------------|
| PSE (Pagos Seguros en Línea) | Transferencia bancaria directa, alta adopción |
| Nequi | Billetera digital, >15M usuarios en Colombia |
| Daviplata | Billetera Davivienda, alta penetración popular |
| Baloto / Efecty | Recaudo en efectivo, crucial para no bancarizados |
| Tarjetas crédito/débito | Visa, Mastercard, AmEx |

**Comisiones ePayco**: validar en la página oficial antes de activar. Referencia 2026: desde 2.68% + $900 COP + IVA por transacción exitosa; comercios con cuentas de otros bancos pueden quedar en 2.99% + $900 COP + IVA. PSE en montos bajos puede tener reglas específicas.

**Integración técnica**: API REST + webhooks → n8n captura evento de pago → Supabase registra → entrega automática del producto digital.

### Mercado Internacional — Lemon Squeezy / Gumroad + Wise / PayPal

- **Lemon Squeezy** como primera opción a probar para infoproductos en USD por su rol de merchant of record y soporte amplio de países/pagos.
- **Gumroad** como plan B si la verificación, checkout o entrega resulta más simple para Colombia.
- **Wise / PayPal / cuenta bancaria local**: validar disponibilidad de recepción y retiro antes de publicar ventas. No asumir una ruta de payout hasta hacer una transacción de prueba.

## SKU005 — Membresía Discord (Mensual)

| Atributo | Detalle |
|----------|---------|
| **Precio** | $7.99 USD/mes |
| **Plataforma** | Patreon, Ko-fi, Lemon Squeezy subscriptions o Discord Server Subscriptions solo si la cuenta/servidor resulta elegible |
| **Beneficios** | Canales exclusivos, archivos y esquemáticos premium, Q&A con el Elmer, acceso a actualizaciones de codeplugs antes del público general |
| **Meta MRR** | 80 miembros × $7.99 = $639.20 USD/mes (mes 12) |

**Canales exclusivos del Discord**:
- `#esquemáticos`: Diagramas de circuitos, PCB layouts, modificaciones de radio
- `#codeplugs-beta`: Versiones de codeplugs antes de publicación pública
- `#pregunta-al-elmer`: Canal de Q&A directo con HJ6ABC (respuesta garantizada en 48h)
- `#show-your-shack`: Fotos y videos de las estaciones de los miembros
- `#propagación-en-vivo`: Alertas en tiempo real cuando se abren bandas

## SKU006 — Consultoría 1:1 Diagnóstico de Estación

| Atributo | Detalle |
|----------|---------|
| **Precio** | $99 USD / 60 minutos *(precio piloto; revisar a $150 solo si existe lista de espera y satisfacción demostrada)* |
| **Plataforma** | Calendly (booking) + Google Meet (sesión) + ePayco/Lemon Squeezy/PayPal según disponibilidad real; Stripe solo si la cuenta operativa lo permite |
| **Formato** | Videollamada en vivo donde el Elmer diagnostica problemas de la estación del cliente |
| **Entregable** | PDF post-sesión con diagnóstico, recomendaciones y lista de acciones |
| **Capacidad** | Máximo 4 sesiones por mes (no escalable, preservar exclusividad) |

**Problemas típicos que resuelve**:
- Ruido de RF excesivo en la estación
- SWR alto que no baja con ajustes de antena
- Configuración incorrecta de software DMR
- Diseño de estación HF en espacio reducido (departamento)
- Selección de equipo para principiante con presupuesto limitado

## Embudo de Conversión por Producto

```
Tráfico orgánico (YouTube/Blog/Google)
    │
    ▼
Herramienta gratuita (calculadora / semáforo / codeplug básico)
    │
    ▼
Lead magnet (tabla de frecuencias PDF → captura email)
    │
    ├── Email nurture (5 emails en 14 días)
    │       │
    │       ▼
    │   SKU001 ($19) o SKU002 ($14.99)
    │       │
    │       ▼
    │   SKU004 Bundle ($49.99)
    │       │
    │       ▼
    │   SKU005 Membresía ($7.99/mes)
    │
    └── Directamente del contenido
            │
            ▼
        SKU003 Guía MinTIC ($24.99) ← para quienes buscan ascenso de categoría
            │
            ▼
        SKU006 Consultoría ($99) ← para quienes necesitan ayuda personalizada
```

## Proyección de Ingresos (12 meses, escenario conservador — precios actualizados v2)

| Mes | SKU001 ($19) | SKU002 ($15) | SKU003 ($25) | SKU004 ($50) | SKU005 MRR ($8/mes) | SKU006 ($99) | Total Mes |
|-----|--------|--------|--------|--------|---------------|--------|-----------|
| 1-3 | 3 × $19 | 1 × $15 | 1 × $25 | 0 | 0 | 0 | ~$97 |
| 4-6 | 8 × $19 | 4 × $15 | 3 × $25 | 2 × $50 | 10 × $8 | 1 × $99 | ~$600 |
| 7-9 | 15 × $19 | 8 × $15 | 6 × $25 | 5 × $50 | 35 × $8 | 2 × $99 | ~$1,350 |
| 10-12 | 20 × $19 | 12 × $15 | 10 × $25 | 8 × $50 | 65 × $8 | 3 × $99 | ~$2,200 |

**Ingreso anual estimado (año 1)**: $13,000–$18,000 USD *(+35% respecto a versión anterior por corrección de pricing)*
**Costo operativo estimado**: $50–$80 USD/mes (hosting, herramientas, APIs)
**Margen neto estimado**: >85%

> ⚠️ **Nota de revisión pendiente**: Si en el mes 6 las consultas 1:1 tienen lista de espera, escalar el precio de SKU006 a $150 USD. El mercado lo indicará.
